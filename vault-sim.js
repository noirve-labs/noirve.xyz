// NOIRVE app · two extra pages: Simulator (backtest on real stock-token prices) and Vault.
// Loaded before the main script; the functions run only after it has defined S, V, $, pOf, shapeW, etc.
// Nothing here touches a wallet or sends a transaction.

// ====================================================================== SIMULATOR
// Engine. Our own liquidity only, against a price path taken from real hourly candles.
// A bin is traded only when a trader would profit after paying the fee, so quiet hours earn nothing.
// Swaps that go back and forth inside an hour are not in the data: real fees can be higher or lower.
const SIM = {
  // o: {step (bps), fee (fraction), range (fraction), shape, dep, recenter}
  bins: (o) => Math.min(50, Math.max(1, Math.round(Math.log(1 + o.range) / Math.log(1 + o.step / 1e4)))),
  place(val, p0, n, o) { // half stock above the price, half USDG below, spread by shape
    const W = d => shapeW(o.shape, d, n); let wx = W(0) / 2, wy = W(0) / 2;
    for (let d = 1; d <= n; d++) { wx += W(d); wy += W(-d) }
    const x = [], y = [], ax = val / 2 / p0, ay = val / 2;
    for (let d = -n; d <= n; d++) { x.push(d > 0 ? ax * W(d) / wx : d === 0 ? ax * W(0) / 2 / wx : 0); y.push(d < 0 ? ay * W(d) / wy : d === 0 ? ay * W(0) / 2 / wy : 0) }
    return { p0, n, x, y, ls: Math.log(1 + o.step / 1e4) };
  },
  val: (s, p) => s.x.reduce((a, v) => a + v, 0) * p + s.y.reduce((a, v) => a + v, 0),
  run(c, o) {
    const n = SIM.bins(o), keep = .95 * o.fee; // LPs keep 95% of the fee
    let s = SIM.place(o.dep, c[0][1], n, o), fees = 0, crossed = 0, moves = 0, cost = 0, inR = 0, volume = 0;
    const hx = o.dep / 2 / c[0][1], hy = o.dep / 2, out = [], bands = [{ i: 0, lo: s.p0 * Math.exp(-n * s.ls), hi: s.p0 * Math.exp(n * s.ls) }];
    const step = p => {
      const up = Math.min(n, Math.floor(Math.log(p * (1 - o.fee) / s.p0) / s.ls + 1e-9));  // bins a buyer empties
      const dn = Math.max(-n, Math.ceil(Math.log(p / (1 - o.fee) / s.p0) / s.ls - 1e-9));  // bins a seller fills
      for (let d = -n; d <= up; d++) { const k = d + n; if (s.x[k] > 0) { const v = s.x[k] * s.p0 * Math.exp(d * s.ls); s.y[k] += v; s.x[k] = 0; fees += v * keep; volume += v; crossed++ } }
      for (let d = n; d >= dn; d--) { const k = d + n; if (s.y[k] > 0) { const v = s.y[k]; s.x[k] += v / (s.p0 * Math.exp(d * s.ls)); s.y[k] = 0; fees += v * keep; volume += v; crossed++ } }
    };
    c.forEach((k, i) => {
      const [, O, H, L, C] = k; (C >= O ? [O, L, H, C] : [O, H, L, C]).forEach(step);
      let b = bands[bands.length - 1]; const inside = C >= b.lo && C <= b.hi; if (inside) inR++;
      if (!inside && o.recenter && i < c.length - 1) { // take it out, swap back to half and half, place it again
        const v = SIM.val(s, C), x = s.x.reduce((a, q) => a + q, 0) * C, f = Math.abs(x - v / 2) * o.fee;
        cost += f; s = SIM.place(v - f, C, n, o); moves++;
        bands.push({ i, lo: C * Math.exp(-n * s.ls), hi: C * Math.exp(n * s.ls) });
      }
      out.push({ t: k[0], p: C, v: SIM.val(s, C) + fees, h: hx * C + hy });
    });
    const e = out[out.length - 1];
    return { out, bands, n, fees, crossed, moves, cost, volume, inR: inR / c.length, end: e.v, hold: e.h, dep: o.dep, price: e.p / c[0][1] - 1 };
  },
};

