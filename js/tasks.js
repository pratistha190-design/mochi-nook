/* Tasks for the Focus page. Load this AFTER js/app.js. */
(function () {
  var fg = document.getElementById('fgrid'), c2 = document.getElementById('time');
  if (!fg || !c2) return;
  c2 = c2.closest('.card');

  if (typeof PXS !== 'undefined' && !PXS.chk) PXS.chk = ['......k', '.....kk', 'k...kk.', 'kk.kk..', '.kkk...', '..k....'];

  function cleanTasks(a) {
    return (Array.isArray(a) ? a : []).filter(function (t) { return t && typeof t === 'object'; }).slice(0, 100).map(function (t) {
      return { id: String(t.id || Date.now() + '' + Math.random()).slice(0, 30), t: String(t.t || '').slice(0, 80), done: !!t.done, min: Math.max(0, Math.min(99999, Math.floor(+t.min || 0))) };
    }).filter(function (t) { return t.t; });
  }
  function fixCur() { if (!S.tasks.some(function (t) { return t.id == S.curTask && !t.done; })) S.curTask = null; }
  S.tasks = cleanTasks(S.tasks); fixCur();

  var tk = document.createElement('div');
  tk.id = 'tk'; tk.className = 'card px';
  tk.innerHTML = "<h2><span>Tasks</span><small id='tcount'></small></h2>" +
    "<div class='tadd'><input class='px' id='tin' maxlength='80' placeholder='Add a task...' aria-label='New task'><button class='px go' id='tbtn'>Add</button></div>" +
    "<div id='tl'></div><div><button class='px sm' id='tclr'>Clear completed</button></div>";
  var col = document.createElement('div'); col.id = 'fcol';
  c2.before(col); col.append(c2, tk);

  function render() {
    S.tasks = cleanTasks(S.tasks); fixCur();
    var L = document.getElementById('tl'); L.innerHTML = '';
    var act = S.tasks.filter(function (t) { return !t.done; }), dn = S.tasks.filter(function (t) { return t.done; });
    document.getElementById('tcount').textContent = dn.length + '/' + S.tasks.length + ' done';
    if (!S.tasks.length) { var e = document.createElement('small'); e.textContent = 'No tasks yet. Add one, then focus on it.'; L.appendChild(e); }
    act.concat(dn).forEach(function (t) {
      var r = document.createElement('div');
      r.className = 'px trow' + (t.done ? ' done' : '') + (t.id == S.curTask ? ' cur' : '');
      r.dataset.id = t.id;
      r.innerHTML = "<button class='px chk' data-a='tick'></button><span class='tx'></span><span class='tm'></span><button class='px sm' data-a='cur'></button><button class='px sm' data-a='del' aria-label='Delete task'>\u00d7</button>";
      var ck = r.querySelector('.chk');
      ck.innerHTML = t.done && typeof pxi === 'function' ? pxi('chk', '18px') : '';
      ck.setAttribute('aria-label', t.done ? 'Mark as not done' : 'Mark as done');
      r.querySelector('.tx').textContent = t.t;
      r.querySelector('.tm').textContent = t.min ? t.min + 'm' : '';
      var cb = r.querySelector('[data-a=cur]');
      if (t.done) cb.hidden = true; else cb.textContent = t.id == S.curTask ? 'Focusing' : 'Focus on';
      L.appendChild(r);
    });
  }

  function reward() {
    var d = dk(); if (!S.tr || S.tr.d != d) S.tr = { d: d, n: 0 };
    chime(); hop();
    if (S.tr.n < 5) { S.tr.n++; S.pts += 2; hud(); say('Task done! +2\u2605'); } else say('Task done!');
  }
  function add() {
    var i = document.getElementById('tin'), v = i.value.trim().slice(0, 80);
    if (!v) return;
    if (S.tasks.length >= 100) return say('That is a lot of tasks! Finish a few first.');
    S.tasks.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: v, done: false, min: 0 });
    i.value = ''; save(); render();
  }
  document.getElementById('tin').onkeydown = function (e) { if (e.key == 'Enter') add(); };
  tk.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id == 'tbtn') return add();
    if (b.id == 'tclr') { S.tasks = S.tasks.filter(function (t) { return !t.done; }); save(); return render(); }
    var r = b.closest('.trow'); if (!r) return;
    var t = S.tasks.find(function (x) { return x.id == r.dataset.id; }); if (!t) return;
    var a = b.dataset.a;
    if (a == 'tick') { t.done = !t.done; if (t.done) { if (S.curTask == t.id) S.curTask = null; reward(); } }
    if (a == 'cur') S.curTask = S.curTask == t.id ? null : t.id;
    if (a == 'del') { S.tasks = S.tasks.filter(function (x) { return x !== t; }); if (S.curTask == t.id) S.curTask = null; }
    save(); render();
  };

  /* log focused minutes on the task you picked */
  var f2 = finish;
  finish = function (done) {
    var was = T, d = dur, id = S.curTask, el = was ? Math.floor((Date.now() - was.start) / 60000) : 0;
    f2(done);
    if (was && id) { var t = S.tasks.find(function (x) { return x.id == id; }), m = done ? d : el; if (t && m > 0) { t.min += m; save(); render(); } }
  };
  /* keep tasks safe after "Restore from backup" */
  var ap = applyS;
  applyS = function (d) { ap(d); S.tasks = cleanTasks(S.tasks); fixCur(); render(); };

  render();
})();
