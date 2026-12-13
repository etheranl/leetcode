<div align="center">

# LeetCode JavaScript 全解图谱 (LeetCode JavaScript Atlas)

**4,141 / 4,142 道力扣题解 · 100% 零依赖纯 JS · 官方中文题面 + 中英双语讲解 · 4,141 张 Mermaid 流程图**

[English](./README.md) | 简体中文

[![CI](https://github.com/etheranl/leetcode/actions/workflows/ci.yml/badge.svg)](https://github.com/etheranl/leetcode/actions/workflows/ci.yml)
[![题库覆盖](https://img.shields.io/badge/已覆盖-4%2C141%20%2F%204%2C142-2563EB?style=flat)](./docs/index/0001-1000.md)
[![零依赖 JS](https://img.shields.io/badge/纯%20JS%20零依赖-3%2C790-F59E0B?style=flat)](./templates/README.md)
[![Mermaid 图示](https://img.shields.io/badge/Mermaid%20流程图-4%2C141-0D9488?style=flat)](./solutions/0002%20Add%20Two%20Numbers/README.md)
[![Sieve 在线工作台](https://img.shields.io/badge/Sieve%20在线工作台-GitHub%20Pages-3B5BDB?style=flat)](https://etheranl.github.io/leetcode/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC--BY--SA--4.0-64748B?style=flat)](./LICENSE)

[Sieve 在线刷题工坊](https://etheranl.github.io/leetcode/) · [力扣热题 100](./docs/plans/hot-100.md) · [面试经典 150](./docs/plans/top-interview-150.md) · [Blind 75](./docs/plans/blind-75.md) · [JS 模板库](./templates/README.md) · [完整题库索引](./docs/index/0001-1000.md)

</div>

---

## 项目亮点

不同于常见以 C++/Python 为主、或依赖平台隐藏库的题解仓库，本项目专为 **JavaScript / 前端与全栈工程师** 打造，定位为**离线可跑、可视化的刷题知识库与本地演练工具**：

- **100% 零外部依赖纯 JS**：全部 **3,790** 道算法与 JS 题解均去除平台注入的 `PriorityQueue` / `lodash` 等隐藏全局变量，在本地 Node.js（`>= 18`）与 LeetCode 均开箱即跑。
- **一题一页沉浸式阅读（`4,141` 份单题 `README.md`）**：点开任意题目目录即直出 **力扣官方中文题面 + 1,843 张本地化原题图 + 中英双语思路与复杂度分析 + 定制 Mermaid 算法流程图 + 自包含源码**。
- **热门刷题路线与 JS V8 模板库**：内置 [热题 Hot 100](./docs/plans/hot-100.md)、[面试经典 150](./docs/plans/top-interview-150.md)、[Blind 75](./docs/plans/blind-75.md)、[前端 JS 专题 67 题](./docs/plans/js-30-days.md)、[32 个算法标签索引](./docs/tags/README.md)，以及经过单测验证的 [JS 算法模板库与 V8 避坑指南](./templates/README.md)。
- **离线防剧透练题与微基准 CLI**：一键生成隐藏答案的练题模板、离线跑官方示例用例、微秒级性能压测，无需 `npm install` 任何第三方依赖。
- **GitHub Pages 交互式刷题工作台**：支持 4,141 题瞬时搜索、按题单/难度/标签筛选、`localStorage` 刷题进度打卡、防剧透展开思路与在线渲染 Mermaid 流程图。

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
| `#0001 – #1000` | 1,000 | [docs/index/0001-1000.md](./docs/index/0001-1000.md) |
| `#1001 – #2000` | 1,000 | [docs/index/1001-2000.md](./docs/index/1001-2000.md) |
| `#2001 – #3000` | 1,000 | [docs/index/2001-3000.md](./docs/index/2001-3000.md) |
| `#3001 – #3600` | 600 | [docs/index/3001-3600.md](./docs/index/3001-3600.md) |
| `#3601 – #4142` | 541 | [docs/index/3601-4142.md](./docs/index/3601-4142.md) |

> 按算法套路与分类刷题：**[查看全部 32 个标签与专题索引 →](./docs/tags/README.md)**

---

## JavaScript 算法模板库与 V8 性能避坑指南

JavaScript 标准库没有内置堆、并查集、树状数组和线段树。[templates/](./templates/README.md) 沉淀了 10 份零依赖、带单元测试的竞赛级模板，以及针对 JS 的专项避坑清单（`10^9+7` 模乘 `BigInt` 溢出、32 位位运算截断、BFS 禁用 `shift()`、`TypedArray` 扁平化提速等）：

- [`heap.js`](./templates/heap.js) · [`dsu.js`](./templates/dsu.js) · [`fenwick.js`](./templates/fenwick.js) · [`segtree.js`](./templates/segtree.js) · [`trie.js`](./templates/trie.js) · [`string.js`](./templates/string.js) · [`graph.js`](./templates/graph.js) · [`math.js`](./templates/math.js) · [`binary-search.js`](./templates/binary-search.js) · [`monotonic.js`](./templates/monotonic.js)

---

## 本地练题与测速 CLI

仅需 **Node.js >= 18**，零第三方依赖，无需 `npm install`：

```bash
# 1. 生成防剧透练题文件 practice/0042-trapping-rain-water.js
npm run practice -- 42

# 2. 从指定题单/难度随机抽题开始练习
npm run random -- --plan hot100 --diff Medium

# 3. 离线运行官方示例校验你的解答
npm run check -- 42

# 4. 微基准测速（加 --ref 可直接测仓库参考解）
npm run bench -- 42 --ref

# 5. 查看双语讲解、Mermaid 图示与参考源码路径
npm run reveal -- 42

# 6. 运行全仓 CI 校验（语法、零依赖、Mermaid 校验、链接完整性、模板单测）
npm test
```

---

## 覆盖统计与样例预览

| 分类 | 已收录 | 语言 |
| :--- | :---: | :--- |
| Algorithms（算法） | 3,723 / 3,724 | JavaScript (`.js`) |
| JavaScript（前端专题） | 67 / 67 | JavaScript (`.js`) |
| Database（数据库） | 323 / 323 | SQL (`.sql`) |
| Pandas（数据处理） | 15 / 15 | Python (`.py`) |
| Concurrency（多线程并发） | 9 / 9 | Python (`.py`) |
| Shell（脚本） | 4 / 4 | Bash (`.sh`) |
| **合计** | **4,141 / 4,142** | **100% 免费题 + 793 道付费题** |

> *注：仅 `#4138`（最新上线的付费锁题，暂无公开题面与签名）待后续补充。*

**典型单题页预览：**
- [0002. 两数相加 (Add Two Numbers)](./solutions/0002%20Add%20Two%20Numbers/README.md) — 本地原题图 + 中英双语讲解 + Mermaid 流程图 + 纯 JS
- [0142. 环形链表 II (Linked List Cycle II)](./solutions/0142%20Linked%20List%20Cycle%20II/README.md) — 快慢指针原理图示 + 双语推导
- [4142. 最小平衡分割点 (Smallest Balanced Split Queries)](./solutions/4142%20Smallest%20Balanced%20Split%20Queries/README.md) — 最新 Hard 题官方中文题面与双语分析

---

## 参考与致谢

每道题目文档末尾均标注了对应的上游参考来源。本项目在补全与复审过程中参考了以下优秀的开源题解仓库与官方题库，特此致谢：

- **[doocs/leetcode](https://github.com/doocs/leetcode)**（`CC-BY-SA-4.0` / `Apache-2.0`）：提供官方中文题目描述、原题配图、中英文解题思路与复杂度分析，以及大量 JavaScript / TypeScript / SQL / Shell / Python 参考题解。
- **[JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)**（`MIT`）：提供大量简洁实用的 JavaScript 题解参考。
- **[kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)**：提供部分新题、付费题及并发/SQL 题的算法与实现参考。
- **[力扣 (LeetCode CN)](https://leetcode.cn/)** / **[LeetCode](https://leetcode.com/)**：官方中文与英文题库及示例测试用例来源。

## 开源协议

- **代码部分**（`solutions/**/*.{js,sql,py,sh}`、`templates/`、`scripts/`、`site/`）：[MIT License](./LICENSE)
- **文档与题目描述部分**（`solutions/**/README.md`、`solutions/**/images/`、`docs/`）：[CC-BY-SA-4.0](./LICENSE)

如果这个仓库对你的面试准备或日常刷题有帮助，欢迎点一颗 ⭐ 支持！
