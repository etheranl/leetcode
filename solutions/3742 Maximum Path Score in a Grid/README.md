# [3742. 网格中得分最大的路径 (Maximum Path Score in a Grid)](https://leetcode.cn/problems/maximum-path-score-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-path-score-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-path-score-in-a-grid/description/) | 源码：[JavaScript](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.js) · [Go](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.go) · [Rust](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的网格 <code>grid</code>，其中每个单元格包含以下值之一：<code>0</code>、<code>1</code> 或 <code>2</code>。另给你一个整数 <code>k</code>。</p>

<p>你从左上角 <code>(0, 0)</code> 出发，目标是到达右下角 <code>(m - 1, n - 1)</code>，只能向&nbsp;<strong>右&nbsp;</strong>或&nbsp;<strong>下&nbsp;</strong>移动。</p>

<p>每个单元格根据其值对路径有以下贡献：</p>

<ul>
	<li>值为 <code>0</code> 的单元格：分数增加 <code>0</code>，花费 <code>0</code>。</li>
	<li>值为 <code>1</code> 的单元格：分数增加 <code>1</code>，花费 <code>1</code>。</li>
	<li>值为 <code>2</code> 的单元格：分数增加 <code>2</code>，花费 <code>1</code>。</li>
</ul>

<p>返回在总花费不超过 <code>k</code> 的情况下可以获得的&nbsp;<strong>最大分数&nbsp;</strong>，如果不存在有效路径，则返回 <code>-1</code>。</p>

<p><strong>注意：</strong> 如果到达最后一个单元格时总花费超过 <code>k</code>，则该路径无效。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[0, 1],[2, 0]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最佳路径为：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">单元格</th>
			<th style="border: 1px solid black;">grid[i][j]</th>
			<th style="border: 1px solid black;">当前分数</th>
			<th style="border: 1px solid black;">累计分数</th>
			<th style="border: 1px solid black;">当前花费</th>
			<th style="border: 1px solid black;">累计花费</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">(0, 0)</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(1, 0)</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(1, 1)</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，可获得的最大分数为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[0, 1],[1, 2]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在在总花费不超过 <code>k</code> 的情况下到达单元格 <code>(1, 1)</code> 的路径，因此答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>3</sup></code></li>
	<li><code><sup>​​​​​​​</sup>grid[0][0] == 0</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 只能向右或向下，花费有上限 $k$，格子值很小。从终点倒推到 $(0,0)$：当前格若非 $0$ 则花费减 $1$，分数加上格值，状态 $(i,j,k)$ 可用记忆化搜索，越界或花费用尽则不可行。

我们定义一个函数 $\textit{dfs}(i, j, k)$，表示从起点 $(i, j)$ 出发，在剩余花费不超过 $k$ 的情况下，到达终点 $(0, 0)$ 所能获得的最大分数。我们使用记忆化搜索来避免重复计算。

具体地，函数 $\textit{dfs}(i, j, k)$ 的实现步骤如下：

1. 如果当前坐标 $(i, j)$ 超出边界或剩余花费 $k$ 小于 $0$，则返回负无穷，表示无法到达终点。
2. 如果当前坐标为起点 $(0, 0)$，则返回 $0$，表示已经到达终点，题目保证起点的值为 $0$。
3. 计算当前单元格的分数贡献 $\textit{res}$，如果当前单元格的值不为 $0$，则将剩余花费 $k$ 减 $1$。
4. 递归计算从上方单元格 $(i-1, j)$ 和左方单元格 $(i, j-1)$ 出发，在剩余花费不超过 $k$ 的情况下，到达终点所能获得的最大分数，分别记为 $a$ 和 $b$。
5. 将当前单元格的分数贡献 $\textit{res}$ 加上 $\max(a, b)$，得到从当前单元格出发所能获得的最大分数，并返回该值。

最终，我们调用 $\textit{dfs}(m-1, n-1, k)$ 来计算从终点出发，在剩余花费不超过 $k$ 的情况下，到达起点所能获得的最大分数。如果结果小于 $0$，则返回 $-1$，表示不存在有效路径；否则返回该结果。

时间复杂度 $O(mnk)$，空间复杂度 $O(mnk)$。其中 $m$ 和 $n$ 分别是网格的行数和列数，而 $k$ 是最大允许的花费。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> We may only move right or down, the budget is $k$, and cell values are tiny. Searching backward from the end to $(0,0)$, a nonzero cell costs $1$ and adds its value. The state $(i,j,k)$ memoizes well; stepping out of bounds or running out of budget is impossible.

We define a function $\textit{dfs}(i, j, k)$ that represents the maximum score achievable when starting from position $(i, j)$ and reaching the endpoint $(0, 0)$ with remaining cost not exceeding $k$. We use memoization search to avoid redundant calculations.

Specifically, the implementation steps of function $\textit{dfs}(i, j, k)$ are as follows:

1. If the current coordinate $(i, j)$ is out of bounds or the remaining cost $k$ is less than $0$, return negative infinity to indicate that the endpoint cannot be reached.
2. If the current coordinate is the starting point $(0, 0)$, return $0$, indicating that the endpoint has been reached (the problem guarantees the starting point has value $0$).
3. Calculate the score contribution $\textit{res}$ of the current cell. If the current cell's value is not $0$, decrement the remaining cost $k$ by $1$.
4. Recursively calculate the maximum scores achievable from the upper cell $(i-1, j)$ and the left cell $(i, j-1)$ when reaching the endpoint with remaining cost not exceeding $k$, denoted as $a$ and $b$ respectively.
5. Add the current cell's score contribution $\textit{res}$ to $\max(a, b)$ to get the maximum score achievable from the current cell, and return this value.

Finally, we call $\textit{dfs}(m-1, n-1, k)$ to calculate the maximum score achievable when starting from the bottom-right corner and reaching the top-left corner with remaining cost not exceeding $k$. If the result is less than $0$, return $-1$ to indicate no valid path exists; otherwise, return the result.

The time complexity is $O(mnk)$, and the space complexity is $O(mnk)$, where $m$ and $n$ are the number of rows and columns in the grid, and $k$ is the maximum allowed cost.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与花费上限 k"]) --> A["初始化三维记忆数组 f[m][n][k+1] 为 -1"]
    A --> B["从终点 dfs(m-1, n-1, k) 倒推回 (0, 0)"]
    B --> C{"越界或剩余花费小于 0?"}
    C -->|"是"| D(["返回负无穷不可达"])
    C -->|"否"| E["非零格减 1 花费，取上方与左方较大值加格值"]
    E --> F["写入记忆表 f[i][j][rem] 并返回"]
    F --> Z(["若总分小于 0 返回 -1，否则返回最大得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3742 Maximum Path Score in a Grid.js](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-path-score-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function maxPathScore(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const inf = 1 << 30;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array(k + 1).fill(-1)));
    const dfs = (i, j, k)=>{
        if (i < 0 || j < 0 || k < 0) {
            return -inf;
        }
        if (i === 0 && j === 0) {
            return 0;
        }
        if (f[i][j][k] !== -1) {
            return f[i][j][k];
        }
        let res = grid[i][j];
        let nk = k;
        if (grid[i][j] !== 0) {
            --nk;
        }
        const a = dfs(i - 1, j, nk);
        const b = dfs(i, j - 1, nk);
        res += Math.max(a, b);
        f[i][j][k] = res;
        return res;
    };
    const ans = dfs(m - 1, n - 1, k);
    return ans < 0 ? -1 : ans;
}
```

### Go

> 源码：[3742 Maximum Path Score in a Grid.go](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximum-path-score-in-a-grid/description/

func maxPathScore(grid [][]int, k int) int {
	m := len(grid)
	n := len(grid[0])
	inf := 1 << 30

	f := make([][][]int, m)
	for i := 0; i < m; i++ {
		f[i] = make([][]int, n)
		for j := 0; j < n; j++ {
			f[i][j] = make([]int, k+1)
			for t := 0; t <= k; t++ {
				f[i][j][t] = -1
			}
		}
	}

	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i < 0 || j < 0 || k < 0 {
			return -inf
		}
		if i == 0 && j == 0 {
			return 0
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}

		res := grid[i][j]
		nk := k
		if grid[i][j] != 0 {
			nk--
		}

		a := dfs(i-1, j, nk)
		b := dfs(i, j-1, nk)
		res += max(a, b)

		f[i][j][k] = res
		return res
	}

	ans := dfs(m-1, n-1, k)
	if ans < 0 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3742 Maximum Path Score in a Grid.rs](./3742%20Maximum%20Path%20Score%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-path-score-in-a-grid/description/

impl Solution {
    pub fn max_path_score(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;
        let stride = k + 1;
        const NEG_INF: i32 = i32::MIN / 2;

        let mut dp = vec![NEG_INF; n * stride];
        let mut ndp = vec![NEG_INF; n * stride];

        for i in 0..m {
            ndp.fill(NEG_INF);
            for j in 0..n {
                if i == 0 && j == 0 {
                    ndp[0] = 0;
                    continue;
                }
                let v = grid[i][j];
                let cost = usize::from(v != 0);
                let base = j * stride;
                for t in cost..=k {
                    let mut best = NEG_INF;
                    if i > 0 {
                        best = best.max(dp[base + t - cost]);
                    }
                    if j > 0 {
                        best = best.max(ndp[(j - 1) * stride + t - cost]);
                    }
                    if best > NEG_INF / 2 {
                        ndp[base + t] = best + v;
                    }
                }
            }
            std::mem::swap(&mut dp, &mut ndp);
        }

        let ans = *dp[(n - 1) * stride..n * stride].iter().max().unwrap();
        if ans < 0 { -1 } else { ans }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3742](https://leetcode.cn/problems/maximum-path-score-in-a-grid/description/) · [LeetCode #3742](https://leetcode.com/problems/maximum-path-score-in-a-grid/description/)。
