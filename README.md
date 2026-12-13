<div align="center">

# LeetCode JavaScript Atlas

**4,141 / 4,142 LeetCode Solutions · 100% Zero-Dependency JS · Bilingual (EN / 中文) Explanations · 4,141 Mermaid Diagrams**

English | [简体中文](./README_CN.md)

[![CI](https://github.com/etheranl/leetcode/actions/workflows/ci.yml/badge.svg)](https://github.com/etheranl/leetcode/actions/workflows/ci.yml)
[![Problems](https://img.shields.io/badge/Solved-4%2C141%20%2F%204%2C142-2563EB?style=flat)](./docs/index/0001-1000.md)
[![Zero-Dep JS](https://img.shields.io/badge/Pure%20JS-3%2C790-F59E0B?style=flat)](./templates/README.md)
[![Mermaid Diagrams](https://img.shields.io/badge/Mermaid%20Diagrams-4%2C141-0D9488?style=flat)](./solutions/0002%20Add%20Two%20Numbers/README.md)
[![Live Workbench](https://img.shields.io/badge/Web%20Workbench-GitHub%20Pages-0EA5E9?style=flat)](https://etheranl.github.io/leetcode/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC--BY--SA--4.0-64748B?style=flat)](./LICENSE)

[Interactive Web Workbench](https://etheranl.github.io/leetcode/) · [Hot 100](./docs/plans/hot-100.md) · [Top Interview 150](./docs/plans/top-interview-150.md) · [Blind 75](./docs/plans/blind-75.md) · [JS Templates](./templates/README.md) · [Full Index](./docs/index/0001-1000.md)

</div>

---

## Why This Repository?

Most LeetCode repositories either focus on C++/Python, rely on LeetCode's hidden runtime globals (`PriorityQueue`, `lodash`), or dump raw code without structure. **LeetCode JavaScript Atlas** is built specifically for JavaScript & TypeScript engineers who want a **runnable, visual, interview-ready** offline knowledge base:

- **100% Zero-Dependency Pure JavaScript**: All **3,790** algorithm & JS solutions run directly in standalone Node.js (`>= 18`) and on LeetCode — zero hidden `@datastructures-js` or `lodash` globals.
- **One-Page Study Experience (`4,141` Problem READMEs)**: Click any problem directory to read the **official Chinese problem statement**, **1,843 localized original figures**, **bilingual (CN + EN) algorithm explanations & complexity analysis**, a **problem-specific Mermaid flowchart**, and clean embedded source code.
- **Curated Roadmaps & JS V8 Templates**: Jump straight into [Hot 100](./docs/plans/hot-100.md), [Top Interview 150](./docs/plans/top-interview-150.md), [Blind 75](./docs/plans/blind-75.md), [30 Days of JS (67 problems)](./docs/plans/js-30-days.md), [32 Tag Indexes](./docs/tags/README.md), and a tested [JS Algorithm Template Library + V8 Pitfalls Guide](./templates/README.md).
- **Offline Spoiler-Free Practice & Benchmark CLI**: Practice locally in your IDE, test against official examples offline, and micro-benchmark runtime in microseconds.
- **Interactive GitHub Pages Workbench**: Search all 4,141 problems instantly, filter by study plan/difficulty/tag, track personal progress in `localStorage`, reveal hints spoiler-free, and inspect live Mermaid diagrams in the browser.

---

## Quick Navigation

### Curated Study Plans
| Track | Problems | Local CLI Command |
| :--- | :---: | :--- |
| **[LeetCode Hot 100](./docs/plans/hot-100.md)** — Core interview patterns | 100 | `npm run random -- --plan hot100` |
| **[Top Interview 150](./docs/plans/top-interview-150.md)** — Official interview roadmap | 150 | `npm run random -- --plan top150` |
| **[Blind 75](./docs/plans/blind-75.md)** — Classic 75 essentials | 75 | `npm run random -- --plan blind75` |
| **[30 Days of JavaScript & JS Track](./docs/plans/js-30-days.md)** — Closures, Promises, Prototypes | 67 | `npm run random -- --plan js30` |

### Complete Problem Index (Split for Fast GitHub Rendering)
| Range | Problems | Index Page |
| :---: | :---: | :--- |
| `#0001 – #1000` | 1,000 | [docs/index/0001-1000.md](./docs/index/0001-1000.md) |
| `#1001 – #2000` | 1,000 | [docs/index/1001-2000.md](./docs/index/1001-2000.md) |
| `#2001 – #3000` | 1,000 | [docs/index/2001-3000.md](./docs/index/2001-3000.md) |
| `#3001 – #3600` | 600 | [docs/index/3001-3600.md](./docs/index/3001-3600.md) |
| `#3601 – #4142` | 541 | [docs/index/3601-4142.md](./docs/index/3601-4142.md) |

> Browse by algorithm pattern or topic: **[All 32 Tag & Category Indexes →](./docs/tags/README.md)**

---

## JavaScript Algorithm Templates & V8 Guide

JavaScript ships without a standard priority queue, Union-Find, Fenwick tree, or Segment tree. The **[`templates/`](./templates/README.md)** directory provides clean, tested, V8-friendly implementations plus a **JS Pitfalls Cheat Sheet** (`BigInt` modular multiplication overflow, 32-bit bitwise traps, avoiding `Array.shift()` in BFS, `TypedArray` DP flattening):

- [`heap.js`](./templates/heap.js) · [`dsu.js`](./templates/dsu.js) · [`fenwick.js`](./templates/fenwick.js) · [`segtree.js`](./templates/segtree.js) · [`trie.js`](./templates/trie.js) · [`string.js`](./templates/string.js) · [`graph.js`](./templates/graph.js) · [`math.js`](./templates/math.js) · [`binary-search.js`](./templates/binary-search.js) · [`monotonic.js`](./templates/monotonic.js)

---

## Local Practice & Benchmark CLI

Requires **Node.js >= 18** (zero `npm install` dependencies needed!).

```bash
# 1. Start a spoiler-free practice stub in practice/0042-trapping-rain-water.js
npm run practice -- 42

# 2. Or pick a random problem from a curated plan / difficulty
npm run random -- --plan hot100 --diff Medium

# 3. Test your attempt offline against official examples
npm run check -- 42

# 4. Micro-benchmark your attempt (or pass --ref for the reference solution)
npm run bench -- 42 --ref

# 5. Reveal the bilingual editorial, Mermaid diagram, and reference solution
npm run reveal -- 42

# 6. Run full repository verification (syntax, zero-dep, Mermaid, links, template unit tests)
npm test
```

---

## Coverage & Sample Pages

| Category | Solved | Language |
| :--- | :---: | :--- |
| Algorithms | 3,723 / 3,724 | JavaScript (`.js`) |
| JavaScript | 67 / 67 | JavaScript (`.js`) |
| Database | 323 / 323 | SQL (`.sql`) |
| Pandas | 15 / 15 | Python (`.py`) |
| Concurrency | 9 / 9 | Python (`.py`) |
| Shell | 4 / 4 | Bash (`.sh`) |
| **Total** | **4,141 / 4,142** | **100% Free + 793 Paid** |

> *Note: Only `#4138` (a newly published locked problem with no public statement or signature yet) is pending.*

**Preview sample problem pages:**
- [0002. Add Two Numbers](./solutions/0002%20Add%20Two%20Numbers/README.md) — Localized problem figure + bilingual explanation + Mermaid flowchart + JS
- [0142. Linked List Cycle II](./solutions/0142%20Linked%20List%20Cycle%20II/README.md) — Floyd's cycle-finding diagram + dual-language proof
- [4142. Smallest Balanced Split Queries](./solutions/4142%20Smallest%20Balanced%20Split%20Queries/README.md) — Latest Hard problem with official CN statement & bilingual analysis

---

## References & Acknowledgements

Every problem directory includes localized attribution for the upstream resources referenced. We sincerely thank the maintainers and contributors of these outstanding open-source projects:

- **[doocs/leetcode](https://github.com/doocs/leetcode)** (`CC-BY-SA-4.0` / `Apache-2.0`) — Official Chinese problem descriptions, original problem images, bilingual (CN/EN) explanations & complexity analyses, and JS/TS/SQL/Shell/Python reference solutions.
- **[JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)** (`MIT`) — Clean JavaScript reference implementations.
- **[kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)** — Algorithmic references for recent, premium, concurrency, and SQL problems.
- **[LeetCode](https://leetcode.com/)** / **[力扣 (LeetCode CN)](https://leetcode.cn/)** — Official problem statements and example test cases.

## License

- **Source code** (`solutions/**/*.{js,sql,py,sh}`, `templates/`, `scripts/`, `site/`): [MIT License](./LICENSE)
- **Documentation & problem descriptions** (`solutions/**/README.md`, `solutions/**/images/`, `docs/`): [CC-BY-SA-4.0](./LICENSE)

If this repository helps your interview prep or daily practice, consider giving it a ⭐!
