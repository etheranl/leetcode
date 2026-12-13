# [3665. 统计镜子反射路径数目 (Twisted Mirror Path Count)](https://leetcode.cn/problems/twisted-mirror-path-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/twisted-mirror-path-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/twisted-mirror-path-count/description/) | 源码：[JavaScript](./3665%20Twisted%20Mirror%20Path%20Count.js) · [Go](./3665%20Twisted%20Mirror%20Path%20Count.go) · [Rust](./3665%20Twisted%20Mirror%20Path%20Count.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的二进制网格 <code>grid</code>，其中：</p>

<ul>
	<li><code>grid[i][j] == 0</code> 表示一个空格子。</li>
	<li><code>grid[i][j] == 1</code> 表示一面镜子。</li>
</ul>

<p>一个机器人从网格的左上角 <code>(0, 0)</code> 出发，想要到达右下角 <code>(m - 1, n - 1)</code>。它只能向&nbsp;<strong>右&nbsp;</strong>或向&nbsp;<strong>下&nbsp;</strong>移动。如果机器人试图移入一个有镜子的格子，它会在进入该格子前被&nbsp;<strong>反射</strong>：</p>

<ul>
	<li>如果它试图向&nbsp;<strong>右&nbsp;</strong>移动进入镜子，它会被转向&nbsp;<strong>下&nbsp;</strong>方，并移动到镜子正下方的格子里。</li>
	<li>如果它试图向&nbsp;<strong>下&nbsp;</strong>移动进入镜子，它会被转向&nbsp;<strong>右&nbsp;</strong>方，并移动到镜子正右方的格子里。</li>
</ul>

<p>如果这次反射会导致机器人移动到网格边界之外，则该路径被视为无效，不应被计数。</p>

<p>返回从 <code>(0, 0)</code> 到 <code>(m - 1, n - 1)</code>&nbsp;不同的有效路径数量。</p>

<p>由于答案可能非常大，请将其返回对 <code>10<sup>9</sup> + 7</code> <strong>取模&nbsp;</strong>的结果。</p>

