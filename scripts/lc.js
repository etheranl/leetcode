#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFile, execFileSync } = require('child_process');
const SPECIAL = require('./special');

const ROOT = path.resolve(__dirname, '..');
const CACHE = path.join(ROOT, '.cache');
const QDIR = path.join(CACHE, 'q');
const SOL = path.join(ROOT, 'solutions');
const LIST = path.join(CACHE, 'problems.json');
const STATUS = path.join(CACHE, 'status.json');
const README = path.join(ROOT, 'README.md');
const TREE_URL = 'https://github.com/etheranl/leetcode/tree/master/solutions/';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const pad = (id) => String(id).padStart(4, '0');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readJSON = (f, dflt) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : dflt);
const qfile = (id) => path.join(QDIR, `${id}.json`);
const safeTitle = (t) => t.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();
const expandIncludes = (code) => code.replace(/^\/\/#include[ \t]+([\w-]+)[ \t]*$/gm, (_, name) => fs.readFileSync(path.join(__dirname, 'snippets', `${name}.js`), 'utf8').trim());
const clip = (s, n = 260) => (s.length > n ? s.slice(0, n) + '...' : s);

function gql(query, variables) {
  return new Promise((resolve, reject) => {
    const child = execFile('curl', ['-sS', '-m', '60', 'https://leetcode.com/graphql/',
      '-H', 'Content-Type: application/json', '-H', `User-Agent: ${UA}`,
      '-H', 'Referer: https://leetcode.com/problemset/', '--data', '@-'],
    { maxBuffer: 64 * 1024 * 1024 }, (err, stdout) => {
      if (err) return reject(err);
      let d;
      try { d = JSON.parse(stdout); } catch (e) { return reject(new Error('non-JSON response: ' + stdout.slice(0, 100))); }
      if (d.errors) return reject(new Error(JSON.stringify(d.errors).slice(0, 300)));
      resolve(d.data);
    });
    child.stdin.end(JSON.stringify({ query, variables }));
  });
}

async function retry(fn, times = 4) {
  for (let i = 0; ; i++) {
    try { return await fn(); } catch (e) {
      if (i >= times - 1) throw e;
      await sleep(1500 * 2 ** i);
    }
  }
}

function loadList() {
  const list = readJSON(LIST, null);
  if (!list) throw new Error('problem list missing: run `node scripts/lc.js list` first');
  return list;
}
const loadQ = (id) => readJSON(qfile(id), null);
function metaOf(q) { try { return q && q.meta ? JSON.parse(q.meta) : null; } catch (e) { return null; } }

function solvedDirs() {
  const map = new Map();
  for (const d of fs.readdirSync(SOL)) {
    const m = /^(\d{4}) /.exec(d);
    if (m && fs.statSync(path.join(SOL, d)).isDirectory()) map.set(+m[1], d);
  }
  return map;
}

function trackedDirs() {
  const out = execFileSync('git', ['ls-files', '-z', 'solutions'], { cwd: ROOT, encoding: 'utf8' });
  return new Set(out.split('\0').filter(Boolean).map((f) => f.split('/')[1]));
}

function parseIds(args) {
  const s = new Set();
  for (const a of args.join(',').split(',')) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(a.trim());
    if (m) for (let i = +m[1]; i <= +(m[2] || m[1]); i++) s.add(i);
  }
  return s.size ? s : null;
}

const ENT = { nbsp: ' ', lt: '<', gt: '>', quot: '"', amp: '&', le: '<=', ge: '>=', ne: '!=', minus: '-', times: '*', hellip: '...', rarr: '->', larr: '<-', lfloor: 'floor(', rfloor: ')', lceil: 'ceil(', rceil: ')', ndash: '-', mdash: '-', lsquo: "'", rsquo: "'", ldquo: '"', rdquo: '"', infin: 'inf', middot: '*', apos: "'" };

function stripHtml(html) {
  return html
    .replace(/\r/g, '')
    .replace(/<sup>([\s\S]*?)<\/sup>/gi, '^$1')
    .replace(/<sub>([\s\S]*?)<\/sub>/gi, '_$1')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<\/(?:p|div|li|pre|ul|ol|h\d|tr|table|blockquote)>|<br\s*\/?>/gi, '\n')
    .replace(/<img[^>]*>/gi, '[img]')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => (hasOwn(ENT, n) ? ENT[n] : m))
    .replace(/\u00a0/g, ' ');
}

