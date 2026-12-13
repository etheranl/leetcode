# [3989. 网格中保持一致的最大列数 (Maximum Consistent Columns in a Grid)](https://leetcode.cn/problems/maximum-consistent-columns-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-consistent-columns-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/description/) · [源码文件](./3989%20Maximum%20Consistent%20Columns%20in%20a%20Grid.js)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维整数数组 <code>grid</code>，和一个整数 <code>limit</code>。</p>

<p>你可以从网格中移除零个或多个列，但必须至少保留一列。剩余列的 <strong>相对</strong> 顺序必须保持不变。</p>

<p>如果对于每一行 <code>i</code>，以及每一对相邻的剩余列 <code>a</code> 和 <code>b</code>（其中 <code>a &lt; b</code>），都满足 <code>|grid[i][b] - grid[i][a]| &lt;= limit</code>，则称该网格是 <strong>一致的</strong>。</p>

<p>返回网格成为 <strong>一致的</strong> 所能保留的 <strong>最大</strong> 列数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[-2,0,3]], limit = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除列 2 并保留列 0 和列 1，得到 <code>|grid[0][1] − grid[0][0]| = |0 − (−2)| = 2 &lt;= limit</code>。</li>
	<li>因此，最多可以保留 2 列。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,-1,1],[2,2,2]], limit = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除列 1 并保留列 0 和列 2，得到
	<ul>
		<li><code>|grid[0][2] − grid[0][0]| = |1 − 1| = 0 &lt;= limit</code> 且</li>
		<li><code>|grid[1][2] − grid[1][0]| = |2 − 2| = 0 &lt;= limit</code>。</li>
	</ul>
	</li>
	<li>因此，最多可以保留 2 列。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[-5,5]], limit = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除列 0 或列 1 之一，因为 <code>|grid[0][1] − grid[0][0]| = |5 − (−5)| = 10 &gt; limit</code>。</li>
	<li>因此，最多可以保留 1 列。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 250</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 250</code></li>
	<li><code>-10<sup>5</sup> &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= limit &lt;= 10<sup>5</sup>​​</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删列后相邻保留列在每一行的差的绝对值不得超过 $\textit{limit}$。列的相对顺序不变，问题是选一条最长的列子序列，使每行都满足相邻差约束。
>
> 列数通常不大时可对列做 LIS 式 DP： $dp[j]$ 为以 $j$ 结尾的最长一致列数，转移要求 $j$ 与 $i$ 在所有行上 $|g[r][j]-g[r][i]|\le\textit{limit}$。
>
> 仓库中该题尚无实现代码，思考止于该列 DP。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After deletions, every pair of neighboring kept columns must differ by at most $\textit{limit}$ in every row. Order is fixed, so we want the longest column subsequence meeting that adjacent constraint.
>
> When the number of columns is moderate, a LIS-style DP works: $dp[j]$ is the longest consistent sequence ending at $j$, and $i\to j$ is legal only if every row satisfies the limit.
>
> This directory has no implemented solution yet; the walkthrough stops at that column DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid 与行差上限 limit"]) --> A["按列压缩兼容关系检查任意两列全行差 ≤ limit"]
    A --> B["初始化列上 LIS 式 DP 数组 dp[j] = 1"]
    B --> C["外层枚举列 j、内层枚举前驱列 i 小于 j"]
    C --> D{"列 i 与列 j 在所有行均兼容?"}
    D -->|"是"| E["状态转移 dp[j] = max(dp[j], dp[i] + 1)"]
    D -->|"否"| C
    E --> C
    C -->|"DP 完成"| Z(["返回 dp 数组中的最大值"])
```

## 代码实现 / Implementation

> 源码：[3989 Maximum Consistent Columns in a Grid.js](./3989%20Maximum%20Consistent%20Columns%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} limit
 * @return {number}
 */
var maxConsistentColumns = function(grid, limit) {
    const m = grid.length;
    const n = grid[0].length;
    const words = (n + 31) >>> 5;
    const lookup = new Uint32Array(n * words);
    lookup.fill(0xFFFFFFFF);
    const idxs = new Array(n);
    for (let j = 0; j < n; j++) idxs[j] = j;
    const prefix = new Uint32Array((n + 1) * words);

    for (let i = 0; i < m; i++) {
        const row = grid[i];
        idxs.sort((a, b) => row[a] - row[b]);
        for (let p = 0; p < n; p++) {
            const prevOff = p * words;
            const curOff = prevOff + words;
            for (let w = 0; w < words; w++) {
                prefix[curOff + w] = prefix[prevOff + w];
            }
            const col = idxs[p];
            prefix[curOff + (col >>> 5)] |= 1 << (col & 31);
        }
        let l = 0;
        let r = 0;
        for (let p = 0; p < n; p++) {
            const col = idxs[p];
            const v = row[col];
            while (l < n && row[idxs[l]] < v - limit) l++;
            while (r < n && row[idxs[r]] <= v + limit) r++;
            const lo = l * words;
            const ro = r * words;
            const co = col * words;
            for (let w = 0; w < words; w++) {
                lookup[co + w] &= prefix[ro + w] ^ prefix[lo + w];
            }
        }
    }

    const dp = new Int32Array(n);
    let ans = 0;
    for (let j = 0; j < n; j++) {
        let mx = 0;
        const fullW = j >>> 5;
        const rem = j & 31;
        const base = j * words;
        for (let w = 0; w <= fullW; w++) {
            let mask = lookup[base + w];
            if (w === fullW) {
                mask &= rem === 0 ? 0 : (0xFFFFFFFF >>> (32 - rem));
            }
            while (mask !== 0) {
                const lsb = mask & -mask;
                const k = (w << 5) + (31 - Math.clz32(lsb));
                if (dp[k] > mx) mx = dp[k];
                mask ^= lsb;
            }
        }
        dp[j] = mx + 1;
        if (dp[j] > ans) ans = dp[j];
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3989](https://leetcode.cn/problems/maximum-consistent-columns-in-a-grid/description/) · [LeetCode #3989](https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/description/)。
