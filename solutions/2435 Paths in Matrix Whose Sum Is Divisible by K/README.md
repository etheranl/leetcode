# [2435. 矩阵中和能被 K 整除的路径 (Paths in Matrix Whose Sum Is Divisible by K)](https://leetcode.cn/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/) | 源码：[JavaScript](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.js) · [Go](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.go) · [Rust](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的&nbsp;<code>m x n</code>&nbsp;整数矩阵&nbsp;<code>grid</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。你从起点&nbsp;<code>(0, 0)</code>&nbsp;出发，每一步只能往 <strong>下</strong>&nbsp;或者往 <strong>右</strong>&nbsp;，你想要到达终点&nbsp;<code>(m - 1, n - 1)</code>&nbsp;。</p>

<p>请你返回路径和能被 <code>k</code>&nbsp;整除的路径数目，由于答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/image-20220813183124-1.png" style="width: 437px; height: 200px;"></p>

<pre><b>输入：</b>grid = [[5,2,4],[3,0,5],[0,7,2]], k = 3
<b>输出：</b>2
<b>解释：</b>有两条路径满足路径上元素的和能被 k 整除。
第一条路径为上图中用红色标注的路径，和为 5 + 2 + 4 + 5 + 2 = 18 ，能被 3 整除。
第二条路径为上图中用蓝色标注的路径，和为 5 + 3 + 0 + 5 + 2 = 15 ，能被 3 整除。
</pre>

<p><strong>示例 2：</strong></p>
<img src="./images/image-20220817112930-3.png" style="height: 85px; width: 132px;">
<pre><b>输入：</b>grid = [[0,0]], k = 5
<b>输出：</b>1
<b>解释：</b>红色标注的路径和为 0 + 0 = 0 ，能被 5 整除。
</pre>

<p><strong>示例 3：</strong></p>
<img src="./images/image-20220812224605-3.png" style="width: 257px; height: 200px;">
<pre><b>输入：</b>grid = [[7,3,4,9],[2,3,6,2],[2,3,7,0]], k = 1
<b>输出：</b>10
<b>解释：</b>每个数字都能被 1 整除，所以每一条路径的和都能被 k 整除。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只能向右或向下，路径数与格子乘积同阶， $m n \le 5\times 10^4$、 $k \le 50$。需要的是路径和模 $k$ 为 $0$ 的条数，故把余数纳入状态。
>
> 令 $f[i][j][r]$ 为走到 $(i,j)$ 且和模 $K$ 为 $r$ 的方案，由上方或左方余数 $r-\textit{grid}[i][j]$ 转移。起点单独置 $1$。

我们记题目中的 $k$ 为 $K$，矩阵 $\textit{grid}$ 的行数和列数分别为 $m$ 和 $n$。

定义 $f[i][j][k]$ 表示从起点 $(0, 0)$ 出发，到达位置 $(i, j)$，且路径上元素和对 $K$ 取模等于 $k$ 的路径数目。初始时， $f[0][0][\textit{grid}[0][0] \bmod K] = 1$。 最终答案即为 $f[m - 1][n - 1][0]$。

我们可以得到状态转移方程：

$$
f[i][j][k] = f[i - 1][j][(k - \textit{grid}[i][j])\bmod K] + f[i][j - 1][(k - \textit{grid}[i][j])\bmod K]
$$

为了避免负数取模的问题，我们可以将上式中的 $(k - \textit{grid}[i][j])\bmod K$ 替换为 $((k - \textit{grid}[i][j] \bmod K) + K) \bmod K$。

答案即为 $f[m - 1][n - 1][0]$。

时间复杂度 $O(mn \times K)$，空间复杂度 $O(mn \times K)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{grid}$ 的行数和列数，而 $K$ 是题目中的整数 $k$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Moves are only right or down. The grid has $mn\le 5\times 10^4$ and $k\le 50$. We need the number of paths whose sum is $0$ modulo $k$, so the remainder is part of the state.
>
> Let $f[i][j][r]$ be ways to reach $(i,j)$ with sum $r\bmod K$, coming from the cell above or to the left with remainder $r-\textit{grid}[i][j]$. Seed the start with $1$.

We denote the $k$ in the problem as $K$, and let $m$ and $n$ be the number of rows and columns of the matrix $\textit{grid}$, respectively.