const toText = (html) => stripHtml(html).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

function parseExpected(raw) {
  const t = raw.trim();
  const first = t.split('\n')[0].trim();
  for (const s of [t.replace(/\s*\n\s*/g, ''), first]) {
    try { return { ok: true, value: JSON.parse(s) }; } catch (e) { /* try next */ }
  }
  return { ok: false, raw: first };
}

function exampleBlocks(content) {
  const text = stripHtml(content);
  const re = /(?:^|\n)[ \t]*Input[ \t]*(?::|\n)([\s\S]*?)\n[ \t]*Output[ \t]*(?::|\n)[ \t]*([\s\S]*?)(?=\n[ \t]*(?:Explanation|Explaination|Example|Constraints|Note|Notes|Follow[ -]?up|Input)\b|$)/g;
  const out = [];
  let m;
  while ((m = re.exec(text))) out.push({ input: m[1], output: m[2] });
  return out;
}

function splitTopLevel(s) {
  const out = [];
  let depth = 0, start = -1, inStr = false, esc = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === '[') { if (depth++ === 0) start = i; }
    else if (c === ']' && depth > 0 && --depth === 0) out.push(s.slice(start, i + 1));
  }
  return out;
}

function parseDesignInput(raw) {
  const parts = splitTopLevel(raw.replace(/\s*\n\s*/g, ' '));
  if (parts.length !== 2) return null;
  try { parts.forEach((p) => JSON.parse(p)); } catch (e) { return null; }
  return parts;
}

function parseNamedInput(raw, params) {
  const s = raw.replace(/\s*\n\s*/g, ' ').trim();
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = new RegExp('^' + params.map((p) => `${esc(p.name)}\\s*=\\s*([\\s\\S]*?)`).join('\\s*,\\s*') + '$').exec(s);
  const vals = m ? m.slice(1) : params.length === 1 ? [s.replace(/^\w+\s*=\s*/, '')] : null;
  if (!vals) return null;
  try { vals.forEach((v) => JSON.parse(v)); } catch (e) { return null; }
  return vals;
}

function deepEq(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(b));
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEq(x, b[i]));
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every((k) => hasOwn(b, k) && deepEq(a[k], b[k]));
  }
  return a === b;
}
const sortTop = (v) => v.map((x) => JSON.stringify(x)).sort().join('\u0001');
const canon = (v) => (Array.isArray(v) ? JSON.stringify(v.map(canon).sort()) : JSON.stringify(v));

