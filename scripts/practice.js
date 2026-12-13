#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { performance } = require('perf_hooks');

const ROOT = path.resolve(__dirname, '..');
const SOL = path.join(ROOT, 'solutions');
const PRACTICE_DIR = path.join(ROOT, 'practice');
const DATA_FILE = path.join(ROOT, 'site', 'data.json');

const pad = (id) => String(id).padStart(4, '0');

function loadIndex() {
  if (fs.existsSync(DATA_FILE)) {
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return raw.problems || raw;
  }
  // Fallback: scan solutions/ directly
  return fs.readdirSync(SOL)
    .filter((d) => /^\d{4} /.test(d) && fs.statSync(path.join(SOL, d)).isDirectory())
    .map((d) => {
      const id = +d.slice(0, 4);
      const title = d.slice(5);
      const cf = fs.readdirSync(path.join(SOL, d)).find((f) => /\.(js|sql|py|sh)$/.test(f));
      return { id, title, cn: '', diff: '', cat: '', tags: [], plans: [], dir: d, file: cf };
    })
    .sort((a, b) => a.id - b.id);
}

function findProblem(idArg, index) {
  const id = parseInt(idArg, 10);
  if (!Number.isFinite(id)) throw new Error(`Invalid problem ID: ${idArg}`);
  const p = index.find((x) => x.id === id);
  if (!p) throw new Error(`Problem #${id} not found in solutions/`);
  return p;
}

function stripHtml(html) {
  return html
    .replace(/\r/g, '')
    .replace(/<sup>([\s\S]*?)<\/sup>/gi, '^$1')
    .replace(/<sub>([\s\S]*?)<\/sub>/gi, '_$1')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<\/(?:p|div|li|pre|ul|ol|h\d|tr|table|blockquote)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractStatement(md) {
  const m = /## 题目描述\n\n([\s\S]*?)\n\n## /.exec(md);
  return m ? stripHtml(m[1]) : '';
}

function extractStub(code) {
  // Preserve JSDoc + function/class signature, strip body so user practices spoiler-free
  const clean = code.replace(/^\/\*\*[\s\S]*?@desc[\s\S]*?\*\/\s*/m, '');
  const fnRe = /(?:\/\*\*[\s\S]*?\*\/\s*)?(?:(?:var|let|const)\s+(\w+)\s*=\s*(?:async\s+)?function\s*\*?\s*\(([^)]*)\)|(?:async\s+)?function\s*\*?\s*(\w+)\s*\(([^)]*)\))/;
  const fm = fnRe.exec(clean);
  if (fm) {
    const name = fm[1] || fm[3];
    const params = (fm[2] !== undefined ? fm[2] : fm[4]).trim();
    const jsdoc = fm[0].startsWith('/**') ? fm[0].slice(0, fm[0].indexOf('*/') + 2) + '\n' : '';
    return {
      entry: name,
      params: params ? params.split(',').map((s) => s.trim().split('=')[0].trim()) : [],
      stub: `${jsdoc}var ${name} = function (${params}) {\n  // TODO: implement your solution here\n};\n`,
    };
  }
  const clsRe = /class\s+(\w+)/.exec(clean);
  if (clsRe) {
    return {
      entry: clsRe[1],
      params: [],
      stub: `class ${clsRe[1]} {\n  constructor() {\n    // TODO: implement\n  }\n}\n`,
    };
  }
  return { entry: null, params: [], stub: '// TODO: implement your solution here\n' };
}

function extractExamplesFromReadme(md) {
  const text = extractStatement(md);
  const re = /(?:输入|Input)[：:]\s*([\s\S]*?)\n\s*(?:输出|Output)[：:]\s*([^\n]+)/g;
  const out = [];
  let m;
  while ((m = re.exec(text))) {
    out.push({ input: m[1].trim(), output: m[2].trim() });
  }
  return out;
}

function parseArgs(raw, paramNames) {
  const s = raw.replace(/\s*\n\s*/g, ' ').trim();
  if (!paramNames.length) return null;
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const namedRe = new RegExp('^' + paramNames.map((n) => `${esc(n)}\\s*=\\s*([\\s\\S]*?)`).join('\\s*,\\s*') + '$');
  const m = namedRe.exec(s);
  let parts = m ? m.slice(1) : null;
  if (!parts) {
    // Fallback: split on `, <ident> = ` regardless of param rename
    const generic = s.split(/,\s*[A-Za-z_]\w*\s*=\s*/).map((x, idx) => (idx === 0 ? x.replace(/^[A-Za-z_]\w*\s*=\s*/, '') : x));
    if (generic.length === paramNames.length) parts = generic;
  }
  if (!parts) return null;
  try {
    return parts.map((v) => JSON.parse(v));
  } catch {
    return null;
  }
}

