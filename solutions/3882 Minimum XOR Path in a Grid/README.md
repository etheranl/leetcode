# [3882. 网格图中最小异或路径 (Minimum XOR Path in a Grid)](https://leetcode.cn/problems/minimum-xor-path-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-xor-path-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/) | 源码：[JavaScript](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.js) · [Go](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.go) · [Rust](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个大小为 <code>m * n</code> 的二维整数数组 <code>grid</code>。</p>

<p>你从 <strong>左上角</strong> 的单元格 <code>(0, 0)</code> 出发，想要到达 <strong>右下角</strong> 的单元格 <code>(m - 1, n - 1)</code>。</p>

<p>在每一步中，你 <strong>可以</strong> <strong>向右或向下</strong> 移动。</p>

<p>路径的 <strong>代价</strong> 定义为该路径上所有单元格（<strong>包括</strong> 起点和终点）的值的 <strong>按位异或</strong>。</p>

<p>返回从 <code>(0, 0)</code> 到 <code>(m - 1, n - 1)</code> 的所有有效路径中 <strong>最小</strong> 的可能异或值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2],[3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>有两条有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (1, 1)</code>，异或值为：<code>1 XOR 2 XOR 4 = 7</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1)</code>，异或值为：<code>1 XOR 3 XOR 4 = 6</code></li>
</ul>

<p>所有有效路径中的最小异或值为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[6,7],[5,8]]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>有两条有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (1, 1)</code>，异或值为：<code>6 XOR 7 XOR 8 = 9</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1)</code>，异或值为：<code>6 XOR 5 XOR 8 = 11</code></li>
</ul>

