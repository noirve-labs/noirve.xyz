// NOIRVE app · extra pages: PnL cards, Agent (non-custodial rebalancer), Contracts, "Know this first".
// Loaded before the main script; these functions run only after it has defined S, pOf, plan, etc.
// Nothing here ever reads, asks for or stores a private key. In live modes every transaction is
// signed by the user's own wallet; the agent only plans and asks.

// ---------- shared
const isLive = () => !!(window.LIVE && LIVE.ready);
const modeName = () => isLive() ? (LIVE.info().mode === 'local' ? 'LOCAL CHAIN' : LIVE.info().mode.toUpperCase()) : 'SIMULATED';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function riskBox(open) {
  return `<details class="risk"${open ? ' open' : ''}><summary>Know this first</summary><ul>
<li><b>Out of range earns nothing.</b> Only the active bin earns swap fees. Liquidity outside it just waits.</li>
<li><b>Your tokens change as the price moves.</b> When the price walks through your bins they turn into the other token. Out of range, your whole position is one token.</li>
<li><b>Every action costs gas.</b> Moving a position is up to four transactions: approve, approve shares, remove, add.</li>
<li><b>Software has bugs.</b> The app, the bot and the contracts are software, and NOIRVE's contracts are <b>not audited yet</b>. Start small.</li>
<li><b>Not advice.</b> You choose the pools, the amounts and the rules, and you hold your own key.</li></ul></details>`;
}

// tokens a user holds in one pool (x, y) and the bins they sit in
function holding(P) {
  let x = 0, y = 0; const ids = [];
  for (const [id, b] of Object.entries(P.bins)) if (b.u > 0 && b.S > 0) { x += b.x * b.u / b.S; y += b.y * b.u / b.S; ids.push(+id) }
  return { x, y, ids, lo: ids.length ? Math.min(...ids) : null, hi: ids.length ? Math.max(...ids) : null };
}

// like plan(), but with a separate number of bins below (L) and above (R) the active bin
function planLR(P, shape, L, R, ax, ay) {
  const W = {}; let wx = 0, wy = 0;
  for (let d = -L; d <= R; d++) {
    const w = shapeW(shape, d, d < 0 ? L : R); W[d] = w;
    if (d > 0) wx += w; else if (d < 0) wy += w; else { wx += w / 2; wy += w / 2 }
  }
  const out = [];
  for (let d = -L; d <= R; d++) {
    const w = W[d], id = P.act + d;
    const dx = d > 0 ? ax * w / wx : d === 0 && wx ? ax * (w / 2) / wx : 0;
    const dy = d < 0 ? ay * w / wy : d === 0 && wy ? ay * (w / 2) / wy : 0;
    out.push({ id, dx: dx || 0, dy: dy || 0 });
  }
  return out;
}

// simulator history per pool: value put in / taken out (the chain keeps this itself in live modes)
const simHist = P => { S.hist = S.hist || {}; const k = pid(P); if (!S.hist[k]) S.hist[k] = { in: S.pos.filter(p => p.pool === k).reduce((a, p) => a + p.dep, 0), out: 0 }; return S.hist[k] };
addEventListener('DOMContentLoaded', () => { // wrap the simulator's add/remove once the main script has defined them
  if (typeof addLiq !== 'function') return;
  const oA = addLiq, oR = removeAll;
  addLiq = function (P, ...a) { const h = simHist(P), v = oA(P, ...a); h.in += v; save(); return v };
  removeAll = function (P) { const h = simHist(P), x = holding(P); h.out += x.x * pOf(P, P.act) + x.y + userVal(P).f; return oR(P) };
});

// ---------- AGENT: the four rules -> hold / place / re-place, always signed by the owner
const AG_KEY = 'noirve-agent-v1';
const AG_DEF = { pools: [], maxX: {}, maxY: {}, strategy: 'curve', binsLeft: 10, binsRight: 10, trigger: 2, minIntervalSec: 3600, last: {} };
const agLoad = () => { try { return Object.assign({}, AG_DEF, JSON.parse(localStorage.getItem(AG_KEY)) || {}) } catch (e) { return { ...AG_DEF } } };
const agSave = R => localStorage.setItem(AG_KEY, JSON.stringify(R));

