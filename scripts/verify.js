#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const SOL = path.join(ROOT, 'solutions');
const DOCS = path.join(ROOT, 'docs');

const RESERVED = new Set([
  'end', 'subgraph', 'graph', 'flowchart', 'class', 'style',
  'classDef', 'click', 'call', 'default', 'linkStyle', 'direction',
]);
const HEADER_RE = /^(?:flowchart|graph)\s+(?:TD|TB|LR|RL)$/;
const SUBGRAPH_RE = /^subgraph\s+([A-Za-z][A-Za-z0-9_]*)\["([^"\x60<>\\;\n]+)"\]$/;
const NODE_TOK = '([A-Za-z][A-Za-z0-9_]*)(?:\\(\\["([^"\\x60<>\\\\;\\n]+)"\\]\\)|\\(\\("([^"\\x60<>\\\\;\\n]+)"\\)\\)|\\("([^"\\x60<>\\\\;\\n]+)"\\)|\\["([^"\\x60<>\\\\;\\n]+)"\\]|\\{"([^"\\x60<>\\\\;\\n]+)"\\})?';
const EDGE_OP = '(?:-->|-\\.->|==>)(?:\\|"([^"|\\x60<>\\\\;\\n]+)"\\|)?';
const STMT_RE = new RegExp(`^${NODE_TOK}(?:\\s+${EDGE_OP}\\s+${NODE_TOK})*$`);

function validateMermaid(code) {
  const errs = [];
  const rawLines = code.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('%%'));
  if (!rawLines.length) return ['empty diagram'];
  if (!HEADER_RE.test(rawLines[0])) return [`invalid header: ${rawLines[0]}`];
  let subDepth = 0, edgeCount = 0;
  const nodes = new Set();
  for (let i = 1; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (line === 'end') {
      if (--subDepth < 0) errs.push(`unmatched end at line ${i + 1}`);
      continue;
    }
    if (line.startsWith('subgraph ')) {
      const sm = SUBGRAPH_RE.exec(line);
      if (!sm || RESERVED.has(sm[1])) errs.push(`invalid subgraph at line ${i + 1}`);
      subDepth++;
      continue;
    }
    if (!STMT_RE.test(line)) {
      errs.push(`invalid statement at line ${i + 1}: ${line}`);
      continue;
    }
    const arrows = line.match(/-->|-\.->|==>/g);
    if (arrows) edgeCount += arrows.length;
    const stripped = line.replace(/"[^"]*"/g, '""');
    for (const m of stripped.matchAll(/(?:^|(?:-->|-\.->|==>)(?:\|""\|)?\s*)([A-Za-z][A-Za-z0-9_]*)/g)) {
      if (RESERVED.has(m[1])) errs.push(`reserved node id '${m[1]}'`);
      nodes.add(m[1]);
    }
  }
  if (subDepth !== 0) errs.push('unclosed subgraph');
  if (edgeCount < 2 || nodes.size < 3) errs.push('diagram too small');
  return errs;
}

