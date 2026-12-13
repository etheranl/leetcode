<div align="center">

# Sieve — LeetCode Tri-Language Atlas (`JS · Go · Rust`)

**4,141 / 4,142 LeetCode Solutions · 11,568 Zero-Dependency Source Files (`JavaScript` · `Go` · `Rust`) · 3,705 `rustc`-Verified Rust Solutions · Bilingual (EN / 中文) Explanations · 4,141 Mermaid Diagrams**

English | [简体中文](./README_CN.md)

[![CI](https://github.com/etheranl/leetcode/actions/workflows/ci.yml/badge.svg)](https://github.com/etheranl/leetcode/actions/workflows/ci.yml)
[![Problems](https://img.shields.io/badge/Solved-4%2C141%20%2F%204%2C142-2563EB?style=flat)](./docs/index/0001-0700.md)
[![Pure JS](https://img.shields.io/badge/JavaScript-3%2C790-F59E0B?style=flat)](./templates/README.md)
[![Go](https://img.shields.io/badge/Go-3%2C722-00ADD8?style=flat)](./templates/go/templates.go)
[![Rust](https://img.shields.io/badge/Rust-3%2C705%20rustc%20%E2%9C%93-EA580C?style=flat)](./templates/rust/templates.rs)
[![Mermaid Diagrams](https://img.shields.io/badge/Mermaid%20Diagrams-4%2C141-0D9488?style=flat)](./solutions/0002%20Add%20Two%20Numbers/README.md)
[![Sieve Workbench](https://img.shields.io/badge/Sieve%20Workbench-GitHub%20Pages-3B5BDB?style=flat)](https://etheranl.github.io/leetcode/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC--BY--SA--4.0-64748B?style=flat)](./LICENSE)

[Sieve Web Workbench](https://etheranl.github.io/leetcode/) · [Hot 100](./docs/plans/hot-100.md) · [Top Interview 150](./docs/plans/top-interview-150.md) · [Blind 75](./docs/plans/blind-75.md) · [Tri-Language Templates](./templates/README.md) · [Full Index](./docs/index/0001-0700.md)

</div>

---

## Positioning & Why This Repository?

Modern software engineers rarely work in a single runtime — frontend & fullstack systems run on **JavaScript / TypeScript**, cloud infrastructure & microservices run on **Go**, and performance-critical engines & tooling run on **Rust**.

**Sieve (LeetCode Tri-Language Atlas)** is a **runnable, visual, side-by-side algorithmic reference and practice workbench** covering **JavaScript + Go + Rust** across the entire LeetCode catalog (`#1 – #4142`), built with strict engineering standards:

- **Full-Stack Tri-Language Coverage (`11,568` Verified Source Files)**:
  - **JavaScript (`3,790` files)** — 100% zero-dependency pure JS (no hidden `@datastructures-js` / `lodash` globals), running identically on Node.js (`>= 18`) and LeetCode.
  - **Go (`3,722` files)** — Idiomatic stdlib-only Go across every Go-supported Algorithms problem (Go is unavailable on `#1379`).
  - **Rust (`3,705` files)** — 100% stdlib-only Rust across every Rust-supported Algorithms problem, **every single file individually compiled and verified with `rustc --edition=2024`** (zero external crates such as `rand`).
  - Plus complete coverage of **Database SQL (`323`)**, **Pandas (`15`)**, **Concurrency (`9`)**, and **Shell (`4`)**.
- **Side-by-Side Cross-Language Idioms**: Open any problem README (or toggle `JavaScript | Go | Rust` inside [Sieve](https://etheranl.github.io/leetcode/)) to compare closures & prototypes, slices & maps, and ownership / `Option<Box<T>>` / `Rc<RefCell<T>>` / `BinaryHeap` on the exact same algorithm.
- **One-Page Study Experience (`4,141` Problem READMEs)**: Every problem directory includes the **official Chinese problem statement**, **1,843 localized original figures**, **bilingual (CN + EN) algorithm explanations & complexity analysis**, a **strictly validated Mermaid flowchart**, and embedded JS / Go / Rust source code with upstream citations.
- **Sieve Interactive Web Workbench**: Pure single-language UI switcher (**中文** / **EN** with zero bilingual clutter), instant search across 4,141 problems, Language (`JS / Go / Rust / SQL / Py`) & study-plan filters, `localStorage` mastery tracker, spoiler-free walkthroughs, zoomable Mermaid diagrams, and live `JS | Go | Rust` syntax-highlighted code switcher.
- **Tri-Language Templates & Offline Practice CLI**: Tested [JS, Go & Rust algorithm templates + runtime pitfalls guide](./templates/README.md) plus a zero-dependency local Node.js CLI for spoiler-free practice, offline example testing, and micro-benchmarking.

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
| `#0001 – #0700` | 700 | [docs/index/0001-0700.md](./docs/index/0001-0700.md) |
| `#0701 – #1400` | 700 | [docs/index/0701-1400.md](./docs/index/0701-1400.md) |
| `#1401 – #2100` | 700 | [docs/index/1401-2100.md](./docs/index/1401-2100.md) |
| `#2101 – #2800` | 700 | [docs/index/2101-2800.md](./docs/index/2101-2800.md) |
| `#2801 – #3500` | 700 | [docs/index/2801-3500.md](./docs/index/2801-3500.md) |
| `#3501 – #4142` | 641 | [docs/index/3501-4142.md](./docs/index/3501-4142.md) |

> Browse by algorithm pattern or topic: **[All 32 Tag & Category Indexes →](./docs/tags/README.md)**

---

## Tri-Language Algorithm Templates & Pitfalls Guide

See **[`templates/README.md`](./templates/README.md)** for production-ready templates and a **JS / Go / Rust Pitfalls Cheat Sheet** (64-bit modular arithmetic, integer overflow, heap & DSU ergonomics, slice aliasing, `Rc<RefCell<TreeNode>>` borrowing):

- **JavaScript (10 modules, tested via `npm test`)**: [`heap.js`](./templates/heap.js) · [`dsu.js`](./templates/dsu.js) · [`fenwick.js`](./templates/fenwick.js) · [`segtree.js`](./templates/segtree.js) · [`trie.js`](./templates/trie.js) · [`string.js`](./templates/string.js) · [`graph.js`](./templates/graph.js) · [`math.js`](./templates/math.js) · [`binary-search.js`](./templates/binary-search.js) · [`monotonic.js`](./templates/monotonic.js)
- **Go (stdlib generics)**: [`templates/go/templates.go`](./templates/go/templates.go) — Generic `Heap[T]`, `DSU`, `Fenwick`, `ModPow`, `SievePrimes`, `KMPSearch`
- **Rust (stdlib, CI-tested via `rustc --edition=2024 --test`)**: [`templates/rust/templates.rs`](./templates/rust/templates.rs) — `DSU`, `Fenwick`, `SegTree`, `mod_pow`, `sieve_primes`, `kmp_search`, `BinaryHeap<Reverse<T>>`

---

## Local Practice, Verification & Benchmark CLI

Requires **Node.js >= 18** (zero `npm install` dependencies needed). Optional **Rust (`rustc`)** for running Rust template tests.

```bash
# 1. Start a spoiler-free practice stub in practice/0042-trapping-rain-water.js
npm run practice -- 42

# 2. Pick a random problem from a curated plan / difficulty
npm run random -- --plan hot100 --diff Medium

# 3. Test your attempt offline against official examples
npm run check -- 42

# 4. Micro-benchmark your attempt (or pass --ref for the reference solution)
npm run bench -- 42 --ref

# 5. Reveal the bilingual editorial, Mermaid diagram, and JS/Go/Rust solution paths
npm run reveal -- 42

# 6. Run full repository verification (JS/Go/Rust/Py/Sh checks, zero-dep, Mermaid, links, template unit tests)
npm test
```

---

## Coverage & Sample Pages

| Category | Problems Solved | JavaScript (`.js`) | Go (`.go`) | Rust (`.rs`) | Other |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Algorithms | 3,723 / 3,724 | 3,723 | 3,722\* | 3,705\*\* | — |
| JavaScript | 67 / 67 | 67 | — | — | — |
| Database | 323 / 323 | — | — | — | 323 SQL (`.sql`) |
| Pandas | 15 / 15 | — | — | — | 15 Python (`.py`) |
| Concurrency | 9 / 9 | — | — | — | 9 Python (`.py`) |
| Shell | 4 / 4 | — | — | — | 4 Bash (`.sh`) |
| **Total** | **4,141 / 4,142** | **3,790** | **3,722** | **3,705** | **351** (`11,568` files total) |

> \* Go is not enabled on LeetCode for `#1379` (pointer identity clone).  
> \*\* Rust is not enabled on LeetCode for 18 cyclic/shared-pointer problems (`#116, 117, 133, 138, 141, 142, 160, 237, 284, 427, 429, 430, 558, 559, 589, 590, 690, 1379`).  
> Only `#4138` (a newly published locked problem with no public statement or signature yet) is pending.

**Preview sample tri-language problem pages:**
- [0002. Add Two Numbers](./solutions/0002%20Add%20Two%20Numbers/README.md) — Localized figure + bilingual explanation + Mermaid flowchart + JS / Go / Rust
- [0042. Trapping Rain Water](./solutions/0042%20Trapping%20Rain%20Water/README.md) — Classic two-pointer / monotonic stack comparison across JS, Go & Rust
- [4142. Smallest Balanced Split Queries](./solutions/4142%20Smallest%20Balanced%20Split%20Queries/README.md) — Latest Hard problem in JS, Go & Rust with official CN statement & bilingual analysis

---

## References & Acknowledgements

Every problem directory includes per-problem attribution for the upstream resources referenced. We sincerely thank the maintainers and contributors of these outstanding open-source projects:

- **[doocs/leetcode](https://github.com/doocs/leetcode)** (`CC-BY-SA-4.0` / `Apache-2.0`) — Official Chinese problem descriptions, original figures, bilingual (CN/EN) explanations & complexity analyses, and JS/Go/Rust/SQL/Shell/Python reference solutions.
- **[EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)** (`MIT`) — High-quality Go reference solutions for recent & contest problems.
- **[halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)** (`MIT`) — Go algorithm reference implementations.
- **[EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)** (`MIT`) — Clean, idiomatic Rust reference solutions.
- **[warycat/rustgym](https://github.com/warycat/rustgym)** (`MIT`) — Rust algorithm reference solutions.
- **[tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)** (`MIT`) — Rust reference implementations.
- **[JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)** (`MIT`) — Clean JavaScript reference implementations.
- **[kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)** — Algorithmic references for recent, premium, concurrency, and SQL problems.
- **[LeetCode](https://leetcode.com/)** / **[力扣 (LeetCode CN)](https://leetcode.cn/)** — Official problem statements and example test cases.

## License

- **Source code** (`solutions/**/*.{js,go,rs,sql,py,sh}`, `templates/`, `scripts/`, `site/`): [MIT License](./LICENSE)
- **Documentation & problem descriptions** (`solutions/**/README.md`, `solutions/**/images/`, `docs/`): [CC-BY-SA-4.0](./LICENSE)

If this tri-language atlas helps your interview prep or cross-language mastery, consider giving it a ⭐!