function agDecide(P, R) {
  const h = holding(P), k = pid(P);
  const maxX = +R.maxX[k] || 0, maxY = +R.maxY[k] || 0;
  const since = (Date.now() - (R.last[k] || 0)) / 1000;
  const wait = Math.max(0, R.minIntervalSec - since);
  if (!h.ids.length) {
    if (maxX <= 0 && maxY <= 0) return { decision: 'hold', reason: 'No position here and no budget set for this pool.' };
    return { decision: 'place', reason: `No position yet. Place up to ${fmt(maxX)} ${P.x} and ${fmt(maxY)} ${P.y} as ${R.strategy} around bin ${P.act}.`, ax: maxX, ay: maxY };
  }
  const out = P.act < h.lo ? h.lo - P.act : P.act > h.hi ? P.act - h.hi : 0;
  if (out === 0) return { decision: 'hold', reason: `In range (bins ${h.lo}–${h.hi}, active ${P.act}). Earning.` };
  if (out <= R.trigger) return { decision: 'hold', reason: `Out of range by ${out} bin(s), inside your trigger of ${R.trigger}.` };
  if (wait > 0) return { decision: 'hold', reason: `Out of range by ${out} bins, but your interval has ${Math.ceil(wait / 60)} min left.` };
  const ax = maxX > 0 ? Math.min(h.x, maxX) : h.x, ay = maxY > 0 ? Math.min(h.y, maxY) : h.y;
  return { decision: 'replace', reason: `Out of range by ${out} bins (${P.act > h.hi ? 'above' : 'below'} your range). Remove ${h.ids.length} bins and place what comes back around bin ${P.act}.`, ax, ay, h };
}

function agSteps(P, R, d) {
  const s = [];
  if (d.decision === 'replace') s.push(`Let the router move your ${P.x}/${P.y} pool shares (once per pool)`, `Remove all your liquidity from ${d.h.ids.length} bins (${d.h.lo}…${d.h.hi})`);
  if (d.decision !== 'hold') {
    if (d.ax > 0) s.push(`Approve the router to spend ${P.x} (once per token)`);
    if (d.ay > 0) s.push(`Approve the router to spend ${P.y} (once per token)`);
    s.push(`Add ${fmt(d.ax)} ${P.x} + ${fmt(d.ay)} ${P.y} as ${R.strategy} over bins ${P.act - R.binsLeft}…${P.act + R.binsRight}`);
  }
  return s;
}

async function agRun(P, R, d) {
  const k = pid(P);
  if (isLive()) {
    if (d.decision === 'replace') { const r1 = await LIVE.remove(P); if (r1 === null) return false; P = S.pools[k] }
    const pl = planLR(P, R.strategy, +R.binsLeft, +R.binsRight, d.ax, d.ay);
    const r2 = await LIVE.add(P, R.strategy, Math.max(R.binsLeft, R.binsRight), d.ax, d.ay, pl);
    if (r2 === null) return false;
  } else {
    if (d.decision === 'replace') removeAll(P);
    const pl = planLR(P, R.strategy, +R.binsLeft, +R.binsRight, d.ax, d.ay);
    let val = 0;
    pl.forEach(({ id, dx, dy }) => {
      if (dx + dy <= 0) return; const b = P.bins[id] || (P.bins[id] = { x: 0, y: 0, S: 0, u: 0, uf: 0 });
      const v = dx * pOf(P, id) + dy, bv = binVal(b, id, P), sh = b.S > 0 && bv > 0 ? v / bv * b.S : v;
      b.x += dx; b.y += dy; b.S += sh; b.u += sh; val += v;
    });
    S.pos.push({ pool: k, shape: R.strategy, lo: P.act - R.binsLeft, hi: P.act + R.binsRight, t: Date.now(), dep: val });
    simHist(P).in += val;
    save();
  }
  R.last[k] = Date.now(); agSave(R);
  return true;
}

