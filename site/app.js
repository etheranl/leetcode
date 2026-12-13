'use strict';

(() => {
  const PAGE_SIZE = 80;
  const STORAGE_DONE = 'lc_atlas_done_v1';
  const STORAGE_STAR = 'lc_atlas_star_v1';
  const STORAGE_THEME = 'lc_atlas_theme_v1';

  const state = {
    data: null,
    filtered: [],
    page: 1,
    query: '',
    plan: '',
    cat: '',
    diff: '',
    tag: '',
    status: 'all',
    sort: 'id-asc',
    lang: 'both',
    explLang: 'both',
    done: new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]')),
    star: new Set(JSON.parse(localStorage.getItem(STORAGE_STAR) || '[]')),
    activeId: null,
    activeMdCache: new Map(),
    activeCodeText: '',
    activeMermaid: '',
    diagramRenderedFor: null,
    zoom: 1,
    solBase: null,
  };

  const $ = (id) => document.getElementById(id);
  const encSeg = (s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
  const pad4 = (n) => String(n).padStart(4, '0');
  const diffRank = { Easy: 1, Medium: 2, Hard: 3 };

  const PLAN_LABELS = {
    '': 'All Problems / 全部题目',
    hot100: 'Hot 100 / 力扣热题',
    top150: 'Top Interview 150',
    blind75: 'Blind 75',
    js30: 'JS 30 Days & 67 Track',
  };

  // Theme initialization
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const preferDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (preferDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    configureMermaid(theme);
  }

  function configureMermaid(theme) {
    if (!window.mermaid) return;
    const isDark = theme === 'dark';
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      flowchart: { padding: 18, nodeSpacing: 42, rankSpacing: 44, curve: 'basis' },
      themeVariables: isDark
        ? {
            background: '#15213a',
            primaryColor: '#1e2d4a',
            primaryTextColor: '#e2e8f0',
            primaryBorderColor: '#38bdf8',
            lineColor: '#94a3b8',
            secondaryColor: '#0f172a',
            tertiaryColor: '#111a2e',
            edgeLabelBackground: '#15213a',
            fontFamily: 'Noto Sans SC, Space Grotesk, sans-serif',
            fontSize: '14px',
          }
        : {
            background: '#f8fafd',
            primaryColor: '#eff6ff',
            primaryTextColor: '#0f172a',
            primaryBorderColor: '#2563eb',
            lineColor: '#475569',
            secondaryColor: '#ffffff',
            tertiaryColor: '#f1f5f9',
            edgeLabelBackground: '#f8fafd',
            fontFamily: 'Noto Sans SC, Space Grotesk, sans-serif',
            fontSize: '14px',
          },
    });
  }

  function saveSets() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...state.done]));
    localStorage.setItem(STORAGE_STAR, JSON.stringify([...state.star]));
  }

  async function detectSolutionsBase() {
    // Deployed GitHub Pages serves ./solutions/; local dev from repo root serves ../solutions/
    for (const base of ['./solutions/', '../solutions/']) {
      try {
        const r = await fetch(`${base}0001%20Two%20Sum/README.md`, { method: 'HEAD' });
        if (r.ok) return base;
      } catch {}
    }
    return 'https://raw.githubusercontent.com/etheranl/leetcode/master/solutions/';
  }

  function renderRail() {
    const { problems, plans, topTags } = state.data;
    $('totalBadge').textContent = problems.length.toLocaleString();

    // Study plans
    const planItems = [
      { key: '', label: PLAN_LABELS[''], count: problems.length },
      ...plans.map((pl) => ({ key: pl.key, label: PLAN_LABELS[pl.key] || pl.key, count: pl.count })),
    ];
    $('planList').innerHTML = planItems
      .map((it) => `<button class="rail-item ${state.plan === it.key ? 'active' : ''}" data-plan="${it.key}"><span>${it.label}</span><span class="cnt">${it.count}</span></button>`)
      .join('');

    // Categories
    const cats = ['Algorithms', 'JavaScript', 'Database', 'pandas', 'Concurrency', 'Shell'];
    const catCounts = new Map();
    for (const p of problems) catCounts.set(p.cat, (catCounts.get(p.cat) || 0) + 1);
    $('catList').innerHTML = cats
      .filter((c) => catCounts.has(c))
      .map((c) => `<button class="rail-item ${state.cat === c ? 'active' : ''}" data-cat="${c}"><span>${c === 'pandas' ? 'Pandas' : c}</span><span class="cnt">${catCounts.get(c)}</span></button>`)
      .join('');

    // Top tags
    $('tagCloud').innerHTML = topTags
      .slice(0, 24)
      .map((t) => `<button class="tag-btn ${state.tag === t.name ? 'active' : ''}" data-tag="${t.name}">${t.name} <span>${t.count}</span></button>`)
      .join('');
  }

  function updateProgress() {
    const scope = state.plan
      ? state.data.problems.filter((p) => p.plans.includes(state.plan))
      : state.data.problems;
    let doneTotal = 0, easy = 0, med = 0, hard = 0;
    for (const p of scope) {
      if (state.done.has(p.id)) {
        doneTotal++;
        if (p.diff === 'Easy') easy++;
        else if (p.diff === 'Medium') med++;
        else hard++;
      }
    }
    const pct = scope.length ? (doneTotal / scope.length) * 100 : 0;
    $('progressText').textContent = `${doneTotal.toLocaleString()} / ${scope.length.toLocaleString()}`;
    $('progressFill').style.width = `${pct.toFixed(2)}%`;
    $('progressSplit').innerHTML = `
      <span class="diff-dot easy">Easy ${easy}</span>
      <span class="diff-dot medium">Med ${med}</span>
      <span class="diff-dot hard">Hard ${hard}</span>
    `;
  }

  function applyFilters() {
    const q = state.query.trim().toLowerCase();
    const numQ = /^\d+$/.test(q) ? parseInt(q, 10) : null;
    let list = state.data.problems.filter((p) => {
      if (state.plan && !p.plans.includes(state.plan)) return false;
      if (state.cat && p.cat !== state.cat) return false;
      if (state.diff && p.diff !== state.diff) return false;
      if (state.tag && !p.tags.includes(state.tag)) return false;
      if (state.status === 'done' && !state.done.has(p.id)) return false;
      if (state.status === 'todo' && state.done.has(p.id)) return false;
      if (state.status === 'star' && !state.star.has(p.id)) return false;
      if (q) {
        if (numQ !== null && String(p.id).includes(q)) return true;
        if (p.en.toLowerCase().includes(q)) return true;
        if (p.cn && p.cn.toLowerCase().includes(q)) return true;
        if (p.slug.includes(q)) return true;
        if (p.tags.some((t) => t.toLowerCase().includes(q))) return true;
        return false;
      }
      return true;
    });

    if (state.sort === 'id-desc') list = list.slice().sort((a, b) => b.id - a.id);
    else if (state.sort === 'diff-asc') list = list.slice().sort((a, b) => (diffRank[a.diff] - diffRank[b.diff]) || (a.id - b.id));
    else if (state.sort === 'diff-desc') list = list.slice().sort((a, b) => (diffRank[b.diff] - diffRank[a.diff]) || (a.id - b.id));

    state.filtered = list;
    state.page = 1;
    renderTable();
    updateProgress();
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderTable() {
    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = state.filtered.slice(start, start + PAGE_SIZE);

    $('resultCount').textContent = `${total.toLocaleString()} problems`;
    const activeParts = [];
    if (state.plan) activeParts.push(PLAN_LABELS[state.plan]);
    if (state.cat) activeParts.push(state.cat);
    if (state.diff) activeParts.push(state.diff);
    if (state.tag) activeParts.push(`#${state.tag}`);
    if (state.status !== 'all') activeParts.push(state.status);
    $('activeFilterLabel').textContent = activeParts.join(' · ');
    $('clearBtn').hidden = !activeParts.length && !state.query;

    const tbody = $('problemBody');
    $('emptyState').hidden = total > 0;
    $('pager').hidden = total <= PAGE_SIZE;

    tbody.innerHTML = slice.map((p) => {
      const isDone = state.done.has(p.id);
      const isStar = state.star.has(p.id);
      const ext = p.file.split('.').pop().toUpperCase();
      let titleHtml = '';
      if (state.lang === 'cn') {
        titleHtml = `<div class="title-main">${escapeHtml(p.cn || p.en)}${p.paid ? '<span class="mini-badge">🔒</span>' : ''}${p.img ? '<span class="mini-badge">图</span>' : ''}</div>`;
      } else if (state.lang === 'en') {
        titleHtml = `<div class="title-main">${escapeHtml(p.en)}${p.paid ? '<span class="mini-badge">🔒</span>' : ''}${p.img ? '<span class="mini-badge">IMG</span>' : ''}</div>`;
      } else {
        titleHtml = `<div class="title-main">${escapeHtml(p.cn || p.en)}${p.paid ? '<span class="mini-badge">🔒</span>' : ''}${p.img ? '<span class="mini-badge">图</span>' : ''}</div><div class="title-sub">${escapeHtml(p.en)}</div>`;
      }
      const tagsHtml = p.tags.slice(0, 3).map((t) => `<span class="row-tag">${escapeHtml(t)}</span>`).join('');
      return `
        <tr data-id="${p.id}" class="${isDone ? 'is-done' : ''}">
          <td class="col-chk"><button class="chk-btn ${isDone ? 'on' : ''}" data-act="done" data-id="${p.id}" title="Toggle done">${isDone ? '✓' : '○'}</button></td>
          <td class="col-star"><button class="star-btn ${isStar ? 'on' : ''}" data-act="star" data-id="${p.id}" title="Toggle bookmark">${isStar ? '★' : '☆'}</button></td>
          <td class="col-id mono">#${pad4(p.id)}</td>
          <td class="col-title">${titleHtml}</td>
          <td class="col-diff"><span class="diff-pill ${p.diff}">${p.diff}</span></td>
          <td class="col-tags"><div class="row-tags">${tagsHtml}</div></td>
          <td class="col-lang"><span class="lang-badge">${ext}</span></td>
        </tr>
      `;
    }).join('');

    $('pageInfo').textContent = `Page ${state.page} / ${totalPages}`;
    $('prevPage').disabled = state.page <= 1;
    $('nextPage').disabled = state.page >= totalPages;
  }

  function parseReadmeSections(md) {
    const grab = (heading) => {
      const idx = md.indexOf(`\n${heading}\n`);
      if (idx < 0) return '';
      const start = idx + heading.length + 2;
      const next = md.slice(start).search(/\n(?:## |---\n\n## )/);
      return (next < 0 ? md.slice(start) : md.slice(start, start + next)).trim();
    };
    const desc = grab('## 题目描述');
    const explCn = grab('## 解题思路（中文）');
    const explEn = grab('## Solution Explanation (English)');
    const diagramBlock = grab('## 解法图示 / Diagram');
    const codeBlock = grab('## 代码实现 / Implementation');
    const refs = grab('## 参考与致谢 / References & Acknowledgements');

    const mmdMatch = /```mermaid\n([\s\S]*?)\n```/.exec(diagramBlock);
    const codeMatch = /```[a-z]*\n([\s\S]*?)\n```/.exec(codeBlock);
    return {
      desc,
      explCn,
      explEn,
      mermaid: mmdMatch ? mmdMatch[1].trim() : '',
      code: codeMatch ? codeMatch[1] : '',
      refs,
    };
  }

  function renderMarkdownWithMath(el, mdText) {
    el.innerHTML = window.marked ? window.marked.parse(mdText) : `<pre>${escapeHtml(mdText)}</pre>`;
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    }
  }

  async function renderDiagram() {
    const canvas = $('dDiagram');
    if (!state.activeMermaid) {
      canvas.innerHTML = '<p class="muted">No Mermaid diagram found for this problem.</p>';
      return;
    }
    if (state.diagramRenderedFor === `${state.activeId}:${document.documentElement.dataset.theme}`) return;
    canvas.innerHTML = '<p class="muted">Rendering diagram…</p>';
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const uid = `mmd_${state.activeId}_${Date.now()}`;
      const { svg } = await window.mermaid.render(uid, state.activeMermaid);
      canvas.innerHTML = svg;
      state.diagramRenderedFor = `${state.activeId}:${document.documentElement.dataset.theme}`;
      applyZoom();
    } catch (e) {
      canvas.innerHTML = `<pre class="code-block">${escapeHtml(state.activeMermaid)}</pre>`;
    }
  }

  function applyZoom() {
    $('zoomLabel').textContent = `${Math.round(state.zoom * 100)}%`;
    const svg = $('dDiagram').querySelector('svg');
    if (svg) svg.style.transform = `scale(${state.zoom})`;
  }

  function updateExplLangView() {
    $('dExplCn').hidden = state.explLang === 'en';
    $('dExplEn').hidden = state.explLang === 'cn';
  }

  function switchDrawerTab(tab) {
    document.querySelectorAll('#drawerTabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    if (tab === 'diagram') renderDiagram();
  }

  async function openProblem(id, initialTab = 'desc') {
    const p = state.data.problems.find((x) => x.id === id);
    if (!p) return;
    state.activeId = id;
    state.zoom = 1;
    state.diagramRenderedFor = null;
    history.replaceState(null, '', initialTab && initialTab !== 'desc' ? `#${id}/${initialTab}` : `#${id}`);

    $('dId').textContent = `#${pad4(p.id)}`;
    $('dDiff').textContent = p.diff;
    $('dDiff').className = `diff-pill ${p.diff}`;
    $('dCat').textContent = p.cat;
    $('dPaid').hidden = !p.paid;
    $('dTitle').textContent = p.cn && p.cn !== p.en ? `${p.cn} · ${p.en}` : p.en;
    syncDrawerButtons();

    const ghDir = `https://github.com/etheranl/leetcode/tree/master/solutions/${encSeg(p.dir)}`;
    const ghFile = `https://github.com/etheranl/leetcode/blob/master/solutions/${encSeg(p.dir)}/${encSeg(p.file)}`;
    $('dLinks').innerHTML = `
      <a href="https://leetcode.cn/problems/${p.slug}/description/" target="_blank" rel="noopener">力扣中文 ↗</a>
      <a href="https://leetcode.com/problems/${p.slug}/description/" target="_blank" rel="noopener">LeetCode EN ↗</a>
      <a href="${ghFile}" target="_blank" rel="noopener">GitHub Source ↗</a>
      <a href="${ghDir}" target="_blank" rel="noopener">GitHub Folder ↗</a>
    `;

    // Reset spoiler guard & default to Statement tab
    $('spoilerGate').hidden = false;
    $('explContent').hidden = true;
    switchDrawerTab('desc');
    $('dDesc').innerHTML = '<p class="muted">Loading problem…</p>';
    $('drawerBackdrop').hidden = false;
    $('drawer').classList.add('open');
    $('drawer').setAttribute('aria-hidden', 'false');

    const dirUrl = `${state.solBase}${encSeg(p.dir)}/`;
    let md = state.activeMdCache.get(id);
    if (!md) {
      try {
        const r = await fetch(`${dirUrl}README.md`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        md = await r.text();
        state.activeMdCache.set(id, md);
      } catch (e) {
        $('dDesc').innerHTML = `<p class="muted">Could not load local README (${escapeHtml(e.message)}). <a href="${ghDir}" target="_blank" rel="noopener">Open on GitHub ↗</a></p>`;
        return;
      }
    }

    // Rewrite relative ./images/ paths so images load cleanly from solutions/<dir>/images/
    const rewriteImgs = (s) => s
      .replace(/src="\.\/images\//g, `src="${dirUrl}images/`)
      .replace(/\]\(\.\/images\//g, `](${dirUrl}images/`);

    const sec = parseReadmeSections(md);
    $('dDesc').innerHTML = rewriteImgs(sec.desc);
    renderMarkdownWithMath($('dExplCn'), `<div class="expl-lang-badge">中文详解</div>\n\n${rewriteImgs(sec.explCn)}`);
    renderMarkdownWithMath($('dExplEn'), `<div class="expl-lang-badge">English Explanation</div>\n\n${rewriteImgs(sec.explEn)}`);
    updateExplLangView();

    state.activeMermaid = sec.mermaid;
    state.activeCodeText = sec.code;
    $('dCodeFile').textContent = p.file;
    $('dCliHint').textContent = `npm run practice -- ${p.id}`;
    $('dCode').textContent = sec.code;
    renderMarkdownWithMath($('dRefs'), sec.refs);
    if (initialTab && initialTab !== 'desc') switchDrawerTab(initialTab);
  }

  function closeDrawer() {
    $('drawer').classList.remove('open');
    $('drawer').setAttribute('aria-hidden', 'true');
    $('drawerBackdrop').hidden = true;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }

  function syncDrawerButtons() {
    const done = state.done.has(state.activeId);
    const star = state.star.has(state.activeId);
    $('dDoneBtn').textContent = done ? '✓ Solved' : 'Mark Done';
    $('dDoneBtn').classList.toggle('done-active', done);
    $('dStarBtn').textContent = star ? '★' : '☆';
    $('dStarBtn').style.color = star ? '#f59e0b' : '';
  }

  function stepProblem(delta) {
    const idx = state.filtered.findIndex((p) => p.id === state.activeId);
    if (idx < 0) return;
    const next = state.filtered[idx + delta];
    if (next) openProblem(next.id);
  }

  function toggleSet(set, id) {
    if (set.has(id)) set.delete(id);
    else set.add(id);
    saveSets();
    renderTable();
    updateProgress();
    if (state.activeId === id) syncDrawerButtons();
  }

  function bindEvents() {
    let searchTimer = null;
    $('searchInput').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = e.target.value;
        applyFilters();
      }, 90);
    });

    $('planList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-plan]');
      if (!btn) return;
      state.plan = btn.dataset.plan;
      if (state.plan) state.cat = '';
      renderRail();
      applyFilters();
      closeMobileRail();
    });

    $('catList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = state.cat === btn.dataset.cat ? '' : btn.dataset.cat;
      if (state.cat) state.plan = '';
      renderRail();
      applyFilters();
      closeMobileRail();
    });

    $('diffChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-diff]');
      if (!btn) return;
      state.diff = btn.dataset.diff;
      document.querySelectorAll('#diffChips button').forEach((b) => b.classList.toggle('active', b === btn));
      applyFilters();
    });

    $('tagCloud').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      state.tag = state.tag === btn.dataset.tag ? '' : btn.dataset.tag;
      renderRail();
      applyFilters();
    });

    $('statusSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      state.status = btn.dataset.status;
      document.querySelectorAll('#statusSwitch button').forEach((b) => b.classList.toggle('active', b === btn));
      applyFilters();
    });

    $('langSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]');
      if (!btn) return;
      state.lang = btn.dataset.lang;
      document.querySelectorAll('#langSwitch button').forEach((b) => b.classList.toggle('active', b === btn));
      renderTable();
    });

    $('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      applyFilters();
    });

    const resetAll = () => {
      state.query = '';
      state.plan = '';
      state.cat = '';
      state.diff = '';
      state.tag = '';
      state.status = 'all';
      $('searchInput').value = '';
      document.querySelectorAll('#diffChips button').forEach((b) => b.classList.toggle('active', b.dataset.diff === ''));
      document.querySelectorAll('#statusSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.status === 'all'));
      renderRail();
      applyFilters();
    };
    $('clearBtn').addEventListener('click', resetAll);
    $('emptyResetBtn').addEventListener('click', resetAll);

    $('problemBody').addEventListener('click', (e) => {
      const actBtn = e.target.closest('[data-act]');
      if (actBtn) {
        e.stopPropagation();
        const id = +actBtn.dataset.id;
        toggleSet(actBtn.dataset.act === 'done' ? state.done : state.star, id);
        return;
      }
      const tr = e.target.closest('tr[data-id]');
      if (tr) openProblem(+tr.dataset.id);
    });

    $('prevPage').addEventListener('click', () => { state.page--; renderTable(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    $('nextPage').addEventListener('click', () => { state.page++; renderTable(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    $('randomBtn').addEventListener('click', () => {
      const pool = state.filtered.length ? state.filtered : state.data.problems;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) openProblem(pick.id);
    });

    $('themeBtn').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem(STORAGE_THEME, next);
      configureMermaid(next);
      state.diagramRenderedFor = null;
      if ($('tab-diagram').classList.contains('active') && state.activeId) renderDiagram();
    });

    // Drawer controls
    $('dCloseBtn').addEventListener('click', closeDrawer);
    $('drawerBackdrop').addEventListener('click', closeDrawer);
    $('dDoneBtn').addEventListener('click', () => toggleSet(state.done, state.activeId));
    $('dStarBtn').addEventListener('click', () => toggleSet(state.star, state.activeId));
    $('dPrevBtn').addEventListener('click', () => stepProblem(-1));
    $('dNextBtn').addEventListener('click', () => stepProblem(1));

    $('drawerTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (btn) switchDrawerTab(btn.dataset.tab);
    });

    $('revealExplBtn').addEventListener('click', () => {
      $('spoilerGate').hidden = true;
      $('explContent').hidden = false;
    });
    $('hideExplBtn').addEventListener('click', () => {
      $('spoilerGate').hidden = false;
      $('explContent').hidden = true;
    });
    $('explLangSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-elang]');
      if (!btn) return;
      state.explLang = btn.dataset.elang;
      document.querySelectorAll('#explLangSwitch button').forEach((b) => b.classList.toggle('active', b === btn));
      updateExplLangView();
    });

    $('zoomInBtn').addEventListener('click', () => { state.zoom = Math.min(2.2, +(state.zoom + 0.15).toFixed(2)); applyZoom(); });
    $('zoomOutBtn').addEventListener('click', () => { state.zoom = Math.max(0.5, +(state.zoom - 0.15).toFixed(2)); applyZoom(); });
    $('zoomResetBtn').addEventListener('click', () => { state.zoom = 1; applyZoom(); });

    $('copyCodeBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.activeCodeText);
        $('copyCodeBtn').textContent = 'Copied ✓';
        setTimeout(() => { $('copyCodeBtn').textContent = 'Copy Code'; }, 1400);
      } catch {}
    });

    // Mobile rail
    const closeMobileRail = () => {
      $('rail').classList.remove('open');
      $('railBackdrop').classList.remove('open');
    };
    $('menuBtn').addEventListener('click', () => {
      $('rail').classList.toggle('open');
      $('railBackdrop').classList.toggle('open');
    });
    $('railBackdrop').addEventListener('click', closeMobileRail);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== $('searchInput')) {
        e.preventDefault();
        $('searchInput').focus();
      } else if (e.key === 'Escape') {
        closeDrawer();
        closeMobileRail();
      }
    });
  }

  async function boot() {
    initTheme();
    bindEvents();
    const [res, solBase] = await Promise.all([fetch('./data.json'), detectSolutionsBase()]);
    state.data = await res.json();
    state.solBase = solBase;
    renderRail();
    applyFilters();

    const hashMatch = /^#(\d+)(?:\/(desc|expl|diagram|code))?$/.exec(location.hash);
    if (hashMatch) openProblem(+hashMatch[1], hashMatch[2] || 'desc');
  }

  boot().catch((err) => {
    $('resultCount').textContent = `Failed to load data.json: ${err.message}`;
  });
})();
