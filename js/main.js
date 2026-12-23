(function () {
  'use strict';

  var DATA = window.PANEL_DATA || { groups: [], scripts: [] };
  var cs = new CSInterface();

  var FAV_KEY = 'aipanel.favs.v1';

  var state = {
    mode: 'sections',   // sections | fav
    query: '',
    favs: {},
    running: null,
    active: '',         // 当前高亮的分组
    lock: 0
  };

  var EXT_JSX_DIR = '';

  var el = {
    tabs: document.getElementById('tabs'),
    list: document.getElementById('list'),
    q: document.getElementById('q'),
    qClear: document.getElementById('qClear'),
    count: document.getElementById('count'),
    status: document.getElementById('status'),
    hint: document.getElementById('hint'),
    empty: document.getElementById('empty'),
    emptyTxt: document.querySelector('.empty-txt'),
    toast: document.getElementById('toast')
  };

  /* ---------------- 存储 ---------------- */
  function loadFavs() {
    try {
      state.favs = JSON.parse(localStorage.getItem(FAV_KEY) || '{}') || {};
    } catch (e) { state.favs = {}; }
  }

  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favs)); } catch (e) {}
  }

  function favCount() {
    return DATA.scripts.filter(function (s) { return state.favs[s.id]; }).length;
  }

  /* ---------------- 工具 ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var toastTimer = null;
  function toast(msg, isErr) {
    el.toast.textContent = msg;
    el.toast.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.className = 'toast' + (isErr ? ' err' : '');
    }, isErr ? 6000 : 2200);
  }

  function setStatus(text, cls) {
    el.status.textContent = text;
    el.status.className = 'status' + (cls ? ' ' + cls : '');
  }

  function match(s) {
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (s.name + ' ' + s.en).toLowerCase().indexOf(q) > -1;
  }

  function groupList() {
    return DATA.groups.filter(function (g) { return g.key !== 'all'; });
  }

  function groupHasMatch(key) {
    for (var i = 0; i < DATA.scripts.length; i++) {
      var s = DATA.scripts[i];
      if (s.group === key && match(s)) return true;
    }
    return false;
  }

  function clearQuery() {
    el.q.value = '';
    state.query = '';
    el.qClear.className = 'qclear';
  }

  /* ---------------- 渲染：页签 ---------------- */
  function renderTabs() {
    var html = '';
    var n = favCount();
    var activeKey = state.mode === 'fav' ? 'fav' : state.active;
    var q = state.query.trim();

    html += '<button class="tab' + (activeKey === 'fav' ? ' on' : '') +
      (n === 0 ? ' dim' : '') + '" data-g="fav">常用<span class="n">' + n + '</span></button>';

    groupList().forEach(function (g) {
      var total = 0, c = 0;
      DATA.scripts.forEach(function (s) {
        if (s.group !== g.key) return;
        total++;
        if (!q || match(s)) c++;
      });
      html += '<button class="tab' + (activeKey === g.key ? ' on' : '') +
        (q && c === 0 ? ' dim' : '') + '" data-g="' + g.key + '">' + esc(g.label) +
        '<span class="n">' + (q ? c : total) + '</span></button>';
    });

    el.tabs.innerHTML = html;
  }

  /* ---------------- 渲染：卡片 ---------------- */
  function cardHtml(s) {
    return '<button class="card' + (state.running === s.id ? ' busy' : '') +
      '" data-id="' + s.id + '">' +
      '<span class="star' + (state.favs[s.id] ? ' on' : '') + '" data-fav="' + s.id + '" title="加入常用">★</span>' +
      '<span class="cn">' + esc(s.name) +
      (s.ui ? '<span class="dot-ui" title="自带设置窗口"></span>' : '') +
      '</span></button>';
  }

  /* ---------------- 渲染：分组列表 ---------------- */
  function renderSections() {
    var html = '';
    var shown = 0;

    groupList().forEach(function (g) {
      var items = DATA.scripts.filter(function (s) {
        return s.group === g.key && match(s);
      });
      if (!items.length) return;

      shown += items.length;

      html += '<div class="group">';
      html += '<div class="sec" data-g="' + g.key + '">' +
        '<span class="sec-bar"></span>' +
        '<span class="sec-name">' + esc(g.label) + '</span>' +
        '<span class="sec-n">' + items.length + '</span>' +
        '</div>';

      items.forEach(function (s) { html += cardHtml(s); });
      html += '</div>';
    });

    el.list.innerHTML = html;
    el.count.textContent = shown + ' / ' + DATA.scripts.length;
    el.empty.hidden = shown > 0;
    el.emptyTxt.textContent = '没有匹配的脚本';

    updateActive();
  }

  /* ---------------- 渲染：常用视图 ---------------- */
  function renderFavs() {
    var items = DATA.scripts.filter(function (s) {
      return state.favs[s.id] && match(s);
    });

    if (!items.length) {
      el.list.innerHTML = '';
      el.count.textContent = '0 / ' + DATA.scripts.length;
      el.empty.hidden = false;
      el.emptyTxt.textContent = state.query
        ? '常用里没有匹配的脚本'
        : '还没有收藏。鼠标移到卡片右上角，点 ★ 加入常用';
      return;
    }

    var html = '<div class="group">' +
      '<div class="sec"><span class="sec-bar"></span>' +
      '<span class="sec-name">常用</span>' +
      '<span class="sec-n">' + items.length + '</span></div>';

    items.forEach(function (s) { html += cardHtml(s); });
    html += '</div>';

    el.list.innerHTML = html;
    el.count.textContent = items.length + ' / ' + DATA.scripts.length;
    el.empty.hidden = true;
  }

  function render() {
    renderTabs();
    if (state.mode === 'fav') renderFavs();
    else renderSections();
  }

  /* ---------------- 滚动联动 ---------------- */
  function updateActive() {
    if (state.mode !== 'sections' || state.lock) return;

    var secs = el.list.querySelectorAll('.sec[data-g]');
    if (!secs.length) {
      if (state.active) {
        state.active = '';
        renderTabs();
      }
      return;
    }

    var top = el.list.scrollTop + 24;
    var current = secs[0].getAttribute('data-g');

    for (var i = 0; i < secs.length; i++) {
      if (secs[i].offsetTop <= top) current = secs[i].getAttribute('data-g');
      else break;
    }

    if (el.list.scrollTop + el.list.clientHeight >= el.list.scrollHeight - 4) {
      current = secs[secs.length - 1].getAttribute('data-g');
    }

    if (current !== state.active) {
      state.active = current;
      renderTabs();
    }
  }

  function scrollToGroup(key) {
    var target = el.list.querySelector('.sec[data-g="' + key + '"]');
    if (!target) return false;

    state.active = key;
    state.lock = Date.now() + 600;
    renderTabs();

    animateTo(Math.max(0, target.offsetTop - 1));
    return true;
  }

  // 自己算缓动，不依赖 CSS scroll-behavior（CEP 里偶尔不生效）
  var animId = 0;
  function animateTo(y) {
    var start = el.list.scrollTop;
    var dist = y - start;
    var myId = ++animId;

    if (Math.abs(dist) < 2) {
      el.list.scrollTop = y;
      state.lock = 0;
      updateActive();
      return;
    }

    var dur = Math.min(360, 140 + Math.abs(dist) * 0.12);
    var t0 = 0;
    var started = false;

    // 兜底：rAF 不触发时直接跳
    setTimeout(function () {
      if (started || myId !== animId) return;
      started = true;
      el.list.scrollTop = y;
      state.lock = 0;
      updateActive();
    }, 120);

    function step(ts) {
      if (myId !== animId || started) return;
      started = true;
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.list.scrollTop = start + dist * e;
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        state.lock = 0;
        updateActive();
      }
    }
    requestAnimationFrame(step);
  }

  /* ---------------- 执行 ---------------- */
  function runScript(s) {
    if (state.running) {
      var cur = DATA.scripts.filter(function (x) { return x.id === state.running; })[0];
      toast('正在运行：' + (cur ? cur.name : state.running) + '，请等它结束');
      return;
    }
    state.running = s.id;
    markBusy();
    setStatus('运行中 · ' + s.name, '');

    var path = EXT_JSX_DIR + '/' + s.file;
    cs.evalScript('panelRun(' + JSON.stringify(path) + ')', function (res) {
      state.running = null;
      markBusy();

      var raw = (res === undefined || res === null) ? '' : String(res);
      raw = raw.replace(/^"|"$/g, '');

      if (raw === 'OK') {
        setStatus('完成 · ' + s.name, 'ok');
        toast('已执行：' + s.name);
      } else {
        var msg = raw.replace(/^ERR\|?/, '');
        if (/^EvalScript error\.?$/i.test(msg)) {
          msg = '脚本通道未就绪（EvalScript error），请右键面板「重新加载」或重启 Illustrator';
        }
        setStatus('出错 · ' + s.name, 'err');
        toast(msg || '脚本执行失败（宿主没有返回结果）', true);
      }
    });
  }

  function markBusy() {
    var cards = el.list.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.toggle('busy', cards[i].getAttribute('data-id') === state.running);
    }
  }

  /* ---------------- 初始化 ---------------- */
  function initHost() {
    var ext = cs.getSystemPath(SystemPath.EXTENSION);
    EXT_JSX_DIR = ext ? (ext + '/jsx') : '';
    if (!EXT_JSX_DIR) {
      setStatus('未检测到 Illustrator 环境', 'err');
      return;
    }
    cs.evalScript('panelInit(' + JSON.stringify(EXT_JSX_DIR) + ')', function (res) {
      if (res === 'OK' || res === '"OK"') {
        setStatus('就绪 · ' + DATA.scripts.length + ' 个脚本', 'ok');
        el.hint.textContent = '★ 收藏常用';
      } else {
        setStatus('宿主初始化失败', 'err');
      }
    });
  }

  /* ---------------- 事件 ---------------- */
  el.tabs.addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (!t) return;
    var key = t.getAttribute('data-g');

    if (key === 'fav') {
      state.mode = 'fav';
      render();
      el.list.scrollTop = 0;
      return;
    }

    var wasFav = state.mode === 'fav';
    state.mode = 'sections';

    // 搜索过滤下点了没有命中的分组页签：清空搜索再跳转
    var cleared = false;
    if (state.query.trim() && !groupHasMatch(key)) {
      clearQuery();
      cleared = true;
    }

    if (wasFav || cleared) render();
    if (!scrollToGroup(key)) toast('这个分组下没有内容');
  });

  el.list.addEventListener('click', function (e) {
    var sec = e.target.closest('.sec[data-g]');
    if (sec) {
      scrollToGroup(sec.getAttribute('data-g'));
      return;
    }

    var star = e.target.closest('[data-fav]');
    if (star) {
      e.stopPropagation();
      var fid = star.getAttribute('data-fav');
      state.favs[fid] = !state.favs[fid];
      saveFavs();

      if (state.mode === 'fav') {
        // 常用视图里取消收藏，卡片要从列表消失
        render();
      } else {
        // 分组视图里只切星标和计数，不重绘列表（避免滚动跳动）
        star.classList.toggle('on', !!state.favs[fid]);
        renderTabs();
      }
      return;
    }

    var card = e.target.closest('.card');
    if (!card) return;
    var id = card.getAttribute('data-id');
    var s = DATA.scripts.filter(function (x) { return x.id === id; })[0];
    if (s) runScript(s);
  });

  el.list.addEventListener('scroll', function () {
    if (state.lock && Date.now() < state.lock) return;
    state.lock = 0;
    updateActive();
  });

  el.q.addEventListener('input', function () {
    state.query = el.q.value;
    el.qClear.className = 'qclear' + (state.query ? ' on' : '');
    render();
    el.list.scrollTop = 0;
  });

  el.qClear.addEventListener('click', function () {
    clearQuery();
    render();
    el.list.scrollTop = 0;
    el.q.focus();
  });

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
      e.preventDefault();
      el.q.focus();
      el.q.select();
    }
    if (e.key === 'Escape') {
      clearQuery();
      render();
      el.list.scrollTop = 0;
    }
  });

  /* ---------------- 启动 ---------------- */
  loadFavs();
  render();
  initHost();

})();
