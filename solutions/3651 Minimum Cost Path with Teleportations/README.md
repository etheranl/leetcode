# [3651. 带传送的最小路径成本 (Minimum Cost Path with Teleportations)](https://leetcode.cn/problems/minimum-cost-path-with-teleportations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-teleportations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-teleportations/description/) | 源码：[JavaScript](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.js) · [Go](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.go) · [Rust](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的二维整数数组 <code>grid</code> 和一个整数 <code>k</code>。你从左上角的单元格 <code>(0, 0)</code> 出发，目标是到达右下角的单元格 <code>(m - 1, n - 1)</code>。</p>

<p>有两种移动方式可用：</p>

<ul>
	<li>
	<p><strong>普通移动</strong>：你可以从当前单元格 <code>(i, j)</code> 向右或向下移动，即移动到 <code>(i, j + 1)</code>（右）或 <code>(i + 1, j)</code>（下）。成本为目标单元格的值。</p>
	</li>
	<li>
	<p><strong>传送</strong>：你可以从任意单元格 <code>(i, j)</code> 传送到任意满足 <code>grid[x][y] &lt;= grid[i][j]</code> 的单元格 <code>(x, y)</code>；此移动的成本为 0。你最多可以传送 <code>k</code> 次。</p>
	</li>
</ul>

<p>返回从 <code>(0, 0)</code> 到达单元格 <code>(m - 1, n - 1)</code> 的&nbsp;<strong>最小&nbsp;</strong>总成本。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[1,3,3],[2,5,4],[4,3,5]], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">7</span></p>

<p><strong>解释:</strong></p>

<p>我们最初在 (0, 0)，成本为 0。</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">当前位置</th>
			<th style="border: 1px solid black;">移动</th>
			<th style="border: 1px solid black;">新位置</th>
			<th style="border: 1px solid black;">总成本</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(0, 0)</code></td>
			<td style="border: 1px solid black;">向下移动</td>
			<td style="border: 1px solid black;"><code>(1, 0)</code></td>
			<td style="border: 1px solid black;"><code>0 + 2 = 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(1, 0)</code></td>
			<td style="border: 1px solid black;">向右移动</td>
			<td style="border: 1px solid black;"><code>(1, 1)</code></td>
			<td style="border: 1px solid black;"><code>2 + 5 = 7</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(1, 1)</code></td>
			<td style="border: 1px solid black;">传送到 <code>(2, 2)</code></td>
			<td style="border: 1px solid black;"><code>(2, 2)</code></td>
			<td style="border: 1px solid black;"><code>7 + 0 = 7</code></td>
		</tr>
	</tbody>
</table>

<p>到达右下角单元格的最小成本是 7。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[1,2],[2,3],[3,4]], k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">9</span></p>

<p><strong>解释: </strong></p>

<p>我们最初在 (0, 0)，成本为 0。</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">当前位置</th>
			<th style="border: 1px solid black;">移动</th>
			<th style="border: 1px solid black;">新位置</th>
			<th style="border: 1px solid black;">总成本</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(0, 0)</code></td>
			<td style="border: 1px solid black;">向下移动</td>
			<td style="border: 1px solid black;"><code>(1, 0)</code></td>
			<td style="border: 1px solid black;"><code>0 + 2 = 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(1, 0)</code></td>
			<td style="border: 1px solid black;">向右移动</td>
			<td style="border: 1px solid black;"><code>(1, 1)</code></td>
			<td style="border: 1px solid black;"><code>2 + 3 = 5</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>(1, 1)</code></td>
			<td style="border: 1px solid black;">向下移动</td>
			<td style="border: 1px solid black;"><code>(2, 1)</code></td>
			<td style="border: 1px solid black;"><code>5 + 4 = 9</code></td>
		</tr>
	</tbody>
</table>

<p>到达右下角单元格的最小成本是 9。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= m, n &lt;= 80</code></li>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 除向右、向下付格子代价外，还可从值较大的格子传送到值较小的格子，至多 $k$ 次。状态须带剩余传送次数。
>
> $f[t][i][j]$ 为使用 $t$ 次传送到达 $(i,j)$ 的最小代价。 $t=0$ 时只做网格转移。传送要求起点值不小于终点，按值从大到小扫描，把上一层到达同值或更大值格子的最小代价赋给本层。
>
> 赋值后再做一次右下转移，使传送后仍可继续走路。答案取各 $t$ 下终点代价的最小者。

我们定义 $f[t][i][j]$ 表示使用了 $t$ 次传送到达单元格 $(i, j)$ 的最小成本，初始时 $f[0][0][0] = 0$，其余状态均为无穷大。

接下来，我们需要初始化 $f[0][i][j]$，在没有使用传送的情况下，我们只能通过向右或向下移动到达单元格 $(i, j)$。

如果 $i > 0$，则可以从上方单元格 $(i-1, j)$ 移动过来，更新状态为：

$$f[0][i][j] = \min(f[0][i][j], f[0][i-1][j] + \textit{grid}[i][j])$$