function checkGoStructural(code) {
  if (/^\s*package\s+\w+/m.test(code)) return 'contains package declaration';
  if (/github\.com\//.test(code)) return 'contains external github.com import';
  if (!/\bfunc\s/.test(code) && !/\btype\s/.test(code)) return 'no func/type declaration';
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (let i = 0, n = code.length; i < n; i++) {
    const c = code[i], nx = code[i + 1];
    if (c === '/' && nx === '/') { while (i < n && code[i] !== '\n') i++; continue; }
    if (c === '/' && nx === '*') { i += 2; while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++; i++; continue; }
    if (c === '`') { i++; while (i < n && code[i] !== '`') i++; continue; }
    if (c === '"' || c === "'") {
      const q = c; i++;
      while (i < n && code[i] !== q) { if (code[i] === '\\') i += 2; else i++; }
      continue;
    }
    if (c === '(' || c === '[' || c === '{') stack.push(c);
    else if (c === ')' || c === ']' || c === '}') {
      if (!stack.length || stack[stack.length - 1] !== pairs[c]) return `mismatched '${c}'`;
      stack.pop();
    }
  }
  return stack.length ? `unclosed '${stack[stack.length - 1]}'` : null;
}

function checkRustStructural(code) {
  if (/\b(?:crate::|super::|rustgym_util|todo!\(|unimplemented!\()/.test(code)) return 'contains external/todo macro';
  if (!/\bimpl\s+/.test(code) && !/\bstruct\s+/.test(code) && !/\bfn\s+/.test(code)) return 'no impl/struct/fn';
  return null;
}

const REQ_HEADERS = [
  '## 题目描述',
  '## 解题思路（中文）',
  '## Solution Explanation (English)',
  '## 解法图示 / Diagram',
  '## 代码实现 / Implementation',
  '## 参考与致谢 / References & Acknowledgements',
];

const dirs = fs.readdirSync(SOL)
  .filter((d) => /^\d{4} /.test(d) && fs.statSync(path.join(SOL, d)).isDirectory())
  .sort();

const errors = [];
const counts = { dirs: dirs.length, js: 0, go: 0, rs: 0, sql: 0, py: 0, sh: 0, readmes: 0, mermaid: 0, localImgs: 0 };
const pyFiles = [];
const shFiles = [];

for (const d of dirs) {
  const dp = path.join(SOL, d);
  const files = fs.readdirSync(dp);
  const codeFiles = files.filter((f) => /\.(js|go|rs|sql|py|sh)$/.test(f));
  if (!codeFiles.length) {
    errors.push(`${d}: missing solution file`);
    continue;
  }
  for (const cf of codeFiles) {
    const ext = path.extname(cf);
    const fp = path.join(dp, cf);
    const src = fs.readFileSync(fp, 'utf8');
    if (src.trim().length < 15) errors.push(`${d}/${cf}: file too short`);
    if (ext === '.js') {
      counts.js++;
      try {
        new vm.Script(src, { filename: fp });
      } catch (e) {
        errors.push(`${d}/${cf}: JS syntax error: ${e.message.split('\n')[0]}`);
      }
      if (
        /^\s*(?:import|export)\b/m.test(src) ||
        /\b(?:MinPriorityQueue|MaxPriorityQueue|PriorityQueue|AvlTree)\b/.test(src) ||
        /\b_\.[a-zA-Z]/.test(src)
      ) {
        errors.push(`${d}/${cf}: contains external dependency`);
      }
    } else if (ext === '.go') {
      counts.go++;
      const gErr = checkGoStructural(src);
      if (gErr) errors.push(`${d}/${cf}: Go error: ${gErr}`);
    } else if (ext === '.rs') {
      counts.rs++;
      const rErr = checkRustStructural(src);
      if (rErr) errors.push(`${d}/${cf}: Rust error: ${rErr}`);
    } else if (ext === '.sql') {
      counts.sql++;
    } else if (ext === '.py') {
      counts.py++;
      pyFiles.push(fp);
    } else if (ext === '.sh') {
      counts.sh++;
      shFiles.push(fp);
    }
  }

  const rp = path.join(dp, 'README.md');
  if (!fs.existsSync(rp)) {
    errors.push(`${d}: missing README.md`);
    continue;
  }
  counts.readmes++;
  const md = fs.readFileSync(rp, 'utf8');
  for (const h of REQ_HEADERS) {
    if (!md.includes(h)) errors.push(`${d}/README.md: missing section '${h}'`);
  }
  const enExplStart = md.indexOf('\n## Solution Explanation (English)\n');
  if (enExplStart >= 0) {
    const bodyStart = enExplStart + '\n## Solution Explanation (English)\n'.length;
    const nextH = md.slice(bodyStart).search(/\n## /);
    const enExplBody = nextH < 0 ? md.slice(bodyStart) : md.slice(bodyStart, bodyStart + nextH);
    if (/[\u4e00-\u9fff]/.test(enExplBody)) {
      errors.push(`${d}/README.md: English explanation contains CJK characters`);
    }
  }
  const mm = /```mermaid\n([\s\S]*?)\n```/.exec(md);
  if (!mm) {
    errors.push(`${d}/README.md: missing mermaid block`);
  } else {
    const mErrs = validateMermaid(mm[1]);
    if (mErrs.length) errors.push(`${d}/README.md: mermaid error: ${mErrs[0]}`);
    else counts.mermaid++;
  }
  for (const m of md.matchAll(/(?:src="\.\/images\/([^"]+)"|!\[[^\]]*\]\(\.\/images\/([^)]+)\))/g)) {
    counts.localImgs++;
    const fn = decodeURIComponent(m[1] || m[2]);
    if (!fs.existsSync(path.join(dp, 'images', fn))) {
      errors.push(`${d}/README.md: broken local image ./images/${fn}`);
    }
  }
  const codeLinks = [...md.matchAll(/> 源码：\[[^\]]+\]\(\.\/([^)]+)\)/g)];
  if (!codeLinks.length) {
    errors.push(`${d}/README.md: missing source file link`);
  } else {
    for (const cm of codeLinks) {
      if (!fs.existsSync(path.join(dp, decodeURIComponent(cm[1])))) {
        errors.push(`${d}/README.md: broken source file link ./${cm[1]}`);
      }
    }
  }
}

for (const sf of shFiles) {
  try { execFileSync('bash', ['-n', sf], { stdio: 'pipe' }); }
  catch { errors.push(`${path.relative(ROOT, sf)}: bash syntax error`); }
}

if (pyFiles.length) {
  try {
    execFileSync('python3', ['-c', 'import py_compile, sys\nfor f in sys.argv[1:]: py_compile.compile(f, doraise=True)', ...pyFiles], { stdio: 'pipe' });
  } catch (e) {
    if (e.code !== 'ENOENT') errors.push(`python3 syntax check failed: ${String(e.stderr || e.message).slice(0, 200)}`);
  }
}

const MAX_MD_BYTES = 480 * 1024;
const checkSize = (rel) => {
  const fp = path.join(ROOT, rel);
  if (!fs.existsSync(fp)) return;
  const sz = fs.statSync(fp).size;
  if (sz > MAX_MD_BYTES) errors.push(`${rel}: size ${(sz / 1024).toFixed(1)}KB exceeds safe 480KB GitHub render limit`);
};
checkSize('README.md');
checkSize('README_CN.md');
for (const sub of ['index', 'plans', 'tags']) {
  const dir = path.join(DOCS, sub);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.md')) checkSize(path.join('docs', sub, f));
  }
}
for (const extraJs of ['site/app.js', 'scripts/practice.js', 'scripts/build_docs.js']) {
  const fp = path.join(ROOT, extraJs);
  if (fs.existsSync(fp)) {
    try { new vm.Script(fs.readFileSync(fp, 'utf8'), { filename: fp }); }
    catch (e) { errors.push(`${extraJs}: syntax error: ${e.message.split('\n')[0]}`); }
  }
}

// Verify English site chunks (site/en/*.json): full coverage, valid Mermaid, local images, zero CJK
const enSiteDir = path.join(ROOT, 'site', 'en');
if (!fs.existsSync(enSiteDir)) {
  errors.push('site/en: directory missing');
} else {
  const enMap = new Map();
  for (const f of fs.readdirSync(enSiteDir).filter((x) => x.endsWith('.json'))) {
    try {
      const obj = JSON.parse(fs.readFileSync(path.join(enSiteDir, f), 'utf8'));
      for (const [k, v] of Object.entries(obj)) enMap.set(+k, v);
    } catch (e) {
      errors.push(`site/en/${f}: invalid JSON (${e.message})`);
    }
  }
  const CJK_RE = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;
  let enOk = 0;
  for (const d of dirs) {
    const id = +d.slice(0, 4);
    const entry = enMap.get(id);
    if (!entry || !entry.desc || !entry.mmd) {
      errors.push(`site/en: missing desc or mmd for #${id}`);
      continue;
    }
    if (CJK_RE.test(entry.desc)) errors.push(`site/en #${id}: EN desc contains CJK`);
    if (CJK_RE.test(entry.mmd)) errors.push(`site/en #${id}: EN mermaid contains CJK`);
    const mErrs = validateMermaid(entry.mmd);
    if (mErrs.length) errors.push(`site/en #${id}: EN mermaid error: ${mErrs[0]}`);
    for (const m of entry.desc.matchAll(/src="\.\/images\/([^"]+)"/g)) {
      const fn = decodeURIComponent(m[1]);
      if (!fs.existsSync(path.join(SOL, d, 'images', fn))) {
        errors.push(`site/en #${id}: broken local image ./images/${fn}`);
      }
    }
    enOk++;
  }
  counts.enSite = enOk;
}

console.log('Repository verification:', counts);
if (errors.length) {
  console.error(`FAILED with ${errors.length} error(s):`);
  errors.slice(0, 30).forEach((e) => console.error('  -', e));
  process.exit(1);
}
console.log('ALL CHECKS PASSED (0 errors)');
