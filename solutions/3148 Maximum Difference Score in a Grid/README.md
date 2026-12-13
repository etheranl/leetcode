# [3148. 矩阵中的最大得分 (Maximum Difference Score in a Grid)](https://leetcode.cn/problems/maximum-difference-score-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-score-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-score-in-a-grid/description/) | 源码：[JavaScript](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.js) · [Go](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.go) · [Rust](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个由 <strong>正整数</strong> 组成、大小为 <code>m x n</code> 的矩阵 <code>grid</code>。你可以从矩阵中的任一单元格移动到另一个位于正下方或正右侧的任意单元格（不必相邻）。从值为 <code>c1</code> 的单元格移动到值为 <code>c2</code> 的单元格的得分为 <code>c2 - c1</code> 。</p>

<p>你可以从<strong> 任一</strong> 单元格开始，并且必须至少移动一次。</p>

<p>返回你能得到的 <strong>最大 </strong>总得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/grid1.png" style="width: 240px; height: 240px;" />
<div class="example-block">
<p><strong>输入：</strong><span class="example-io">grid = [[9,5,7,3],[8,9,6,1],[6,7,14,3],[2,5,3,1]]</span></p>

<p><strong>输出：</strong><span class="example-io">9</span></p>

<p><strong>解释：</strong>从单元格 <code>(0, 1)</code> 开始，并执行以下移动：<br />
- 从单元格 <code>(0, 1)</code> 移动到 <code>(2, 1)</code>，得分为 <code>7 - 5 = 2</code> 。<br />
- 从单元格 <code>(2, 1)</code> 移动到 <code>(2, 2)</code>，得分为 <code>14 - 7 = 7</code> 。<br />
总得分为 <code>2 + 7 = 9</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/moregridsdrawio-1.png" style="width: 180px; height: 116px;" /></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">grid = [[4,3,2],[3,2,1]]</span></p>

<p><strong>输出：</strong><span class="example-io">-1</span></p>

<p><strong>解释：</strong>从单元格 <code>(0, 0)</code> 开始，执行一次移动：从 <code>(0, 0)</code> 到 <code>(0, 1)</code> 。得分为 <code>3 - 4 = -1</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 1000</code></li>
	<li><code>4 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 路径只能向右或向下，得分是相邻差之和，展开后等于终点减起点。枚举所有起点终点是 $O(m^2n^2)$。
>
> 对每个终点，最优起点是其左上方（不含自身）的最小格子。该最小值可由上方与左方的前缀最小值递推。
>
> 令 $f[i][j]$ 为到达 $(i,j)$ 时路径上见过的最小值（含自身），答案取 $\textit{grid}[i][j]-\min(f[i-1][j],f[i][j-1])$ 的最大者。

根据题目描述，如果我们经过的单元格的值依次是 $c_1, c_2, \cdots, c_k$，那么我们的得分就是 $c_2 - c_1 + c_3 - c_2 + \cdots + c_k - c_{k-1} = c_k - c_1$。因此，问题转化为：对于矩阵的每个单元格 $(i, j)$，如果我们将其作为终点，那么起点的最小值是多少。

我们可以使用动态规划来解决这个问题。我们定义 $f[i][j]$ 表示以 $(i, j)$ 为终点的路径的最小值。那么我们可以得到状态转移方程：

$$
f[i][j] = \min(f[i-1][j], f[i][j-1], \textit{grid}[i][j])
$$

那么答案为 $\textit{grid}[i][j] - \min(f[i-1][j], f[i][j-1])$ 的最大值。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Moves go only right or down, and the score telescopes to last minus first. Trying every pair of cells is $O(m^2n^2)$.
>
> For a fixed end, the best start is the minimum cell in the closed upper-left region except itself. That minimum recurses from the cell above and the cell to the left.
>
> Let $f[i][j]$ be the smallest value seen on a path that can reach $(i,j)$. The answer is the maximum of $\textit{grid}[i][j]-\min(f[i-1][j],f[i][j-1])$.

According to the problem description, if the values of the cells we pass through are $c_1, c_2, \cdots, c_k$, then our score is $c_2 - c_1 + c_3 - c_2 + \cdots + c_k - c_{k-1} = c_k - c_1$. Therefore, the problem is transformed into: for each cell $(i, j)$ of the matrix, if we take it as the endpoint, what is the minimum value of the starting point.

We can use dynamic programming to solve this problem. We define $f[i][j]$ as the minimum value of the path with $(i, j)$ as the endpoint. Then we can get the state transition equation:

$$
f[i][j] = \min(f[i-1][j], f[i][j-1], \textit{grid}[i][j])
$$

So the answer is the maximum value of $\textit{grid}[i][j] - \min(f[i-1][j], f[i][j-1])$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["状态 f[i][j] 存左上矩形到当前格最小值"]
    A --> B["遍历每个格子 (i, j)"]
    B --> C["取上方 f[i-1][j] 与左方 f[i][j-1] 较小者 mi"]
    C --> D["用 grid[i][j] - mi 更新全局最大得分 ans"]
    D --> E["更新 f[i][j] = min(mi, grid[i][j])"]
    E --> Z(["返回最大得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3148 Maximum Difference Score in a Grid.js](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-score-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxScore(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    let ans = -Infinity;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            let mi = Infinity;
            if (i) {
                mi = Math.min(mi, f[i - 1][j]);
            }
            if (j) {
                mi = Math.min(mi, f[i][j - 1]);
            }
            ans = Math.max(ans, grid[i][j] - mi);
            f[i][j] = Math.min(mi, grid[i][j]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3148 Maximum Difference Score in a Grid.go](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-score-in-a-grid/description/

func maxScore(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	const inf int = 1 << 30
	ans := -inf
	for i, row := range grid {
		for j, x := range row {
			mi := inf
			if i > 0 {
				mi = min(mi, f[i-1][j])
			}
			if j > 0 {
				mi = min(mi, f[i][j-1])
			}
			ans = max(ans, x-mi)
			f[i][j] = min(x, mi)
		}
	}
	return ans
}
```

### Rust

> 源码：[3148 Maximum Difference Score in a Grid.rs](./3148%20Maximum%20Difference%20Score%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-score-in-a-grid/description/

impl Solution {
    pub fn max_score(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let mut iter = grid.iter_mut().map(Vec::as_mut_slice);
        let cache = iter.next().unwrap();

        let mut result = cache
            .iter()
            .fold((i32::MIN, i32::MAX / 2), |(result, min), &value| {
                (result.max(value - min), min.min(value))
            })
            .0;

        iter.for_each(|row| {
            let mut left = i32::MAX;

            cache.iter_mut().zip(&*row).for_each(|(target, &value)| {
                result = result.max(value - left.min(*target));
                *target = (*target).min(value);
                left = left.min(*target);
            });
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3148](https://leetcode.cn/problems/maximum-difference-score-in-a-grid/description/) · [LeetCode #3148](https://leetcode.com/problems/maximum-difference-score-in-a-grid/description/)。