<p><strong>注意</strong>：如果一次反射将机器人移动到一个有镜子的格子，机器人会立即再次被反射。这次反射的方向取决于它进入该镜子的方向：如果它是向右移动进入的，它将被转向下方；如果它是向下移动进入的，它将被转向右方。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[0,1,0],[0,0,1],[1,0,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">编号</th>
			<th align="left" style="border: 1px solid black;">完整路径</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (0, 1) [M] → (1, 1) → (1, 2) [M] → (2, 2)</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (0, 1) [M] → (1, 1) → (2, 1) → (2, 2)</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (1, 0) → (1, 1) → (1, 2) [M] → (2, 2)</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (1, 0) → (1, 1) → (2, 1) → (2, 2)</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">5</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (1, 0) → (2, 0) [M] → (2, 1) → (2, 2)</td>
		</tr>
	</tbody>
</table>

<ul data-end="606" data-start="521">
	<li data-end="606" data-start="521">
	<p data-end="606" data-start="523"><code>[M]</code> 表示机器人试图进入一个有镜子的格子但被反射了。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[0,0],[0,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">编号</th>
			<th align="left" style="border: 1px solid black;">完整路径</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (0, 1) → (1, 1)</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (1, 0) → (1, 1)</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = </span>[[0,1,1],[1,1,0]]</p>

<p><strong>输出：</strong> 1</p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">编号</th>
			<th align="left" style="border: 1px solid black;">完整路径</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="left" style="border: 1px solid black;">(0, 0) → (0, 1) [M] → (1, 1) [M] → (1, 2)</td>
		</tr>
	</tbody>
</table>
<code>(0, 0) → (1, 0) [M] → (1, 1) [M] → (2, 1)</code> 超出边界，因此是无效路径。</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li data-end="41" data-start="21"><code data-end="39" data-start="21">m == grid.length</code></li>
	<li data-end="67" data-start="44"><code data-end="65" data-start="44">n == grid[i].length</code></li>
	<li data-end="91" data-start="70"><code data-end="89" data-start="70">2 &lt;= m, n &lt;= 500</code></li>
	<li data-end="129" data-start="94"><code>grid[i][j]</code> 的值为 <code>0</code> 或 <code>1</code>。</li>
	<li data-end="169" data-start="132"><code data-end="167" data-start="132">grid[0][0] == grid[m - 1][n - 1] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 没有镜子时，机器人从左上角出发，每次向右或向下走到右下角，方案数可以沿格子累加。边长达到 $500$，逐条枚举路径会随步数指数增长，给定约束下不可行。
>
> 镜子会改变离开方向：向右进入则改向下，向下进入则改向右，连续的镜子要立即再次反射，反射越界的路径无效。只记录到达某一格的方案数无法区分下一次应当向哪边走。
>
> 机器人始终不向左、不向上，格子之间没有回路。我们为每个格子保存向右离开与向下离开的方案数，后继格子就可以直接接上。空格处两个方向都等于左方与上方入流之和，镜子处则把这两股入流对调。
>
> 于是按行从左到右填写一张 $m \times n$ 的表。左邻的向右分量与上方格子的向下分量均已求得。起点没有前驱，单独记入 $1$ 条方案。终点保证为空格，其中任一分量即为答案。

我们定义 $f[i][j][0]$ 为从格子 $(i, j)$ 向右离开的方案数， $f[i][j][1]$ 为向下离开的方案数。计算过程中对 $10^9+7$ 取模。

记 $r$ 为从左方进入 $(i, j)$ 的方案数， $d$ 为从上方进入的方案数。 $j > 0$ 时 $r = f[i][j - 1][0]$，否则 $r = 0$。 $i > 0$ 时 $d = f[i - 1][j][1]$。起点 $(0, 0)$ 没有前驱，令 $d = 1$；第一行的其余格子没有上方邻居，故 $d = 0$。

格子为空时，到达该格的每条路径都可以继续向右或向下，两个离开方向的方案数都是 $r + d$：

$$
f[i][j][0] = f[i][j][1] = (r + d) \bmod (10^9+7).
$$

格子为镜子时，从上方进入的路径被反射向右，从左方进入的路径被反射向下，路径并不停留在镜子上：

$$
f[i][j][0] = d, \quad f[i][j][1] = r.
$$

反射若跨出边界，该方向没有后继格子读取，方案被丢弃。题目保证 $\textit{grid}[0][0] = \textit{grid}[m - 1][n - 1] = 0$，终点两个分量都等于到达终点的方案数，返回 $f[m - 1][n - 1][0]$。

按行递增、行内从左到右计算。每个格子只依赖左方和上方，这两个位置都已经填好。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Without mirrors, paths from the top-left to the bottom-right that only step right or down can be counted cell by cell. Sides reach $500$, so listing every path grows exponentially and does not fit.
>
> A mirror bends the direction. Entering to the right turns the robot downward, entering downward turns it right, a chain of mirrors bends again at once, and a step that leaves the board is not counted. An arrival count alone no longer says which way the next step must go.
>
> The robot never moves left or up, so the cells have no cycles. Each cell only needs the number of ways that leave it to the right and the number that leave it downward. On an empty cell both equal the sum of the left and upper inflows; on a mirror the two inflows are swapped.
>
> Fill an $m \times n$ table from left to right, row by row. The rightward component of the left neighbor and the downward component of the cell above are already known. The origin has no predecessor, so it is seeded with $1$ way. The destination is an empty cell, and either component there is the answer.

We define $f[i][j][0]$ as the number of ways to leave cell $(i, j)$ to the right, and $f[i][j][1]$ as the number of ways to leave downward. Every value is taken modulo $10^9+7$.

Let $r$ be the number of ways to enter $(i, j)$ from the left, and $d$ the number of ways to enter from above. If $j > 0$, then $r = f[i][j - 1][0]$; otherwise $r = 0$. If $i > 0$, then $d = f[i - 1][j][1]$. The origin has no predecessor, so set $d = 1$ there. Every other cell in the first row has no cell above, so $d = 0$.

On an empty cell, every path that arrives may continue either right or down, so both outgoing counts equal $r + d$:

$$
f[i][j][0] = f[i][j][1] = (r + d) \bmod (10^9+7).
$$

On a mirror, a path that enters from above is reflected to the right, and a path that enters from the left is reflected downward. The path does not stop on the mirror:

$$
f[i][j][0] = d, \quad f[i][j][1] = r.
$$

A reflection that crosses the border has no successor and is dropped. The problem guarantees $\textit{grid}[0][0] = \textit{grid}[m - 1][n - 1] = 0$, so both components at the destination equal the number of ways to arrive. Return $f[m - 1][n - 1][0]$.

Compute cells in increasing row order, and from left to right inside a row. Each cell depends only on the left neighbor and the cell above, both of which are already filled.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["状态 f[i][j][0/1] 存向右与向下离开方案数"]
    A --> B["汇总左格右出与上格下出的入流计数"]
    B --> C{"当前格 grid[i][j] 是镜子?"}
    C -->|"是"| D["反射对调: 右出=上入流, 下出=左入流"]
    C -->|"否"| E["空位直行: 右出=下出=两入流之和"]
    D --> F["对 10^9 + 7 取模并继续下一格"]
    E --> F
    F --> Z(["返回右下角离开方案总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3665 Twisted Mirror Path Count.js](./3665%20Twisted%20Mirror%20Path%20Count.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/twisted-mirror-path-count/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function uniquePaths(grid) {
    const mod = 1e9 + 7;
    const m = grid.length;
    const n = grid[0].length;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>[
                0,
                0
            ]));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            let r = j > 0 ? f[i][j - 1][0] : 0;
            let d = i > 0 ? f[i - 1][j][1] : 0;
            if (i === 0 && j === 0) {
                d = 1;
            }
            if (grid[i][j] === 1) {
                f[i][j] = [
                    d,
                    r
                ];
            } else {
                const s = (r + d) % mod;
                f[i][j] = [
                    s,
                    s
                ];
            }
        }
    }
    return f[m - 1][n - 1][0];
}
```

### Go

> 源码：[3665 Twisted Mirror Path Count.go](./3665%20Twisted%20Mirror%20Path%20Count.go)

```go
// @desc see:https://leetcode.com/problems/twisted-mirror-path-count/description/