const simData = () => simData._p || (simData._p = fetch('aset/data/harga-saham.json?v=2').then(r => { if (!r.ok) throw 0; return r.json() }).catch(() => { simData._p = null; return null }));
// Newest candles straight from GeckoTerminal, at most once per token every 10 minutes. The saved file stays the fallback.
async function simLive(D, sym) {
  const S0 = D.series[sym]; if (S0.at && Date.now() - S0.at < 6e5) return; if (S0.tried && Date.now() - S0.tried < 6e4) return; S0.tried = Date.now();
  try {
    const r = await fetch(`https://api.geckoterminal.com/api/v2/networks/robinhood/pools/${S0.pool}/ohlcv/hour?aggregate=1&limit=1000&currency=usd&token=base`, { signal: AbortSignal.timeout(9000), credentials: 'omit' });
    if (!r.ok) return;
    const c = (await r.json()).data.attributes.ohlcv_list.map(k => k.map(Number)).filter(k => k.length === 6 && k.every(Number.isFinite) && k[3] > 0 && k[2] >= k[3]).sort((a, b) => a[0] - b[0]);
    const old = S0.c, last = old[old.length - 1]; if (c.length < 24 || c[c.length - 1][0] < last[0]) return;
    S0.c = c[0][0] <= last[0] + 3600 ? old.filter(k => k[0] < c[0][0]).concat(c) : c; // no hole between the two
    S0.at = Date.now();
  } catch (e) { /* offline or rate limited: saved prices stay */ }
}
const i18 = el => el && window.NV && NV.sweep && NV.sweep(el);
const sgn = (n, d = 2) => (n >= 0 ? '+' : '−') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n, d = 2) => (n >= 0 ? '+' : '−') + Math.abs(n * 100).toFixed(d) + '%';
const rnd = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const utc = t => new Date(t * 1e3).toISOString().slice(0, 10);