const PRELUDE = `
function ListNode(val, next) { this.val = (val === undefined ? 0 : val); this.next = (next === undefined ? null : next); }
function TreeNode(val, left, right) { this.val = (val === undefined ? 0 : val); this.left = (left === undefined ? null : left); this.right = (right === undefined ? null : right); }
const __p = {
  toList(a) { const d = new ListNode(0); let t = d; for (const v of a) { t.next = new ListNode(v); t = t.next; } return d.next; },
  fromList(h) { const r = []; let n = 0; while (h && n++ < 1e6) { r.push(h.val); h = h.next; } return r; },
  toTree(a) {
    if (!a || !a.length || a[0] === null) return null;
    const r = new TreeNode(a[0]), q = [r]; let i = 1;
    for (let qi = 0; qi < q.length && i < a.length; qi++) {
      if (i < a.length && a[i] !== null) { q[qi].left = new TreeNode(a[i]); q.push(q[qi].left); } i++;
      if (i < a.length && a[i] !== null) { q[qi].right = new TreeNode(a[i]); q.push(q[qi].right); } i++;
    }
    return r;
  },
  fromTree(root) {
    const r = [], q = [root];
    for (let qi = 0; qi < q.length; qi++) { const n = q[qi]; if (n) { r.push(n.val); q.push(n.left, n.right); } else r.push(null); }
    while (r.length && r[r.length - 1] === null) r.pop();
    return r;
  },
};
`;

function parseJsdocTypes(code) {
  const paramTypes = [];
  for (const m of code.matchAll(/@param\s+\{([^}]+)\}/g)) paramTypes.push(m[1].trim());
  const rm = /@return\s+\{([^}]+)\}/.exec(code);
  return { paramTypes, returnType: rm ? rm[1].trim() : '' };
}

function deepEq(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(b));
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEq(x, b[i]));
  return JSON.stringify(a) === JSON.stringify(b);
}

function titleOf(p) { return p.en || p.title || ''; }

function practicePathOf(p) {
  const slug = p.slug || titleOf(p).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return path.join(PRACTICE_DIR, `${pad(p.id)}-${slug}.js`);
}

function cmdStart(p) {
  const enTitle = titleOf(p);
  if (!p.file.endsWith('.js')) {
    console.log(`#${p.id} ${enTitle} is a non-JS (${path.extname(p.file)}) problem.`);
    console.log(`Open README: solutions/${p.dir}/README.md`);
    return;
  }
  const solDir = path.join(SOL, p.dir);
  const md = fs.readFileSync(path.join(solDir, 'README.md'), 'utf8');
  const code = fs.readFileSync(path.join(solDir, p.file), 'utf8');
  const stmt = extractStatement(md);
  const { stub } = extractStub(code);

  fs.mkdirSync(PRACTICE_DIR, { recursive: true });
  const out = practicePathOf(p);
  const header = [
    '/*',
    ` * LeetCode #${p.id}: ${p.cn ? p.cn + ' (' + enTitle + ')' : enTitle} [${p.diff || 'Practice'}]`,
    ` * https://leetcode.cn/problems/${p.slug || ''}/description/`,
    ' *',
    ...stmt.split('\n').slice(0, 45).map((l) => ' * ' + l),
    ' */',
    '',
  ].join('\n');
  if (!fs.existsSync(out)) {
    fs.writeFileSync(out, header + stub);
    console.log(`Created spoiler-free practice file: ${path.relative(ROOT, out)}`);
  } else {
    console.log(`Practice file already exists: ${path.relative(ROOT, out)}`);
  }
  console.log(`Test your attempt:  npm run check -- ${p.id}`);
  console.log(`Benchmark solution: npm run bench -- ${p.id}`);
  console.log(`Reveal editorial:   npm run reveal -- ${p.id}`);
}

