# [576. 出界的路径数 (Out of Boundary Paths)](https://leetcode.cn/problems/out-of-boundary-paths/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/out-of-boundary-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/out-of-boundary-paths/description/) · [源码文件](./576%20Out%20of%20Boundary%20Paths.js)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的网格和一个球。球的起始坐标为 <code>[startRow, startColumn]</code> 。你可以将球移到在四个方向上相邻的单元格内（可以穿过网格边界到达网格之外）。你 <strong>最多</strong> 可以移动 <code>maxMove</code> 次球。</p>

<p>给你五个整数 <code>m</code>、<code>n</code>、<code>maxMove</code>、<code>startRow</code> 以及 <code>startColumn</code> ，找出并返回可以将球移出边界的路径数量。因为答案可能非常大，返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/out_of_boundary_paths_1.png" style="width: 500px; height: 296px;" />
<pre>
<strong>输入：</strong>m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0
<strong>输出：</strong>6
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/out_of_boundary_paths_2.png" style="width: 500px; height: 293px;" />
<pre>
<strong>输入：</strong>m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>0 &lt;= maxMove &lt;= 50</code></li>
	<li><code>0 &lt;= startRow &lt; m</code></li>
	<li><code>0 &lt;= startColumn &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每步上下左右，最多 $k$ 步，统计走出网格的路径数。不记忆的搜索会重复同一格子与剩余步数。
>
> $\textit{dfs}(i,j,k)$ 表示在 $(i,j)$ 还剩 $k$ 步时的出界路径数。已出界且步数仍非负则计 $1$；步数用尽则计 $0$。四向转移并对 $10^9+7$ 取模。记忆化保证每个三元组只算一次。

我们定义一个函数 $\textit{dfs}(i, j, k)$ 表示从坐标 $(i, j)$ 出发，还剩下 $k$ 步可以移动的情况下，可以移出边界的路径数量。

在函数 $\textit{dfs}(i, j, k)$ 中，我们首先处理边界情况，如果当前坐标 $(i, j)$ 不在网格范围内，如果 $k \geq 0$，则返回 $1$，否则返回 $0$。如果 $k \leq 0$，说明还在网格内，但是已经没有移动次数了，返回 $0$。接下来，我们遍历四个方向，移动到下一个坐标 $(x, y)$，然后递归调用 $\textit{dfs}(x, y, k - 1)$，并将结果累加到答案中。

在主函数中，我们调用 $\textit{dfs}(\textit{startRow}, \textit{startColumn}, \textit{maxMove})$，即从起始坐标 $(\textit{startRow}, \textit{startColumn})$ 出发，还剩下 $\textit{maxMove}$ 步可以移动的情况下，可以移出边界的路径数量。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(mnk)$，空间复杂度 $O(mnk)$。其中 $m$ 和 $n$ 分别是网格的行数和列数，而 $k$ 是可以移动的步数，本题中 $k = \textit{maxMove} \leq 50$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> From a cell we may step in four directions, at most $k$ times, and we count paths that leave the grid. Unmemoized search repeats the same cell and remaining steps.
>
> $\textit{dfs}(i,j,k)$ is the number of out-of-bound paths from $(i,j)$ with $k$ steps left. Off-grid with $k \ge 0$ scores $1$; no steps left scores $0$. Four-way transitions modulo $10^9+7$. Each triple is computed once.

We define a function $\textit{dfs}(i, j, k)$ to represent the number of paths that can move out of the boundary starting from coordinates $(i, j)$ with $k$ steps remaining.

In the function $\textit{dfs}(i, j, k)$, we first handle the boundary cases. If the current coordinates $(i, j)$ are out of the grid range, return $1$ if $k \geq 0$, otherwise return $0$. If $k \leq 0$, it means we are still within the grid but have no remaining moves, so return $0$. Next, we iterate over the four directions, move to the next coordinates $(x, y)$, then recursively call $\textit{dfs}(x, y, k - 1)$, and accumulate the results to the answer.

In the main function, we call $\textit{dfs}(\textit{startRow}, \textit{startColumn}, \textit{maxMove})$, which represents the number of paths that can move out of the boundary starting from the initial coordinates $(\textit{startRow}, \textit{startColumn})$ with $\textit{maxMove}$ steps remaining.

To avoid redundant calculations, we can use memoization.

The time complexity is $O(mnk)$, and the space complexity is $O(mnk)$, where $m$ and $n$ are the number of rows and columns of the grid, and $k$ is the number of steps that can be moved, with $k = \textit{maxMove} \leq 50$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 m×n, maxMove 与起点"]) --> A["调用记忆化 dfs(i, j, k)"]
    A --> B{"坐标 (i, j) 已出界?"}
    B -->|"是"| C["返回路径数 1"]
    B -->|"否"| D{"剩余步数 k 等于 0?"}
    D -->|"是"| E["返回 0"]
    D -->|"否"| F["查缓存命中则返回, 否则四向递归求和取模"]
    F --> Z(["返回出界总路径数"])
```

## 代码实现 / Implementation

> 源码：[576 Out of Boundary Paths.js](./576%20Out%20of%20Boundary%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/out-of-boundary-paths/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} maxMove
 * @param {number} startRow
 * @param {number} startColumn
 * @return {number}
 */
var findPaths = function (m, n, maxMove, startRow, startColumn) {
  const MOD = 1000000007;
  let dp = Array.from({ length: m }, () => new Array(n).fill(0)), total = 0;
  dp[startRow][startColumn] = 1;
  for (let move = 0; move < maxMove; move++) {
    const next = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const ways = dp[r][c];
        if (!ways) continue;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= m || nc >= n) total = (total + ways) % MOD;
          else next[nr][nc] = (next[nr][nc] + ways) % MOD;
        }
      }
    }
    dp = next;
  }
  return total;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #576](https://leetcode.cn/problems/out-of-boundary-paths/description/) · [LeetCode #576](https://leetcode.com/problems/out-of-boundary-paths/description/)。
