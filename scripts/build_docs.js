#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOL = path.join(ROOT, 'solutions');
const DOCS = path.join(ROOT, 'docs');
const SITE = path.join(ROOT, 'site');

const encUrl = (s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');

// Curated Study Plans (official problem IDs grouped by topic)
const STUDY_PLANS = {
  hot100: {
    file: 'hot-100.md',
    title: 'LeetCode Hot 100 / 力扣热题 100',
    desc: 'The 100 highest-frequency coding interview problems on LeetCode, grouped by core algorithmic pattern. / 力扣最高频的 100 道面试经典题，按核心算法题型分组。',
    groups: [
      ['哈希表 / Hash Table', [1, 49, 128]],
      ['双指针 / Two Pointers', [283, 11, 15, 42]],
      ['滑动窗口 / Sliding Window', [3, 438]],
      ['子串 / Substring', [560, 239, 76]],
      ['普通数组 / Array', [53, 56, 189, 238, 41]],
      ['矩阵 / Matrix', [73, 54, 48, 240]],
      ['链表 / Linked List', [160, 206, 234, 141, 142, 21, 2, 19, 24, 25, 138, 148, 23, 146]],
      ['二叉树 / Binary Tree', [94, 104, 226, 101, 543, 102, 108, 98, 230, 199, 114, 105, 437, 236, 124]],
      ['图论 / Graph', [200, 994, 207, 208]],
      ['回溯 / Backtracking', [46, 78, 17, 39, 22, 79, 131, 51]],
      ['二分查找 / Binary Search', [35, 74, 34, 33, 153, 4]],
      ['栈 / Stack', [20, 155, 394, 739, 84]],
      ['堆 / Heap', [215, 347, 295]],
      ['贪心 / Greedy', [121, 55, 45, 763]],
      ['动态规划 / 1D DP', [70, 118, 198, 279, 322, 139, 300, 152, 416, 32]],
      ['多维动态规划 / Multi-D DP', [62, 64, 5, 1143, 72]],
      ['技巧 / Tricks & Bitwise', [136, 169, 75, 31, 287]],
    ],
  },
  blind75: {
    file: 'blind-75.md',
    title: 'Blind 75 / 经典高频 75 题',
    desc: 'The essential 75 interview problems covering every foundational data structure and algorithm pattern. / 覆盖全部核心数据结构与算法套路的 75 道必刷面试题。',
    groups: [
      ['数组与哈希 / Array & Hashing', [1, 121, 217, 238, 53, 152, 153, 33, 15, 11]],
      ['位运算 / Binary & Bitwise', [371, 191, 338, 268, 190]],
      ['动态规划 / Dynamic Programming', [70, 322, 300, 1143, 139, 377, 198, 213, 91, 62, 55]],
      ['图论 / Graph', [133, 207, 417, 200, 128, 269, 261, 323]],
      ['区间 / Intervals', [57, 56, 435, 252, 253]],
      ['链表 / Linked List', [206, 141, 21, 23, 19, 143]],
      ['矩阵 / Matrix', [73, 54, 48, 79]],
      ['字符串 / String', [3, 424, 76, 242, 49, 20, 125, 5, 647, 271]],
      ['树与字典树 / Tree & Trie', [104, 100, 226, 124, 102, 297, 572, 105, 98, 230, 235, 208, 211, 212]],
      ['堆 / Heap', [347, 295]],
    ],
  },
  top150: {
    file: 'top-interview-150.md',
    title: 'Top Interview 150 / 面试经典 150 题',
    desc: 'LeetCode official Top Interview 150 study plan organized across 23 interview categories. / LeetCode 官方面试经典 150 题完整路线。',
    groups: [
      ['数组与字符串 / Array & String', [88, 27, 26, 80, 169, 189, 121, 122, 55, 45, 274, 380, 238, 134, 135, 42, 13, 12, 58, 14, 151, 6, 28, 68]],
      ['双指针 / Two Pointers', [125, 392, 167, 11, 15]],
      ['滑动窗口 / Sliding Window', [209, 3, 30, 76]],
      ['矩阵 / Matrix', [36, 54, 48, 73, 289]],
      ['哈希表 / Hashmap', [383, 205, 290, 242, 49, 1, 202, 219, 128]],
      ['区间 / Intervals', [228, 56, 57, 452]],
      ['栈 / Stack', [20, 71, 155, 150, 224]],
      ['链表 / Linked List', [141, 2, 21, 138, 92, 25, 19, 82, 61, 86, 146]],
      ['二叉树 / Binary Tree', [104, 100, 226, 101, 105, 106, 117, 114, 112, 129, 124, 173, 222, 236, 199, 637, 102, 103]],
      ['二叉搜索树 / BST', [530, 230, 98]],
      ['图 / Graph', [200, 130, 133, 399, 207, 210, 909, 433, 127]],
      ['字典树 / Trie', [208, 211, 212]],
      ['回溯 / Backtracking', [17, 77, 46, 39, 52, 22, 79]],
      ['分治与 Kadane / Divide & Conquer', [108, 148, 427, 23, 53, 918]],
      ['二分查找 / Binary Search', [35, 74, 162, 33, 34, 153, 4]],
      ['堆 / Heap', [215, 502, 373, 295]],
      ['位运算与数学 / Bitwise & Math', [67, 190, 191, 136, 137, 201, 9, 66, 172, 69, 50, 149]],
      ['动态规划 / DP (1D & Multi-D)', [70, 198, 139, 322, 300, 120, 64, 63, 5, 97, 72, 123, 188, 221]],
    ],
  },
  js30: {
    file: 'js-30-days.md',
    title: '30 Days of JavaScript & Full JS Track / 前端 JS 专题 67 题',
    desc: 'All 67 JavaScript-specific LeetCode challenges covering closures, promises, prototypes, generators, debounce/throttle, and memoization. / 涵盖闭包、Promise 异步并发、原型链、生成器、防抖缓存等全部 67 道 JavaScript 专题题。',
    groups: [
      ['闭包与函数变换 / Closures & Function Transforms', [2667, 2620, 2704, 2665, 2635, 2634, 2626, 2629, 2703, 2666, 2623, 2630]],
      ['Promise 与异步并发 / Promises & Async', [2723, 2621, 2715, 2725, 2637, 2622, 2627, 2721, 2650]],
      ['JSON、对象与原型 / JSON, Classes & Prototypes', [2727, 2677, 2619, 2724, 2722, 2625, 2705, 2694, 2695, 2726, 2618, 2624, 2631, 2648, 2649, 2693]],
    ],
  },
};

// Map top Chinese tags -> clean English slug & bilingual label
const TOP_TAGS = [
  ['数组', 'array', 'Array / 数组'],
  ['字符串', 'string', 'String / 字符串'],
  ['哈希表', 'hash-table', 'Hash Table / 哈希表'],
  ['动态规划', 'dynamic-programming', 'Dynamic Programming / 动态规划'],
  ['数学', 'math', 'Math / 数学'],
  ['排序', 'sorting', 'Sorting / 排序'],
  ['贪心', 'greedy', 'Greedy / 贪心'],
  ['深度优先搜索', 'dfs', 'DFS / 深度优先搜索'],
  ['二分查找', 'binary-search', 'Binary Search / 二分查找'],
  ['树', 'tree', 'Tree / 树'],
  ['二叉树', 'binary-tree', 'Binary Tree / 二叉树'],
  ['广度优先搜索', 'bfs', 'BFS / 广度优先搜索'],
  ['双指针', 'two-pointers', 'Two Pointers / 双指针'],
  ['滑动窗口', 'sliding-window', 'Sliding Window / 滑动窗口'],
  ['位运算', 'bit-manipulation', 'Bit Manipulation / 位运算'],
  ['图', 'graph', 'Graph / 图论'],
  ['堆（优先队列）', 'heap', 'Heap (Priority Queue) / 优先队列'],
  ['前缀和', 'prefix-sum', 'Prefix Sum / 前缀和'],
  ['栈', 'stack', 'Stack / 栈'],
  ['单调栈', 'monotonic-stack', 'Monotonic Stack / 单调栈'],
  ['回溯', 'backtracking', 'Backtracking / 回溯'],
  ['链表', 'linked-list', 'Linked List / 链表'],
  ['并查集', 'union-find', 'Union Find / 并查集'],
  ['设计', 'design', 'Design / 系统设计'],
  ['字典树', 'trie', 'Trie / 字典树'],
  ['线段树', 'segment-tree', 'Segment Tree / 线段树'],
  ['树状数组', 'binary-indexed-tree', 'Fenwick Tree / 树状数组'],
  ['拓扑排序', 'topological-sort', 'Topological Sort / 拓扑排序'],
  ['数据库', 'database', 'Database (SQL) / 数据库'],
];

function parseAllSolutions() {
  const dirs = fs.readdirSync(SOL)
    .filter((d) => /^\d{4} /.test(d) && fs.statSync(path.join(SOL, d)).isDirectory())
    .sort();

  const problems = [];
  const LANG_EXTS = [
    ['.js', 'js'],
    ['.go', 'go'],
    ['.rs', 'rs'],
    ['.sql', 'sql'],
    ['.py', 'py'],
    ['.sh', 'sh'],
  ];
  for (const dir of dirs) {
    const dp = path.join(SOL, dir);
    const id = +dir.slice(0, 4);
    const dirFiles = fs.readdirSync(dp);
    const langs = [];
    const files = {};
    for (const [ext, key] of LANG_EXTS) {
      const cf = dirFiles.find((f) => f.endsWith(ext));
      if (cf) {
        langs.push(key);
        files[key] = cf;
      }
    }
    const codeFile = files.js || files.go || files.rs || files.sql || files.py || files.sh || '';
    const md = fs.readFileSync(path.join(dp, 'README.md'), 'utf8');

    const h1 = /^#\s+\[\d+\.\s*([^\]]+)\]\(https:\/\/leetcode(?:\.cn)?\/problems\/([^/]+)\//.exec(md);
    const rawTitle = h1 ? h1[1].trim() : dir.slice(5);
    const paid = rawTitle.endsWith('🔒');
    const cleanTitle = rawTitle.replace(/\s*🔒\s*$/, '').trim();
    const slug = h1 ? h1[2] : '';

    // Split "中文题名 (English Title)" where English Title matches dir.slice(5) or parenthesized suffix
    const fallbackEn = dir.slice(5);
    let cnTitle = cleanTitle;
    let enTitle = fallbackEn;
    const suffix = ` (${fallbackEn})`;
    if (cleanTitle.endsWith(suffix)) {
      cnTitle = cleanTitle.slice(0, -suffix.length).trim();
    } else {
      // Handle titles where safeTitle stripped special chars like `:` or `?`
      const pm = /^(.+?)\s+\(([^()]+(?:\([^()]*\)[^()]*)*)\)$/.exec(cleanTitle);
      if (pm && /[\u4e00-\u9fff]/.test(pm[1]) && /[A-Za-z]/.test(pm[2])) {
        cnTitle = pm[1].trim();
        enTitle = pm[2].trim();
      }
    }

    const metaLine = /^>\s+\*\*难度\*\*：([^(`]+)\(`([^`]+)`\)\s*\|\s*\*\*分类\*\*：`([^`]+)`\s*\|\s*\*\*标签\*\*：(.+)$/m.exec(md);
    const diff = metaLine ? metaLine[2].trim() : 'Medium';
    const cat = metaLine ? metaLine[3].trim() : 'Algorithms';
    const tags = metaLine
      ? [...metaLine[4].matchAll(/`([^`]+)`/g)].map((m) => m[1])
      : [];
    const hasImg = fs.existsSync(path.join(dp, 'images')) && fs.readdirSync(path.join(dp, 'images')).length > 0;

    problems.push({
      id,
      en: enTitle,
      cn: cnTitle,
      slug,
      diff,
      cat,
      paid,
      tags,
      dir,
      file: codeFile,
      langs,
      files,
      img: hasImg,
      plans: [],
    });
  }
  return problems;
}

const problems = parseAllSolutions();
const byId = new Map(problems.map((p) => [p.id, p]));

// Populate plan memberships (and append extended paid JS problems to js30 track)
const js30Core = new Set(STUDY_PLANS.js30.groups.flatMap((g) => g[1]));
const jsExtended = problems.filter((p) => p.cat === 'JavaScript' && !js30Core.has(p.id)).map((p) => p.id);
if (jsExtended.length) {
  STUDY_PLANS.js30.groups.push(['进阶 JavaScript 专题 / Extended JS Track', jsExtended]);
}

for (const [planKey, plan] of Object.entries(STUDY_PLANS)) {
  for (const [, ids] of plan.groups) {
    for (const id of ids) {
      const p = byId.get(id);
      if (p && !p.plans.includes(planKey)) p.plans.push(planKey);
    }
  }
}

const diffBadge = (d) => (d === 'Easy' ? '🟢 Easy' : d === 'Medium' ? '🟡 Medium' : '🔴 Hard');

function makeTableRow(p, relPrefix) {
  const lock = p.paid ? ' 🔒' : '';
  const dirHref = `${relPrefix}${encUrl(p.dir)}/`;
  const titleCell = p.cn && p.cn !== p.en ? `[${p.cn}](${dirHref}) <br><sub>${p.en}${lock}</sub>` : `[${p.en}${lock}](${dirHref})`;
  const tagsCell = p.tags.slice(0, 3).map((t) => `\`${t}\``).join(' ');
  const langLabel = { js: 'JS', go: 'Go', rs: 'RS', sql: 'SQL', py: 'Py', sh: 'Sh' };
  const langLinks = p.langs.map((k) => `[${langLabel[k]}](${dirHref}${encUrl(p.files[k])})`).join(' · ');
  return `| ${p.id} | ${titleCell} | ${diffBadge(p.diff)} | ${tagsCell} | ${langLinks} |`;
}

// 1. Generate split problem index pages under docs/index/ (well under GitHub 512KB cap)
const INDEX_DIR = path.join(DOCS, 'index');
fs.mkdirSync(INDEX_DIR, { recursive: true });
for (const old of fs.readdirSync(INDEX_DIR)) if (old.endsWith('.md')) fs.unlinkSync(path.join(INDEX_DIR, old));
const ranges = [
  [1, 700, '0001-0700.md'],
  [701, 1400, '0701-1400.md'],
  [1401, 2100, '1401-2100.md'],
  [2101, 2800, '2101-2800.md'],
  [2801, 3500, '2801-3500.md'],
  [3501, 4142, '3501-4142.md'],
];
const rangeStats = [];
for (const [lo, hi, fn] of ranges) {
  const slice = problems.filter((p) => p.id >= lo && p.id <= hi);
  const nav = ranges
    .map(([a, b, f]) => (f === fn ? `**${a}–${b}**` : `[${a}–${b}](./${f})`))
    .join(' · ');
  const rows = slice.map((p) => makeTableRow(p, '../../solutions/'));
  const content = [
    `# Problem Index ${lo}–${hi} / 题库索引 ${lo}–${hi}`,
    '',
    `> [← Back to Home](../../README.md) · [中文主页](../../README_CN.md) | ${nav}`,
    `>`,
    `> **${slice.length}** problems in this range · Every page includes Official CN Statement + Bilingual (CN/EN) Explanation + Mermaid Diagram + Zero-Dep Code.`,
    '',
    '| # | Problem / 题目 | Difficulty | Tags | Solution |',
    '|:---:|:---|:---:|:---|:---:|',
    ...rows,
    '',
  ].join('\n');
  const outPath = path.join(INDEX_DIR, fn);
  fs.writeFileSync(outPath, content);
  rangeStats.push({ range: `${lo}-${hi}`, count: slice.length, kb: +(Buffer.byteLength(content) / 1024).toFixed(1) });
}

// 2. Generate curated study plans under docs/plans/
const PLANS_DIR = path.join(DOCS, 'plans');
fs.mkdirSync(PLANS_DIR, { recursive: true });
const planStats = [];
for (const [key, plan] of Object.entries(STUDY_PLANS)) {
  const totalInPlan = plan.groups.reduce((acc, [, ids]) => acc + ids.filter((id) => byId.has(id)).length, 0);
  const parts = [
    `# ${plan.title}`,
    '',
    `> [← Back to Home](../../README.md) · [中文主页](../../README_CN.md) · [JS Templates](../../templates/README.md)`,
    `>`,
    `> ${plan.desc} (**${totalInPlan}** problems)`,
    '',
    `### Practice locally with CLI`,
    '```bash',
    `npm run random -- --plan ${key}`,
    '```',
    '',
  ];
  for (const [gName, ids] of plan.groups) {
    const items = ids.map((id) => byId.get(id)).filter(Boolean);
    parts.push(`## ${gName} (${items.length})`);
    parts.push('');
    parts.push('| # | Problem / 题目 | Difficulty | Tags | Solution |');
    parts.push('|:---:|:---|:---:|:---|:---:|');
    for (const p of items) parts.push(makeTableRow(p, '../../solutions/'));
    parts.push('');
  }
  fs.writeFileSync(path.join(PLANS_DIR, plan.file), parts.join('\n'));
  planStats.push({ key, file: plan.file, count: totalInPlan });
}

// 3. Generate tag / pattern indexes under docs/tags/ (auto-paginated under 450KB)
const TAGS_DIR = path.join(DOCS, 'tags');
fs.mkdirSync(TAGS_DIR, { recursive: true });
for (const old of fs.readdirSync(TAGS_DIR)) if (old.endsWith('.md')) fs.unlinkSync(path.join(TAGS_DIR, old));
const tagOverviewRows = [];
const MAX_TAG_ROWS = 650;
for (const [cnTag, slug, label] of TOP_TAGS) {
  const matched = problems.filter((p) => p.tags.includes(cnTag) || (cnTag === '数据库' && p.cat === 'Database'));
  const easy = matched.filter((p) => p.diff === 'Easy').length;
  const med = matched.filter((p) => p.diff === 'Medium').length;
  const hard = matched.filter((p) => p.diff === 'Hard').length;
  tagOverviewRows.push(`| [${label}](./${slug}.md) | **${matched.length}** | 🟢 ${easy} · 🟡 ${med} · 🔴 ${hard} |`);

  const pages = [];
  for (let i = 0; i < matched.length; i += MAX_TAG_ROWS) {
    pages.push(matched.slice(i, i + MAX_TAG_ROWS));
  }
  pages.forEach((slice, idx) => {
    const fn = idx === 0 ? `${slug}.md` : `${slug}-${idx + 1}.md`;
    const pageNav = pages.length > 1
      ? ' | ' + pages.map((s, k) => {
        const f = k === 0 ? `${slug}.md` : `${slug}-${k + 1}.md`;
        const lbl = `Part ${k + 1} (#${s[0].id}–#${s[s.length - 1].id})`;
        return k === idx ? `**${lbl}**` : `[${lbl}](./${f})`;
      }).join(' · ')
      : '';
    const content = [
      `# ${label} (${matched.length})`,
      '',
      `> [← All Tags](./README.md) · [Home](../../README.md) · [中文主页](../../README_CN.md)${pageNav}`,
      '',
      '| # | Problem / 题目 | Difficulty | Tags | Solution |',
      '|:---:|:---|:---:|:---|:---:|',
      ...slice.map((p) => makeTableRow(p, '../../solutions/')),
      '',
    ].join('\n');
    fs.writeFileSync(path.join(TAGS_DIR, fn), content);
  });
}

// Also generate category pages for Shell, Concurrency, Pandas
for (const [cat, slug, label] of [
  ['Shell', 'shell', 'Shell (Bash) / Shell 脚本'],
  ['Concurrency', 'concurrency', 'Concurrency / 多线程并发'],
  ['pandas', 'pandas', 'Pandas (Python) / Pandas 数据处理'],
]) {
  const matched = problems.filter((p) => p.cat === cat);
  const easy = matched.filter((p) => p.diff === 'Easy').length;
  const med = matched.filter((p) => p.diff === 'Medium').length;
  const hard = matched.filter((p) => p.diff === 'Hard').length;
  tagOverviewRows.push(`| [${label}](./${slug}.md) | **${matched.length}** | 🟢 ${easy} · 🟡 ${med} · 🔴 ${hard} |`);
  const content = [
    `# ${label} (${matched.length})`,
    '',
    `> [← All Tags](./README.md) · [Home](../../README.md) · [中文主页](../../README_CN.md)`,
    '',
    '| # | Problem / 题目 | Difficulty | Tags | Solution |',
    '|:---:|:---|:---:|:---|:---:|',
    ...matched.map((p) => makeTableRow(p, '../../solutions/')),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(TAGS_DIR, `${slug}.md`), content);
}

fs.writeFileSync(
  path.join(TAGS_DIR, 'README.md'),
  [
    '# Algorithm Tags & Categories / 算法标签与专题索引',
    '',
    '> [← Back to Home](../../README.md) · [中文主页](../../README_CN.md) · [JS Templates](../../templates/README.md)',
    '',
    '| Topic / 标签 | Problems | Difficulty Split |',
    '|:---|:---:|:---:|',
    ...tagOverviewRows,
    '',
  ].join('\n')
);

// 4. Generate compact site/data.json for the interactive GitHub Pages browser & local CLI
fs.mkdirSync(SITE, { recursive: true });
const tagCounts = new Map();
for (const p of problems) for (const t of p.tags) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
const topSiteTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 36).map(([name, count]) => ({ name, count }));

const siteData = {
  generatedAt: new Date().toISOString().slice(0, 10),
  total: problems.length,
  stats: {
    easy: problems.filter((p) => p.diff === 'Easy').length,
    medium: problems.filter((p) => p.diff === 'Medium').length,
    hard: problems.filter((p) => p.diff === 'Hard').length,
    js: problems.filter((p) => p.langs.includes('js')).length,
    go: problems.filter((p) => p.langs.includes('go')).length,
    rs: problems.filter((p) => p.langs.includes('rs')).length,
    sql: problems.filter((p) => p.langs.includes('sql')).length,
    py: problems.filter((p) => p.langs.includes('py')).length,
    sh: problems.filter((p) => p.langs.includes('sh')).length,
    withImg: problems.filter((p) => p.img).length,
  },
  plans: planStats,
  topTags: topSiteTags,
  problems: problems.map((p) => ({
    id: p.id,
    en: p.en,
    cn: p.cn,
    slug: p.slug,
    diff: p.diff,
    cat: p.cat,
    paid: p.paid ? 1 : 0,
    img: p.img ? 1 : 0,
    tags: p.tags,
    plans: p.plans,
    dir: p.dir,
    file: p.file,
    langs: p.langs,
  })),
};
const siteJson = JSON.stringify(siteData);
fs.writeFileSync(path.join(SITE, 'data.json'), siteJson);

console.log('Built docs & site data:', {
  totalProblems: problems.length,
  rangeStats,
  planStats,
  tagPages: tagOverviewRows.length,
  siteDataKB: +(Buffer.byteLength(siteJson) / 1024).toFixed(1),
});
