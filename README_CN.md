<div align="center">

# Sieve — LeetCode 三语言全解图谱 (`JS · Go · Rust`)

**4,141 / 4,142 道力扣题解 · 11,568 份零外部依赖源码（`JavaScript` · `Go` · `Rust`）· 3,705 道 Rust 经 `rustc` 实编验证 · 中英双语讲解 · 4,141 张 Mermaid 流程图**

[English](./README.md) | 简体中文

[![CI](https://github.com/etheranl/leetcode/actions/workflows/ci.yml/badge.svg)](https://github.com/etheranl/leetcode/actions/workflows/ci.yml)
[![题库覆盖](https://img.shields.io/badge/已覆盖-4%2C141%20%2F%204%2C142-2563EB?style=flat)](./docs/index/0001-0700.md)
[![纯 JS](https://img.shields.io/badge/JavaScript-3%2C790-F59E0B?style=flat)](./templates/README.md)
[![Go](https://img.shields.io/badge/Go-3%2C722-00ADD8?style=flat)](./templates/go/templates.go)
[![Rust](https://img.shields.io/badge/Rust-3%2C705%20rustc%20%E2%9C%93-EA580C?style=flat)](./templates/rust/templates.rs)
[![Mermaid 图示](https://img.shields.io/badge/Mermaid%20流程图-4%2C141-0D9488?style=flat)](./solutions/0002%20Add%20Two%20Numbers/README.md)
[![Sieve 在线工坊](https://img.shields.io/badge/Sieve%20在线工坊-GitHub%20Pages-3B5BDB?style=flat)](https://etheranl.github.io/leetcode/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC--BY--SA--4.0-64748B?style=flat)](./LICENSE)

[Sieve 在线刷题工坊](https://etheranl.github.io/leetcode/) · [力扣热题 100](./docs/plans/hot-100.md) · [面试经典 150](./docs/plans/top-interview-150.md) · [Blind 75](./docs/plans/blind-75.md) · [三语言模板库](./templates/README.md) · [完整题库索引](./docs/index/0001-0700.md)

</div>

---

## 项目定位与核心亮点

现代工程师的技术栈越来越横跨多个生态：**前端与全栈离不开 JavaScript / TypeScript，云原生与后端服务广泛采用 Go，高性能底层与基础组件首选 Rust**。

**Sieve（LeetCode 三语言全解图谱）** 定位为面向全栈、后端与系统工程师的 **JavaScript + Go + Rust 同题对照算法知识库与交互式刷题工坊**，覆盖力扣全题库（`#1 – #4142`）并坚持严格的工程质量标准：

- **三语言全量覆盖（`11,568` 份零外部依赖源码）**：
  - **JavaScript（`3,790` 份）**：100% 去除平台隐藏全局变量（`PriorityQueue` / `lodash`），在本地 Node.js（`>= 18`）与力扣均直接可跑。
  - **Go（`3,722` 份）**：覆盖全部支持 Go 的算法题（仅 `#1379` 平台不支持 Go），全部仅依赖标准库、写法地道。
  - **Rust（`3,705` 份）**：覆盖全部支持 Rust 的算法题，**全部 3,705 份源码均逐一通过 `rustc --edition=2024` 真实编译校验**，100% 纯 `std` 零外部 crate（去除 `rand` 等第三方依赖）。
  - 同时完整覆盖 **数据库 SQL（`323`）**、**Pandas（`15`）**、**多线程并发（`9`）** 与 **Shell（`4`）**。
- **同一算法、三语言对照学习**：打开任意单题 `README.md` 或在 [Sieve 在线工坊](https://etheranl.github.io/leetcode/) 一键切换 `JavaScript | Go | Rust`，直观对比闭包/原型、切片/哈希映射与所有权/`Option<Box<T>>`/`Rc<RefCell<T>>`/`BinaryHeap` 的写法差异。
- **一题一页沉浸式阅读（`4,141` 份单题文档）**：单页直出 **力扣官方中文题面 + 1,843 张本地化原题配图 + 中英双语思路与复杂度分析 + 严格语法校验的 Mermaid 算法流程图 + JS / Go / Rust 三语言源码与出处致谢**。
- **Sieve 交互式在线工坊（GitHub Pages）**：纯净单语界面切换（**中文** / **EN** 零混排）、4,141 题瞬时搜索、支持按语言（`JS / Go / Rust / SQL / Py`）/题单/难度/标签多维筛选、`localStorage` 刷题进度打卡、防剧透展开思路、可缩放 Mermaid 流程图，以及代码区 `JavaScript | Go | Rust` 瞬切高亮与复制。
- **三语言算法模板库与离线练题 CLI**：沉淀经过单元测试验证的 [JS / Go / Rust 竞赛模板与三语言避坑清单](./templates/README.md)，配套零依赖 Node.js 离线练题与微基准测速命令行工具。

---

## 快速导航

### 精选刷题路线
| 题单 | 题量 | 本地随机抽题命令 |
| :--- | :---: | :--- |
| **[力扣热题 Hot 100](./docs/plans/hot-100.md)** — 最高频核心面试题型 | 100 | `npm run random -- --plan hot100` |
| **[面试经典 150 题](./docs/plans/top-interview-150.md)** — 官方面试完整路线 | 150 | `npm run random -- --plan top150` |
| **[Blind 75](./docs/plans/blind-75.md)** — 经典 75 题精华 | 75 | `npm run random -- --plan blind75` |
| **[30 天 JS 挑战与前端 JS 专题](./docs/plans/js-30-days.md)** — 闭包、Promise、原型链 | 67 | `npm run random -- --plan js30` |

### 全量题库索引（分片组织，避免 GitHub 512KB 截断）
| 题号范围 | 题量 | 索引页 |
| :---: | :---: | :--- |
| `#0001 – #0700` | 700 | [docs/index/0001-0700.md](./docs/index/0001-0700.md) |
| `#0701 – #1400` | 700 | [docs/index/0701-1400.md](./docs/index/0701-1400.md) |
| `#1401 – #2100` | 700 | [docs/index/1401-2100.md](./docs/index/1401-2100.md) |
| `#2101 – #2800` | 700 | [docs/index/2101-2800.md](./docs/index/2101-2800.md) |
| `#2801 – #3500` | 700 | [docs/index/2801-3500.md](./docs/index/2801-3500.md) |
| `#3501 – #4142` | 641 | [docs/index/3501-4142.md](./docs/index/3501-4142.md) |

> 按算法套路与分类刷题：**[查看全部 32 个标签与专题索引 →](./docs/tags/README.md)**

---

## 三语言算法模板库与避坑指南

详见 **[`templates/README.md`](./templates/README.md)**，涵盖常用数据结构/算法模板及 **JS / Go / Rust 实战避坑对照表**（64 位模乘溢出、切片共享底层数组、堆/并查集写法、`Rc<RefCell<TreeNode>>` 借用规则等）：

- **JavaScript（10 份零依赖模板，`npm test` 自动单测）**：[`heap.js`](./templates/heap.js) · [`dsu.js`](./templates/dsu.js) · [`fenwick.js`](./templates/fenwick.js) · [`segtree.js`](./templates/segtree.js) · [`trie.js`](./templates/trie.js) · [`string.js`](./templates/string.js) · [`graph.js`](./templates/graph.js) · [`math.js`](./templates/math.js) · [`binary-search.js`](./templates/binary-search.js) · [`monotonic.js`](./templates/monotonic.js)
- **Go（标准库泛型模板）**：[`templates/go/templates.go`](./templates/go/templates.go) — 泛型 `Heap[T]`、`DSU`、`Fenwick`、`ModPow`、`SievePrimes`、`KMPSearch`
- **Rust（纯 `std`，CI 自动执行 `rustc --edition=2024 --test`）**：[`templates/rust/templates.rs`](./templates/rust/templates.rs) — `DSU`、`Fenwick`、`SegTree`、`mod_pow`、`sieve_primes`、`kmp_search`、`BinaryHeap<Reverse<T>>`

---

## 本地练题、校验与测速 CLI

仅需 **Node.js >= 18**，零第三方依赖，无需 `npm install`（如需本地运行 Rust 模板单测，安装 `rustc` 即可）：

```bash
# 1. 生成防剧透练题文件 practice/0042-trapping-rain-water.js
npm run practice -- 42

# 2. 从指定题单/难度随机抽题开始练习
npm run random -- --plan hot100 --diff Medium

# 3. 离线运行官方示例校验你的解答
npm run check -- 42

# 4. 微基准测速（加 --ref 可直接测仓库参考解）
npm run bench -- 42 --ref

# 5. 查看双语讲解、Mermaid 图示与 JS/Go/Rust 参考源码路径
npm run reveal -- 42

# 6. 运行全仓校验（JS/Go/Rust/Py/Sh 检查、零依赖、Mermaid、链接完整性、模板单测）
npm test
```

---

## 覆盖统计与样例预览

| 分类 | 已收录题数 | JavaScript (`.js`) | Go (`.go`) | Rust (`.rs`) | 其他语言 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Algorithms（算法） | 3,723 / 3,724 | 3,723 | 3,722\* | 3,705\*\* | — |
| JavaScript（前端专题） | 67 / 67 | 67 | — | — | — |
| Database（数据库） | 323 / 323 | — | — | — | 323 SQL (`.sql`) |
| Pandas（数据处理） | 15 / 15 | — | — | — | 15 Python (`.py`) |
| Concurrency（多线程并发） | 9 / 9 | — | — | — | 9 Python (`.py`) |
| Shell（脚本） | 4 / 4 | — | — | — | 4 Bash (`.sh`) |
| **合计** | **4,141 / 4,142** | **3,790** | **3,722** | **3,705** | **351**（共 `11,568` 份源码） |

> \* `#1379` 为引用地址克隆题，力扣官方未开放 Go 模板。  
> \*\* 18 道环形指针/共享引用题（`#116, 117, 133, 138, 141, 142, 160, 237, 284, 427, 429, 430, 558, 559, 589, 590, 690, 1379`）力扣官方未开放 Rust 模板。  
> 仅 `#4138`（最新上线的付费锁题，暂无公开题面与签名）待后续补充。

**三语言单题页样例预览：**
- [0002. 两数相加 (Add Two Numbers)](./solutions/0002%20Add%20Two%20Numbers/README.md) — 本地原题图 + 中英双语讲解 + Mermaid 流程图 + JS / Go / Rust
- [0042. 接雨水 (Trapping Rain Water)](./solutions/0042%20Trapping%20Rain%20Water/README.md) — 双指针 / 单调栈在 JS、Go 与 Rust 下的同题对照
- [4142. 最小平衡分割点 (Smallest Balanced Split Queries)](./solutions/4142%20Smallest%20Balanced%20Split%20Queries/README.md) — 最新 Hard 题三语言完整实现与中英双语解析

---

## 参考与致谢

每道题目文档末尾均按实际引用情况标注了对应的上游来源。本项目在补全、移植与复审过程中参考了以下优秀的开源题解仓库与官方题库，特此致谢：

- **[doocs/leetcode](https://github.com/doocs/leetcode)**（`CC-BY-SA-4.0` / `Apache-2.0`）：提供官方中文题目描述、原题配图、中英文解题思路与复杂度分析，以及大量 JS / Go / Rust / SQL / Shell / Python 参考题解。
- **[EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)**（`MIT`）：提供大量高质量的 Go 周赛与新题参考题解。
- **[halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)**（`MIT`）：提供部分 Go 算法题解参考。
- **[EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)**（`MIT`）：提供大量优雅地道的 Rust 参考实现。
- **[warycat/rustgym](https://github.com/warycat/rustgym)**（`MIT`）：提供 Rust 算法题解参考。
- **[tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)**（`MIT`）：提供 Rust 题解参考实现。
- **[JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)**（`MIT`）：提供大量简洁实用的 JavaScript 题解参考。
- **[kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)**：提供部分新题、付费题及并发/SQL 题的算法与实现参考。
- **[力扣 (LeetCode CN)](https://leetcode.cn/)** / **[LeetCode](https://leetcode.com/)**：官方中文与英文题库及示例测试用例来源。

## 开源协议

- **代码部分**（`solutions/**/*.{js,go,rs,sql,py,sh}`、`templates/`、`scripts/`、`site/`）：[MIT License](./LICENSE)
- **文档与题目描述部分**（`solutions/**/README.md`、`solutions/**/images/`、`docs/`）：[CC-BY-SA-4.0](./LICENSE)

如果这份 JS · Go · Rust 三语言图谱对你的面试准备或跨语言精进有帮助，欢迎点一颗 ⭐ 支持！
