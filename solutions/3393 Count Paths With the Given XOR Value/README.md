# [3393. 统计异或值为给定值的路径数目 (Count Paths With the Given XOR Value)](https://leetcode.cn/problems/count-paths-with-the-given-xor-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-paths-with-the-given-xor-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-paths-with-the-given-xor-value/description/) · [源码文件](./3393%20Count%20Paths%20With%20the%20Given%20XOR%20Value.js)

## 题目描述

<p>给你一个大小为 <code>m x n</code>&nbsp;的二维整数数组&nbsp;<code>grid</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你的任务是统计满足以下 <strong>条件</strong> 且从左上格子&nbsp;<code>(0, 0)</code>&nbsp;出发到达右下格子&nbsp;<code>(m - 1, n - 1)</code>&nbsp;的路径数目：</p>

<ul>
	<li>每一步你可以向右或者向下走，也就是如果格子存在的话，可以从格子&nbsp;<code>(i, j)</code>&nbsp;走到格子&nbsp;<code>(i, j + 1)</code>&nbsp;或者格子&nbsp;<code>(i + 1, j)</code>&nbsp;。</li>
	<li>路径上经过的所有数字&nbsp;<code>XOR</code>&nbsp;异或值必须 <strong>等于</strong>&nbsp;<code>k</code>&nbsp;。</li>
</ul>

<p>请你返回满足上述条件的路径总数。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[2, 1, 5], [7, 10, 0], [12, 6, 4]], k = 11</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p>3 条路径分别为：</p>

<ul>
	<li><code>(0, 0) → (1, 0) → (2, 0) → (2, 1) → (2, 2)</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 2)</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1, 3, 3, 3], [0, 3, 3, 2], [3, 0, 1, 1]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<p>5 条路径分别为：</p>

<ul>
	<li><code>(0, 0) → (1, 0) → (2, 0) → (2, 1) → (2, 2) → (2, 3)</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1) → (2, 1) → (2, 2) → (2, 3)</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1) → (1, 2) → (1, 3) → (2, 3)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (1, 2) → (2, 2) → (2, 3)</code></li>
	<li><code>(0, 0) → (0, 1) → (0, 2) → (1, 2) → (2, 2) → (2, 3)</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1, 1, 1, 2], [3, 0, 3, 2], [3, 0, 2, 2]], k = 10</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 300</code></li>
	<li><code>1 &lt;= n == grid[r].length &lt;= 300</code></li>
	<li><code>0 &lt;= grid[r][c] &lt; 16</code></li>
	<li><code>0 &lt;= k &lt; 16</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从左上走到右下，只能向右或向下，路径 XOR 等于 $k$。网格至多 $300 \times 300$，格子值小于 $16$，可用 $f[i][j][x]$ 计数。
>
> XOR 值域只有 $16$，第三维很小。转移到 $(i,j)$ 时把来自上方与左方的 $x$ 异或上 $\textit{grid}[i][j]$。
>
> 答案为 $f[m-1][n-1][k]$，并对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We walk from the top-left to the bottom-right (right or down only) with path XOR equal to $k$. The grid is at most $300 \times 300$ and values are below $16$, so $f[i][j][x]$ fits.
>
> The XOR domain has size $16$. A transition into $(i,j)$ XORs $\textit{grid}[i][j]$ onto paths from above and from the left.
>
> The answer is $f[m-1][n-1][k]$ modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与目标异或值 k"]) --> A["初始化 DP 状态 dp[0][grid[0][0]] = 1"]
    A --> B["按行按列遍历格子 (i, j)"]
    B --> C["枚举可能异或值 x ∈ [0, 15]"]
    C --> D["由上方与左方状态的 x ^ grid[i][j] 累加转移"]
    D --> E["结果对 1000000007 取模"]
    E --> Z(["返回右下角状态 dp[n-1][k]"])
```

## 代码实现 / Implementation

> 源码：[3393 Count Paths With the Given XOR Value.js](./3393%20Count%20Paths%20With%20the%20Given%20XOR%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-paths-with-the-given-xor-value/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countPathsWithXorValue = function(grid, k) {
  const MOD = 1000000007;
  const m = grid.length;
  const n = grid[0].length;
  let dp = new Int32Array(n << 4);
  let ndp = new Int32Array(n << 4);
  dp[0] = 1;

  for (let i = 0; i < m; i++) {
    const row = grid[i];
    for (let j = 0; j < n; j++) {
      const g = row[j];
      const base = j << 4;
      if (j === 0) {
        for (let v = 0; v < 16; v++) {
          ndp[base | (v ^ g)] = dp[base | v];
        }
      } else {
        const prevBase = (j - 1) << 4;
        for (let v = 0; v < 16; v++) {
          let sum = dp[base | v] + ndp[prevBase | v];
          if (sum >= MOD) sum -= MOD;
          ndp[base | (v ^ g)] = sum;
        }
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  return dp[((n - 1) << 4) | k];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3393](https://leetcode.cn/problems/count-paths-with-the-given-xor-value/description/) · [LeetCode #3393](https://leetcode.com/problems/count-paths-with-the-given-xor-value/description/)。