<p>所有有效路径中的最小异或值为 9。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[2,7,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>只有一条有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (0, 2)</code>，异或值为：<code>2 XOR 7 XOR 5 = 0</code></li>
</ul>

<p>这条路径的异或值为 0，这是可能达到的最小值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 1000</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 1000</code></li>
	<li><code>m * n &lt;= 1000</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1023​</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只能向右或向下走，求整条路径异或的最小值。格子数 $mn \le 1000$，格值小于 $2^{10}$，路径条数仍随行列组合指数增长，逐条枚举不可行。
>
> 异或不具备比较意义下的最优子结构。前缀异或更小，再接上后面的格子，总异或仍可能更大，每一种已经出现的异或都要保留。
>
> 到达某一格之后，后续选择只取决于当前异或。状态取 $(i,j,k)$，表示走到 $(i,j)$ 且路径异或为 $k$ 是否可达。 $k < 1024$，状态量约 $10^6$。
>
> 转移只有右、下两个方向，按行优先扫描时上方和左方已经算完。用布尔数组 $f[i][j][k]$ 记录可达性，当前格值为 $x$ 时从异或 $k \oplus x$ 接过来；右下角从小到大第一个为真的 $k$ 就是答案。

定义 $f[i][j][k]$ 表示能否从 $(0,0)$ 走到 $(i,j)$，且路径上全部格子值的按位异或等于 $k$。

设网格最大值为 $M$。路径异或落在 $[0,mx)$ 内，其中 $mx=2^{b}$， $b$ 为 $M$ 的二进制位数； $M=0$ 时 $b=0$， $mx=1$。格值不超过 $1023$，故 $mx\le 1024$。

起点的路径只含自身，因此 $f[0][0][\textit{grid}[0][0]]=\textit{true}$。

按先行后列的顺序处理格子 $(i,j)$，记其值为 $x$。若它不是起点，则枚举 $k\in[0,mx)$。由 $(k\oplus x)\oplus x=k$ 可知，进入该格前的异或是 $k\oplus x$：

- 当 $i>0$ 且 $f[i-1][j][k\oplus x]$ 为真时，可以从上方进入，令 $f[i][j][k]=\textit{true}$；
- 当 $j>0$ 且 $f[i][j-1][k\oplus x]$ 为真时，可以从左方进入，令 $f[i][j][k]=\textit{true}$。

只允许向右或向下，扫描到 $(i,j)$ 时上方与左方都已完成。最后取 $f[m-1][n-1]$ 中最小的为真的 $k$。从左上角到右下角至少有一条路径，这个 $k$ 一定存在。

时间复杂度 $O(mn mx)$，空间复杂度 $O(mn mx)$。其中 $m$、 $n$ 为网格的行数与列数， $mx\le 1024$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Moves are only right or down, and the goal is the minimum XOR of a whole path. There are at most $1000$ cells and values are below $2^{10}$, but the number of paths still grows exponentially with the row and column counts, so enumerating paths does not fit.
>
> XOR has no optimal substructure under numeric comparison. A smaller prefix XOR can become larger after later cells are appended, so every XOR that has already occurred must be kept.
>
> After a cell is reached, later choices depend only on the current XOR. A state $(i,j,k)$ records whether cell $(i,j)$ is reachable with path XOR $k$. Since $k < 1024$, there are about $10^6$ states.
>
> Transitions go only right or down, so a row-major scan finds the upper and left cells already finished. A boolean array $f[i][j][k]$ stores reachability; a cell of value $x$ is entered from XOR $k \oplus x$. The smallest $k$ that is true at the lower-right cell is the answer.

Define $f[i][j][k]$ as whether cell $(i, j)$ is reachable from $(0, 0)$ with the bitwise XOR of every cell on the path equal to $k$.

Let $M$ be the maximum value in the grid. Every path XOR lies in $[0, mx)$, where $mx = 2^{b}$ and $b$ is the bit length of $M$. When $M = 0$, $b = 0$ and $mx = 1$. Cell values are at most $1023$, so $mx \le 1024$.

The path at the start contains only that cell, so $f[0][0][\textit{grid}[0][0]] = \textit{true}$.

Cells are processed in row-major order. For cell $(i, j)$ with value $x$, if it is not the start, every $k \in [0, mx)$ is considered. Because $(k \oplus x) \oplus x = k$, the XOR before entering the cell is $k \oplus x$:

- If $i > 0$ and $f[i - 1][j][k \oplus x]$ is true, the cell can be entered from above, and $f[i][j][k] = \textit{true}$.
- If $j > 0$ and $f[i][j - 1][k \oplus x]$ is true, the cell can be entered from the left, and $f[i][j][k] = \textit{true}$.

Moves are only right or down, so the upper and left cells are already finished when $(i, j)$ is scanned. The answer is the smallest $k$ for which $f[m - 1][n - 1][k]$ is true. At least one path from the upper-left cell to the lower-right cell exists, so this $k$ is guaranteed.

The time complexity is $O(mn mx)$, and the space complexity is $O(mn mx)$, where $m$ and $n$ are the number of rows and columns, and $mx \le 1024$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["求大于网格最大值的最小 2 的幂 mx，建布尔 DP f[i][j][k]"]
    A --> B["初始化起点 f[0][0][grid[0][0]] = true"]
    B --> C["按行优先遍历格子 (i, j)"]
    C --> D["从上方与左方可达异或状态 k 转移至 k ^ grid[i][j]"]
    D --> C
    C -->|"扫描至终点"| Z(["返回使 f[m-1][n-1][k] 为真的最小 k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3882 Minimum XOR Path in a Grid.js](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minCost(grid) {
    const m = grid.length, n = grid[0].length;
    let mx = 0;
    for (const row of grid){
        for (const x of row){
            mx = Math.max(mx, x);
        }
    }
    mx = 1 << 32 - Math.clz32(mx);
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>new Array(mx).fill(false)));
    f[0][0][grid[0][0]] = true;
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x = grid[i][j];
            if (i > 0 || j > 0) {
                for(let k = 0; k < mx; k++){
                    if (i > 0 && f[i - 1][j][k ^ x]) {
                        f[i][j][k] = true;
                    }
                    if (j > 0 && f[i][j - 1][k ^ x]) {
                        f[i][j][k] = true;
                    }
                }
            }
        }
    }
    for(let k = 0;; k++){
        if (f[m - 1][n - 1][k]) {
            return k;
        }
    }
}
```

### Go

> 源码：[3882 Minimum XOR Path in a Grid.go](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/

func minCost(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	mx := 0
	for _, row := range grid {
		for _, x := range row {
			if x > mx {
				mx = x
			}
		}
	}
	mx = 1 << bits.Len(uint(mx))
	f := make([][][]bool, m)
	for i := range f {
		f[i] = make([][]bool, n)
		for j := range f[i] {
			f[i][j] = make([]bool, mx)
		}
	}
	f[0][0][grid[0][0]] = true
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			x := grid[i][j]
			if i > 0 || j > 0 {
				for k := 0; k < mx; k++ {
					if i > 0 && f[i-1][j][k^x] {
						f[i][j][k] = true
					}
					if j > 0 && f[i][j-1][k^x] {
						f[i][j][k] = true
					}
				}
			}
		}
	}
	for k := 0; ; k++ {
		if f[m-1][n-1][k] {
			return k
		}
	}
}
```

### Rust

> 源码：[3882 Minimum XOR Path in a Grid.rs](./3882%20Minimum%20XOR%20Path%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mx_val = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap_or(0) as u32;
        let mx = 1usize << (32 - mx_val.leading_zeros());
        let mut prev = vec![vec![false; mx]; n];

        for i in 0..m {
            let mut curr = vec![vec![false; mx]; n];
            for j in 0..n {
                let x = grid[i][j] as usize;
                if i == 0 && j == 0 {
                    curr[0][x] = true;
                } else {
                    for k in 0..mx {
                        if (i > 0 && prev[j][k ^ x]) || (j > 0 && curr[j - 1][k ^ x]) {
                            curr[j][k] = true;
                        }
                    }
                }
            }
            prev = curr;
        }

        prev[n - 1].iter().position(|&v| v).unwrap() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3882](https://leetcode.cn/problems/minimum-xor-path-in-a-grid/description/) · [LeetCode #3882](https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/)。