function vAgent() {
  const R = agLoad();
  const ps = Object.values(S.pools);
  const mineFirst = ps.slice().sort((a, b) => (holding(b).ids.length > 0) - (holding(a).ids.length > 0));
  V.innerHTML = `<div class="ph"><div><div class="k">// AGENT · ${modeName()}</div><h1>Agent</h1><p>Set four rules once. The agent watches your pools and, when the price walks out of your range, plans the move: remove, then place again around the new price. <b>It never signs.</b> Every plan waits for you, and in a live mode your own wallet asks you to approve each transaction.</p></div></div>
<div class="loop">${[['01', 'Read', 'Your bins, the active bin, your range.'], ['02', 'Plan', 'Your rules become a list of steps.'], ['03', 'You sign', 'Nothing moves until you confirm.'], ['04', 'Watch', 'In range: hold. Out past your trigger: plan again.']].map(([n, t, d]) => `<div class="panel"><small>${n}</small><b>${t}</b><span>${d}</span></div>`).join('')}</div>
<div class="pg" style="margin-top:14px"><div class="panel" style="padding:18px">
<div class="k" style="color:var(--ink)">YOUR FOUR RULES</div>
<label class="l">1 · Which pools <small>(up to 20)</small></label><div class="plist" id="apl">${mineFirst.map(P => { const k = pid(P), on = R.pools.includes(k), h = holding(P); return `<label class="prow"><input type="checkbox" data-k="${k}"${on ? ' checked' : ''}> <b>${P.x}/${P.y}</b> <small>bin step ${P.bs}${h.ids.length ? ' · you have a position' : ''}</small></label>` }).join('')}</div>
<label class="l">2 · How much <small>(most added per move, whole tokens; 0 = what comes back)</small></label><div id="amx"></div>
<label class="l">3 · How wide</label><div class="seg" id="ash" style="display:grid;grid-template-columns:repeat(3,1fr)"><button data-s="spot">Spot</button><button data-s="curve">Curve</button><button data-s="bidask">Bid-Ask</button></div>
<div class="two" style="margin-top:8px"><div class="inp"><small class="u">BINS BELOW</small><input id="abl" type="number" min="0" max="100" value="${R.binsLeft}"></div><div class="inp"><small class="u">BINS ABOVE</small><input id="abr" type="number" min="0" max="100" value="${R.binsRight}"></div></div>
<label class="l">4 · How often</label><div class="two"><div class="inp"><small class="u">TRIGGER BINS</small><input id="atr" type="number" min="0" max="100" value="${R.trigger}"></div><div class="inp"><small class="u">MIN MINUTES</small><input id="ain" type="number" min="1" value="${Math.round(R.minIntervalSec / 60)}"></div></div>
<p class="small">Acts only when the active bin is more than the trigger outside your range, and at most once per interval in each pool.</p>
<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" id="asv" style="flex:1">Save rules</button><button class="btn ghost" id="ajs">Copy as JSON</button></div>
</div>
<div class="panel" style="padding:18px"><div style="display:flex;justify-content:space-between;align-items:center"><div class="k" style="color:var(--ink)">PLAN</div><label class="small" style="margin:0"><input type="checkbox" id="awt"> watch while this tab is open</label></div>
<div id="apn" style="margin-top:10px"></div>${riskBox(false)}</div></div>
<div class="panel" style="padding:18px;margin-top:14px"><div class="k" style="color:var(--ink)">USE IT FROM AN AI AGENT OR TELEGRAM</div>
<p class="small">The NOIRVE MCP server gives any MCP client (Claude Code, Cursor, …) read-only tools plus <code>plan_position</code> and <code>plan_rebalance</code>. They return <b>unsigned</b> transactions; your wallet decides whether to sign them. The server holds no keys.</p>
<pre class="code">claude mcp add noirve -- python BOT/noirve_mcp.py</pre>
<p class="small">The Telegram bot's <code>/agent</code> watches a wallet with these rules and messages you when a move is due, with a link back here to sign. It never holds a key.</p></div>
<div class="panel" style="padding:18px;margin-top:14px"><div class="k" style="color:var(--ink)">RUN THE AGENT ON YOUR OWN MACHINE</div>
<p class="small">Save your rules with <b>Copy as JSON</b> into <code>rules.json</code>. Every few minutes (or once with <code>--once</code>) the agent asks the planner what to do in each pool on your list. Before anything is signed, it checks every plan again on your machine:</p>
<ul class="small" style="margin:6px 0 10px 18px;line-height:1.7">
<li>the pool is on your list, and your interval has passed;</li>
<li>the pair is a NOIRVE pair on chain;</li>
<li>each call is an approve, approveForAll, remove or add, sent to the pool's tokens, the pair or the NOIRVE router;</li>
<li>everything pays out to your own address;</li>
<li>the deposit stays inside your budget, your width and your slippage.</li>
</ul>
<p class="small">A plan that fails any check is refused and logged.</p>
<p class="small">By default it is a <b>dry run</b>: it prints the transactions it would send. With <code>--send</code> it signs with an encrypted Foundry keystore on your machine. The agent never reads, logs or sends a private key. It prints one JSON line per event and keeps the time of its last action per pool in a small state file.</p>
<pre class="code"># dry run: prints the plan and the transactions, sends nothing
python BOT/noirve_agent.py --rules rules.json --owner 0xYourWallet --once

# sign with your own keystore (cast wallet import noirve --interactive), every 10 minutes
python BOT/noirve_agent.py --rules rules.json --owner 0xYourWallet --send --account noirve --every 600</pre>
<p class="small">Tested on the local chain: a dry run, a place, a market move, a re-place, a hold, and six tampered plans that were all refused (<code>BOT/test_agent_local.py</code>). Start with a dry run and a small budget.</p></div>`;
  const shapeBtns = () => $$('#ash button').forEach(b => b.classList.toggle('on', b.dataset.s === R.strategy));
  const amx = () => {
    const sel = R.pools.map(k => S.pools[k]).filter(Boolean);
    $('#amx').innerHTML = sel.length ? sel.map(P => { const k = pid(P); return `<div class="two" style="margin-bottom:6px"><div class="inp"><small class="u">${P.x}</small><input data-mx="${k}" type="number" min="0" step="any" value="${R.maxX[k] || ''}" placeholder="max"></div><div class="inp"><small class="u">${P.y}</small><input data-my="${k}" type="number" min="0" step="any" value="${R.maxY[k] || ''}" placeholder="max"></div></div>` }).join('') : `<div class="small" style="margin:0">Tick a pool first.</div>`;
  };
  const read = () => {
    R.pools = $$('#apl input:checked').map(i => i.dataset.k).slice(0, 20);
    $$('[data-mx]').forEach(i => R.maxX[i.dataset.mx] = +i.value || 0);
    $$('[data-my]').forEach(i => R.maxY[i.dataset.my] = +i.value || 0);
    R.binsLeft = Math.max(0, Math.min(100, +$('#abl').value | 0)); R.binsRight = Math.max(0, Math.min(100, +$('#abr').value | 0));
    R.trigger = Math.max(0, Math.min(100, +$('#atr').value | 0)); R.minIntervalSec = Math.max(60, (+$('#ain').value || 60) * 60);
    agSave(R); // rules live in this browser only
  };
  const planView = () => {
    const sel = R.pools.map(k => S.pools[k]).filter(Boolean);
    if (!sel.length) { $('#apn').innerHTML = `<div class="empty" style="padding:24px">Pick at least one pool on the left.</div>`; return }
    $('#apn').innerHTML = sel.map(P => {
      const d = agDecide(P, R), k = pid(P);
      return `<div class="ad"><div style="display:flex;justify-content:space-between;align-items:center"><b>${P.x}/${P.y}</b><span class="tag ${d.decision === 'hold' ? '' : 'g'}">${d.decision.toUpperCase()}</span></div><div class="small" style="margin-top:6px">${esc(d.reason)}</div>${d.decision === 'hold' ? '' : `<ol>${agSteps(P, R, d).map(s => `<li>${esc(s)}</li>`).join('')}</ol><button class="btn gold" data-go="${k}" style="width:100%;margin-top:8px">${isLive() ? 'Review and sign in my wallet' : 'Run this plan (simulated)'}</button>`}</div>`;
    }).join('');
    $$('[data-go]').forEach(b => b.onclick = async () => {
      const P = S.pools[b.dataset.go], d = agDecide(P, R); if (d.decision === 'hold') return planView();
      b.disabled = true; const ok = await agRun(P, R, d); b.disabled = false;
      toast(ok ? (isLive() ? 'Done. Every step was signed in your wallet.' : 'Simulated: position placed by your rules.') : 'Stopped. Nothing else was sent.');
      planView();
    });
  };
  $$('#apl input').forEach(i => i.onchange = () => { read(); amx(); bindAmx(); planView() });
  const bindAmx = () => $$('#amx input').forEach(i => i.oninput = () => { read(); planView() });
  $$('#ash button').forEach(b => b.onclick = () => { R.strategy = b.dataset.s; agSave(R); shapeBtns(); planView() });
  ['#abl', '#abr', '#atr', '#ain'].forEach(s => $(s).oninput = () => { read(); planView() });
  $('#asv').onclick = () => { read(); toast('Rules saved in this browser.') };
  $('#ajs').onclick = () => {
    read(); const j = { defaults: { strategy: R.strategy, binsLeft: R.binsLeft, binsRight: R.binsRight, trigger: R.trigger, minIntervalSec: R.minIntervalSec },
      pools: R.pools.map(k => { const P = S.pools[k]; return { pool: k, pair: P && P.pair || null, maxX: R.maxX[k] || 0, maxY: R.maxY[k] || 0 } }) };
    navigator.clipboard.writeText(JSON.stringify(j, null, 2)).then(() => toast('Rules copied as JSON (save it as rules.json for the agent, the MCP server or the bot).'), () => toast('Could not copy.'));
  };
  $('#awt').onchange = e => {
    clearInterval(vAgent._t);
    if (e.target.checked) vAgent._t = setInterval(() => {
      if (!$('#apn')) return clearInterval(vAgent._t);
      planView();
      const due = R.pools.map(k => S.pools[k]).filter(P => P && agDecide(P, R).decision !== 'hold');
      if (due.length) toast(`Agent: ${due.length} pool(s) need your signature.`);
    }, 30000);
  };
  shapeBtns(); amx(); bindAmx(); planView();
}