function runSuite(p, targetFile, benchMode) {
  const solDir = path.join(SOL, p.dir);
  const refCode = fs.readFileSync(path.join(solDir, p.file), 'utf8');
  const md = fs.readFileSync(path.join(solDir, 'README.md'), 'utf8');
  const userCode = fs.readFileSync(targetFile, 'utf8');
  const { entry, params } = extractStub(refCode);
  if (!entry) {
    console.log(`Cannot auto-run #${p.id} (custom/prototype entry). Run manually or use 'npm run test:examples -- ${p.id}'.`);
    return;
  }
  const { paramTypes, returnType } = parseJsdocTypes(refCode);
  const examples = extractExamplesFromReadme(md);
  if (!examples.length) {
    console.log(`No parsable examples found in README for #${p.id}.`);
    return;
  }

  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} } });
  vm.runInContext(PRELUDE, ctx);
  vm.runInContext(userCode, ctx, { filename: targetFile, timeout: 5000 });

  let passed = 0, total = 0;
  for (let i = 0; i < examples.length; i++) {
    const rawArgs = parseArgs(examples[i].input, params);
    let want;
    try { want = JSON.parse(examples[i].output); } catch { continue; }
    if (!rawArgs) continue;
    total++;

    const buildCall = () => {
      const convExpr = rawArgs.map((v, idx) => {
        const t = paramTypes[idx] || '';
        const lit = JSON.stringify(v);
        if (t === 'ListNode') return `__p.toList(${lit})`;
        if (t === 'TreeNode') return `__p.toTree(${lit})`;
        if (t === 'ListNode[]') return `${lit}.map(x => __p.toList(x))`;
        if (t === 'TreeNode[]') return `${lit}.map(x => __p.toTree(x))`;
        return lit;
      }).join(', ');
      let call = `${entry}(${convExpr})`;
      if (returnType === 'ListNode') call = `__p.fromList(${call})`;
      else if (returnType === 'TreeNode') call = `__p.fromTree(${call})`;
      return `JSON.stringify(${call})`;
    };

    const expr = buildCall();
    const t0 = performance.now();
    const got = JSON.parse(vm.runInContext(expr, ctx, { timeout: 5000 }));
    const dt = performance.now() - t0;
    const ok = deepEq(got, want);
    if (ok) passed++;

    if (benchMode) {
      // Warmup + timed runs
      for (let w = 0; w < 20; w++) vm.runInContext(expr, ctx, { timeout: 5000 });
      const iters = dt < 0.2 ? 500 : dt < 2 ? 100 : 20;
      const b0 = performance.now();
      for (let k = 0; k < iters; k++) vm.runInContext(expr, ctx, { timeout: 5000 });
      const avgUs = ((performance.now() - b0) * 1000) / iters;
      console.log(`  ex${i + 1}: ${ok ? 'PASS' : 'DIFF'} | ${iters} runs | avg ${avgUs.toFixed(1)} µs (${Math.round(1e6 / Math.max(avgUs, 0.1)).toLocaleString()} ops/s)`);
    } else {
      console.log(`  ex${i + 1}: ${ok ? 'PASS' : 'FAIL'} (${dt.toFixed(2)} ms)${ok ? '' : `\n      want: ${JSON.stringify(want)}\n      got:  ${JSON.stringify(got)}`}`);
    }
  }
  console.log(`Summary #${p.id} (${path.relative(ROOT, targetFile)}): ${passed}/${total} passed`);
  if (total > 0 && passed < total && !benchMode) process.exitCode = 1;
}

const [cmd, ...rest] = process.argv.slice(2);
const index = loadIndex();

if (!cmd || cmd === 'help' || cmd === '--help') {
  console.log(`Usage:
  npm run practice -- <id>                      Create spoiler-free practice file
  npm run random -- [--plan hot100] [--diff Medium]  Pick a random problem to practice
  npm run check -- <id> [--ref]                 Run official examples on practice attempt (or --ref solution)
  npm run bench -- <id> [--ref]                 Micro-benchmark solution on examples
  npm run reveal -- <id>                        Show paths to explanation README & reference code`);
  process.exit(0);
}

if (cmd === 'random') {
  const getFlag = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
  const plan = getFlag('--plan');
  const diff = getFlag('--diff') || getFlag('--difficulty');
  const tag = getFlag('--tag');
  const pool = index.filter((p) => {
    if (!p.file || !p.file.endsWith('.js')) return false;
    if (plan && !(p.plans || []).includes(plan)) return false;
    if (diff && p.diff.toLowerCase() !== diff.toLowerCase()) return false;
    if (tag && !(p.tags || []).some((t) => t.toLowerCase().includes(tag.toLowerCase()))) return false;
    return true;
  });
  if (!pool.length) { console.error('No matching problems found.'); process.exit(1); }
  const picked = pool[Math.floor(Math.random() * pool.length)];
  console.log(`Random pick (${pool.length} candidates): #${picked.id} ${picked.cn || ''} (${titleOf(picked)}) [${picked.diff}]`);
  cmdStart(picked);
} else if (cmd === 'start') {
  cmdStart(findProblem(rest[0], index));
} else if (cmd === 'check' || cmd === 'bench') {
  const useRef = rest.includes('--ref');
  const idArg = rest.find((a) => !a.startsWith('--'));
  const p = findProblem(idArg, index);
  const prac = practicePathOf(p);
  const ref = path.join(SOL, p.dir, p.file);
  const target = !useRef && fs.existsSync(prac) ? prac : ref;
  console.log(`Running ${cmd} on #${p.id} ${titleOf(p)} (${path.relative(ROOT, target)})...`);
  runSuite(p, target, cmd === 'bench');
} else if (cmd === 'reveal') {
  const p = findProblem(rest[0], index);
  console.log(`#${p.id} ${p.cn ? p.cn + ' (' + titleOf(p) + ')' : titleOf(p)} [${p.diff}]`);
  console.log(`  Explanation & Mermaid Diagram: solutions/${p.dir}/README.md`);
  console.log(`  Reference Implementation:      solutions/${p.dir}/${p.file}`);
} else {
  console.error(`Unknown subcommand: ${cmd}`);
  process.exit(1);
}
