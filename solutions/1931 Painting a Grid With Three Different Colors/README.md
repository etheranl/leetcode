# [1931. 用三种不同颜色为网格涂色 (Painting a Grid With Three Different Colors)](https://leetcode.cn/problems/painting-a-grid-with-three-different-colors/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`、`图的着色`
>
> [力扣中文题面](https://leetcode.cn/problems/painting-a-grid-with-three-different-colors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/description/) · [源码文件](./1931%20Painting%20a%20Grid%20With%20Three%20Different%20Colors.js)

## 题目描述

<p>给你两个整数 <code>m</code> 和 <code>n</code> 。构造一个 <code>m x n</code> 的网格，其中每个单元格最开始是白色。请你用 <strong>红、绿、蓝</strong> 三种颜色为每个单元格涂色。所有单元格都需要被涂色。</p>

<p>涂色方案需要满足：<strong>不存在相邻两个单元格颜色相同的情况</strong> 。返回网格涂色的方法数。因为答案可能非常大， 返回 <strong>对 </strong><code>10<sup>9</sup> + 7</code><strong> 取余</strong> 的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/colorthegrid.png" style="width: 200px; height: 50px;" />
<pre>
<strong>输入：</strong>m = 1, n = 1
<strong>输出：</strong>3
<strong>解释：</strong>如上图所示，存在三种可能的涂色方案。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/copy-of-colorthegrid.png" style="width: 321px; height: 121px;" />
<pre>
<strong>输入：</strong>m = 1, n = 2
<strong>输出：</strong>6
<strong>解释：</strong>如上图所示，存在六种可能的涂色方案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>m = 5, n = 5
<strong>输出：</strong>580986
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= m <= 5</code></li>
	<li><code>1 <= n <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 动态规划

> **思考**
>
> 相邻格颜色必须不同。逐格涂色状态过多； $m\le 5$、 $n\le 1000$，一列只有 $3^m$ 种涂法，其中合法者更少。
>
> 先筛出列内相邻不同的掩码，再预处理两列对应位均不同的转移表。 $f[j]$ 表示上一列状态为 $j$ 的方案数，按列滚动相加。
>
> 首列只计合法掩码，其后 $n-1$ 轮转移，答案对所有状态求和并取模。

我们注意到，网格的行数不超过 $5$，那么一列中最多有 $3^5=243$ 种不同的颜色方案。

因此，我们定义 $f[i][j]$ 表示前 $i$ 列中，第 $i$ 列的涂色状态为 $j$ 的方案数。状态 $f[i][j]$ 由 $f[i - 1][k]$ 转移而来，其中 $k$ 是第 $i - 1$ 列的涂色状态，且 $k$ 和 $j$ 满足不同颜色相邻的要求。即：

$$
f[i][j] = \sum_{k \in \textit{valid}(j)} f[i - 1][k]
$$

其中 $\textit{valid}(j)$ 表示状态 $j$ 的所有合法前驱状态。

最终的答案即为 $f[n][j]$ 的总和，其中 $j$ 是任意合法的状态。

我们注意到， $f[i][j]$ 只和 $f[i - 1][k]$ 有关，因此我们可以使用滚动数组优化空间复杂度。

时间复杂度 $O((m + n) 3^{2m})$，空间复杂度 $O(3^m)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: State Compression + Dynamic Programming

> **Thinking**
>
> Adjacent cells need different colors. Cell-by-cell coloring is too large, but $m\le 5$ so a column has only $3^m$ colorings.
>
> We keep masks whose vertical neighbors differ, then precompute pairs of masks that also differ horizontally. $f[j]$ is the number of ways the previous column equals $j$, rolled forward.
>
> The first column counts valid masks; $n-1$ transitions follow, and the answer is the sum modulo $10^9+7$.

We notice that the number of rows in the grid does not exceed $5$, so there are at most $3^5=243$ different color schemes in a column.

Therefore, we define $f[i][j]$ to represent the number of schemes in the first $i$ columns, where the coloring state of the $i$th column is $j$. The state $f[i][j]$ is transferred from $f[i - 1][k]$, where $k$ is the coloring state of the $i - 1$th column, and $k$ and $j$ meet the requirement of different colors being adjacent. That is:

$$
f[i][j] = \sum_{k \in \textit{valid}(j)} f[i - 1][k]
$$

where $\textit{valid}(j)$ represents all legal predecessor states of state $j$.

The final answer is the sum of $f[n][j]$, where $j$ is any legal state.

We notice that $f[i][j]$ is only related to $f[i - 1][k]$, so we can use a rolling array to optimize the space complexity.

The time complexity is $O((m + n) 3^{2m})$, and the space complexity is $O(3^m)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格行数 m 与列数 n"]) --> A["三进制枚举 0..3^m-1，筛出列内相邻异色的合法状态"]
    A --> B["预处理合法状态间的邻接转移表 (两列对应格均异色)"]
    B --> C["初始化第 1 列 DP 数组 dp[s] = 1"]
    C --> D["迭代剩余 n-1 列，按邻接表累加前驱状态方案数并取模"]
    D --> E{"n 列全部转移完成?"}
    E -->|"否"| D
    E -->|"是"| Z(["对所有合法状态 dp[s] 求和取模返回"])
```

## 代码实现 / Implementation

> 源码：[1931 Painting a Grid With Three Different Colors.js](./1931%20Painting%20a%20Grid%20With%20Three%20Different%20Colors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/painting-a-grid-with-three-different-colors/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
function colorTheGrid(m, n) {
    const f1 = (x)=>{
        let last = -1;
        for(let i = 0; i < m; ++i){
            if (x % 3 === last) {
                return false;
            }
            last = x % 3;
            x = Math.floor(x / 3);
        }
        return true;
    };
    const f2 = (x, y)=>{
        for(let i = 0; i < m; ++i){
            if (x % 3 === y % 3) {
                return false;
            }
            x = Math.floor(x / 3);
            y = Math.floor(y / 3);
        }
        return true;
    };
    const mx = 3 ** m;
    const valid = new Set();
    const f = Array(mx).fill(0);
    for(let i = 0; i < mx; ++i){
        if (f1(i)) {
            valid.add(i);
            f[i] = 1;
        }
    }
    const d = new Map();
    for (const i of valid){
        for (const j of valid){
            if (f2(i, j)) {
                d.set(i, (d.get(i) || []).concat(j));
            }
        }
    }
    const mod = 10 ** 9 + 7;
    for(let k = 1; k < n; ++k){
        const g = Array(mx).fill(0);
        for (const i of valid){
            for (const j of d.get(i) || []){
                g[i] = (g[i] + f[j]) % mod;
            }
        }
        f.splice(0, f.length, ...g);
    }
    let ans = 0;
    for (const x of f){
        ans = (ans + x) % mod;
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1931](https://leetcode.cn/problems/painting-a-grid-with-three-different-colors/description/) · [LeetCode #1931](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/description/)。