function judge(actual, exp, anyOrder) {
  const isRet = actual && typeof actual === 'object' && !Array.isArray(actual) && hasOwn(actual, 'ret') && hasOwn(actual, 'out');
  if (!exp.ok) {
    const m = /^(\d+)\s*,\s*\w+\s*=\s*(\[.*\])/.exec(exp.raw);
    if (m && isRet) {
      const k = +m[1];
      let arr;
      try { arr = JSON.parse(m[2].replace(/_/g, 'null')); } catch (e) { return 'check'; }
      const want = arr.slice(0, k);
      if (actual.ret !== k) return 'fail';
      if (deepEq(actual.out, want)) return 'ok';
      return anyOrder && sortTop(actual.out) === sortTop(want) ? 'ok~' : 'fail';
    }
    const norm = (s) => String(s).replace(/[\s"]+/g, '');
    return norm(typeof actual === 'string' ? actual : JSON.stringify(actual)) === norm(exp.raw) ? 'ok' : 'check';
  }
  if (isRet) return (typeof exp.value === 'number' ? actual.ret === exp.value : deepEq(actual.out, exp.value)) ? 'ok' : 'check';
  if (deepEq(actual, exp.value)) return 'ok';
  if (Array.isArray(actual) && Array.isArray(exp.value) && (sortTop(actual) === sortTop(exp.value) || canon(actual) === canon(exp.value))) return anyOrder ? 'ok~' : 'fail(order)';
  return anyOrder ? 'check' : 'fail';
}

const PRELUDE = `
function ListNode(val, next) { this.val = (val === undefined ? 0 : val); this.next = (next === undefined ? null : next); }
function TreeNode(val, left, right) { this.val = (val === undefined ? 0 : val); this.left = (left === undefined ? null : left); this.right = (right === undefined ? null : right); }
var __lc = {
  toList(a) { const d = new ListNode(0); let t = d; for (const v of a) { t.next = new ListNode(v); t = t.next; } return d.next; },
  fromList(h) { const r = []; let n = 0; while (h && n++ < 1e6) { r.push(h.val); h = h.next; } return r; },
  toTree(a) {
    if (!a || !a.length || a[0] === null) return null;
    const root = new TreeNode(a[0]); const q = [root]; let i = 1;
    for (let qi = 0; qi < q.length && i < a.length; qi++) {
      const n = q[qi];
      if (i < a.length && a[i] !== null) { n.left = new TreeNode(a[i]); q.push(n.left); } i++;
      if (i < a.length && a[i] !== null) { n.right = new TreeNode(a[i]); q.push(n.right); } i++;
    }
    return root;
  },
  fromTree(root) {
    const r = []; const q = [root];
    for (let qi = 0; qi < q.length; qi++) { const n = q[qi]; if (n) { r.push(n.val); q.push(n.left, n.right); } else r.push(null); }
    while (r.length && r[r.length - 1] === null) r.pop();
    return r;
  },
  conv(v, type) {
    if (type === 'ListNode') return this.toList(v);
    if (type === 'TreeNode') return this.toTree(v);
    if (type === 'ListNode[]' || type === 'list<ListNode>') return v.map((x) => this.toList(x));
    if (type === 'TreeNode[]' || type === 'list<TreeNode>') return v.map((x) => this.toTree(x));
    return v;
  },
  ser(v, type) {
    if (v === undefined) return null;
    if (type === 'ListNode') return this.fromList(v);
    if (type === 'TreeNode') return this.fromTree(v);
    if (type === 'ListNode[]' || type === 'list<ListNode>') return v.map((x) => this.fromList(x));
    if (type === 'TreeNode[]' || type === 'list<TreeNode>') return v.map((x) => this.fromTree(x));
    return v;
  },
  run(target, metaStr, lines) {
    const meta = JSON.parse(metaStr);
    const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    let out;
    if (meta.classname) {
      const names = JSON.parse(lines[0]), argv = JSON.parse(lines[1]);
      const ctor = (own(meta, 'constructor') && meta.constructor && meta.constructor.params) || [];
      const obj = new target(...argv[0].map((v, i) => this.conv(v, ctor[i] && ctor[i].type)));
      const ms = {};
      for (const m of meta.methods || []) ms[m.name] = m;
      out = [null];
      for (let i = 1; i < names.length; i++) {
        const m = own(ms, names[i]) ? ms[names[i]] : null;
        const args = argv[i].map((v, j) => this.conv(v, m && m.params && m.params[j] && m.params[j].type));
        const r = obj[names[i]](...args);
        out.push(r === undefined ? null : this.ser(r, m && m.return && m.return.type));
      }
    } else {
      const args = meta.params.map((p, i) => this.conv(JSON.parse(lines[i]), p.type));
      const r = target(...args);
      const o = meta.output;
      if (o && typeof o.paramindex === 'number') {
        out = this.ser(args[o.paramindex], meta.params[o.paramindex].type);
        if (o.size === 'ret' && Array.isArray(out)) out = { ret: r, out: out.slice(0, r) };
      } else if (meta.return && meta.return.type === 'void') out = this.ser(args[0], meta.params[0].type);
      else out = this.ser(r, meta.return && meta.return.type);
    }
    return JSON.stringify(out === undefined ? null : out, (k, v) => (typeof v === 'bigint' ? v.toString() : v));
  },
};
`;

const SILENT = { log() {}, error() {}, warn() {}, info() {}, debug() {}, table() {}, time() {}, timeEnd() {} };

function runExamples(code, q, filename) {
  const meta = metaOf(q);
  if (!meta) return { status: 'skip', detail: 'no metadata' };
  const sp = hasOwn(SPECIAL, q.id) ? SPECIAL[q.id] : null;
  const special = typeof sp === 'string' ? { run: sp } : sp;
  const name = (special && special.entry) || meta.classname || meta.name;
  const design = special && special.design !== undefined ? special.design : !!meta.classname;
  if (!name) return { status: 'skip', detail: 'no entry name' };
  const blocks = exampleBlocks(q.content || '');
  const list = q.examples || [];
  const cases = blocks.length
    ? blocks.map((b, i) => {
      const parsed = design ? parseDesignInput(b.input) : parseNamedInput(b.input, meta.params || []);
      const lines = parsed || (list.length === blocks.length ? list[i].split('\n') : null);
      const exp = special && special.expect !== undefined ? { ok: true, value: special.expect } : parseExpected(b.output);
      return { lines, exp, paired: !!parsed };
    })
    : list.map((t) => ({ lines: t.split('\n'), exp: null, paired: false }));
  if (!cases.length) return { status: 'skip', detail: 'no examples' };
  const anyOrder = /any order|any of them|any valid|multiple (?:valid )?(?:answers|solutions)|any such|any answer|return\s+(?:<[^>]+>|an?\s+|the\s+|array\s+|list\s+|of\s+)*all\b/i.test(q.content || '');
  const ctx = vm.createContext({ console: SILENT, setTimeout, clearTimeout, setInterval, clearInterval, structuredClone, queueMicrotask });
  try {
    vm.runInContext(PRELUDE, ctx);
    vm.runInContext(code, ctx, { timeout: 10000, filename });
  } catch (e) { return { status: 'err', detail: 'load: ' + String(e).split('\n')[0] }; }
  let type;
  try { type = vm.runInContext(`typeof ${name}`, ctx); } catch (e) { type = 'undefined'; }
  if (type !== 'function') return { status: 'err', detail: `${name} is ${type}` };
  const rank = { ok: 0, 'ok~': 1, check: 2, 'fail(order)': 3, fail: 3, err: 4 };
  const notes = [];
  let worst = 'ok';
  cases.forEach(({ lines, exp, paired }, i) => {
    let r;
    if (!lines) {
      r = 'check';
      notes.push(`ex${i + 1} check: unparsable input ${clip(blocks[i].input.trim(), 140)}`);
    } else {
      let actual;
      try {
        const call = special && special.run ? `JSON.stringify((${special.run})(${name}, [${lines.join(',')}]) ?? null)` : `__lc.run(${name}, ${JSON.stringify(q.meta)}, ${JSON.stringify(lines)})`;
        actual = JSON.parse(vm.runInContext(call, ctx, { timeout: 10000 }));
        if (special && special.random && exp && exp.ok && Array.isArray(actual) && Array.isArray(exp.value)) {
          const names = JSON.parse(lines[0]);
          actual = actual.map((v, k) => (special.random.includes(names[k]) && v !== null ? exp.value[k] : v));
        }
        r = exp ? judge(actual, exp, anyOrder) : 'check';
        if (r.startsWith('fail') && ((meta.manual && !special) || !paired)) r = 'check';
        if (r !== 'ok') notes.push(`ex${i + 1} ${r} in=${clip(lines.join(' | '), 140)} want=${clip(exp ? (exp.ok ? JSON.stringify(exp.value) : exp.raw) : '?', 180)} got=${clip(JSON.stringify(actual), 180)}`);
      } catch (e) {
        r = 'err';
        notes.push(`ex${i + 1} in=${clip(lines.join(' | '), 140)} threw ${String(e).split('\n')[0]}`);
      }
    }
    if (rank[r] > rank[worst]) worst = r;
  });
  return { status: worst, detail: notes.join('\n    ') };
}

function mainFile(id, dir) {
  const files = fs.readdirSync(path.join(SOL, dir)).filter((f) => f.endsWith('.js'));
  return files.find((f) => f.startsWith(`${id} `)) || files[0] || null;
}

function sigOf(q) {
  const m = metaOf(q);
  if (!m) return '(no metadata)';
  const ps = (arr) => (arr || []).map((p) => `${p.name}: ${p.type}`).join(', ');
  if (m.classname) {
    const ctor = hasOwn(m, 'constructor') && m.constructor ? m.constructor.params : [];
    return `class ${m.classname}(${ps(ctor)}) { ${(m.methods || []).map((f) => `${f.name}(${ps(f.params)}): ${f.return ? f.return.type : 'void'}`).join('; ')} }`;
  }
  return `${m.name}(${ps(m.params)}): ${m.return ? m.return.type : '?'}${m.output ? ` [output=${JSON.stringify(m.output)}]` : ''}${m.manual ? ' [manual]' : ''}`;
}

function constraintsOf(q) {
  const t = toText(q.content || '');
  const i = t.lastIndexOf('Constraints:');
  if (i < 0) return '';
  return t.slice(i + 12).split(/\n(?:Follow[ -]?up|Note)/)[0].split('\n').map((s) => s.replace(/^- /, '').trim()).filter(Boolean).join('; ');
}

function withJsdoc(code, snippet) {
  const key = (line) => { const i = line.indexOf('('); return i < 0 ? null : line.slice(0, i).replace(/\s+/g, ''); };
  const docs = new Map();
  let buf = [], inBlock = false;
  for (const line of snippet.replace(/\r/g, '').split('\n')) {
    const t = line.trim();
    if (inBlock) { buf.push(line); if (t.includes('*/')) inBlock = false; continue; }
    if (t.startsWith('/*')) { buf.push(line); if (!t.includes('*/')) inBlock = true; continue; }
    if (t.startsWith('//')) { buf.push(line); continue; }
    if (!t) continue;
    const k = key(line);
    if (k && buf.length && !docs.has(k)) docs.set(k, buf.join('\n'));
    buf = [];
  }
  if (!docs.size) return code;
  return code.split('\n').map((line) => {
    if (/^\s/.test(line)) return line;
    const k = key(line);
    if (!k || !docs.has(k)) return line;
    const d = docs.get(k);
    docs.delete(k);
    return d + '\n' + line;
  }).join('\n');
}

const LIST_Q = 'query p($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) { problemsetQuestionList: questionList(categorySlug: $categorySlug, limit: $limit, skip: $skip, filters: $filters) { total: totalNum questions: data { questionFrontendId title titleSlug difficulty isPaidOnly categoryTitle } } }';
const DETAIL_Q = 'query q($titleSlug: String!) { question(titleSlug: $titleSlug) { questionFrontendId title titleSlug content exampleTestcaseList metaData codeSnippets { langSlug code } } }';

async function cmdList() {
  const all = [];
  let total = Infinity;
  while (all.length < total) {
    const d = await retry(() => gql(LIST_Q, { categorySlug: '', skip: all.length, limit: 500, filters: {} }));
    total = d.problemsetQuestionList.total;
    const page = d.problemsetQuestionList.questions;
    if (!page.length) break;
    for (const q of page) all.push({ id: +q.questionFrontendId, title: q.title, slug: q.titleSlug, difficulty: q.difficulty, paid: q.isPaidOnly, category: q.categoryTitle });
  }
  all.sort((a, b) => a.id - b.id);
  fs.mkdirSync(QDIR, { recursive: true });
  fs.writeFileSync(LIST, JSON.stringify(all));
  console.log(`saved ${all.length}/${total} problems`);
}

async function cmdFetch(args) {
  const ids = parseIds(args);
  const todo = loadList().filter((p) => !p.paid && (!ids || ids.has(p.id)) && !fs.existsSync(qfile(p.id)));
  fs.mkdirSync(QDIR, { recursive: true });
  const failed = [];
  let next = 0, done = 0;
  const worker = async () => {
    while (next < todo.length) {
      const p = todo[next++];
      try {
        const q = (await retry(() => gql(DETAIL_Q, { titleSlug: p.slug }))).question;
        const snippets = q.codeSnippets || [];
        const js = snippets.find((s) => s.langSlug === 'javascript');
        fs.writeFileSync(qfile(p.id), JSON.stringify({ id: p.id, slug: p.slug, title: q.title, content: q.content, examples: q.exampleTestcaseList, meta: q.metaData, js: js ? js.code : null, langs: snippets.map((s) => s.langSlug) }));
      } catch (e) { failed.push(p.id); }
      if (++done % 200 === 0) console.log(`${done}/${todo.length} failed=${failed.length}`);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log(`fetched ${done - failed.length}/${todo.length}${failed.length ? ' failed: ' + failed.join(',') : ''}`);
}

function cmdSig(args) {
  const withC = args.includes('-c');
  const ids = parseIds(args.filter((a) => a !== '-c'));
  const solved = solvedDirs();
  const paid = [], nojs = [];
  for (const p of loadList()) {
    if ((ids && !ids.has(p.id)) || solved.has(p.id)) continue;
    if (p.paid) { paid.push(p.id); continue; }
    const q = loadQ(p.id);
    if (!q) { console.log(`#${p.id} ${p.title} :: (not fetched)`); continue; }
    if (!q.js) { nojs.push(`${p.id}:${p.category}`); continue; }
    console.log(`#${p.id} [${p.difficulty[0]}] ${p.title} :: ${sigOf(q)}`);
    if (withC) console.log(`   C: ${constraintsOf(q)}`);
  }
  if (paid.length) console.log(`paid: ${paid.join(',')}`);
  if (nojs.length) console.log(`no JS template: ${nojs.join(',')}`);
}

function cmdShow(args) {
  const withSnippet = args.includes('-s');
  const ids = parseIds(args.filter((a) => a !== '-s')) || new Set();
  const byId = new Map(loadList().map((p) => [p.id, p]));
  for (const id of ids) {
    const p = byId.get(id), q = loadQ(id);
    if (!p || !q) { console.log(`#${id}: not available`); continue; }
    console.log(`===== #${id} ${p.title} [${p.difficulty}] :: ${sigOf(q)}\n${toText(q.content || '')}`);
    if (withSnippet && q.js) console.log(`--- template ---\n${q.js}`);
  }
}

function cmdTest(args) {
  const ids = Array.isArray(args) && args.length && typeof args[0] === 'number' ? new Set(args) : parseIds(args || []);
  const byId = new Map(loadList().map((p) => [p.id, p]));
  const status = readJSON(STATUS, {});
  const counts = {};
  const okIds = [];
  for (const [id, dir] of [...solvedDirs()].sort((a, b) => a[0] - b[0])) {
    if (ids && !ids.has(id)) continue;
    const q = loadQ(id), file = mainFile(id, dir);
    let r;
    if (!q) r = { status: 'skip', detail: 'no cached statement' };
    else if (!file) r = { status: 'skip', detail: 'no .js file' };
    else r = runExamples(fs.readFileSync(path.join(SOL, dir, file), 'utf8'), q, file);
    status[id] = r;
    counts[r.status] = (counts[r.status] || 0) + 1;
    if (r.status === 'ok') okIds.push(id);
    else console.log(`${r.status.toUpperCase()} #${id} ${byId.get(id) ? byId.get(id).title : dir}\n    ${r.detail}`);
  }
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(STATUS, JSON.stringify(status));
  console.log(`tested: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(' ') || 'nothing'}`);
}

function cmdAdd(args) {
  const force = args.includes('--force');
  const file = args.find((a) => !a.startsWith('--'));
  const parts = fs.readFileSync(file, 'utf8').split(/^\/\/\/\/[ \t]*(\d+)[^\n]*\n/m);
  const byId = new Map(loadList().map((p) => [p.id, p]));
  const tracked = trackedDirs(), solved = solvedDirs();
  const added = [];
  for (let i = 1; i < parts.length; i += 2) {
    const id = +parts[i], code = expandIncludes(parts[i + 1]).trim() + '\n', p = byId.get(id);
    if (!p) { console.log(`#${id}: unknown problem id`); continue; }
    let dir = solved.get(id);
    if (dir && tracked.has(dir) && !force) { console.log(`#${id}: pre-existing tracked solution kept (use --force to overwrite)`); continue; }
    const title = safeTitle(p.title);
    if (!dir) dir = `${pad(id)} ${title}`;
    const q = loadQ(id);
    fs.mkdirSync(path.join(SOL, dir), { recursive: true });
    fs.writeFileSync(path.join(SOL, dir, `${id} ${title}.js`), `/**\n * @desc see:https://leetcode.com/problems/${p.slug}/description/\n */\n\n${q && q.js ? withJsdoc(code, q.js) : code}`);
    added.push(id);
  }
  console.log(`wrote ${added.length} solutions`);
  if (added.length) cmdTest(added);
}

function cmdReadme() {
  const byId = new Map(loadList().map((p) => [p.id, p]));
  const dirs = [...solvedDirs()].sort((a, b) => a[0] - b[0]);
  const encUrl = (s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
  const rows = dirs.map(([id, dir]) => {
    const p = byId.get(id);
    return `| ${id} | [${p.title}](https://leetcode.com/problems/${p.slug}/) | [Solution](${TREE_URL}${encUrl(dir)}) | ${p.difficulty} |`;
  });
  const old = fs.readFileSync(README, 'utf8');
  const head = old.slice(0, old.indexOf('| # |')).replace(/\*\*\d+\*\* solved/, `**${dirs.length}** solved`);
  const footIdx = old.indexOf('\n---\n\n## References & Acknowledgements');
  const foot = footIdx >= 0 ? old.slice(footIdx) : '\n';
  fs.writeFileSync(README, `${head}| # | Problems | Solutions | Difficulty |\n|:---:|:---:|:---:|:---:|\n${rows.join('\n')}${foot}`);
  console.log(`README: ${dirs.length} solved`);
}

function cmdStat() {
  const list = loadList(), solved = solvedDirs(), status = readJSON(STATUS, {});
  const cat = {};
  let paid = 0, fetched = 0, js = 0, jsLeft = 0;
  for (const p of list) {
    cat[p.category] = (cat[p.category] || 0) + 1;
    if (p.paid) { paid++; continue; }
    const q = loadQ(p.id);
    if (!q) continue;
    fetched++;
    if (q.js) { js++; if (!solved.has(p.id)) jsLeft++; }
  }
  console.log(`total ${list.length} | free ${list.length - paid} | paid ${paid} | statements cached ${fetched} | free with JS template ${js} (unsolved ${jsLeft})`);
  console.log(`categories: ${Object.entries(cat).map(([k, v]) => `${k}=${v}`).join(' ')}`);
  const counts = {};
  for (const id of solved.keys()) { const s = (status[id] && status[id].status) || 'untested'; counts[s] = (counts[s] || 0) + 1; }
  console.log(`solution dirs ${solved.size}: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(' ')}`);
}

function cmdCheck(args) {
  const file = args[0];
  if (!file) throw new Error('usage: node scripts/lc.js check <bundle-file> [expected-ids]');
  const expected = args.length > 1 ? parseIds(args.slice(1)) : null;
  const parts = fs.readFileSync(file, 'utf8').split(/^\/\/\/\/[ \t]*(\d+)[^\n]*\n/m);
  const byId = new Map(loadList().map((p) => [p.id, p]));
  const seen = new Set();
  const counts = {};
  for (let i = 1; i < parts.length; i += 2) {
    const id = +parts[i], code = expandIncludes(parts[i + 1]).trim() + '\n', p = byId.get(id);
    seen.add(id);
    if (!p) { console.log(`ERR #${id}: unknown problem id`); counts.err = (counts.err || 0) + 1; continue; }
    const q = loadQ(id);
    const r = !q ? { status: 'skip', detail: 'no cached statement' } : runExamples(code, q, `${id}.js`);
    counts[r.status] = (counts[r.status] || 0) + 1;
    if (r.status !== 'ok') console.log(`${r.status.toUpperCase()} #${id} ${p.title}\n    ${r.detail}`);
  }
  if (expected) {
    const missing = [...expected].filter((id) => !seen.has(id)).sort((a, b) => a - b);
    if (missing.length) {
      console.log(`MISSING (${missing.length}): ${missing.join(',')}`);
      counts.missing = missing.length;
    }
  }
  console.log(`checked ${seen.size}: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(' ') || 'nothing'}`);
  if (counts.fail || counts['fail(order)'] || counts.err || counts.missing) process.exitCode = 1;
}

const cmds = { list: cmdList, fetch: cmdFetch, sig: cmdSig, show: cmdShow, add: cmdAdd, check: cmdCheck, test: cmdTest, readme: cmdReadme, stat: cmdStat };
const [cmd, ...argv] = process.argv.slice(2);
if (!hasOwn(cmds, cmd)) {
  console.log('usage: node scripts/lc.js <list|fetch|sig|show|add|check|test|readme|stat> [args]');
  process.exit(1);
}
Promise.resolve().then(() => cmds[cmd](argv)).catch((e) => { console.error(e.message); process.exit(1); });