如果 $j > 0$，则可以从左侧单元格 $(i, j-1)$ 移动过来，更新状态为：

$$f[0][i][j] = \min(f[0][i][j], f[0][i][j-1] + \textit{grid}[i][j])$$

为了处理传送操作，我们需要将网格中的单元格按其值进行分组。我们使用一个哈希表 $g$，其中键为单元格的值，值为具有该值的单元格坐标列表。

对于每次传送 $t$ 从 $1$ 到 $k$，我们按照单元格值从大到小的顺序处理每个组。对于每个组中的单元格 $(i, j)$，我们首先更新一个全局最小值 $mn$，它表示在使用 $t-1$ 次传送时到达这些单元格的最小成本：

$$mn = \min(mn, f[t-1][i][j])$$

然后，我们将组中所有单元格的状态更新为 $mn$，表示通过传送到达这些单元格的最小成本。

接下来，我们再次遍历整个网格，更新 $f[t][i][j]$，考虑从上方或左侧单元格移动过来的情况：

如果 $i > 0$，则：

$$f[t][i][j] = \min(f[t][i][j], f[t][i-1][j] + \textit{grid}[i][j])$$

如果 $j > 0$，则：

$$f[t][i][j] = \min(f[t][i][j], f[t][i][j-1] + \textit{grid}[i][j])$$

最终，我们的答案是 $\min(f[t][m-1][n-1])$，其中 $t$ 从 $0$ 到 $k$。

时间复杂度 $O(mn(k + \log mn))$，空间复杂度 $O(kmn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数，而 $k$ 是允许的最大传送次数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Besides paying a cell when moving right or down, we may teleport from a larger value to a smaller one at most $k$ times. The leftover teleport count is part of the state.
>
> $f[t][i][j]$ is the cheapest way to reach $(i,j)$ with $t$ teleports. Layer $t=0$ uses only grid moves. Teleports require a nonincreasing value, so cells are scanned from large to small and the best previous-layer cost among those cells is written onto the current layer.
>
> A second right/down sweep after the assignment lets the walk continue. The answer is the minimum destination cost over all $t$.

We define $f[t][i][j]$ as the minimum cost to reach cell $(i, j)$ using exactly $t$ teleportations. Initially, $f[0][0][0] = 0$, and all other states are infinity.

First, we need to initialize $f[0][i][j]$. Without using teleportation, we can only reach cell $(i, j)$ by moving right or down.

If $i > 0$, we can move from the cell above $(i-1, j)$, updating the state as:

$$f[0][i][j] = \min(f[0][i][j], f[0][i-1][j] + \textit{grid}[i][j])$$

If $j > 0$, we can move from the cell to the left $(i, j-1)$, updating the state as:

$$f[0][i][j] = \min(f[0][i][j], f[0][i][j-1] + \textit{grid}[i][j])$$

To handle teleportation, we need to group the cells in the grid by their values. We use a hash map $g$, where the key is the cell value and the value is a list of coordinates of cells with that value.

For each teleportation count $t$ from $1$ to $k$, we process each group in descending order of cell values. For each cell $(i, j)$ in a group, we first update a global minimum $mn$, representing the minimum cost to reach these cells using $t-1$ teleportations:

$$mn = \min(mn, f[t-1][i][j])$$

Then, we update the state of all cells in the group to $mn$, representing the minimum cost to reach these cells via teleportation.

Next, we traverse the entire grid again to update $f[t][i][j]$, considering moves from the top or left cells:

If $i > 0$, then:

$$f[t][i][j] = \min(f[t][i][j], f[t][i-1][j] + \textit{grid}[i][j])$$

If $j > 0$, then:

$$f[t][i][j] = \min(f[t][i][j], f[t][i][j-1] + \textit{grid}[i][j])$$

Finally, our answer is $\min(f[t][m-1][n-1])$, where $t$ ranges from $0$ to $k$.

The time complexity is $O(mn(k + \log mn))$, and the space complexity is $O(kmn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively, and $k$ is the maximum allowed number of teleportations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 grid 与最大传送次数 k"]) --> A["按步数层 t = 0 计算右下网格 DP f[0]"]
    A --> B["按格值降序排列网格坐标"]
    B --> C["枚举传送层 t = 1 到 k"]
    C --> D["降序扫描格子, 继承同值或更大值格的 f[t-1] 最小值"]
    D --> E["在层 t 上再做一次向右向下网格 DP"]
    E --> F{"到达 t = k?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回所有层终点 f[t][m-1][n-1] 最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3651 Minimum Cost Path with Teleportations.js](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-teleportations/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function minCost(grid, k) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const INF = 1e18;
    const f = Array.from({
        length: k + 1
    }, ()=>Array.from({
            length: m
        }, ()=>Array(n).fill(INF)));
    f[0][0][0] = 0;
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if (i > 0) f[0][i][j] = Math.min(f[0][i][j], f[0][i - 1][j] + grid[i][j]);
            if (j > 0) f[0][i][j] = Math.min(f[0][i][j], f[0][i][j - 1] + grid[i][j]);
        }
    }
    const g = new Map();
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x = grid[i][j];
            if (!g.has(x)) {
                g.set(x, []);
            }
            g.get(x).push([
                i,
                j
            ]);
        }
    }
    const keys = Array.from(g.keys()).sort((a, b)=>b - a);
    for(let t = 1; t <= k; t++){
        let mn = INF;
        for (const key of keys){
            const pos = g.get(key);
            for (const [x, y] of pos){
                mn = Math.min(mn, f[t - 1][x][y]);
            }
            for (const [x, y] of pos){
                f[t][x][y] = mn;
            }
        }
        for(let i = 0; i < m; i++){
            for(let j = 0; j < n; j++){
                if (i > 0) {
                    f[t][i][j] = Math.min(f[t][i][j], f[t][i - 1][j] + grid[i][j]);
                }
                if (j > 0) {
                    f[t][i][j] = Math.min(f[t][i][j], f[t][i][j - 1] + grid[i][j]);
                }
            }
        }
    }
    let ans = INF;
    for(let t = 0; t <= k; t++){
        ans = Math.min(ans, f[t][m - 1][n - 1]);
    }
    return ans;
}
```

### Go

> 源码：[3651 Minimum Cost Path with Teleportations.go](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-teleportations/description/

func minCost(grid [][]int, k int) int {
	m, n := len(grid), len(grid[0])
	inf := int(^uint(0)>>1) / 4

	f := make([][][]int, k+1)
	for t := 0; t <= k; t++ {
		f[t] = make([][]int, m)
		for i := 0; i < m; i++ {
			f[t][i] = make([]int, n)
			for j := 0; j < n; j++ {
				f[t][i][j] = inf
			}
		}
	}

	f[0][0][0] = 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if i > 0 {
				f[0][i][j] = min(f[0][i][j], f[0][i-1][j]+grid[i][j])
			}
			if j > 0 {
				f[0][i][j] = min(f[0][i][j], f[0][i][j-1]+grid[i][j])
			}
		}
	}

	g := make(map[int][][]int)
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			x := grid[i][j]
			g[x] = append(g[x], []int{i, j})
		}
	}

	keys := make([]int, 0, len(g))
	for key := range g {
		keys = append(keys, key)
	}
	sort.Sort(sort.Reverse(sort.IntSlice(keys)))

	for t := 1; t <= k; t++ {
		mn := inf
		for _, key := range keys {
			pos := g[key]
			for _, p := range pos {
				mn = min(mn, f[t-1][p[0]][p[1]])
			}
			for _, p := range pos {
				f[t][p[0]][p[1]] = mn
			}
		}
		for i := 0; i < m; i++ {
			for j := 0; j < n; j++ {
				if i > 0 {
					f[t][i][j] = min(f[t][i][j], f[t][i-1][j]+grid[i][j])
				}
				if j > 0 {
					f[t][i][j] = min(f[t][i][j], f[t][i][j-1]+grid[i][j])
				}
			}
		}
	}

	ans := inf
	for t := 0; t <= k; t++ {
		ans = min(ans, f[t][m-1][n-1])
	}
	return ans
}
```

