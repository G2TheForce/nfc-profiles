/* GitHub side of the order desk: reads orders from the repo and commits finished profiles to it.
   The token is kept in sessionStorage only: customer pages share this origin and could read localStorage. */
window.DeskGitHub = (() => {
  const REPO = 'G2TheForce/nfc-profiles', API = window.DESK_API || 'https://api.github.com', KEY = 'nfc-desk-token';
  let token = '';
  try { token = sessionStorage.getItem(KEY) || ''; } catch {}
  const api = async (path, opt = {}) => {
    const r = await fetch(`${API}/repos/${REPO}/${path}`, { cache: 'no-store', method: opt.method, body: opt.body && JSON.stringify(opt.body),
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' } });
    if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
    return r.json();
  };
  const b64 = async blob => { const u = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  const text = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, '')), c => c.charCodeAt(0)));

  async function head() {
    const commit = (await api('git/ref/heads/main')).object.sha;
    const tree = (await api('git/commits/' + commit)).tree.sha;
    const list = (await api(`git/trees/${tree}?recursive=1`)).tree;
    return { commit, tree, list };
  }
  const cache = {}; // blob sha -> order
  async function load() {
    const h = await head();
    const orders = await Promise.all(h.list.filter(f => /^_orders\/[a-z0-9-]+\.json$/.test(f.path)).map(async f =>
      cache[f.sha] ||= JSON.parse(text((await api('git/blobs/' + f.sha)).content))));
    return { ...h, orders, folders: h.list.filter(f => f.type === 'tree' && !f.path.includes('/')).map(f => f.path) };
  }
  // files: {path: string | Blob}. extra(state) returns more files that depend on the current repo contents.
  async function commit(message, files, extra, check) {
    const made = {};
    for (const [p, c] of Object.entries(files)) made[p] = typeof c === 'string' ? { content: c } : { sha: (await api('git/blobs', { method: 'POST', body: { content: await b64(c), encoding: 'base64' } })).sha };
    for (let turn = 0; ; turn++) {
      const s = await load(); check(s);
      const all = { ...made }; for (const [p, c] of Object.entries(extra(s))) all[p] = { content: c };
      const tree = await api('git/trees', { method: 'POST', body: { base_tree: s.tree, tree: Object.entries(all).map(([path, v]) => ({ path, mode: '100644', type: 'blob', ...v })) } });
      const c = await api('git/commits', { method: 'POST', body: { message, tree: tree.sha, parents: [s.commit] } });
      try { await api('git/refs/heads/main', { method: 'PATCH', body: { sha: c.sha, force: false } }); return; }
      catch (e) { if (turn || ![409, 422].includes(e.status)) throw e; } // someone pushed meanwhile: rebuild on top once
    }
  }
  return { load, commit, get on() { return !!token; },
    connect(t) { token = t.trim(); try { sessionStorage.setItem(KEY, token); } catch {} },
    forget() { token = ''; try { sessionStorage.removeItem(KEY); } catch {} } };
})();