func uniquePaths(grid [][]int) int {
	const mod = int(1e9 + 7)
	m, n := len(grid), len(grid[0])
	f := make([][][2]int, m)
	for i := range f {
		f[i] = make([][2]int, n)
	}
	for i, row := range grid {
		for j, x := range row {
			r, d := 0, 0
			if j > 0 {
				r = f[i][j-1][0]
			}
			if i > 0 {
				d = f[i-1][j][1]
			}
			if i == 0 && j == 0 {
				d = 1
			}
			if x == 1 {
				f[i][j] = [2]int{d, r}
			} else {
				s := (r + d) % mod
				f[i][j] = [2]int{s, s}
			}
		}
	}
	return f[m-1][n-1][0]
}
```

### Rust

> 源码：[3665 Twisted Mirror Path Count.rs](./3665%20Twisted%20Mirror%20Path%20Count.rs)

```rust
// @desc see:https://leetcode.com/problems/twisted-mirror-path-count/description/

impl Solution {
    pub fn unique_paths(grid: Vec<Vec<i32>>) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let m = grid.len();
        let n = grid[0].len();
        let mut f = vec![vec![(0i32, 0i32); n]; m];
        for i in 0..m {
            for j in 0..n {
                let r = if j > 0 { f[i][j - 1].0 } else { 0 };
                let mut d = if i > 0 { f[i - 1][j].1 } else { 0 };
                if i == 0 && j == 0 {
                    d = 1;
                }
                f[i][j] = if grid[i][j] == 1 {
                    (d, r)
                } else {
                    let s = (r + d) % MOD;
                    (s, s)
                };
            }
        }
        f[m - 1][n - 1].0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3665](https://leetcode.cn/problems/twisted-mirror-path-count/description/) · [LeetCode #3665](https://leetcode.com/problems/twisted-mirror-path-count/description/)。