// ---------- PnL CARDS
const ARTS = {
  fog: { name: 'Fog', bg: ['#e4e7eb', '#a9b0ba'], ink: '#16171c', dim: '#4a5361', acc: '#9a7a3e' },
  noir: { name: 'Noir', bg: ['#1b1d23', '#0c0d10'], ink: '#eef1f5', dim: '#8a909c', acc: '#c9a462' },
  stone: { name: 'Stone', bg: ['#4a5361', '#22262d'], ink: '#eef1f5', dim: '#b9bfc8', acc: '#e6c27a' },
  seam: { name: 'Gold seam', bg: ['#16171c', '#16171c'], ink: '#eef1f5', dim: '#8a909c', acc: '#c9a462', seam: true },
};

function drawCard(c, d, artKey) {
  const A = ARTS[artKey], W = 1200, H = 675, x = c.getContext('2d');
  c.width = W; c.height = H;
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, A.bg[0]); g.addColorStop(1, A.bg[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  if (artKey === 'fog') for (let i = 0; i < 160; i++) { x.globalAlpha = .25 + rnd() * .5; x.fillStyle = '#fff'; x.beginPath(); x.arc(rnd() * W, rnd() * H, .8 + rnd() * 2.2, 0, 7); x.fill() }
  if (artKey === 'stone') for (let i = 0; i < 2600; i++) { x.globalAlpha = .05 + rnd() * .12; x.fillStyle = rnd() > .5 ? '#fff' : '#000'; x.fillRect(rnd() * W, rnd() * H, 2, 2) }
  x.globalAlpha = 1;
  if (A.seam) { x.strokeStyle = A.acc; x.lineWidth = 3; x.beginPath(); let px = 760, py = 0; x.moveTo(px, py); while (py < H) { px += (rnd() - .4) * 70; py += 40 + rnd() * 50; x.lineTo(px, py) } x.stroke() }
  // bins strip: the position's range against the pool
  const bx = 640, by = 190, bw = 500, bh = 300, n = 41;
  for (let i = 0; i < n; i++) {
    const t = (i - n / 2) / (n / 4), hh = 40 + Math.exp(-t * t) * (bh - 60);
    const mine = i >= d.binA && i <= d.binB, act = i === d.binAct;
    x.fillStyle = act ? A.acc : mine ? A.ink : A.dim; x.globalAlpha = act ? 1 : mine ? .85 : .25;
    x.fillRect(bx + i * (bw / n) + 2, by + bh - hh, bw / n - 4, hh);
  }
  x.globalAlpha = 1;
  // logo + header
  const lg = drawCard.logo || (drawCard.logo = Object.assign(new Image(), { src: 'aset/brand/logo-192.png' }));
  const lx = lg.complete && lg.naturalWidth ? 60 + 62 : 60;
  if (lx > 60) { x.save(); x.beginPath(); x.arc(60 + 26, 80, 26, 0, Math.PI * 2); x.clip(); x.drawImage(lg, 60, 54, 52, 52); x.restore(); }
  x.fillStyle = A.ink; x.font = "900 34px Unbounded, sans-serif"; x.textBaseline = 'alphabetic'; x.fillText('NOIRVE', lx, 92);
  x.fillStyle = A.acc; x.font = "600 18px 'JetBrains Mono', monospace"; x.fillText(d.mode === 'SIMULATED' ? 'PnL CARD · SIMULATED, NOT ON-CHAIN' : 'PnL CARD · READ FROM THE CHAIN', 60, 128);
  x.fillStyle = A.ink; x.font = "700 46px Unbounded, sans-serif"; x.fillText(`${d.x} / ${d.y}`, 60, 220);
  x.fillStyle = A.dim; x.font = "500 20px 'JetBrains Mono', monospace"; x.fillText(`${d.shape} · bins ${d.lo}–${d.hi} · ${d.inRange ? 'IN RANGE' : 'OUT OF RANGE'}`, 60, 258);
  const pos = d.pnl >= 0;
  x.fillStyle = pos ? (A.ink === '#16171c' ? '#2f6b3a' : '#8fd19e') : (A.ink === '#16171c' ? '#a04a2a' : '#f0a08a');
  x.font = "900 86px Unbounded, sans-serif"; x.fillText(`${pos ? '+' : ''}${fmt(d.pnl, 2)}`, 60, 380);
  x.font = "700 30px Unbounded, sans-serif"; x.fillText(`${d.y}  ·  ${pos ? '+' : ''}${d.pct.toFixed(2)}%`, 60, 428);
  x.fillStyle = A.ink; x.font = "500 20px 'JetBrains Mono', monospace";
  [['Put in', d.putIn], ['Took out', d.tookOut], ['Holds now', d.holds]].forEach(([k, v], i) => { x.fillStyle = A.dim; x.fillText(k, 60, 500 + i * 34); x.fillStyle = A.ink; x.fillText(`${fmt(v, 4)} ${d.y}`, 230, 500 + i * 34) });
  x.fillStyle = A.dim; x.font = "500 15px 'JetBrains Mono', monospace";
  x.fillText(`${d.when} · ${d.mode === 'SIMULATED' ? 'sample values in a browser simulator' : d.chain} · past numbers, not advice`, 60, H - 34);
  x.textAlign = 'right'; x.fillText(d.wallet, W - 60, H - 34); x.textAlign = 'left';
}

async function pnlData(P, owner) {
  const h = holding(P), now = h.x * pOf(P, P.act) + h.y + (isLive() ? 0 : userVal(P).f);
  let putIn = 0, tookOut = 0, shape = 'mixed';
  if (isLive()) { const r = await LIVE.history(P, owner); putIn = r.putIn; tookOut = r.tookOut; shape = 'on-chain' }
  else { const mine = S.pos.filter(p => p.pool === pid(P)), hs = simHist(P); putIn = hs.in; tookOut = hs.out; shape = [...new Set(mine.map(p => p.shape))].join('+') || 'spot' }
  const lo = h.lo ?? P.act, hi = h.hi ?? P.act;
  const pnl = tookOut + now - putIn;
  const span = Math.max(hi - lo + 1, 1), mid = 20, half = Math.min(18, Math.ceil(span / 2));
  const off = Math.max(-19, Math.min(19, Math.round((P.act - (lo + hi) / 2) / Math.max(span / (2 * half), 1))));
  return { x: P.x, y: P.y, lo: fmt(pOf(P, lo)), hi: fmt(pOf(P, hi)), inRange: P.act >= lo && P.act <= hi, shape: shape.toUpperCase(),
    putIn, tookOut, holds: now, pnl, pct: putIn > 0 ? pnl / putIn * 100 : 0, binA: mid - half, binB: mid + half, binAct: mid + off,
    mode: modeName(), chain: isLive() ? (LIVE.info().cfg.chainName || 'chain ' + LIVE.info().cfg.chainId) : '', when: new Date().toISOString().slice(0, 10),
    wallet: owner ? owner.slice(0, 6) + '…' + owner.slice(-4) : 'this browser' };
}

function vPnl() {
  let art = 'noir', sel = null, owner = isLive() ? LIVE.info().user : null;
  const has = () => Object.values(S.pools).filter(P => holding(P).ids.length);
  V.innerHTML = `<div class="ph"><div><div class="k">// PnL CARDS · ${modeName()}</div><h1>PnL cards</h1><p>Pick a position, pick the art, share it. ${isLive() ? 'Every number is read from the chain: what went in, what came out and what your bins hold now.' : 'In the simulator the numbers are your simulated positions, and the card says so.'}</p></div></div>
<div class="pg"><div class="panel" style="padding:18px">
${isLive() ? `<label class="l" style="margin-top:0">1 · Wallet <small>(reading needs no signature)</small></label><div class="two"><div class="inp"><input id="pw" placeholder="0x… any wallet" value="${owner && owner !== '0x0000000000000000000000000000000000000000' ? owner : ''}"></div><button class="btn ghost" id="pws">Show</button></div>` : ''}
<label class="l"${isLive() ? '' : ' style="margin-top:0"'}>${isLive() ? '2' : '1'} · Position</label><div id="pps" class="plist"></div>
<label class="l">${isLive() ? '3' : '2'} · Art</label><div class="arts">${Object.entries(ARTS).map(([k, a]) => `<button data-a="${k}" style="background:linear-gradient(135deg,${a.bg[0]},${a.bg[1]});color:${a.ink}">${a.name}</button>`).join('')}</div>
<p class="small">How it is counted: <b>put in</b> is every deposit, valued at the pool price of its own moment; <b>took out</b> is every removal, valued the same way; <b>holds now</b> is what your bins hold at today's price. PnL = took out + holds now − put in, in the quote token. Gas is not counted. Shares sent between wallets are not followed.</p></div>
<div class="panel" style="padding:18px"><canvas id="pc" style="width:100%;aspect-ratio:16/9;display:block;background:#16171c"></canvas>
<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn" id="pdl">Download PNG</button><button class="btn ghost" id="px">Post on X</button><button class="btn ghost" id="pcp">Copy text</button></div>
<p class="small">X does not let a page attach an image for you: download the card first, then add it to the post. A card shows past numbers of one position. It is not advice.</p></div></div>`;
  const list = () => {
    const ps = has();
    $('#pps').innerHTML = ps.length ? ps.map(P => `<label class="prow"><input type="radio" name="pp" value="${pid(P)}"${sel === pid(P) ? ' checked' : ''}> <b>${P.x}/${P.y}</b> <small>bin step ${P.bs}</small></label>`).join('')
      : `<div class="small" style="margin:0">${isLive() ? 'No NOIRVE position found for this wallet.' : 'No simulated position yet. <a href="#/pools">Open a pool</a> and add liquidity first.'}</div>`;
    $$('#pps input').forEach(i => i.onchange = () => { sel = i.value; draw() });
    if (!sel && ps.length) { sel = pid(ps[0]); $('#pps input').checked = true }
  };
  let last = null;
  const draw = async () => {
    $$('.arts button').forEach(b => b.classList.toggle('on', b.dataset.a === art));
    const c = $('#pc'); if (!sel || !S.pools[sel]) { c.getContext('2d').clearRect(0, 0, c.width, c.height); last = null; return }
    const busy = c.getContext('2d'); c.width = 1200; c.height = 675; busy.fillStyle = '#16171c'; busy.fillRect(0, 0, 1200, 675);
    busy.fillStyle = '#8a909c'; busy.font = "500 26px 'JetBrains Mono', monospace"; busy.textAlign = 'center'; busy.fillText('Reading the position history from the chain…', 600, 345); busy.textAlign = 'left';
    const mine = sel;
    try {
      const d = await Promise.race([pnlData(S.pools[sel], owner), new Promise((_, no) => setTimeout(() => no(new Error('the RPC took too long, try again')), 45000))]);
      if (mine !== sel) return; // the user picked another position meanwhile
      last = d; drawCard(c, last, art);
    } catch (e) { console.warn(e); last = null; busy.fillStyle = '#16171c'; busy.fillRect(0, 0, 1200, 675); busy.fillStyle = '#f0a08a'; busy.textAlign = 'center'; busy.fillText('Could not read the history.', 600, 330); busy.fillStyle = '#8a909c'; busy.font = "500 20px 'JetBrains Mono', monospace"; busy.fillText((e.message || String(e)).slice(0, 80), 600, 372); busy.textAlign = 'left'; toast('Could not read the history: ' + (e.message || e).toString().slice(0, 90)) }
  };
  $$('.arts button').forEach(b => b.onclick = () => { art = b.dataset.a; draw() });
  $('#pdl').onclick = () => { if (!last) return toast('Pick a position first.'); const a = document.createElement('a'); a.download = `noirve-pnl-${sel}.png`; a.href = $('#pc').toDataURL('image/png'); a.click() };
  const text = () => last ? `My ${last.x}/${last.y} position on NOIRVE: ${last.pnl >= 0 ? '+' : ''}${fmt(last.pnl, 2)} ${last.y} (${last.pct.toFixed(2)}%)${last.mode === 'SIMULATED' ? ' [simulator]' : ''}. Liquidity, bin by bin.` : '';
  $('#px').onclick = () => { if (!last) return toast('Pick a position first.'); open('https://x.com/intent/post?text=' + encodeURIComponent(text()), '_blank', 'noopener') };
  $('#pcp').onclick = () => { if (!last) return toast('Pick a position first.'); navigator.clipboard.writeText(text()).then(() => toast('Copied.')) };
  if (isLive()) $('#pws').onclick = async () => {
    const a = $('#pw').value.trim(); if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return toast('Paste a wallet address (0x…).');
    toast('Reading positions…'); await LIVE.loadFor(a); owner = a; sel = null; list(); draw();
  };
  list(); (document.fonts ? document.fonts.ready : Promise.resolve()).then(draw);
}

// ---------- CONTRACTS
const C_ROLE = {
  factory: 'Creates pools and holds the bin-step presets and the 5% protocol share. One pool per token pair and bin step.',
  router: 'What your wallet talks to: add and remove liquidity, swap, create pools. Approvals go to this address.',
  quoter: 'Read-only. Finds the best route and quotes a swap before you send it.',
  vault: 'Receives the 5% protocol share and puts it back into the pools as liquidity. Pays nobody; tokens leave only after a public 7-day wait.',
  stockVault: 'Keeps the stock tokens that $NOIR pool fees bring in. Pays nobody; tokens leave only after a public 30-day wait.',
  lens: 'Read-only. NOIRVE\'s own helper: lists pools, bins around the price and a wallet\'s position in one call.',
};
function vContracts() {
  const live = isLive(), cfg = live ? LIVE.info().cfg : null;
  const ex = (a) => cfg && cfg.explorer ? `<a href="${cfg.explorer.replace(/\/$/, '')}/address/${a}" target="_blank" rel="noopener">explorer ↗</a>` : '';
  const row = (name, role, addr) => `<tr><td><b>${name}</b><small>${esc(role)}</small></td><td>${addr ? `<code class="ca">${addr}</code> <button class="pill" data-cp="${addr}">copy</button> ${ex(addr)}` : '<span class="tag">IN DEVELOPMENT</span>'}</td></tr>`;
  const core = ['factory', 'router', 'quoter', 'lens', 'vault', 'stockVault'].map(k => row(k === 'stockVault' ? 'Stock Vault' : k[0].toUpperCase() + k.slice(1), C_ROLE[k], cfg && cfg.contracts[k]));
  const toks = cfg ? cfg.tokens.map(t => row(t.symbol, `${t.name} · ${t.decimals} decimals${cfg.chainId === 31337 ? ' · local dev token, no value' : ''}`, t.address)) : [];
  V.innerHTML = `<div class="ph"><div><div class="k">// CONTRACTS · ${modeName()}</div><h1>Contracts</h1><p>Every NOIRVE contract and what it does. Before you approve anything in your wallet, check that the address it shows is on this list.</p></div></div>
<div class="panel"><table class="ct"><thead><tr><th>CONTRACT</th><th>ADDRESS</th></tr></thead><tbody>${core.join('')}
${row('Pairs (pools)', 'One contract per pool, made by the factory. Holds the bins and your liquidity shares (LB tokens).', null).replace('<span class="tag">IN DEVELOPMENT</span>', live ? '<span class="small" style="margin:0">listed on each pool page</span>' : '<span class="tag">IN DEVELOPMENT</span>')}
${row('$NOIR', 'Plain ERC-20: fixed supply minted once, no owner, no mint, no transfer tax. The address is posted on X first, then here.', null)}
${toks.join('')}</tbody></table></div>
<div class="pg" style="margin-top:14px"><div class="panel" style="padding:18px"><div class="k" style="color:var(--ink)">NETWORK</div>
${[['Network', cfg ? (cfg.chainName || 'chain') + ' · id ' + cfg.chainId : 'Robinhood Chain · id 4663 (testnet 46630)'], ['Gas', 'ETH'], ['Quote assets', 'USDG and ETH (as WETH)'], ['Based on', 'Liquidity Book v2.2 by LFJ, MIT licence'], ['Status', 'BETA, testnet only'], ['Audit', 'Not audited yet'], ['Source', 'Open source; repo link posted at launch']].map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
<div class="panel" style="padding:18px"><div class="k" style="color:var(--ink)">HOW TO CHECK AN ADDRESS</div><ol class="small" style="padding-left:18px">
<li>Compare the address in your wallet's approve screen with this page, character by character at the start and the end.</li>
<li>NOIRVE posts every address on X before it is used. A token with the same name at another address is not NOIRVE.</li>
<li>Approve only the <b>Router</b>, and only for the token you are about to use.</li>
<li>Nobody from NOIRVE will ever ask for your seed phrase or private key.</li></ol></div></div>`;
  $$('[data-cp]').forEach(b => b.onclick = () => navigator.clipboard.writeText(b.dataset.cp).then(() => toast('Address copied.')));
}

// ---------- styles for the pages above
document.head.insertAdjacentHTML('beforeend', `<style>
.risk{margin-top:14px;border:1px solid var(--line);background:rgba(255,255,255,.4);padding:10px 12px;font-size:11px;line-height:1.65}
.risk summary{cursor:pointer;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:10.5px;color:var(--gold)}
.risk ul{margin:8px 0 0 16px}.risk li{margin:4px 0;color:var(--dim)}.risk li b{color:var(--ink)}
.loop{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.loop .panel{padding:14px}.loop small{color:var(--gold);font-size:10px}
.loop b{display:block;font:700 15px 'Unbounded',sans-serif;margin:6px 0 4px}.loop span{color:var(--dim);font-size:11px;line-height:1.5}
.plist{max-height:220px;overflow:auto;border:1px solid var(--line);background:rgba(255,255,255,.4)}
.prow{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px dashed var(--line);cursor:pointer;font-size:12px}.prow small{color:var(--dim);margin-left:auto}
.ad{border:1px solid var(--line);background:rgba(255,255,255,.45);padding:12px;margin-bottom:10px}.ad ol{margin:8px 0 0 18px;font-size:11px;line-height:1.7}
.code{background:var(--ink);color:#eef1f5;padding:10px 12px;font-size:11.5px;overflow:auto;margin:8px 0}
.arts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.arts button{height:54px;border:1px solid var(--line);font:700 11px 'JetBrains Mono',monospace;cursor:pointer}.arts button.on{outline:2px solid var(--ink);outline-offset:2px}
.ct td{white-space:normal;text-align:left;vertical-align:top}.ct td small{max-width:420px}.ca{font-size:11px;word-break:break-all}
@media(max-width:900px){.loop{grid-template-columns:repeat(2,1fr)}}
</style>`);

// preload the logo so the first PnL card already has it
drawCard.logo = Object.assign(new Image(), { src: 'aset/brand/logo-192.png', onload: () => { if (location.hash.includes('pnl')) window.dispatchEvent(new HashChangeEvent('hashchange')); } });
