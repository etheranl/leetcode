'use strict';

(() => {
  const PAGE_SIZE = 80;
  const STORAGE_DONE = 'sieve_done_v1';
  const STORAGE_STAR = 'sieve_star_v1';
  const STORAGE_THEME = 'sieve_theme_v1';
  const STORAGE_LANG = 'sieve_lang_v2';
  const STORAGE_CODE_LANG = 'sieve_code_lang_v1';

  // Complete CN -> EN tag dictionary (100% coverage of all 163 tags in data.json)
  const TAG_EN = {
    '数组': 'Array', '哈希表': 'Hash Table', '递归': 'Recursion', '链表': 'Linked List',
    '数学': 'Math', '字符串': 'String', '滑动窗口': 'Sliding Window', '二分查找': 'Binary Search',
    '分治': 'Divide & Conquer', '双指针': 'Two Pointers', '动态规划': 'Dynamic Programming',
    'Manacher 算法': 'Manacher', '贪心': 'Greedy', '字典树': 'Trie', '排序': 'Sorting',
    '回溯': 'Backtracking', '栈': 'Stack', '括号序列': 'Parentheses', '堆（优先队列）': 'Heap',
    '堆': 'Heap', '归并排序': 'Merge Sort', '锦标赛排序': 'Tournament Sort',
    '字符串匹配': 'String Matching', 'KMP 算法': 'KMP', 'Boyer–Moore 算法': 'Boyer–Moore',
    '扩展 KMP': 'Z-Function', '位运算': 'Bit Manipulation', '矩阵': 'Matrix', 'X 算法': 'Algorithm X',
    '单调栈': 'Monotonic Stack', '模拟': 'Simulation', '快速排序': 'Quick Sort',
    '组合数学': 'Combinatorics', '牛顿迭代法': "Newton's Method", '记忆化': 'Memoization',
    '冒泡排序': 'Bubble Sort', '深度优先搜索': 'DFS', '区间最值查询': 'RMQ', '树': 'Tree',
    '二叉树': 'Binary Tree', '二叉搜索树': 'BST', '广度优先搜索': 'BFS', '树形 DP': 'Tree DP',
    '双向搜索': 'Bidirectional Search', '并查集': 'Union Find', '图': 'Graph',
    'Floyd 判圈算法': 'Cycle Detection', '设计': 'Design', '双向链表': 'Doubly-Linked List',
    '几何': 'Geometry', '最大公约数': 'GCD', '欧几里得算法': 'Euclidean', '交互': 'Interactive',
    '桶排序': 'Bucket Sort', '基数排序': 'Radix Sort', '抽屉原理': 'Pigeonhole', '计数': 'Counting',
    '摩尔投票算法': 'Boyer–Moore Voting', '数据流': 'Data Stream', '迭代器': 'Iterator',
    '数据库': 'Database', '哈希函数': 'Hash Function', '滚动哈希': 'Rolling Hash', 'Shell': 'Shell',
    '枚举': 'Enumeration', '数论': 'Number Theory', '素性测试': 'Primality Test', '筛法': 'Sieve',
    '素数筛法': 'Prime Sieve', '拓扑排序': 'Topological Sort', '有向无环图': 'DAG',
    '前缀和': 'Prefix Sum', '快速选择': 'Quickselect', '树状数组': 'Fenwick Tree',
    '线段树': 'Segment Tree', '有序集合': 'Ordered Set', '扫描线': 'Line Sweep', '队列': 'Queue',
    '最近公共祖先': 'LCA', '单调队列': 'Monotonic Queue', '质因数分解': 'Factorization',
    '计数排序': 'Counting Sort', '背包问题': 'Knapsack', '完全背包': 'Unbounded Knapsack',
    '脑筋急转弯': 'Brainteaser', '极小化极大': 'Minimax', '博弈': 'Game Theory', 'Nim 游戏': 'Nim Game',
    '无偏博弈': 'Impartial Game', '最长上升子序列': 'LIS', '线性代数': 'Linear Algebra',
    '树堆': 'Treap', '欧拉路径': 'Eulerian Path', '欧拉回路': 'Eulerian Circuit',
    '半欧拉图': 'Semi-Eulerian', '位掩码': 'Bitmask', '扩展欧几里得算法': 'Extended GCD',
    '裴蜀定理': "Bézout's Identity", '欧拉函数': "Euler's Totient", '欧拉定理': "Euler's Theorem",
    '随机化': 'Randomized', '水塘抽样': 'Reservoir Sampling', '最短路': 'Shortest Path',
    'Floyd 算法': 'Floyd–Warshall', 'Bellman–Ford 算法': 'Bellman–Ford', '0-1 背包': '0-1 Knapsack',
    '多边形': 'Polygon', '拒绝采样': 'Rejection Sampling', '概率与统计': 'Probability',
    '零和博弈': 'Zero-Sum Game', 'Dijkstra 算法': 'Dijkstra', 'A* 搜索': 'A* Search',
    '最长公共子序列': 'LCS', '凸包': 'Convex Hull', '平面最近点对': 'Closest Pair',
    'AC 自动机': 'Aho–Corasick', '欧拉图': 'Eulerian Graph', '图的着色': 'Graph Coloring',
    '二分图': 'Bipartite Graph', 'Kosaraju 算法': 'Kosaraju', 'Tarjan 强连通分量算法': 'Tarjan SCC',
    '中途相遇': 'Meet in the Middle', '三分查找': 'Ternary Search', '最小公倍数': 'LCM',
    '容斥原理': 'Inclusion–Exclusion', 'Tim 排序': 'Timsort', '最小表示法': 'Booth Algorithm',
    '哈密顿通路': 'Hamiltonian Path', '平面图': 'Planar Graph', '匈牙利算法': 'Hungarian',
    'SSP 算法': 'SSP Min-Cost Flow', '三角剖分': 'Triangulation', '后缀数组': 'Suffix Array',
    '图的匹配': 'Graph Matching', '最小费用流': 'Min-Cost Flow', '网络流': 'Network Flow',
    '多线程': 'Concurrency', '最小生成树': 'MST', '可持久化数据结构': 'Persistent DS',
    'Lyndon 分解': 'Lyndon Factorization', 'Kruskal 算法': 'Kruskal', 'Prim 算法': 'Prim',
    'Boruvka 算法': 'Borůvka', '桥': 'Bridges', '双连通分量': 'Biconnected Components',
    '最小割': 'Min Cut', '最大流': 'Max Flow', '最大匹配': 'Max Matching',
    'Edmonds–Karp 算法': 'Edmonds–Karp', 'Dinic 算法': 'Dinic', 'MPM 算法': 'MPM',
    'Push-Relabel 算法': 'Push-Relabel', '完美匹配': 'Perfect Matching',
    '强连通分量': 'SCC', '割点': 'Articulation Points', '费马小定理': "Fermat's Little Theorem",
    '混合背包': 'Mixed Knapsack', '最小圆覆盖': 'Smallest Enclosing Circle',
    'k 短路': 'K-th Shortest Path', '多重背包': 'Bounded Knapsack',
    'JavaScript': 'JavaScript', 'Algorithms': 'Algorithms', 'Pandas': 'Pandas',
  };

  // Pure single-language UI dictionaries (strictly zero bilingual mixing)
  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Sieve — JS · Go · Rust 力扣全解工坊',
      brandSub: 'JS · Go · Rust 算法工坊',
      searchPlaceholder: '搜索题号、题名或标签…',
      random: '随机一题',
      meterLabel: '刷题进度',
      tplLink: '三语言算法模板与避坑指南 ↗',
      plans: {
        '': '全部题库',
        hot100: '热题 100',
        top150: '面试经典 150',
        blind75: 'Blind 75',
        js30: 'JS 专题 67 题',
      },
      cats: {
        Algorithms: '算法',
        JavaScript: 'JavaScript',
        Database: '数据库',
        pandas: 'Pandas',
        Concurrency: '多线程并发',
        Shell: 'Shell 脚本',
      },
      diffs: { '': '全部', Easy: '简单', Medium: '中等', Hard: '困难' },
      hDiff: '难度',
      hLangFilter: '语言',
      allLangs: '全部',
      hCat: '分类',
      hTags: '算法标签',
      statuses: { all: '全部', todo: '未做', done: '已做', star: '收藏' },
      sorts: {
        'id-asc': '题号升序',
        'id-desc': '题号降序',
        'diff-asc': '由易到难',
        'diff-desc': '由难到易',
      },
      thDone: '状态',
      thStar: '收藏',
      thTitle: '题目',
      thDiff: '难度',
      thTags: '标签',
      thLang: '语言',
      countFmt: (n) => `共 ${n.toLocaleString()} 题`,
      pageFmt: (cur, tot) => `第 ${cur} / ${tot} 页`,
      prev: '上一页',
      next: '下一页',
      reset: '重置筛选',
      empty: '当前筛选条件下没有匹配的题目。',
      imgBadge: '图',
      premium: '会员题',
      markDone: '标记已做',
      solved: '已完成',
      tabs: { desc: '题面', expl: '思路', diagram: '流程图', code: '代码' },
      lcLink: '力扣题面 ↗',
      ghFile: 'GitHub 源码 ↗',
      ghDir: 'GitHub 目录 ↗',
      enNotice: null,
      spoilerTitle: '先独立思考再看题解',
      spoilerDesc: '建议先梳理数据结构、核心状态转移与时间复杂度，再展开完整解析。',
      revealBtn: '展开思路',
      explPaneLabel: '中文思路与复杂度分析',
      hideBtn: '收起思路',
      diagramPaneLabel: 'Mermaid 算法流程图',
      zoomReset: '重置',
      copyCode: '复制代码',
      copied: '已复制 ✓',
      loading: '正在加载题解…',
      noDiagram: '该题暂无流程图。',
      renderDiagram: '正在渲染流程图…',
      loadError: (msg) => `加载失败（${msg}）`,
      openGithub: '前往 GitHub 查看 ↗',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Sieve — JS · Go · Rust LeetCode Atlas',
      brandSub: 'JS · Go · Rust Atlas',
      searchPlaceholder: 'Search #id, title, or tag…',
      random: 'Random',
      meterLabel: 'Progress',
      tplLink: 'JS / Go / Rust Templates ↗',
      plans: {
        '': 'All Problems',
        hot100: 'Hot 100',
        top150: 'Top Interview 150',
        blind75: 'Blind 75',
        js30: '30 Days of JS',
      },
      cats: {
        Algorithms: 'Algorithms',
        JavaScript: 'JavaScript',
        Database: 'Database',
        pandas: 'Pandas',
        Concurrency: 'Concurrency',
        Shell: 'Shell',
      },
      diffs: { '': 'All', Easy: 'Easy', Medium: 'Medium', Hard: 'Hard' },
      hDiff: 'Difficulty',
      hLangFilter: 'Language',
      allLangs: 'All',
      hCat: 'Category',
      hTags: 'Topics',
      statuses: { all: 'All', todo: 'Todo', done: 'Done', star: 'Starred' },
      sorts: {
        'id-asc': '# Ascending',
        'id-desc': '# Descending',
        'diff-asc': 'Easy → Hard',
        'diff-desc': 'Hard → Easy',
      },
      thDone: 'Done',
      thStar: 'Star',
      thTitle: 'Problem',
      thDiff: 'Difficulty',
      thTags: 'Topics',
      thLang: 'Lang',
      countFmt: (n) => `${n.toLocaleString()} problems`,
      pageFmt: (cur, tot) => `Page ${cur} of ${tot}`,
      prev: 'Previous',
      next: 'Next',
      reset: 'Reset filters',
      empty: 'No problems match the active filters.',
      imgBadge: 'IMG',
      premium: 'Premium',
      markDone: 'Mark Solved',
      solved: 'Solved',
      tabs: { desc: 'Problem', expl: 'Approach', diagram: 'Flowchart', code: 'Code' },
      lcLink: 'LeetCode ↗',
      ghFile: 'GitHub Source ↗',
      ghDir: 'GitHub Folder ↗',
      enNotice: null,
      spoilerTitle: 'Think before peeking',
      spoilerDesc: 'Sketch the data structures, invariants, and complexity before revealing the walkthrough.',
      revealBtn: 'Reveal Approach',
      explPaneLabel: 'English Walkthrough & Complexity',
      hideBtn: 'Hide',
      diagramPaneLabel: 'Mermaid Algorithm Flowchart',
      zoomReset: 'Reset',
      copyCode: 'Copy Code',
      copied: 'Copied ✓',
      loading: 'Loading problem…',
      noDiagram: 'No flowchart available for this problem.',
      renderDiagram: 'Rendering flowchart…',
      loadError: (msg) => `Failed to load (${msg})`,
      openGithub: 'Open on GitHub ↗',
    },
  };

  function detectInitialLang() {
    const urlLang = new URLSearchParams(location.search).get('lang');
    if (urlLang === 'zh' || urlLang === 'en') return urlLang;
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === 'zh' || saved === 'en') return saved;
    return 'en';
  }

  const state = {
    data: null,
    filtered: [],
    page: 1,
    query: '',
    plan: '',
    cat: '',
    diff: '',
    langFilter: '',
    tag: '',
    status: 'all',
    sort: 'id-asc',
    lang: detectInitialLang(),
    prefCodeLang: new URLSearchParams(location.search).get('code') || localStorage.getItem(STORAGE_CODE_LANG) || 'javascript',
    activeCodeLang: 'javascript',
    done: new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]')),
    star: new Set(JSON.parse(localStorage.getItem(STORAGE_STAR) || '[]')),
    activeId: null,
    activeSec: null,
    activeMdCache: new Map(),
    enChunkCache: new Map(),
    diagramRenderedKey: null,
    zoom: 1,
    solBase: null,
  };

  const $ = (id) => document.getElementById(id);
  const t = () => I18N[state.lang];
  const tagLabel = (cn) => (state.lang === 'en' ? (TAG_EN[cn] || cn) : cn);
  const problemTitle = (p) => (state.lang === 'zh' ? (p.cn || p.en) : p.en);
  const encSeg = (s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
  const pad4 = (n) => String(n).padStart(4, '0');
  const diffRank = { Easy: 1, Medium: 2, Hard: 3 };

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initTheme() {
    const urlTheme = new URLSearchParams(location.search).get('theme');
    const saved = localStorage.getItem(STORAGE_THEME);
    const theme = (urlTheme === 'dark' || urlTheme === 'light') ? urlTheme : (saved || 'light');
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
            background: '#121829',
            primaryColor: '#1a243d',
            primaryTextColor: '#e5e9f4',
            primaryBorderColor: '#6c8cff',
            lineColor: '#98a4be',
            secondaryColor: '#0f1526',
            tertiaryColor: '#151d31',
            edgeLabelBackground: '#121829',
            fontFamily: 'IBM Plex Sans, Noto Sans SC, sans-serif',
            fontSize: '14px',
          }
        : {
            background: '#fafbfe',
            primaryColor: '#edf2ff',
            primaryTextColor: '#111827',
            primaryBorderColor: '#3b5bdb',
            lineColor: '#4b5563',
            secondaryColor: '#ffffff',
            tertiaryColor: '#eef1f6',
            edgeLabelBackground: '#fafbfe',
            fontFamily: 'IBM Plex Sans, Noto Sans SC, sans-serif',
            fontSize: '14px',
          },
    });
  }

  function saveSets() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...state.done]));
    localStorage.setItem(STORAGE_STAR, JSON.stringify([...state.star]));
  }

  async function detectSolutionsBase() {
    for (const base of ['./solutions/', '../solutions/']) {
      try {
        const r = await fetch(`${base}0001%20Two%20Sum/README.md`, { method: 'HEAD' });
        if (r.ok) return base;
      } catch {}
    }
    return 'https://raw.githubusercontent.com/etheranl/leetcode/master/solutions/';
  }

  function renderChrome() {
    const L = t();
    document.documentElement.lang = L.htmlLang;
    document.title = L.pageTitle;
    $('brandSub').textContent = L.brandSub;
    $('searchInput').placeholder = L.searchPlaceholder;
    $('randomBtn').textContent = L.random;
    $('meterLabel').textContent = L.meterLabel;
    $('tplLink').textContent = L.tplLink;
    $('hDiff').textContent = L.hDiff;
    $('hLangFilter').textContent = L.hLangFilter;
    $('hCat').textContent = L.hCat;
    $('hTags').textContent = L.hTags;
    $('thDone').textContent = L.thDone;
    $('thStar').textContent = L.thStar;
    $('thTitle').textContent = L.thTitle;
    $('thDiff').textContent = L.thDiff;
    $('thTags').textContent = L.thTags;
    $('thLang').textContent = L.thLang;
    $('clearBtn').textContent = L.reset;
    $('emptyText').textContent = L.empty;
    $('emptyResetBtn').textContent = L.reset;
    $('prevPage').textContent = L.prev;
    $('nextPage').textContent = L.next;
    $('spoilerTitle').textContent = L.spoilerTitle;
    $('spoilerDesc').textContent = L.spoilerDesc;
    $('revealExplBtn').textContent = L.revealBtn;
    $('explPaneLabel').textContent = L.explPaneLabel;
    $('hideExplBtn').textContent = L.hideBtn;
    $('diagramPaneLabel').textContent = L.diagramPaneLabel;
    $('zoomResetBtn').textContent = L.zoomReset;
    $('copyCodeBtn').textContent = L.copyCode;

    document.querySelectorAll('#langSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));

    // Status segmented control
    $('statusSwitch').innerHTML = Object.entries(L.statuses)
      .map(([k, lbl]) => `<button data-status="${k}" class="${state.status === k ? 'active' : ''}">${lbl}</button>`)
      .join('');

    // Sort options
    $('sortSelect').innerHTML = Object.entries(L.sorts)
      .map(([k, lbl]) => `<option value="${k}" ${state.sort === k ? 'selected' : ''}>${lbl}</option>`)
      .join('');

    // Difficulty grid
    $('diffChips').innerHTML = ['', 'Easy', 'Medium', 'Hard']
      .map((d) => `<button class="diff-btn ${state.diff === d ? 'active' : ''}" data-diff="${d}">${L.diffs[d]}</button>`)
      .join('');

    // Language filter grid
    const langOpts = [['', L.allLangs], ['js', 'JS'], ['go', 'Go'], ['rs', 'Rust'], ['sql', 'SQL'], ['py', 'Py']];
    $('langFilterChips').innerHTML = langOpts
      .map(([k, lbl]) => `<button class="diff-btn ${state.langFilter === k ? 'active' : ''}" data-lfilter="${k}">${lbl}</button>`)
      .join('');

    // Drawer tabs
    const curTab = document.querySelector('#drawerTabs button.active')?.dataset.tab || 'desc';
    $('drawerTabs').innerHTML = Object.entries(L.tabs)
      .map(([k, lbl]) => `<button data-tab="${k}" class="${curTab === k ? 'active' : ''}" role="tab">${lbl}</button>`)
      .join('');
  }

  function renderNavigation() {
    const L = t();
    const { problems, plans, topTags } = state.data;

    // Horizontal Study Plan Ribbon
    const planItems = [
      { key: '', label: L.plans[''], count: problems.length },
      ...plans.map((pl) => ({ key: pl.key, label: L.plans[pl.key] || pl.key, count: pl.count })),
    ];
    $('planTabs').innerHTML = planItems
      .map((it) => `<button class="plan-tab ${state.plan === it.key ? 'active' : ''}" data-plan="${it.key}"><span>${it.label}</span><span class="cnt">${it.count.toLocaleString()}</span></button>`)
      .join('');

    // Categories
    const cats = ['Algorithms', 'JavaScript', 'Database', 'pandas', 'Concurrency', 'Shell'];
    const catCounts = new Map();
    for (const p of problems) catCounts.set(p.cat, (catCounts.get(p.cat) || 0) + 1);
    $('catList').innerHTML = cats
      .filter((c) => catCounts.has(c))
      .map((c) => `<button class="rail-item ${state.cat === c ? 'active' : ''}" data-cat="${c}"><span>${L.cats[c] || c}</span><span class="cnt">${catCounts.get(c)}</span></button>`)
      .join('');

    // Clean vertical Topic list (no jagged pill cloud)
    $('tagList').innerHTML = topTags
      .slice(0, 28)
      .map((tg) => `<button class="rail-item ${state.tag === tg.name ? 'active' : ''}" data-tag="${tg.name}"><span>${escapeHtml(tagLabel(tg.name))}</span><span class="cnt">${tg.count}</span></button>`)
      .join('');
  }

  function updateProgress() {
    const L = t();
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
    const denom = Math.max(1, scope.length);
    $('progressText').textContent = `${doneTotal.toLocaleString()} / ${scope.length.toLocaleString()}`;
    $('segEasy').style.width = `${(easy / denom) * 100}%`;
    $('segMed').style.width = `${(med / denom) * 100}%`;
    $('segHard').style.width = `${(hard / denom) * 100}%`;
    $('progressSplit').innerHTML = `
      <span class="m-dot easy">${L.diffs.Easy} ${easy}</span>
      <span class="m-dot medium">${L.diffs.Medium} ${med}</span>
      <span class="m-dot hard">${L.diffs.Hard} ${hard}</span>
    `;
  }

  function applyFilters() {
    const q = state.query.trim().toLowerCase();
    const numQ = /^\d+$/.test(q) ? parseInt(q, 10) : null;
    let list = state.data.problems.filter((p) => {
      if (state.plan && !p.plans.includes(state.plan)) return false;
      if (state.cat && p.cat !== state.cat) return false;
      if (state.diff && p.diff !== state.diff) return false;
      if (state.langFilter && !(p.langs || []).includes(state.langFilter)) return false;
      if (state.tag && !p.tags.includes(state.tag)) return false;
      if (state.status === 'done' && !state.done.has(p.id)) return false;
      if (state.status === 'todo' && state.done.has(p.id)) return false;
      if (state.status === 'star' && !state.star.has(p.id)) return false;
      if (q) {
        if (numQ !== null && String(p.id).includes(q)) return true;
        if (p.en.toLowerCase().includes(q)) return true;
        if (p.cn && p.cn.toLowerCase().includes(q)) return true;
        if (p.slug.includes(q)) return true;
        if (p.tags.some((tg) => tg.toLowerCase().includes(q) || (TAG_EN[tg] || '').toLowerCase().includes(q))) return true;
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

  function renderTable() {
    const L = t();
    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = state.filtered.slice(start, start + PAGE_SIZE);

    $('resultCount').textContent = L.countFmt(total);
    const activeParts = [];
    if (state.plan) activeParts.push(L.plans[state.plan]);
    if (state.cat) activeParts.push(L.cats[state.cat] || state.cat);
    if (state.diff) activeParts.push(L.diffs[state.diff]);
    const LANG_NAME = { js: 'JS', go: 'Go', rs: 'Rust', sql: 'SQL', py: 'Python', sh: 'Shell' };
    if (state.langFilter) activeParts.push(LANG_NAME[state.langFilter] || state.langFilter.toUpperCase());
    if (state.tag) activeParts.push(tagLabel(state.tag));
    if (state.status !== 'all') activeParts.push(L.statuses[state.status]);
    $('activeFilterLabel').textContent = activeParts.join(' · ');
    $('clearBtn').hidden = !activeParts.length && !state.query;

    $('emptyState').hidden = total > 0;
    $('pager').hidden = total <= PAGE_SIZE;

    const LANG_SHORT = { js: 'JS', go: 'Go', rs: 'RS', sql: 'SQL', py: 'Py', sh: 'Sh' };
    $('problemBody').innerHTML = slice.map((p) => {
      const isDone = state.done.has(p.id);
      const isStar = state.star.has(p.id);
      const langs = (p.langs && p.langs.length) ? p.langs : [p.file.split('.').pop()];
      const langChips = langs.map((k) => `<span class="lang-chip ${k}">${LANG_SHORT[k] || k.toUpperCase()}</span>`).join('');
      const tagsHtml = p.tags.slice(0, 3).map((tg) => `<span class="row-tag">${escapeHtml(tagLabel(tg))}</span>`).join('');
      return `
        <tr data-id="${p.id}" class="${isDone ? 'is-done' : ''}">
          <td class="col-chk"><button class="chk-btn ${isDone ? 'on' : ''}" data-act="done" data-id="${p.id}">${isDone ? '✓' : '○'}</button></td>
          <td class="col-star"><button class="star-btn ${isStar ? 'on' : ''}" data-act="star" data-id="${p.id}">${isStar ? '★' : '☆'}</button></td>
          <td class="col-id mono">${pad4(p.id)}</td>
          <td class="col-title">
            <div class="title-cell">
              <span class="title-text">${escapeHtml(problemTitle(p))}</span>
              ${p.paid ? '<span class="mini-tag">🔒</span>' : ''}
              ${p.img ? `<span class="mini-tag">${L.imgBadge}</span>` : ''}
            </div>
          </td>
          <td class="col-diff"><span class="diff-pill ${p.diff}">${L.diffs[p.diff]}</span></td>
          <td class="col-tags"><div class="row-tags">${tagsHtml}</div></td>
          <td class="col-lang"><div class="lang-chips">${langChips}</div></td>
        </tr>
      `;
    }).join('');

    $('pageInfo').textContent = L.pageFmt(state.page, totalPages);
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
    // Parse all language sub-sections under Implementation (`### JavaScript`, `### Go`, `### Rust`, ...)
    const codes = [];
    const subRe = /###\s+([^\n]+)\n+(?:>\s*源码：\[([^\]]+)\][^\n]*\n+)?```([a-z]*)\n([\s\S]*?)\n```/g;
    let cm;
    while ((cm = subRe.exec(codeBlock))) {
      codes.push({
        label: cm[1].trim(),
        file: (cm[2] || '').trim(),
        lang: cm[3] || 'javascript',
        code: cm[4],
      });
    }
    if (!codes.length) {
      const single = /```([a-z]*)\n([\s\S]*?)\n```/.exec(codeBlock);
      if (single) {
        const l = single[1] || 'javascript';
        codes.push({ label: l.toUpperCase(), file: '', lang: l, code: single[2] });
      }
    }
    return {
      desc,
      explCn,
      explEn,
      mermaid: mmdMatch ? mmdMatch[1].trim() : '',
      codes,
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

  function highlightCode(el, code, lang) {
    el.textContent = code;
    el.className = `language-${lang}`;
    if (window.hljs) {
      el.removeAttribute('data-highlighted');
      try { window.hljs.highlightElement(el); } catch {}
    }
  }

  async function renderDiagram() {
    const L = t();
    const canvas = $('dDiagram');
    const mmd = state.activeSec
      ? (state.lang === 'en' ? (state.activeSec.mermaidEn || state.activeSec.mermaid) : state.activeSec.mermaid)
      : '';
    if (!mmd) {
      canvas.innerHTML = `<p class="muted">${L.noDiagram}</p>`;
      return;
    }
    const key = `${state.activeId}:${state.lang}:${document.documentElement.dataset.theme}`;
    if (state.diagramRenderedKey === key) return;
    canvas.innerHTML = `<p class="muted">${L.renderDiagram}</p>`;
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const { svg } = await window.mermaid.render(`mmd_${state.activeId}_${state.lang}_${Date.now()}`, mmd);
      canvas.innerHTML = svg;
      state.diagramRenderedKey = key;
      applyZoom();
    } catch {
      canvas.innerHTML = `<pre class="code-frame">${escapeHtml(mmd)}</pre>`;
    }
  }

  function applyZoom() {
    $('zoomLabel').textContent = `${Math.round(state.zoom * 100)}%`;
    const svg = $('dDiagram').querySelector('svg');
    if (svg) svg.style.transform = `scale(${state.zoom})`;
  }

  function switchDrawerTab(tab) {
    document.querySelectorAll('#drawerTabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    if (tab === 'diagram') renderDiagram();
  }

  function syncDrawerButtons() {
    const L = t();
    const done = state.done.has(state.activeId);
    const star = state.star.has(state.activeId);
    $('dDoneBtn').textContent = done ? `✓ ${L.solved}` : L.markDone;
    $('dDoneBtn').classList.toggle('done-active', done);
    $('dStarBtn').textContent = star ? '★' : '☆';
    $('dStarBtn').style.color = star ? '#f59e0b' : '';
  }

  function renderCodePane(p) {
    const codes = (state.activeSec && state.activeSec.codes) || [];
    if (!codes.length) return;
    let cur = codes.find((c) => c.lang === state.activeCodeLang)
      || codes.find((c) => c.lang === state.prefCodeLang)
      || codes[0];
    state.activeCodeLang = cur.lang;

    const sw = $('codeLangSwitch');
    if (codes.length > 1) {
      sw.hidden = false;
      sw.innerHTML = codes
        .map((c) => `<button data-clang="${c.lang}" class="${c.lang === cur.lang ? 'active' : ''}">${escapeHtml(c.label)}</button>`)
        .join('');
    } else {
      sw.hidden = true;
      sw.innerHTML = '';
    }

    $('dCodeFile').textContent = cur.file || p.file;
    $('dCliHint').hidden = cur.lang !== 'javascript';
    $('dCliHint').textContent = `npm run practice -- ${p.id}`;
    highlightCode($('dCode'), cur.code, cur.lang);
  }

  async function loadEnEntry(id) {
    const bucket = String(Math.floor(id / 100)).padStart(2, '0');
    if (!state.enChunkCache.has(bucket)) {
      const p = fetch(`./en/${bucket}.json`)
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}));
      state.enChunkCache.set(bucket, p);
    }
    const chunk = await state.enChunkCache.get(bucket);
    return (chunk && chunk[String(id)]) || null;
  }

  function populateDrawerBody(p, md, enEntry) {
    const L = t();
    const dirUrl = `${state.solBase}${encSeg(p.dir)}/`;
    const rewriteImgs = (s) => s
      .replace(/src="\.\/images\//g, `src="${dirUrl}images/`)
      .replace(/\]\(\.\/images\//g, `](${dirUrl}images/`);

    const sec = parseReadmeSections(md);
    sec.mermaidEn = (enEntry && enEntry.mmd) || '';
    state.activeSec = sec;

    const notice = $('dDescNotice');
    if (L.enNotice) {
      notice.innerHTML = L.enNotice(p.slug);
      notice.hidden = false;
    } else {
      notice.hidden = true;
    }

    const activeDesc = state.lang === 'en' && enEntry && enEntry.desc ? enEntry.desc : sec.desc;
    $('dDesc').innerHTML = rewriteImgs(activeDesc);
    const activeExpl = state.lang === 'zh' ? sec.explCn : (sec.explEn || sec.explCn);
    renderMarkdownWithMath($('dExpl'), rewriteImgs(activeExpl));

    state.activeCodeLang = state.prefCodeLang;
    renderCodePane(p);
    renderMarkdownWithMath($('dRefs'), formatRefsForLang(sec.refs, p));
  }

  function formatRefsForLang(refsMd, p) {
    if (state.lang === 'zh' || !refsMd) return refsMd;
    const links = [];
    const re = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
    let m;
    while ((m = re.exec(refsMd))) {
      const label = m[1];
      const url = m[2];
      if (/leetcode\.cn/i.test(url)) continue;
      const cleanLabel = /leetcode\.com/i.test(url) ? `LeetCode #${p.id}` : label;
      if (!links.some((x) => x.url === url)) links.push({ label: cleanLabel, url });
    }
    if (!links.length) return '';
    const repoLinks = links.filter((x) => !/leetcode\.com/i.test(x.url));
    const lcLink = links.find((x) => /leetcode\.com/i.test(x.url));
    const lines = [];
    if (repoLinks.length) {
      lines.push(`- References & upstream attributions: ${repoLinks.map((x) => `[${x.label}](${x.url})`).join(' · ')}.`);
    }
    if (lcLink) {
      lines.push(`- Problem source: [${lcLink.label}](${lcLink.url}).`);
    }
    return lines.join('\n');
  }

  function renderDrawerHeader(p) {
    const L = t();
    $('dId').textContent = `#${pad4(p.id)}`;
    $('dDiff').textContent = L.diffs[p.diff];
    $('dDiff').className = `diff-pill ${p.diff}`;
    $('dCat').textContent = L.cats[p.cat] || p.cat;
    $('dPaid').textContent = `🔒 ${L.premium}`;
    $('dPaid').hidden = !p.paid;
    $('dTitle').textContent = problemTitle(p);
    syncDrawerButtons();

    const lcUrl = state.lang === 'zh'
      ? `https://leetcode.cn/problems/${p.slug}/description/`
      : `https://leetcode.com/problems/${p.slug}/description/`;
    const ghDir = `https://github.com/etheranl/leetcode/tree/master/solutions/${encSeg(p.dir)}`;
    const ghFile = `https://github.com/etheranl/leetcode/blob/master/solutions/${encSeg(p.dir)}/${encSeg(p.file)}`;
    $('dLinks').innerHTML = `
      <a href="${lcUrl}" target="_blank" rel="noopener">${L.lcLink}</a>
      <a href="${ghFile}" target="_blank" rel="noopener">${L.ghFile}</a>
      <a href="${ghDir}" target="_blank" rel="noopener">${L.ghDir}</a>
    `;
  }

  async function openProblem(id, initialTab = 'desc') {
    const p = state.data.problems.find((x) => x.id === id);
    if (!p) return;
    const L = t();
    state.activeId = id;
    state.activeSec = null;
    state.zoom = 1;
    state.diagramRenderedKey = null;
    history.replaceState(null, '', initialTab && initialTab !== 'desc' ? `#${id}/${initialTab}` : `#${id}`);

    renderDrawerHeader(p);
    $('spoilerGate').hidden = false;
    $('explContent').hidden = true;
    switchDrawerTab('desc');
    $('dDesc').innerHTML = `<p class="muted">${L.loading}</p>`;
    $('drawerBackdrop').hidden = false;
    $('drawer').classList.add('open');
    $('drawer').setAttribute('aria-hidden', 'false');

    const dirUrl = `${state.solBase}${encSeg(p.dir)}/`;
    let md = state.activeMdCache.get(id);
    const enPromise = state.lang === 'en' ? loadEnEntry(id) : Promise.resolve(null);
    if (!md) {
      try {
        const r = await fetch(`${dirUrl}README.md`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        md = await r.text();
        state.activeMdCache.set(id, md);
      } catch (e) {
        const ghDir = `https://github.com/etheranl/leetcode/tree/master/solutions/${encSeg(p.dir)}`;
        $('dDesc').innerHTML = `<p class="muted">${escapeHtml(L.loadError(e.message))} <a href="${ghDir}" target="_blank" rel="noopener">${L.openGithub}</a></p>`;
        return;
      }
    }
    const enEntry = await enPromise;
    if (state.activeId !== id) return;

    populateDrawerBody(p, md, enEntry);
    if (initialTab && initialTab !== 'desc') switchDrawerTab(initialTab);
  }

  function closeDrawer() {
    $('drawer').classList.remove('open');
    $('drawer').setAttribute('aria-hidden', 'true');
    $('drawerBackdrop').hidden = true;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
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

  async function setLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    renderChrome();
    renderNavigation();
    renderTable();
    updateProgress();
    if ($('drawer').classList.contains('open') && state.activeId) {
      const id = state.activeId;
      const p = state.data.problems.find((x) => x.id === id);
      const md = state.activeMdCache.get(id);
      if (p) renderDrawerHeader(p);
      if (p && md) {
        const enEntry = lang === 'en' ? await loadEnEntry(id) : null;
        if (state.activeId !== id || state.lang !== lang) return;
        state.diagramRenderedKey = null;
        populateDrawerBody(p, md, enEntry);
        if ($('tab-diagram').classList.contains('active')) renderDiagram();
      }
    }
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

    $('planTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-plan]');
      if (!btn) return;
      state.plan = btn.dataset.plan;
      if (state.plan) state.cat = '';
      renderNavigation();
      applyFilters();
    });

    $('catList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = state.cat === btn.dataset.cat ? '' : btn.dataset.cat;
      if (state.cat) state.plan = '';
      renderNavigation();
      applyFilters();
      closeMobileRail();
    });

    $('diffChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-diff]');
      if (!btn) return;
      state.diff = btn.dataset.diff;
      renderChrome();
      applyFilters();
      closeMobileRail();
    });

    $('langFilterChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lfilter]');
      if (!btn) return;
      state.langFilter = btn.dataset.lfilter;
      renderChrome();
      applyFilters();
      closeMobileRail();
    });

    $('codeLangSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clang]');
      if (!btn || !state.activeId) return;
      state.activeCodeLang = btn.dataset.clang;
      state.prefCodeLang = btn.dataset.clang;
      localStorage.setItem(STORAGE_CODE_LANG, btn.dataset.clang);
      const p = state.data.problems.find((x) => x.id === state.activeId);
      if (p) renderCodePane(p);
    });

    $('tagList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      state.tag = state.tag === btn.dataset.tag ? '' : btn.dataset.tag;
      renderNavigation();
      applyFilters();
      closeMobileRail();
    });

    $('statusSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      state.status = btn.dataset.status;
      renderChrome();
      applyFilters();
    });

    $('langSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]');
      if (btn && btn.dataset.lang !== state.lang) setLanguage(btn.dataset.lang);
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
      state.langFilter = '';
      state.tag = '';
      state.status = 'all';
      $('searchInput').value = '';
      renderChrome();
      renderNavigation();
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
      state.diagramRenderedKey = null;
      if ($('tab-diagram').classList.contains('active') && state.activeId) renderDiagram();
    });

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

    $('zoomInBtn').addEventListener('click', () => { state.zoom = Math.min(2.2, +(state.zoom + 0.15).toFixed(2)); applyZoom(); });
    $('zoomOutBtn').addEventListener('click', () => { state.zoom = Math.max(0.5, +(state.zoom - 0.15).toFixed(2)); applyZoom(); });
    $('zoomResetBtn').addEventListener('click', () => { state.zoom = 1; applyZoom(); });

    $('copyCodeBtn').addEventListener('click', async () => {
      const codes = (state.activeSec && state.activeSec.codes) || [];
      const cur = codes.find((c) => c.lang === state.activeCodeLang) || codes[0];
      if (!cur) return;
      try {
        await navigator.clipboard.writeText(cur.code);
        $('copyCodeBtn').textContent = t().copied;
        setTimeout(() => { $('copyCodeBtn').textContent = t().copyCode; }, 1400);
      } catch {}
    });

    const closeMobileRail = () => {
      $('rail').classList.remove('open');
      $('railBackdrop').classList.remove('open');
    };
    $('menuBtn').addEventListener('click', () => {
      $('rail').classList.toggle('open');
      $('railBackdrop').classList.toggle('open');
    });
    $('railBackdrop').addEventListener('click', closeMobileRail);

    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== $('searchInput')) {
        e.preventDefault();
        $('searchInput').focus();
      } else if (e.key === 'Escape') {
        closeDrawer();
        closeMobileRail();
      } else if ($('drawer').classList.contains('open') && document.activeElement !== $('searchInput')) {
        if (e.key === 'ArrowLeft') stepProblem(-1);
        else if (e.key === 'ArrowRight') stepProblem(1);
      }
    });
  }

  async function boot() {
    initTheme();
    renderChrome();
    bindEvents();
    const [res, solBase] = await Promise.all([fetch('./data.json'), detectSolutionsBase()]);
    state.data = await res.json();
    state.solBase = solBase;
    renderNavigation();
    applyFilters();

    const hashMatch = /^#(\d+)(?:\/(desc|expl|diagram|code))?$/.exec(location.hash);
    if (hashMatch) openProblem(+hashMatch[1], hashMatch[2] || 'desc');
  }

  boot().catch((err) => {
    $('resultCount').textContent = t().loadError(err.message);
  });
})();
