// NOIRVE app · on-chain modes.
// Talks to the real NOIRVE contracts (Liquidity Book v2.2 fork).
//   ?chain=local    local anvil chain; the test user is anvil's unlocked dev account #1 (eth_sendTransaction)
//   ?chain=testnet  Robinhood Chain testnet, deploy/testnet.json; the user connects their own wallet
//   ?chain=mainnet  Robinhood Chain mainnet, deploy/mainnet.json; the user connects their own wallet
//   ?chain=sim      the browser-only simulator (default)
// This page never sees, asks for or stores a private key.
(() => {
  const MODE_KEY = 'noirve-mode';
  const qs = new URLSearchParams(location.search).get('chain');
  const MODES = ['local', 'testnet', 'mainnet'];
  if (qs) localStorage.setItem(MODE_KEY, MODES.includes(qs) ? qs : 'sim');
  window.setNoirveMode = m => { localStorage.setItem(MODE_KEY, m); location.href = location.pathname + location.hash };
  const MODE = localStorage.getItem(MODE_KEY);
  if (!MODES.includes(MODE)) return;
  const IS_LOCAL = MODE === 'local';

  const ABI = {
    lens: [
      'function getPools(uint256,uint256) view returns ((address pair,address tokenX,address tokenY,uint16 binStep,uint24 activeId,uint128 reserveX,uint128 reserveY,uint256 baseFee,uint256 variableFee,uint16 protocolShare,uint256 activePrice,bool ignoredForRouting)[])',
      'function getBinsAround(address,uint24) view returns ((uint24 id,uint128 reserveX,uint128 reserveY,uint256 price,uint256 totalSupply)[])',
      'function findPosition(address,address,uint24) view returns ((uint24 id,uint256 shares,uint256 amountX,uint256 amountY)[] position,uint256 totalX,uint256 totalY)',
    ],
    router: [
      'function addLiquidity((address tokenX,address tokenY,uint256 binStep,uint256 amountX,uint256 amountY,uint256 amountXMin,uint256 amountYMin,uint256 activeIdDesired,uint256 idSlippage,int256[] deltaIds,uint256[] distributionX,uint256[] distributionY,address to,address refundTo,uint256 deadline)) returns (uint256,uint256,uint256,uint256,uint256[],uint256[])',
      'function removeLiquidity(address,address,uint16,uint256,uint256,uint256[],uint256[],address,uint256) returns (uint256,uint256)',
      'function swapExactTokensForTokens(uint256,uint256,(uint256[] pairBinSteps,uint8[] versions,address[] tokenPath),address,uint256) returns (uint256)',
      'function getSwapOut(address,uint128,bool) view returns (uint128 amountInLeft,uint128 amountOut,uint128 fee)',
      'function createLBPair(address,address,uint24,uint16) returns (address)',
    ],
    erc20: [
      'function balanceOf(address) view returns (uint256)',
      'function allowance(address,address) view returns (uint256)',
      'function approve(address,uint256) returns (bool)',
      'function faucet(address,uint256)',
      'function deposit() payable',
      'function symbol() view returns (string)',
      'function name() view returns (string)',
      'function decimals() view returns (uint8)',
    ],
    pair: [
      'function isApprovedForAll(address,address) view returns (bool)',
      'function approveForAll(address,bool)',
      'function getActiveId() view returns (uint24)',
      'event DepositedToBins(address indexed sender, address indexed to, uint256[] ids, bytes32[] amounts)',
      'event WithdrawnFromBins(address indexed sender, address indexed to, uint256[] ids, bytes32[] amounts)',
    ],
  };
  const RADIUS = 60;

  let E, provider, signer, user, cfg, lens, router, viewer = null; // viewer: another wallet shown read-only (PnL cards)
  const ZERO = '0x0000000000000000000000000000000000000000';
  const BY_ADDR = {}, BY_SYM = {};
  const raw2n = (v, d = 18) => Number(E.formatUnits(v, d));
  const n2raw = (n, d = 18) => E.parseUnits((+n).toFixed(Math.min(d, 12)), d);
  const short = a => a.slice(0, 6) + '…' + a.slice(-4);

  const LIVE = (window.LIVE = { ready: false, busy: false });

  function loadScript(src) {
    return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('could not load ' + src)); document.head.appendChild(s) });
  }

  // ---------- chain -> app state
  // tokens not listed in the deploy file are read from the chain (symbol, name, decimals)
  async function tokenMeta(addr) {
    const k = addr.toLowerCase();
    if (BY_ADDR[k]) return BY_ADDR[k];
    const c = new E.Contract(addr, ABI.erc20, provider);
    try {
      const [symbol, name, decimals] = await Promise.all([c.symbol(), c.name(), c.decimals()]);
      let sym = symbol.replace(/[^A-Za-z0-9.]/g, '').slice(0, 10) || 'TKN';
      if (BY_SYM[sym]) sym = sym + '.' + addr.slice(2, 6);
      const t = { symbol: sym, name, address: E.getAddress(addr), decimals: Number(decimals), usd: 0 };
      BY_ADDR[k] = t; BY_SYM[sym] = t;
      if (!TOK[sym]) TOK[sym] = [name, 0];
      return t;
    } catch (e) { return null }
  }

  async function poolFromInfo(info) {
    const [tx, ty] = await Promise.all([tokenMeta(info.tokenX), tokenMeta(info.tokenY)]);
    if (!tx || !ty) return null;
    const bs = Number(info.binStep), act = Number(info.activeId);
    const [bins, posRes] = await Promise.all([
      lens.getBinsAround(info.pair, RADIUS),
      lens.findPosition(info.pair, viewer || user, RADIUS),
    ]);
    const P = { x: tx.symbol, y: ty.symbol, bs, act, bins: {}, va: 0, tLast: Date.now(), idRef: act, swaps: 0, vol: 0, fees: 0,
      live: true, dm: Math.pow(10, tx.decimals - ty.decimals), pair: info.pair, tokenX: tx, tokenY: ty, baseFee: Number(info.baseFee), varFee: Number(info.variableFee), share: Number(info.protocolShare) / 100, mine: [] };
    for (const b of bins) {
      const x = raw2n(b.reserveX, tx.decimals), y = raw2n(b.reserveY, ty.decimals);
      if (x > 0 || y > 0) P.bins[Number(b.id)] = { x, y, S: Number(b.totalSupply), u: 0, uf: 0 };
    }
    for (const p of posRes.position) {
      const id = Number(p.id);
      const b = P.bins[id] || (P.bins[id] = { x: 0, y: 0, S: 1, u: 0, uf: 0 });
      b.u = Number(p.shares);
      P.mine.push({ id, shares: p.shares });
    }
    return P;
  }

  function posEntries() {
    S.pos = [];
    for (const [k, P] of Object.entries(S.pools)) {
      if (!P.mine || !P.mine.length) continue;
      const ids = P.mine.map(m => m.id);
      S.pos.push({ pool: k, shape: 'on-chain', lo: Math.min(...ids), hi: Math.max(...ids), t: 0, dep: userVal(P).v });
    }
  }

  async function loadAll() {
    const list = await lens.getPools(0, 500);
    const pools = await Promise.all(list.map(poolFromInfo));
    const prev = S && S.pools ? S.pools : {};
    S = { pools: {}, pos: [] };
    for (const P of pools) {
      if (!P) continue;
      const k = pid(P);
      if (prev[k] && prev[k].live) { P.swaps = prev[k].swaps; P.vol = prev[k].vol; P.fees = prev[k].fees }
      S.pools[k] = P;
    }
    posEntries();
  }

  async function reloadPool(P) {
    const [info] = (await lens.getPools(0, 500)).filter(i => i.pair.toLowerCase() === P.pair.toLowerCase());
    const N = await poolFromInfo(info);
    N.swaps = P.swaps; N.vol = P.vol; N.fees = P.fees;
    S.pools[pid(N)] = N;
    posEntries();
    return N;
  }

  // ---------- tx helpers
  async function run(label, fn) {
    if (LIVE.busy) { toast('Wait for the last transaction.'); return null }
    if (viewer && viewer !== user) { viewer = null; await loadAll() }
    if (!signer) { toast('Connect your wallet first.'); await LIVE.connect(); return null }
    LIVE.busy = true; toast(label + '…');
    try { const r = await fn(); return r === undefined ? true : r } catch (e) {
      console.warn('[NOIRVE live]', e);
      toast('Failed: ' + (e.shortMessage || e.reason || e.message || 'error').slice(0, 120));
      return null;
    } finally { LIVE.busy = false }
  }
  async function ensureAllowance(tok, amount) {
    const c = new E.Contract(tok.address, ABI.erc20, signer);
    if ((await c.allowance(user, cfg.contracts.router)) < amount) await (await c.approve(cfg.contracts.router, E.MaxUint256)).wait();
  }
  async function balance(tok) { return new E.Contract(tok.address, ABI.erc20, provider).balanceOf(user) }
  const deadline = () => BigInt(Math.floor(Date.now() / 1000) + 600);
  const rerender = () => route();

  // ---------- actions called from app.html
  LIVE.add = (P, shape, r, ax, ay, given) => run('Adding liquidity', async () => {
    const pl = given || plan(P, shape, r, ax, ay);
    const one = 10n ** 18n;
    const deltaIds = [], dX = [], dY = [];
    let sx = 0n, sy = 0n;
    for (const { id, dx, dy } of pl) {
      const px = ax > 0 ? BigInt(Math.floor(dx / ax * 1e15)) * 1000n : 0n;
      const py = ay > 0 ? BigInt(Math.floor(dy / ay * 1e15)) * 1000n : 0n;
      if (px === 0n && py === 0n) continue; // an empty bin would revert with LBPair__ZeroShares
      deltaIds.push(BigInt(id - P.act)); dX.push(px); dY.push(py); sx += px; sy += py;
    }
    if (sx > one || sy > one) throw new Error('distribution over 100%');
    const amountX = n2raw(ax, P.tokenX.decimals), amountY = n2raw(ay, P.tokenY.decimals);
    if (amountX > 0n) await ensureAllowance(P.tokenX, amountX);
    if (amountY > 0n) await ensureAllowance(P.tokenY, amountY);
    const tx = await router.addLiquidity({ tokenX: P.tokenX.address, tokenY: P.tokenY.address, binStep: P.bs, amountX, amountY,
      amountXMin: 0, amountYMin: 0, activeIdDesired: P.act, idSlippage: 5, deltaIds, distributionX: dX, distributionY: dY,
      to: user, refundTo: user, deadline: deadline() });
    const rc = await tx.wait();
    await reloadPool(P); rerender();
    toast(`On-chain: added ${shape} liquidity · block ${rc.blockNumber}`);
  });

  LIVE.swap = (P, amt, xToY) => run('Swapping', async () => {
    const tin = xToY ? P.tokenX : P.tokenY, tout = xToY ? P.tokenY : P.tokenX;
    const amountIn = n2raw(amt, tin.decimals);
    const q = await router.getSwapOut(P.pair, amountIn, xToY);
    if (q.amountInLeft > 0n) throw new Error('not enough liquidity for the full amount');
    await ensureAllowance(tin, amountIn);
    const before = await balance(tout);
    const minOut = q.amountOut * 995n / 1000n; // 0.5% slippage
    const tx = await router.swapExactTokensForTokens(amountIn, minOut,
      { pairBinSteps: [P.bs], versions: [2], tokenPath: [tin.address, tout.address] }, user, deadline());
    await tx.wait();
    const got = raw2n((await balance(tout)) - before, tout.decimals);
    const N = await reloadPool(P);
    N.swaps++; N.vol += xToY ? amt * pOf(P, P.act) : amt; N.fees += raw2n(q.fee, tin.decimals) * (xToY ? pOf(P, P.act) : 1);
    rerender();
    toast(`On-chain swap: received ${fmt(got)} ${tout.symbol}, now bin ${N.act}`);
  });

  LIVE.remove = P => run('Removing liquidity', async () => {
    if (!P.mine.length) throw new Error('no position');
    const pair = new E.Contract(P.pair, ABI.pair, signer);
    if (!(await pair.isApprovedForAll(user, cfg.contracts.router))) await (await pair.approveForAll(cfg.contracts.router, true)).wait();
    const tx = await router.removeLiquidity(P.tokenX.address, P.tokenY.address, P.bs, 0, 0,
      P.mine.map(m => BigInt(m.id)), P.mine.map(m => m.shares), user, deadline());
    await tx.wait();
    await reloadPool(P); rerender();
    toast('On-chain: position withdrawn to your test wallet.');
  });

  LIVE.create = (t, q, bs, price) => run('Creating pool', async () => {
    const tx_ = BY_SYM[t], ty = BY_SYM[q];
    if (!tx_ || !ty) throw new Error('token not on this chain');
    const tx = await router.createLBPair(tx_.address, ty.address, idOf(price / Math.pow(10, tx_.decimals - ty.decimals), bs), bs);
    await tx.wait();
    await loadAll();
    location.hash = '#/pool/' + `${t}-${q}-${bs}`;
    toast('On-chain pool created. Add the first liquidity.');
  });

  // ---------- read-only helpers for PnL cards, the agent and the contracts page
  LIVE.info = () => ({ cfg, user: viewer || user, mode: MODE });
  LIVE.loadFor = async addr => { viewer = E.getAddress(addr); await loadAll() };
  // every deposit into and removal from one pool for a wallet, each valued at the pool price of its own block
  LIVE.history = async (P, owner) => {
    const pair = new E.Contract(P.pair, ABI.pair, provider);
    const ev = pair.interface;
    const tDep = ev.getEvent('DepositedToBins').topicHash, tWd = ev.getEvent('WithdrawnFromBins').topicHash;
    const who = E.zeroPadValue(E.getAddress(owner || viewer || user), 32);
    // Public RPCs cap one log query (Robinhood Chain: 10,000,000 blocks), so read in windows from the
    // deploy block. Without a known deploy block, look back at most LOOKBACK blocks.
    const STEP = 5_000_000, LOOKBACK = 50_000_000;
    const latest = await provider.getBlockNumber();
    let from = Number(cfg.startBlock || 0);
    if (!from) from = Math.max(0, latest - LOOKBACK);
    // One event signature per query: Robinhood Chain's RPC allows a far wider block range for single-value topics.
    // If an RPC still refuses, use the limit it names in its error ("only N are allowed"), or halve the window.
    const logs = [];
    for (const topic of [tDep, tWd]) {
      let step = STEP;
      for (let a = from; a <= latest;) {
        const b = Math.min(latest, a + step - 1);
        try {
          logs.push(...await provider.getLogs({ address: P.pair, topics: [topic, null, who], fromBlock: a, toBlock: b }));
          a = b + 1;
        } catch (e) {
          const m = /only (\d+) are allowed/.exec(JSON.stringify(e.error || e.info || e.message || e));
          const next = m ? Math.max(1, Number(m[1])) : Math.floor(step / 2);
          if (next >= step || step <= 1000) throw e;
          step = next;
        }
      }
    }
    const mask = (1n << 128n) - 1n;
    let putIn = 0, tookOut = 0;
    const actAt = {};
    for (const lg of logs) {
      const d = ev.parseLog(lg);
      const rows = d.args.amounts.map((a, k) => { const n = BigInt(a); return { id: Number(d.args.ids[k]), x: raw2n(n & mask, P.tokenX.decimals), y: raw2n(n >> 128n, P.tokenY.decimals) } });
      // The pool price at that moment, read from the event itself: in Liquidity Book only the active bin holds
      // both tokens, bins below hold only the quote, bins above only the token. Public RPCs keep no old state,
      // so this is the fallback order: the event, then an archive read, then today's active bin.
      let act = (rows.find(r => r.x > 0 && r.y > 0) || {}).id;
      if (act == null) {
        const ys = rows.filter(r => r.y > 0).map(r => r.id), xs = rows.filter(r => r.x > 0).map(r => r.id);
        if (ys.length && xs.length) act = Math.round((Math.max(...ys) + Math.min(...xs)) / 2);
      }
      if (act == null) {
        if (!(lg.blockNumber in actAt)) { try { actAt[lg.blockNumber] = Number(await pair.getActiveId({ blockTag: lg.blockNumber })) } catch { actAt[lg.blockNumber] = P.act } }
        act = actAt[lg.blockNumber];
      }
      const p = pOf(P, act);
      const v = rows.reduce((s, r) => s + r.x * p + r.y, 0);
      if (lg.topics[0] === tDep) putIn += v; else tookOut += v;
    }
    return { putIn, tookOut, events: logs.length };
  };

  // connect the user's own wallet (testnet / mainnet). The wallet asks the user to approve; nothing is automatic.
  LIVE.connect = async () => {
    if (IS_LOCAL) return;
    const eth = window.ethereum;
    if (!eth) return toast('No wallet found in this browser. Install a wallet extension first.');
    try {
      await eth.request({ method: 'eth_requestAccounts' });
      const hex = '0x' + cfg.chainId.toString(16);
      try { await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: hex }] }) } catch (e) {
        if (e.code !== 4902) throw e;
        await eth.request({ method: 'wallet_addEthereumChain', params: [{ chainId: hex, chainName: cfg.chainName, rpcUrls: [cfg.rpc],
          nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, blockExplorerUrls: cfg.explorer ? [cfg.explorer] : [] }] });
      }
      const bp = new E.BrowserProvider(eth);
      signer = await bp.getSigner();
      user = await signer.getAddress();
      router = router.connect(signer);
      eth.on && eth.on('accountsChanged', () => location.reload());
      eth.on && eth.on('chainChanged', () => location.reload());
      await loadAll();
      const cw = document.getElementById('cw'); cw.textContent = short(user);
      route();
      toast('Wallet connected: ' + short(user));
    } catch (e) { console.warn('[NOIRVE live]', e); toast('Wallet: ' + (e.shortMessage || e.message || 'cancelled').slice(0, 100)) }
  };

  LIVE.faucet = () => run('Sending test tokens', async () => {
    const eth = BY_SYM.ETH;
    const sent = [await new E.Contract(eth.address, ABI.erc20, signer).deposit({ value: E.parseEther('20') })];
    for (const t of cfg.tokens) {
      if (t.symbol === 'ETH') continue;
      const usdPrice = t.usd / 1e6, amount = 25000 / usdPrice;
      sent.push(await new E.Contract(t.address, ABI.erc20, signer).faucet(user, n2raw(amount, t.decimals)));
    }
    await Promise.all(sent.map(t => t.wait()));
    rerender();
    toast('Test wallet funded: 20 WETH + about $25K of every token (dev tokens, no value).');
  });

  // testnet: anyone can mint the test tokens. One token per click, so the wallet never shows a pile of requests.
  const GIVE = { tUSD: 1000, tNOIR: 100000 };
  LIVE.getTest = sym => run('Sending test tokens', async () => {
    const t = BY_SYM[sym], amount = GIVE[sym] || 5;
    await (await new E.Contract(t.address, ABI.erc20, signer).faucet(user, n2raw(amount, t.decimals))).wait();
    rerender();
    toast(`${amount.toLocaleString('en-US')} ${sym} added to your wallet.`);
  });
  // Anyone may call collect: the Vault contract decides where the tokens go, not the caller.
  LIVE.collect = () => run('Collecting fees', async () => {
    await (await new E.Contract(cfg.contracts.vault, ['function collect(address)'], signer).collect(cfg.noir.pair)).wait();
    rerender();
    toast('Collected. The numbers are updated.');
  });
  function testPanel() {
    if (MODE !== 'testnet' || document.getElementById('tt')) return;
    const el = document.createElement('div');
    el.className = 'panel'; el.id = 'tt'; el.style.cssText = 'margin-top:16px;padding:16px';
    el.innerHTML = `<div class="k" style="color:var(--ink)">TEST TOKENS</div><p class="small">These tokens have no value. Each click is one transaction that you approve in your wallet. Gas is paid in testnet ETH.</p>
<p class="small"><a href="https://faucet.testnet.chain.robinhood.com" target="_blank" rel="noopener">Get testnet ETH from the Robinhood Chain faucet ↗</a></p>
<div style="display:flex;flex-wrap:wrap;gap:8px">${cfg.tokens.filter(t => t.symbol !== 'ETH').map(t => `<button class="btn" data-t="${t.symbol}">Get ${(GIVE[t.symbol] || 5).toLocaleString('en-US')} ${t.symbol}</button>`).join('')}</div>`;
    el.querySelectorAll('button').forEach(b => b.onclick = () => LIVE.getTest(b.dataset.t));
    document.getElementById('view').appendChild(el);
  }

  // ---------- UI glue
  const relabel = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const rep = [[/At launch this reads your wallet's real positions; for now it shows the positions you simulated in this browser\./g, 'Read from the chain for your wallet. Fees stay inside the bins and are paid out when you withdraw.'], [/\(simulated\)/g, IS_LOCAL ? '(local chain)' : '(on-chain)'], [/SIMULATED/g, IS_LOCAL ? 'LOCAL CHAIN' : MODE.toUpperCase()], [/\bSimulated\b/g, 'On-chain'], [/\bsimulated\b/g, 'on-chain'], [/\bSim\b/g, 'Chain'], [/\bSIM\b/g, 'CHAIN'], [/sample seed \+ your adds/g, 'read from LBLens'], [/sample seed liquidity/g, 'in NOIRVE pools'], [/SAMPLE PRICE/g, 'PRICE'], [/ · sample/g, ' · on-chain']];
    for (let n; (n = w.nextNode());) { let s = n.nodeValue, o = s; for (const [a, b] of rep) s = s.replace(a, b); if (s !== o) n.nodeValue = s }
    root.querySelectorAll('button.btn.ghost').forEach(b => { if (b.textContent.trim() === 'Connect wallet') b.remove() });
    root.querySelectorAll('.note').forEach(e => { if (!e.dataset.live) { e.dataset.live = 1; e.innerHTML = `Live data from the NOIRVE contracts on ${IS_LOCAL ? 'your local test chain (anvil' : (cfg.chainName || 'chain') + ' (on-chain'}, chain id ${cfg.chainId}). Volume and fees count only swaps made in this tab. <a href="#" onclick="setNoirveMode('sim');return false">Back to the simulator</a>` } });
  };

  async function walletPanel() {
    if (!document.querySelector('#view h1') || location.hash.indexOf('portfolio') < 0) return;
    testPanel();
    if (user === ZERO) return;
    const bals = await Promise.all(cfg.tokens.map(balance));
    if (location.hash.indexOf('portfolio') < 0) return;
    const rows = cfg.tokens.map((t, i) => [t, raw2n(bals[i], t.decimals)]).filter(([, b]) => b > 0);
    const el = document.createElement('div');
    el.className = 'panel'; el.style.cssText = 'margin-top:16px;padding:16px';
    el.innerHTML = `<div class="k" style="color:var(--ink)">${IS_LOCAL ? 'TEST WALLET' : 'YOUR WALLET'} · ${short(user)}</div>` +
      (rows.length ? rows.map(([t, b]) => `<div class="kv"><span>${t.symbol}</span><b>${fmt(b)}</b></div>`).join('') : `<div class="empty">Empty. Use <b>Test tokens</b> in the header.</div>`);
    document.getElementById('view').appendChild(el);
  }

  function header() {
    const cw = document.getElementById('cw');
    const b = document.querySelector('.banner');
    if (!IS_LOCAL) {
      cw.textContent = 'Connect wallet';
      cw.onclick = LIVE.connect;
      if (MODE === 'testnet') {
        const f = document.createElement('button');
        f.className = 'pill'; f.textContent = 'Test tokens';
        f.onclick = () => { location.hash = '#/portfolio'; setTimeout(() => { const t = document.getElementById('tt'); t && t.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, 400) };
        cw.parentNode.insertBefore(f, cw);
      }
      b.innerHTML = MODE === 'testnet'
        ? `<b>ROBINHOOD CHAIN TESTNET · REAL CONTRACTS, TEST TOKENS.</b> Connect your own wallet; every transaction is shown in your wallet for you to approve. Testnet tokens have no value. <a href="#" onclick="setNoirveMode('sim');return false">Switch to simulator</a>`
        : `<b>MAINNET · UNAUDITED CONTRACTS.</b> NOIRVE's contracts have not been independently audited. Only use amounts you can afford to lose. Not financial advice. <a href="#" onclick="setNoirveMode('sim');return false">Switch to simulator</a>`;
      return;
    }
    cw.textContent = 'Test wallet ' + short(user);
    cw.onclick = () => toast('Local test account (anvil #1). No real funds, no private key in this page.');
    const f = document.createElement('button');
    f.className = 'pill'; f.textContent = 'Test tokens'; f.onclick = LIVE.faucet;
    cw.parentNode.insertBefore(f, cw);
    b.innerHTML = `<b>LOCAL CHAIN · REAL CONTRACTS, TEST TOKENS.</b> This page is talking to the NOIRVE contracts on a test chain running on this computer. Tokens are dev tokens with no value. <a href="#" onclick="setNoirveMode('sim');return false">Switch to simulator</a>`;
  }

  function fail(e) {
    console.warn('[NOIRVE live]', e);
    const why = IS_LOCAL ? 'Start it first (anvil on 127.0.0.1:8545 with NOIRVE deployed).' : String(e.message || e).slice(0, 140);
    document.querySelector('.banner').innerHTML = `<b>${MODE.toUpperCase()} NOT REACHABLE.</b> ${why} Showing the simulator instead. <a href="#" onclick="setNoirveMode('sim');return false">Stay in simulator</a>`;
    window.LIVE = null; route();
  }

  window.NOIRVE_BOOT = async () => {
    try {
      const res = await fetch(`deploy/${MODE}.json`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`deploy/${MODE}.json not found: deploy the contracts on this network first`);
      cfg = await res.json();
      await loadScript('https://cdn.jsdelivr.net/npm/ethers@6.13.4/dist/ethers.umd.min.js');
      E = window.ethers;
      provider = new E.JsonRpcProvider(cfg.rpc, undefined, { staticNetwork: true, polling: true, cacheTimeout: -1 });
      provider.pollingInterval = 150;
      const net = await provider.getNetwork();
      if (Number(net.chainId) !== cfg.chainId) throw new Error('wrong chain ' + net.chainId);
      if (IS_LOCAL) {
        const accts = await provider.send('eth_accounts', []);
        user = E.getAddress(accts[1]);
        signer = await provider.getSigner(user);
      } else {
        user = ZERO; signer = null; // read-only until the user connects
      }
      for (const t of cfg.tokens) {
        BY_ADDR[t.address.toLowerCase()] = t; BY_SYM[t.symbol] = t;
        if (!TOK[t.symbol]) TOK[t.symbol] = [t.name, (t.usd || 0) / 1e6]; // app tables look tokens up by symbol
      }
      // the stable quote asset: USDG on mainnet, a stand-in such as tUSD on testnet
      QUOTE = cfg.quote || (BY_SYM.USDG ? 'USDG' : ((cfg.tokens.find(t => t.symbol !== 'ETH' && /USD/i.test(t.symbol)) || {}).symbol || 'USDG'));
      window.LIVE_SYMS = new Set(cfg.tokens.map(t => t.symbol));
      lens = new E.Contract(cfg.contracts.lens, ABI.lens, provider);
      router = new E.Contract(cfg.contracts.router, ABI.router, signer || provider);
      await loadAll();
      const of = feeNow;
      feeNow = function (P, extra = 0) {
        if (P && P.live) return Math.min(.1, (P.baseFee + P.varFee) / 1e18 + 1.5e-7 * Math.pow(extra * P.bs, 2));
        return of(P, extra);
      };
      LIVE.ready = true;
      header();
      const view = document.getElementById('view');
      new MutationObserver(() => { relabel(view); }).observe(view, { childList: true, subtree: true, characterData: false });
      const op = vPortfolio; vPortfolio = function () { op(); walletPanel() };
      route();
    } catch (e) { fail(e) }
  };
})();