Define $f[i][j][k]$ as the number of paths starting from $(0, 0)$, reaching position $(i, j)$, where the sum of elements along the path modulo $K$ equals $k$. Initially, $f[0][0][\textit{grid}[0][0] \bmod K] = 1$. The final answer is $f[m - 1][n - 1][0]$.

We can derive the state transition equation:

$$
f[i][j][k] = f[i - 1][j][(k - \textit{grid}[i][j])\bmod K] + f[i][j - 1][(k - \textit{grid}[i][j])\bmod K]
$$

To avoid issues with negative modulo operations, we can replace $(k - \textit{grid}[i][j])\bmod K$ in the above equation with $((k - \textit{grid}[i][j] \bmod K) + K) \bmod K$.

The answer is $f[m - 1][n - 1][0]$.

The time complexity is $O(mn \times K)$, and the space complexity is $O(mn \times K)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{grid}$, respectively, and $K$ is the integer $k$ from the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 矩阵 grid 与模数 K"]) --> A["初始化 DP 表 f[m][n][K]，置起点 f[0][0][grid[0][0] % K] = 1"]
    A --> B["枚举坐标 (i, j) 与目标余数 r ∈ [0, K - 1]"]
    B --> C["计算前驱余数 prev = (r - grid[i][j] % K + K) % K"]
    C --> D{"上方 (i - 1, j) 或左方 (i, j - 1) 存在?"}
    D -->|"是"| E["将 f[i-1][j][prev] 与 f[i][j-1][prev] 累加至 f[i][j][r] 取模"]
    D -->|"否"| F["跳过越界前驱"]
    E --> Z(["返回终点余数为 0 的路径数 f[m-1][n-1][0]"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2435 Paths in Matrix Whose Sum Is Divisible by K.js](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function numberOfPaths(grid, K) {
    const mod = 1e9 + 7;
    const m = grid.length;
    const n = grid[0].length;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array(K).fill(0)));
    f[0][0][grid[0][0] % K] = 1;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            for(let k = 0; k < K; ++k){
                const k0 = (k - grid[i][j] % K + K) % K;
                if (i > 0) {
                    f[i][j][k] = (f[i][j][k] + f[i - 1][j][k0]) % mod;
                }
                if (j > 0) {
                    f[i][j][k] = (f[i][j][k] + f[i][j - 1][k0]) % mod;
                }
            }
        }
    }
    return f[m - 1][n - 1][0];
}
```

### Go

> 源码：[2435 Paths in Matrix Whose Sum Is Divisible by K.go](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/

func numberOfPaths(grid [][]int, K int) int {
	const mod = 1e9 + 7
	m, n := len(grid), len(grid[0])
	f := make([][][]int, m)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, K)
		}
	}
	f[0][0][grid[0][0]%K] = 1
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			for k := 0; k < K; k++ {
				k0 := ((k - grid[i][j]%K) + K) % K
				if i > 0 {
					f[i][j][k] = (f[i][j][k] + f[i-1][j][k0]) % mod
				}
				if j > 0 {
					f[i][j][k] = (f[i][j][k] + f[i][j-1][k0]) % mod
				}
			}
		}
	}
	return f[m-1][n-1][0]
}
```

### Rust

> 源码：[2435 Paths in Matrix Whose Sum Is Divisible by K.rs](./2435%20Paths%20in%20Matrix%20Whose%20Sum%20Is%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/

impl Solution {
    pub fn number_of_paths(grid: Vec<Vec<i32>>, K: i32) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let m = grid.len();
        let n = grid[0].len();
        let K = K as usize;
        let mut f = vec![vec![vec![0; K]; n]; m];
        f[0][0][grid[0][0] as usize % K] = 1;
        for i in 0..m {
            for j in 0..n {
                for k in 0..K {
                    let k0 = ((k + K - grid[i][j] as usize % K) % K) as usize;
                    if i > 0 {
                        f[i][j][k] = (f[i][j][k] + f[i - 1][j][k0]) % MOD;
                    }
                    if j > 0 {
                        f[i][j][k] = (f[i][j][k] + f[i][j - 1][k0]) % MOD;
                    }
                }
            }
        }
        f[m - 1][n - 1][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2435](https://leetcode.cn/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/) · [LeetCode #2435](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/description/)。
