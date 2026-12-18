// NOIRVE app · Forum
// Two backends behind one small interface:
//  - "shared": the Claude artifact database (claude.use("db")). Each person writes only their own
//    document posts/<their id>; nobody can edit or delete anyone else's posts. The owner can hide a
//    post through mod/hidden. On claude.ai only people the owner invited as contributors can post.
//  - "local": a preview saved in this browser only, used anywhere the shared store is unavailable.
// A public forum on NOIRVE's own domain needs a hosted backend: add a third adapter with the same
// four methods (load, post, hide, me) and nothing else changes.
// Every user-written value is shown with textContent or escaped; nothing from a post is ever markup.

(() => {
  const CATS = [['general', 'General'], ['pools', 'Pools & liquidity'], ['ideas', 'Ideas'], ['bugs', 'Bugs']];
  const catName = c => (CATS.find(x => x[0] === c) || [0, 'General'])[1];
  const MAX_ITEMS = 300, MAX_TITLE = 120, MAX_BODY = 2000;
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ago = ts => { const s = Math.max(1, (Date.now() - ts) / 1000 | 0); return s < 60 ? s + 's' : s < 3600 ? (s / 60 | 0) + 'm' : s < 86400 ? (s / 3600 | 0) + 'h' : (s / 86400 | 0) + 'd' };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // ---------- local adapter (this browser only)
  const LKEY = 'noirve_forum_v1';
  let mem = '{"items":[],"hidden":[]}';
  const lget = () => { try { return localStorage.getItem(LKEY) || mem } catch (_) { return mem } };
  const lset = v => { mem = v; try { localStorage.setItem(LKEY, v) } catch (_) {} };
  const local = {
    kind: 'local',
    async me() { return { id: 'local', owner: true } },
    async load() { const d = JSON.parse(lget()); return { items: d.items.map(i => ({ ...i, by: 'local' })), hidden: d.hidden } },
    async post(it) { const d = JSON.parse(lget()); d.items.push(it); lset(JSON.stringify(d)) },
    async hide(id) { const d = JSON.parse(lget()); if (!d.hidden.includes(id)) d.hidden.push(id); lset(JSON.stringify(d)) },
    async names() { return {} },
  };

  // ---------- shared adapter (Claude artifact db)
  function sharedAdapter(db, user) {
    let myId = null;
    return {
      kind: 'shared',
      async me() {
        myId = myId || await user.id();
        const owner = !!(await user.isOwner()), admin = !!(await user.canEdit());
        const w = await user.can('data.write');
        return { id: myId, owner: owner || admin, canWrite: w !== false };
      },
      async load() {
        const snap = await db.collection('posts').get();
        const items = [];
        snap.docs.forEach(d => { const v = d.data() || {}; (v.items || []).forEach(i => items.push({ ...i, by: d.id })) });
        const h = await db.doc('mod/hidden').get();
        return { items, hidden: h.exists ? (h.data().ids || []) : [] };
      },
      async post(it) {
        const ref = db.doc('posts/' + myId);
        const cur = await ref.get();
        const items = cur.exists ? [...(cur.data().items || [])] : [];
        items.push(it);
        await ref.set({ items: items.slice(-MAX_ITEMS) });
      },
      async hide(id) {
        const ref = db.doc('mod/hidden');
        const cur = await ref.get();
        const ids = cur.exists ? [...(cur.data().ids || [])] : [];
        if (!ids.includes(id)) ids.push(id);
        await ref.set({ ids });
      },
      async names(ids) {
        try { const ps = await user.profiles(ids); const o = {}; ids.forEach(i => o[i] = (ps[i] && ps[i].name) || ''); return o } catch (_) { return {} }
      },
    };
  }

  let store = local, storeReady = null;
  function pickStore() {
    if (storeReady) return storeReady;
    storeReady = (async () => {
      if (!window.claude || typeof claude.use !== 'function') return local;
      const timeout = new Promise(r => setTimeout(() => r(null), 10000));
      const [db, user] = await Promise.race([Promise.all([claude.use('db'), claude.use('user')]), timeout.then(() => [null, null])]);
      if (db && user) { store = sharedAdapter(db, user); return store }
      return local;
    })().catch(() => local);
    return storeReady;
  }

  // ---------- view
  const st = { cat: 'all', data: null, me: null, names: {}, err: '' };
  const nameOf = id => id === 'local' ? 'You (this browser)' : (st.names[id] || 'Member');

  async function refresh() {
    st.err = '';
    try {
      await pickStore();
      st.me = await store.me();
      st.data = await store.load();
      const ids = [...new Set(st.data.items.map(i => i.by))];
      st.names = await store.names(ids);
    } catch (err) { st.err = 'Could not load the forum. Try again in a moment.'; st.data = st.data || { items: [], hidden: [] } }
  }

  const visible = () => {
    const hid = new Set(st.data.hidden);
    return st.data.items.filter(i => !hid.has(i.id) && !hid.has(i.t));
  };

  function head(sub) {
    const shared = store.kind === 'shared';
    return `<div class="ph"><div><div class="k">// FORUM · ${shared ? 'SHARED' : 'LOCAL PREVIEW'}</div><h1>Forum</h1>
<p>${sub}</p></div><a class="btn" href="#/forum/new">New topic</a></div>
<div class="panel fnote">${shared
      ? 'Posts here are shared with everyone who can open this page. Only people the owner invited can post. Your name comes from your account. Never post a seed phrase, a private key or a wallet you would not show the world.'
      : 'Local preview: posts are saved in this browser only and nobody else sees them. The shared forum opens when NOIRVE has its public site.'}</div>`;
  }

  function vList() {
    const items = visible(), threads = items.filter(i => !i.t);
    const replies = {}; items.filter(i => i.t).forEach(r => { (replies[r.t] = replies[r.t] || []).push(r) });
    const last = t => Math.max(t.ts, ...(replies[t.id] || []).map(r => r.ts));
    const list = threads.filter(t => st.cat === 'all' || t.cat === st.cat).sort((a, b) => last(b) - last(a));
    V.innerHTML = head('Questions, ideas and bug reports about NOIRVE. Be kind; nobody from NOIRVE will ever DM you first.') + `
<div class="fcats">${[['all', 'All'], ...CATS].map(([k, n]) => `<button class="pill${st.cat === k ? ' on' : ''}" data-c="${k}">${n}</button>`).join('')}</div>
${st.err ? `<p class="small" style="color:#9a3b2f">${e(st.err)}</p>` : ''}
<div class="panel flist">${list.length ? list.map(t => `<a class="frow" href="#/forum/${encodeURIComponent(t.id)}"><div><span class="tag">${e(catName(t.cat))}</span><b>${e(t.title)}</b><small>${e(nameOf(t.by))} · ${ago(t.ts)} ago</small></div><span class="fcount">${(replies[t.id] || []).length}<small>replies</small></span></a>`).join('')
        : `<div class="fempty">No topics yet${st.cat !== 'all' ? ' in ' + e(catName(st.cat)) : ''}. <a href="#/forum/new">Start the first one</a>.</div>`}</div>`;
    $$('.fcats .pill').forEach(b => b.onclick = () => { st.cat = b.dataset.c; vList() });
  }

  function vThread(id) {
    const items = visible(), t = items.find(i => i.id === id && !i.t);
    if (!t) { V.innerHTML = `<div class="ph"><div><div class="k">// FORUM</div><h1>Topic not found</h1><p>It may have been hidden by a moderator. <a href="#/forum">Back to the forum</a>.</p></div></div>`; return }
    const rs = items.filter(i => i.t === id).sort((a, b) => a.ts - b.ts);
    const mod = st.me && st.me.owner;
    const post = (p, first) => `<div class="fpost${first ? ' first' : ''}"><div class="fmeta"><b>${e(nameOf(p.by))}</b> · ${ago(p.ts)} ago${mod ? ` <button class="pill fhide" data-h="${e(p.id)}">hide</button>` : ''}</div><div class="fbody"></div></div>`;
    V.innerHTML = `<div class="ph"><div><div class="k"><a href="#/forum">← Forum</a> · ${e(catName(t.cat))}</div><h1 class="ftitle"></h1></div></div>
<div class="panel fthread">${post(t, true)}${rs.map(r => post(r)).join('')}</div>
<div class="panel fform"><label class="l" style="margin-top:0">Reply</label><textarea id="fr" maxlength="${MAX_BODY}" rows="4" placeholder="Write a reply"></textarea>
<div class="frow2"><small id="fmsg"></small><button class="btn" id="fsend">Reply</button></div></div>`;
    $('.ftitle').textContent = t.title;
    const bodies = $$('.fbody'); [t, ...rs].forEach((p, i) => bodies[i].textContent = p.body);
    $$('.fhide').forEach(b => b.onclick = async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'click again to hide'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'hide' }, 4000); return } b.disabled = true; try { await store.hide(b.dataset.h); await refresh(); vThread(id) } catch (_) { toast('Only the owner can hide posts.'); b.disabled = false } });
    $('#fsend').onclick = () => send({ t: id, cat: t.cat, title: '', body: $('#fr').value }, () => vThread(id));
  }

  function vNew() {
    V.innerHTML = `<div class="ph"><div><div class="k"><a href="#/forum">← Forum</a> · NEW TOPIC</div><h1>New topic</h1></div></div>
<div class="panel fform"><label class="l" style="margin-top:0">Category</label><div class="fcats">${CATS.map(([k, n], i) => `<button class="pill${i === 0 ? ' on' : ''}" data-c="${k}">${n}</button>`).join('')}</div>
<label class="l">Title</label><div class="inp"><input id="ft" maxlength="${MAX_TITLE}" placeholder="What is it about?"></div>
<label class="l">Message</label><textarea id="fb" maxlength="${MAX_BODY}" rows="7" placeholder="Details, steps, links"></textarea>
<div class="frow2"><small id="fmsg">Do not post a seed phrase or a private key. Ever.</small><button class="btn" id="fsend">Post topic</button></div></div>`;
    let cat = 'general';
    $$('.fcats .pill').forEach(b => b.onclick = () => { cat = b.dataset.c; $$('.fcats .pill').forEach(x => x.classList.toggle('on', x === b)) });
    $('#fsend').onclick = () => send({ t: '', cat, title: $('#ft').value, body: $('#fb').value }, it => location.hash = '#/forum/' + it.id);
  }

  // simple guard against pasting keys or seed phrases
  const KEY = /\b(0x)?[0-9a-fA-F]{64}\b/;
  const seedLike = txt => txt.split(/\n/).some(l => { const w = l.trim().split(/\s+/); return [12, 15, 18, 21, 24].includes(w.length) && w.every(x => /^[a-z]{3,8}$/.test(x)) });
  let busy = false;
  async function send(draft, done) {
    if (busy) return;
    const title = draft.title.trim().slice(0, MAX_TITLE), body = draft.body.trim().slice(0, MAX_BODY);
    const msg = $('#fmsg');
    if (!draft.t && title.length < 4) { msg.textContent = 'Give the topic a title.'; return }
    if (body.length < 2) { msg.textContent = 'Write a message first.'; return }
    if (KEY.test(title + ' ' + body)) { msg.textContent = 'That looks like a private key. It was not posted. Never share one.'; return }
    if (seedLike(title + '\n' + body)) { msg.textContent = 'One line looks like a wallet seed phrase, so it was not posted. Anyone who reads a seed phrase can empty that wallet. Add punctuation or rephrase if it is not one.'; return }
    if (st.me && st.me.canWrite === false) { msg.textContent = 'You can read this forum but not post here.'; return }
    busy = true; $('#fsend').disabled = true; msg.textContent = 'Posting…';
    const it = { id: newId(), t: draft.t, cat: draft.cat, title, body, ts: Date.now() };
    try { await store.post(it); await refresh(); done(it) }
    catch (_) { msg.textContent = 'Could not post. You may only have read access to this forum.'; $('#fsend').disabled = false }
    finally { busy = false }
  }

  window.vForum = async function (arg) {
    V.innerHTML = `<div class="ph"><div><div class="k">// FORUM</div><h1>Forum</h1><p>Loading…</p></div></div>`;
    const want = location.hash;
    await refresh();
    if (location.hash !== want) return; // the user moved on while it loaded
    if (arg === 'new') vNew(); else if (arg) vThread(decodeURIComponent(arg)); else vList();
  };
})();
