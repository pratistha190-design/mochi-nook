/* Optional Supabase backend for the Friends tab (leaderboard and study rooms).
   It gives the app the same small API it uses inside Claude: claude.use('db' | 'room' | 'user').
   If js/config.js still has the placeholder values, this file does nothing and the app runs offline-only. */
(function () {
  var C = window.MOCHI_SB;
  if (!C || !C.url || !C.key || /YOUR/.test(C.url + C.key) || !window.supabase) return;
  var sb = window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, autoRefreshToken: true } });
  var uid = null, ready = null, LST = [];
  function refresh() { LST.forEach(function (f) { f(); }); }

  function auth() {
    if (!ready) {
      ready = (async function () {
        var s = (await sb.auth.getSession()).data.session;
        if (!s) {
          var r = await sb.auth.signInAnonymously();
          if (r.error) throw { code: r.error.code || 'auth_failed' };
          s = r.data.session;
        }
        uid = s.user.id;
        return uid;
      })();
      ready.catch(function () { ready = null; });
    }
    return ready;
  }

  var db = {
    collection: function (name) {
      if (name !== 'board') throw { code: 'unknown_collection' };
      return {
        onSnapshot: function (ok, fail) {
          var dead = false, ch = null, timer = 0;
          async function load() {
            var res = await sb.from('board').select('id,data').limit(500);
            if (dead) return;
            if (res.error) { if (fail) fail({ code: res.error.code || 'error' }); return; }
            ok({ docs: res.data.map(function (r) { return { id: r.id, data: function () { return r.data; } }; }) });
          }
          function later() { clearTimeout(timer); timer = setTimeout(load, 400); }
          LST.push(later);
          auth().then(function () {
            load();
            ch = sb.channel('board-changes')
              .on('postgres_changes', { event: '*', schema: 'public', table: 'board' }, later)
              .subscribe();
          }).catch(function (e) { if (fail) fail(e); });
          return function () { dead = true; clearTimeout(timer); LST = LST.filter(function (f) { return f !== later; }); if (ch) sb.removeChannel(ch); };
        }
      };
    },
    doc: function (path) {
      var p = String(path).split('/'), t = p[0], id = p[1];
      if (t !== 'board') throw { code: 'unknown_collection' };
      return {
        set: async function (d) {
          await auth();
          var r = await sb.from('board').upsert({ id: id, data: d, updated_at: new Date().toISOString() });
          if (r.error) throw { code: r.error.code || 'error' };
          refresh();
        },
        delete: async function () {
          await auth();
          var r = await sb.from('board').delete().eq('id', id);
          if (r.error) throw { code: r.error.code || 'error' };
          refresh();
        }
      };
    }
  };

  async function join(name) {
    await auth();
    var ch = sb.channel('room:' + name, { config: { presence: { key: uid }, broadcast: { self: false } } });
    var subs = [], ons = {};
    ch.on('presence', { event: 'sync' }, function () { subs.forEach(function (f) { f(); }); });
    ch.on('broadcast', { event: 'cheer' }, function (m) { (ons.cheer || []).forEach(function (f) { f({ data: m.payload }); }); });
    await new Promise(function (ok, no) {
      ch.subscribe(function (st) {
        if (st === 'SUBSCRIBED') ok();
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') no({ code: st });
      });
    });
    await ch.track({});
    return {
      peers: function () {
        var s = ch.presenceState();
        return Object.keys(s).map(function (k) {
          var metas = s[k] || [];
          return { peer: k, by: k, isMe: k === uid, kind: 'viewer', presence: metas[metas.length - 1] || {} };
        });
      },
      onPeers: function (f) { subs.push(f); return function () { subs = subs.filter(function (x) { return x !== f; }); }; },
      on: function (t, f) { (ons[t] = ons[t] || []).push(f); return function () { ons[t] = ons[t].filter(function (x) { return x !== f; }); }; },
      emit: function (t, d) { return ch.send({ type: 'broadcast', event: t, payload: d }); },
      presence: function (p) { return ch.track(p); },
      leave: function () { return sb.removeChannel(ch); }
    };
  }

  window.claude = {
    use: async function (n) {
      if (n === 'db') return db;
      if (n === 'room') return { join: join };
      if (n === 'user') return { id: function () { return auth(); } };
      throw new Error('unsupported: ' + n);
    }
  };
})();