async function vSim() {
  V.innerHTML = `<div class="ph"><div><div class="k">// SIMULATOR · REAL PAST PRICES</div><h1>Try it on the past</h1><p>Pick a stock token, a shape and a range, and see what that position would have done on real Robinhood Chain prices. No wallet, no money.</p></div></div><div class="panel empty" id="simw">Loading prices…</div>`;
  const D = await simData(); const w = $('#simw'); if (!w) return;
  if (!D) { w.textContent = 'The prices did not load. Check your connection and open this page again.'; return }
  const syms = Object.keys(D.series), o = Object.assign({ sym: syms[0], days: 30, step: 20, range: .05, shape: 'spot', dep: 1000, recenter: false }, vSim._o); vSim._o = o;
  if (!D.series[o.sym]) o.sym = syms[0];
  w.outerHTML = `<div class="pg simpg"><div style="min-width:0"><div class="panel chart"><div class="simtop"><b id="s_t"></b><span id="s_d"></span></div><canvas id="s_c" style="height:270px" role="img"></canvas>
<div class="simleg"><span><i style="background:#16171c"></i>price</span><span><i style="background:rgba(154,122,62,.3)"></i>your range</span><span id="s_l" style="margin-left:auto"></span></div></div>
<div class="panel chart" style="margin-top:12px"><div class="simtop"><b>Value of the position</b><span id="s_tip"></span></div><canvas id="s_v" style="height:170px" role="img"></canvas>
<div class="simleg"><span><i style="background:#9a7a3e"></i>in the pool, with fees</span><span><i style="background:#8a909c"></i>just holding the same tokens</span></div></div></div>
<div class="panel side"><div class="bd">
<label class="l" style="margin-top:0">Stock token</label><div class="chips" id="s_s">${syms.map(s => `<button data-v="${s}">${s}</button>`).join('')}</div>
<label class="l">Period</label><div class="seg g4" id="s_p">${[7, 14, 30, 99].map(d => `<button data-v="${d}">${d === 99 ? 'All' : d + ' days'}</button>`).join('')}</div>
<label class="l">Shape</label><div class="seg g3" id="s_h"><button data-v="spot">Spot</button><button data-v="curve">Curve</button><button data-v="bidask">Bid-Ask</button></div>
<label class="l" for="s_r">Range · <span id="s_rn"></span></label><input class="rng" type="range" id="s_r" min="1" max="30" step="1">
<div class="two"><div><label class="l" for="s_b">Bin step</label><div class="inp"><select id="s_b">${[5, 10, 20, 25, 50, 100].map(b => `<option value="${b}">${(b / 100).toFixed(2)}% · fee ${BS[b]}%</option>`).join('')}</select></div></div>
<div><label class="l" for="s_a">Deposit</label><div class="inp"><span class="u">$</span><input id="s_a" type="number" min="10" step="10"></div></div></div>
<label class="simck"><input type="checkbox" id="s_m"> Move the range when the price leaves it</label>
</div></div></div>
<div class="panel" style="margin-top:14px;padding:18px" id="s_o"></div>
<div class="panel" style="margin-top:14px"><table><thead><tr><th>SAME RANGE, EACH SHAPE</th><th>FEES</th><th class="hide-m">IN RANGE</th><th>RESULT</th><th>VS HOLDING</th></tr></thead><tbody id="s_k"></tbody></table></div>
<details class="risk" style="margin-top:14px"><summary>How this is worked out</summary><ul>
<li><b>Prices are real.</b> Hourly candles from <span id="s_src"></span>, a live pool on Robinhood Chain. Source: GeckoTerminal.</li>
<li><b>The position is not.</b> NOIRVE has no mainnet pools. This is what the bin maths gives for that price path. It assumes traders keep the pool in line with the market; a pool nobody trades earns nothing.</li>
<li><b>Fees.</b> The base fee of the bin step, 95% to you. The variable fee is left out. Trades inside an hour that end where they started are not in the data, so they earn nothing here.</li>
<li><b>Half and half.</b> The deposit starts as half stock token, half USDG. Moving the range pays the pool fee on the part that has to be swapped. Gas is not counted.</li>
<li><b>The past is not a forecast.</b> A setup that did well here can lose money next week.</li></ul></details>`;
  $$('#s_s button,#s_p button,#s_h button').forEach(b => b.onclick = () => { const k = { s_s: 'sym', s_p: 'days', s_h: 'shape' }[b.parentElement.id]; o[k] = k === 'days' ? +b.dataset.v : b.dataset.v; draw() });
  $('#s_r').value = o.range * 100; $('#s_b').value = o.step; $('#s_a').value = o.dep; $('#s_m').checked = o.recenter;
  $('#s_r').oninput = e => { o.range = e.target.value / 100; draw() }; $('#s_b').onchange = e => { o.step = +e.target.value; draw() };
  $('#s_a').oninput = e => { const v = +e.target.value; if (v > 0 && v <= 1e9) { o.dep = v; draw() } }; $('#s_m').onchange = e => { o.recenter = e.target.checked; draw() };
  let R, hov = -1;
  const ctx = cv => { const pr = Math.min(devicePixelRatio, 2), W = cv.clientWidth, H = cv.clientHeight; cv.width = W * pr; cv.height = H * pr; const x = cv.getContext('2d'); x.setTransform(pr, 0, 0, pr, 0, 0); x.font = "10px 'JetBrains Mono',monospace"; return [x, W, H] };
  const axes = (x, W, H, lo, hi, f) => { const T = 10, B = H - 22, y = v => B - (v - lo) / (hi - lo) * (B - T); x.strokeStyle = 'rgba(22,23,28,.09)'; x.fillStyle = '#646976'; x.textAlign = 'left'; for (let i = 0; i <= 3; i++) { const v = lo + (hi - lo) * i / 3; x.beginPath(); x.moveTo(0, y(v)); x.lineTo(W - 58, y(v)); x.stroke(); x.fillText(f(v), W - 52, y(v) + 3) } const N = R.out.length; [0, .5, 1].forEach((q, i) => { x.textAlign = ['left', 'center', 'right'][i]; x.fillText(utc(R.out[Math.round((N - 1) * q)].t).slice(5), q * (W - 58), H - 5) }); return y };
  const line = (x, W, y, k, col, w) => { const N = R.out.length; x.strokeStyle = col; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath(); R.out.forEach((q, i) => { const px = i / (N - 1) * (W - 58); i ? x.lineTo(px, y(q[k])) : x.moveTo(px, y(q[k])) }); x.stroke() };
  const cross = (x, W, H) => { if (hov < 0) return; const px = hov / (R.out.length - 1) * (W - 58); x.strokeStyle = 'rgba(22,23,28,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, 6); x.lineTo(px, H - 22); x.stroke() };
  function paint() {
    if (!$('#s_c')) return; const N = R.out.length;
    { const [x, W, H] = ctx($('#s_c')); const ps = R.out.map(q => q.p); let lo = Math.min(...ps), hi = Math.max(...ps); const m = (hi - lo) * .12; lo -= m; hi += m; const y = axes(x, W, H, lo, hi, v => rnd(v, v > 200 ? 0 : 1));
      x.save(); x.beginPath(); x.rect(0, 10, W - 58, H - 32); x.clip();
      R.bands.forEach((b, i) => { const a = b.i / (N - 1) * (W - 58), z = (R.bands[i + 1] ? R.bands[i + 1].i : N - 1) / (N - 1) * (W - 58); x.fillStyle = 'rgba(154,122,62,.17)'; x.fillRect(a, y(b.hi), z - a, y(b.lo) - y(b.hi)); x.strokeStyle = 'rgba(154,122,62,.75)'; x.lineWidth = 1; [b.hi, b.lo].forEach(v => { x.beginPath(); x.moveTo(a, y(v)); x.lineTo(z, y(v)); x.stroke() }) });
      line(x, W, y, 'p', '#16171c', 1.6); x.restore(); cross(x, W, H) }
    { const [x, W, H] = ctx($('#s_v')); const all = R.out.flatMap(q => [q.v, q.h]); let lo = Math.min(...all), hi = Math.max(...all); const m = (hi - lo) * .08 || 1; const y = axes(x, W, H, lo - m, hi + m, v => '$' + rnd(v, 0)); line(x, W, y, 'h', '#8a909c', 1.6); line(x, W, y, 'v', '#9a7a3e', 2); cross(x, W, H) }
    const q = R.out[hov < 0 ? N - 1 : hov]; $('#s_tip').textContent = `${new Date(q.t * 1e3).toISOString().slice(0, 16).replace('T', ' ')} UTC · pool $${rnd(q.v, 2)} · hold $${rnd(q.h, 2)}`; $('#s_d').textContent = '$' + rnd(q.p, 2); i18($('#s_tip'));
  }
  function draw() {
    const S0 = D.series[o.sym], end = S0.c[S0.c.length - 1][0], c = o.days === 99 ? S0.c : S0.c.filter(k => k[0] > end - o.days * 86400), q = Object.assign({}, o, { fee: BS[o.step] / 100 });
    R = SIM.run(c, q); hov = -1;
    $$('#s_s button').forEach(b => b.classList.toggle('on', b.dataset.v === o.sym)); $$('#s_p button').forEach(b => b.classList.toggle('on', +b.dataset.v === o.days)); $$('#s_h button').forEach(b => b.classList.toggle('on', b.dataset.v === o.shape));
    const real = Math.pow(1 + o.step / 1e4, R.n) - 1;
    $('#s_rn').textContent = `±${(real * 100).toFixed(1)}% · ${2 * R.n + 1} bins` + (R.n === 50 && o.range - real > .005 ? ' (most this bin step allows)' : '');
    $('#s_t').textContent = `${o.sym} / USDG · ${utc(c[0][0])} to ${utc(end)}`;
    $('#s_src').innerHTML = `<a href="https://www.geckoterminal.com/robinhood/pools/${S0.pool}" target="_blank" rel="noopener">${esc(S0.name)}</a>`;
    const net = R.end - R.dep, vs = R.end - R.hold, price = net - R.fees;
    $('#s_o').innerHTML = `<div class="simsay">${[['Put in:', '$' + rnd(o.dep, 2)], ['In the pool, with fees:', '$' + rnd(R.end, 2)], ['Just holding the same tokens:', '$' + rnd(R.hold, 2)], ['Pool compared with holding:', sgn(vs), vs >= 0 ? '#3d6b3d' : '#a04a2a']].map(([k, b, c]) => `<div><span>${k}</span> <b${c ? ` style="color:${c}"` : ''}>${b}</b></div>`).join('')}</div>
<div class="mini">${[['FEES EARNED', '$' + rnd(R.fees, 2), `${R.crossed} bin fills`], ['PRICE AND MIX', sgn(price), R.cost > 0 ? `includes $${rnd(R.cost, 2)} to move` : 'what the price did to it'], ['TIME IN RANGE', (R.inR * 100).toFixed(0) + '%', o.recenter ? `${R.moves} moves` : 'outside it earns nothing'], [o.sym + ' PRICE', pct(R.price), 'over the period']].map(([k, b, s]) => `<div><div class="k">${k}</div><b>${b}</b><small>${s}</small></div>`).join('')}</div>`;
    $('#s_k').innerHTML = [['spot', 'Spot'], ['curve', 'Curve'], ['bidask', 'Bid-Ask']].map(([k, n]) => { const r = k === o.shape ? R : SIM.run(c, Object.assign({}, q, { shape: k })); return `<tr class="row${k === o.shape ? ' cur' : ''}" data-k="${k}"><td><b>${n}</b></td><td>$${rnd(r.fees, 2)}</td><td class="hide-m">${(r.inR * 100).toFixed(0)}%</td><td>${pct(r.end / r.dep - 1)}</td><td>${sgn(r.end - r.hold)}</td></tr>` }).join('');
    $$('#s_k tr').forEach(t => t.onclick = () => { o.shape = t.dataset.k; draw() });
    const say = () => { const l = $('#s_l'); if (l) { l.textContent = S0.at ? `Live prices, loaded ${new Date(S0.at).toISOString().slice(11, 16)} UTC` : S0.busy ? 'Loading live prices…' : `Saved prices, up to ${utc(S0.c[S0.c.length - 1][0])} UTC`; i18(l) } };
    paint(); say(); i18(V);
    if (!S0.busy && !(S0.at && Date.now() - S0.at < 6e5) && !(S0.tried && Date.now() - S0.tried < 6e4)) {
      S0.busy = 1; say(); const was = S0.at;
      simLive(D, o.sym).then(() => { S0.busy = 0; if (!$('#s_l') || D.series[o.sym] !== S0) return; S0.at !== was ? draw() : say() });
    }
  }
  ['#s_c', '#s_v'].forEach(i => { const cv = $(i); cv.style.touchAction = 'pan-y'; cv.onpointermove = e => { const r = cv.getBoundingClientRect(); hov = Math.max(0, Math.min(R.out.length - 1, Math.round((e.clientX - r.left) / (r.width - 58) * (R.out.length - 1)))); paint() }; cv.onpointerleave = () => { hov = -1; paint() } });
  if (!vSim._rs) { vSim._rs = 1; addEventListener('resize', () => vSim._paint && vSim._paint()) } vSim._paint = paint;
  draw();
}

// ====================================================================== VAULT
// In the simulator the vault is real bookkeeping: 5% of each sample swap's fee is taken out of the
// pool (P.vx, P.vy) and "put back" adds it to the bins either side of the price, owned by the vault (b.vs).
addEventListener('DOMContentLoaded', () => {
  if (typeof swap !== 'function') return;
  const o0 = swap;
  swap = function (P, amt, xToY, dry) {
    const p = pOf(P, P.act), r = o0(P, amt, xToY, dry);
    if (!dry && !window.LIVE && r.fees > 0) { // the fee sits in the token that was paid in
      const b = P.bins[P.act], k = xToY ? 'x' : 'y', want = r.fees * .05 / (xToY ? p : 1), got = Math.min(want, b ? b[k] * .5 : 0);
      if (got > 0) { b[k] -= got; P['v' + k] = (P['v' + k] || 0) + got; save() }
    }
    return r;
  };
});
const vaultWait = P => toUsd((P.vx || 0) * pOf(P, P.act) + (P.vy || 0), P);
const vaultIn = P => toUsd(Object.entries(P.bins).reduce((a, [id, b]) => a + (b.vs > 0 && b.S > 0 ? binVal(b, +id, P) * b.vs / b.S : 0), 0), P);
function vaultPut(P, w = 5) {
  const x = P.vx || 0, y = P.vy || 0; if (x + y <= 0) return 0; let v = 0;
  for (let d = 1; d <= w; d++) [[P.act + d, x / w, 0], [P.act - d, 0, y / w]].forEach(([id, dx, dy]) => {
    if (dx + dy <= 0) return; const b = P.bins[id] || (P.bins[id] = { x: 0, y: 0, S: 0, u: 0, uf: 0 }), add = dx * pOf(P, id) + dy, bv = binVal(b, id, P), sh = b.S > 0 && bv > 0 ? add / bv * b.S : add;
    b.x += dx; b.y += dy; b.S += sh; b.vs = (b.vs || 0) + sh; v += add;
  });
  P.vx = P.vy = 0; save(); return toUsd(v, P);
}

function vVault() {
  const live = !!window.LIVE, cfg = live && LIVE.info ? LIVE.info().cfg : null, va = cfg && cfg.contracts.vault, sv = cfg && cfg.contracts.stockVault && cfg.noir;
  V.innerHTML = `<div class="ph"><div><div class="k">// VAULT · IN DEVELOPMENT</div><h1>Every trade leaves something behind</h1><p>NOIRVE keeps 5% of each swap fee. The Vault is built to put that share back into the same pools as liquidity, so the pools get deeper as people trade.</p></div><span class="tag g" style="white-space:nowrap">TESTNET ONLY · NOT AUDITED</span></div>
<div class="vflow">${[['A swap pays a fee', '95% goes to the people providing liquidity. 5% goes to the Vault.'], ['The Vault collects it', 'It arrives as the two tokens of that pool: the stock token and USDG or ETH.'], ['It goes back as liquidity', 'Stock tokens into the bins above the price, the other token into the bins below. Nothing is bought or sold.'], ['The pool gets deeper', 'Bigger trades fit with less price impact, and the Vault’s bins earn fees too.']].map(([h, d], i) => `<div class="panel"><i>${i + 1}</i><b>${h}</b><p>${d}</p></div>`).join('')}</div>
${va ? `<div class="panel" style="margin-top:14px;padding:18px"><div class="kv"><span>CONTRACT</span><b><a href="${cfg.explorer}/address/${va}" target="_blank" rel="noopener"><code class="ca">${va}</code></a></b></div><div id="vl"></div></div>` : live ? `<div class="panel fnote" style="margin-top:14px"><span>The Vault contract is not on this network yet.</span> <a href="app.html?chain=sim#/vault">Try the loop in the simulator</a></div>` : `<div class="panel" style="margin-top:14px;padding:18px" id="vt"></div>`}
<div class="panel" style="margin-top:14px;padding:18px"><div class="k" style="color:var(--ink)">THE STOCK VAULT</div><p style="max-width:760px;line-height:1.7;margin:10px 0 16px">The $NOIR pool trades against a stock token instead of dollars. So its fees arrive as two things: stock tokens and $NOIR.</p>
<div class="vflow v3">${[['Stock tokens are kept', 'They go into the Stock Vault and stay there. Anyone can read the balance on chain.'], ['$NOIR is burned', 'It goes to an address nobody can use, so it can never be sold again.'], ['Nothing is bought', 'The fees already arrive as those two tokens. A quarter of each swap fee in this pool goes into this loop.']].map(([h, d]) => `<div class="panel"><b>${h}</b><p>${d}</p></div>`).join('')}</div>
<div id="sv" style="margin-top:14px">${sv ? '…' : '<a class="btn" style="display:inline-block" href="app.html?chain=testnet#/vault">See it on testnet</a>'}</div>
<p class="small">Planned for $NOIR, which has not launched. What runs today is on testnet, with tokens that have no value. The first trades were test trades by NOIRVE.</p><p class="small">Holding $NOIR gives no right to the Stock Vault, and burning tokens does not mean a price goes up. The owner can take stock tokens out after a public 30-day wait on chain. Not audited.</p></div>
<div class="pg" style="margin-top:14px"><div class="panel" style="padding:18px"><div class="k" style="color:var(--ink)">HOW MUCH WOULD THAT BE?</div>
<label class="l" for="c_v">Trading volume per day · <span id="c_vn"></span></label><input class="rng" type="range" id="c_v" min="3" max="8" step="0.1" value="5">
<label class="l" for="c_f">Average swap fee · <span id="c_fn"></span></label><input class="rng" type="range" id="c_f" min="0.02" max="1" step="0.02" value="0.2">
<label class="l" for="c_d">Days · <span id="c_dn"></span></label><input class="rng" type="range" id="c_d" min="1" max="365" value="90">
<label class="l" for="c_p">Then the stock prices move · <span id="c_pn"></span></label><input class="rng" type="range" id="c_p" min="-60" max="60" value="0">
<div id="c_o" style="margin-top:14px"></div><p class="small">Arithmetic, not a forecast. You choose every number. NOIRVE has no mainnet volume today. It assumes half the Vault is stock tokens, and leaves out fees the Vault earns and losses from the mix changing.</p></div>
<div class="panel" style="padding:18px"><div class="k" style="color:var(--ink)">THE RULES IN THE CONTRACT</div><table class="vr"><tr><th>Swap tokens</th><td>Never. There is no swap function.</td></tr><tr><th>Pay holders</th><td>No. There is no claim. Holding $NOIR gives no right to the Vault.</td></tr><tr><th>Collect fees</th><td>Anyone can call it. The fees can only go to the Vault.</td></tr><tr><th>Place or move</th><td>Only the keeper or the owner. Placing also needs the price to be close to its own 10-minute average.</td></tr><tr><th>Take tokens out</th><td>Only the owner, after a public 7-day wait on chain.</td></tr></table>
<p class="small">The Vault can lose value. Stock tokens can fall, and a pool position can end up worth less than the tokens put in. The owner is trusted to run it: until that is a multisig, one key controls it.</p></div></div>`;
  if (va) (async () => { // read straight from the chain: fees still in each pool, and what the Vault has placed
    const E = window.ethers, pr = new E.JsonRpcProvider(cfg.rpc, undefined, { staticNetwork: true }), lens = new E.Contract(cfg.contracts.lens, ['function findPosition(address,address,uint24) view returns (tuple(uint24 id,uint256 shares,uint256 amountX,uint256 amountY)[] position,uint256 totalX,uint256 totalY)'], pr);
    const rows = await Promise.all(Object.values(S.pools).filter(P => P.pair && !(sv && P.pair.toLowerCase() === cfg.noir.pair.toLowerCase())).map(async P => {
      const f = await new E.Contract(P.pair, ['function getProtocolFees() view returns (uint128,uint128)'], pr).getProtocolFees(), q = await lens.findPosition(P.pair, va, 60);
      const v = (x, y) => toUsd(Number(E.formatUnits(x, P.tokenX.decimals)) * pOf(P, P.act) + Number(E.formatUnits(y, P.tokenY.decimals)), P); return [P, v(f[0], f[1]), v(q.totalX, q.totalY)];
    }));
    const el = $('#vl'); if (!el) return; el.innerHTML = `<table style="margin-top:12px"><thead><tr><th>POOL</th><th>WAITING</th><th>PLACED BY THE VAULT</th></tr></thead><tbody>${rows.map(([P, a, b]) => `<tr class="row" data-id="${pid(P)}"><td><b>${P.x} / ${P.y}</b></td><td>${usd(a)}</td><td>${usd(b)}</td></tr>`).join('')}</tbody></table>`;
    $$('#vl tr.row').forEach(r => r.onclick = () => location.hash = '#/pool/' + r.dataset.id); i18(el);
  })().catch(() => { const el = $('#vl'); if (el) el.textContent = 'The chain did not answer. Open this page again in a minute.' });
  if (sv) (async () => {
    const E = window.ethers, pr = new E.JsonRpcProvider(cfg.rpc, undefined, { staticNetwork: true }), P = Object.values(S.pools).find(p => p.pair && p.pair.toLowerCase() === cfg.noir.pair.toLowerCase());
    const bal = (t, a) => new E.Contract(t, ['function balanceOf(address) view returns (uint256)'], pr).balanceOf(a), n = (x, t) => Number(E.formatUnits(x, t.decimals)), noirX = P.tokenX.address.toLowerCase() === cfg.noir.token.toLowerCase(), N = noirX ? P.tokenX : P.tokenY, T = noirX ? P.tokenY : P.tokenX;
    const [held, burned, f] = await Promise.all([bal(T.address, cfg.contracts.stockVault), bal(N.address, '0x000000000000000000000000000000000000dEaD'), new E.Contract(P.pair, ['function getProtocolFees() view returns (uint128,uint128)'], pr).getProtocolFees()]);
    const el = $('#sv'); if (!el) return; const q = v => v >= 1000 ? rnd(v, 0) : v >= 1 ? rnd(v, 2) : v.toFixed(4), ex = (t, a) => `${cfg.explorer}/token/${t}?a=${a}`;
    el.innerHTML = `<div class="mini" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${[['IN THE STOCK VAULT', `${q(n(held, T))} ${T.symbol}`, `<a href="${cfg.explorer}/address/${cfg.contracts.stockVault}" target="_blank" rel="noopener">${cfg.contracts.stockVault.slice(0, 8)}…${cfg.contracts.stockVault.slice(-6)} ↗</a>`], ['BURNED', `${q(n(burned, N))} ${N.symbol}`, `<a href="${cfg.explorer}/address/0x000000000000000000000000000000000000dEaD" target="_blank" rel="noopener">0x0000…00dEaD ↗</a>`], ['WAITING IN THE POOL', `${q(Math.max(0, n(f[noirX ? 1 : 0], T)))} ${T.symbol}`, `${q(n(f[noirX ? 0 : 1], N))} ${N.symbol}`]].map(([k, b, s]) => `<div><div class="k">${k}</div><b>${b}</b><small>${s}</small></div>`).join('')}</div><div class="bar" style="margin:14px 0 0"><a class="btn" style="display:inline-block" href="#/pool/${pid(P)}">Open the $NOIR test pool</a><button class="btn gold" id="sv_c"${f[0] > 1n || f[1] > 1n ? '' : ' disabled'}>Collect the waiting fees</button></div><p class="small">Anyone can press this. You only pay the gas. The contract sends the stock tokens to the Stock Vault and burns the $NOIR. None of it goes to you.</p>`; $('#sv_c').onclick = () => LIVE.collect(); i18(el);
  })().catch(() => { const el = $('#sv'); if (el) el.textContent = 'The chain did not answer. Open this page again in a minute.' });
  if (!live) {
    const pools = () => Object.values(S.pools).filter(P => isStock(P.x));
    const draw = () => {
      const ps = pools(), wait = ps.reduce((a, P) => a + vaultWait(P), 0), inn = ps.reduce((a, P) => a + vaultIn(P), 0), sw = ps.reduce((a, P) => a + P.swaps, 0), liq = ps.reduce((a, P) => a + toUsd(tvl(P), P), 0);
      const top = ps.map(P => [P, vaultWait(P), vaultIn(P)]).filter(r => r[1] + r[2] > 0).sort((a, b) => b[1] + b[2] - a[1] - a[2]).slice(0, 6);
      $('#vt').innerHTML = `<div class="k">TRY THE LOOP · SAMPLE TRADES IN YOUR BROWSER</div><div class="mini" style="margin-top:12px">${[['SAMPLE TRADES', sw, 'in stock pools'], ['FEES WAITING', usd(wait), 'collected, not placed'], ['VAULT LIQUIDITY', usd(inn), 'working in the pools'], ['SHARE OF POOLS', (liq ? inn / liq * 100 : 0).toFixed(3) + '%', 'of sample liquidity']].map(([k, b, s]) => `<div><div class="k">${k}</div><b>${b}</b><small>${s}</small></div>`).join('')}</div>
<div class="bar" style="margin:14px 0 0"><button class="btn" id="v_t">Run 200 sample trades</button><button class="btn gold" id="v_p"${wait > 0 ? '' : ' disabled'}>Put the fees back to work</button></div>
${top.length ? `<table style="margin-top:12px"><thead><tr><th>POOL</th><th>WAITING</th><th>PLACED BY THE VAULT</th></tr></thead><tbody>${top.map(([P, a, b]) => `<tr class="row" data-id="${pid(P)}"><td><b>${P.x} / ${P.y}</b></td><td>${usd(a)}</td><td>${usd(b)}</td></tr>`).join('')}</tbody></table>` : `<p class="small">Run some trades first. Each one pays a fee, and 5% of it shows up here.</p>`}`;
      $('#v_t').onclick = () => {
        const ps = pools();
        for (let i = 0; i < 200; i++) { const P = ps[Math.floor(Math.random() * ps.length)], p = pOf(P, P.act), q = (200 + Math.random() * 4800) / (P.y === 'ETH' ? TOK.ETH[1] : 1), p0 = TOK[P.x][1] / (P.y === 'ETH' ? TOK.ETH[1] : 1), sell = Math.random() < .5 + Math.max(-.4, Math.min(.4, (p / p0 - 1) * 12)); P.va = 0; P.tLast = 0; swap(P, sell ? q / p : q, sell, false) } // calm market: each trade stands alone
        toast('200 sample trades done.'); draw();
      };
      $('#v_p').onclick = () => { const v = pools().reduce((a, P) => a + vaultPut(P), 0); toast(`${usd(v)} is now liquidity in the pools.`); draw() };
      $$('#vt tr.row').forEach(r => r.onclick = () => location.hash = '#/pool/' + r.dataset.id); i18($('#vt'));
    }; draw();
  }
  const calc = () => { const v = Math.pow(10, +$('#c_v').value), f = +$('#c_f').value, d = +$('#c_d').value, m = +$('#c_p').value, a = v * f / 100 * .05; $('#c_vn').textContent = usd(v); $('#c_fn').textContent = f.toFixed(2) + '%'; $('#c_dn').textContent = d; $('#c_pn').textContent = (m > 0 ? '+' : m < 0 ? '−' : '') + Math.abs(m) + '%';
    $('#c_o').innerHTML = [['Swap fees per day', usd(v * f / 100)], ['To the Vault per day', usd(a)], [`Put into pools after ${d} days`, usd(a * d)], ['Worth after the price move', usd(a * d * (1 + m / 200))]].map(([k, b]) => `<div class="kv"><span>${k}</span><b>${b}</b></div>`).join(''); i18($('#c_o')) };
  ['#c_v', '#c_f', '#c_d', '#c_p'].forEach(i => $(i).oninput = calc); calc();
}

document.head.insertAdjacentHTML('beforeend', `<style>
.simpg{grid-template-columns:1.7fr 1fr}.simtop{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:11.5px;margin-bottom:10px;font-variant-numeric:tabular-nums}.simtop span{color:var(--dim)}
.simleg{display:flex;gap:18px;flex-wrap:wrap;font-size:10.5px;color:var(--dim);margin-top:8px}.simleg i{display:inline-block;width:12px;height:4px;margin-right:7px;vertical-align:middle}
.chips{display:flex;flex-wrap:wrap;gap:5px}.chips button{border:1px solid var(--line);background:rgba(255,255,255,.45);padding:8px 10px;font:600 11px 'JetBrains Mono',monospace;cursor:pointer;color:var(--ink)}.chips button.on{background:var(--ink);color:#eef1f5}
.seg.g3,.seg.g4{display:grid;grid-template-columns:repeat(3,1fr)}.seg.g4{grid-template-columns:repeat(4,1fr)}.seg.g4 button,.seg.g3 button{padding:9px 4px}
.mini>div>.k{border:0;padding:0;background:none}
.simck{display:flex;gap:9px;align-items:center;margin-top:16px;font-size:11.5px;cursor:pointer}.simck input{accent-color:var(--ink);width:16px;height:16px}
.simsay{font-size:14px;line-height:1.5;display:flex;flex-wrap:wrap;gap:6px 26px;margin-bottom:14px}tr.cur{background:var(--pan2)}.inp select{font-size:12px}
.vflow{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.vflow.v3{grid-template-columns:repeat(3,1fr)}.vflow>div{padding:18px}.vflow i{font:700 22px 'Unbounded',sans-serif;color:var(--gold);display:block;margin-bottom:12px}.vflow b{font:700 13px/1.4 'Unbounded',sans-serif}.vflow p{color:var(--dim);line-height:1.65;margin-top:8px;font-size:12px}
.vr th{letter-spacing:0;font-size:12px;color:var(--ink);font-weight:600;padding:10px 10px 10px 0;vertical-align:top}.vr td{white-space:normal;text-align:left;padding:10px 0;color:var(--dim);line-height:1.6}
#view button:focus-visible,#view input:focus-visible,#view select:focus-visible,#view a:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
@media(max-width:900px){.simpg{grid-template-columns:1fr}.simpg>.side{order:-1}.vflow{grid-template-columns:1fr 1fr}}@media(max-width:620px){.vflow,.vflow.v3{grid-template-columns:1fr}}
</style>`);