### Rust

> 源码：[3651 Minimum Cost Path with Teleportations.rs](./3651%20Minimum%20Cost%20Path%20with%20Teleportations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-teleportations/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;
        let inf: i32 = i32::MAX / 2;

        let mut f = vec![vec![vec![inf; n]; m]; k + 1];

        f[0][0][0] = 0;
        for i in 0..m {
            for j in 0..n {
                if i > 0 {
                    f[0][i][j] = f[0][i][j].min(f[0][i - 1][j] + grid[i][j]);
                }
                if j > 0 {
                    f[0][i][j] = f[0][i][j].min(f[0][i][j - 1] + grid[i][j]);
                }
            }
        }

        let mut g: HashMap<i32, Vec<(usize, usize)>> = HashMap::new();
        for i in 0..m {
            for j in 0..n {
                g.entry(grid[i][j]).or_default().push((i, j));
            }
        }

        let mut keys: Vec<i32> = g.keys().cloned().collect();
        keys.sort_by(|a, b| b.cmp(a));

        for t in 1..=k {
            let mut mn = inf;
            for &key in &keys {
                let pos = &g[&key];
                for &(i, j) in pos {
                    mn = mn.min(f[t - 1][i][j]);
                }
                for &(i, j) in pos {
                    f[t][i][j] = mn;
                }
            }
            for i in 0..m {
                for j in 0..n {
                    if i > 0 {
                        f[t][i][j] = f[t][i][j].min(f[t][i - 1][j] + grid[i][j]);
                    }
                    if j > 0 {
                        f[t][i][j] = f[t][i][j].min(f[t][i][j - 1] + grid[i][j]);
                    }
                }
            }
        }

        let mut ans = inf;
        for t in 0..=k {
            ans = ans.min(f[t][m - 1][n - 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3651](https://leetcode.cn/problems/minimum-cost-path-with-teleportations/description/) · [LeetCode #3651](https://leetcode.com/problems/minimum-cost-path-with-teleportations/description/)。
