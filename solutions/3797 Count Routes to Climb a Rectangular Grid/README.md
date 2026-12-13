# [3797. 统计在矩形格子里移动的路径数目 (Count Routes to Climb a Rectangular Grid)](https://leetcode.cn/problems/count-routes-to-climb-a-rectangular-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-routes-to-climb-a-rectangular-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/) | 源码：[JavaScript](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.js) · [Go](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.go) · [Rust](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.rs)

## 题目描述

<p>给你一个大小为 <code>n</code> 的字符串数组 <code>grid</code>，其中每个字符串 <code>grid[i]</code> 的长度为 <code>m</code>。字符 <code>grid[i][j]</code> 是以下符号之一：</p>

<ul>
	<li><code>'.'</code>：该单元格可用。</li>
	<li><code>'#'</code>：该单元格被阻塞。</li>
</ul>

<p>你想计算攀爬 <code>grid</code> 的不同路径数量。每条路径必须从最后一行（第 <code>n - 1</code> 行）的任何一个格子开始，并在第一行（第 0 行）结束。</p>

<p>但是，路径受到以下限制：</p>

<ul>
	<li>你只能从一个可用单元格移动到 <strong>另一个</strong> 可用单元格。</li>
	<li>每次移动的 <strong>欧几里得距离至多</strong>&nbsp;为 <code>d</code>，其中 <code>d</code> 是给定的整数参数。两个单元格 <code>(r1, c1)</code> 和 <code>(r2, c2)</code> 之间的欧几里得距离为 <code>sqrt((r1 - r2)<sup>2</sup> + (c1 - c2)<sup>2</sup>)</code>。</li>
	<li>每次移动要么留在同一行，要么移动到正上方的一行（从第 <code>r</code> 行到第 <code>r - 1</code> 行）。</li>
	<li>你不能连续两次移动都留在同一行。如果你在一次移动中留在同一行（且该移动不是最后一次移动），你的下一次移动必须进入上一行。</li>
</ul>

<p>返回一个整数，表示此类路径的数量。由于答案可能很大，请将其对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余&nbsp;</strong>后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = ["..","#."], d = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>我们按顺序标记路径中访问的单元格，从 1 开始。两条路径分别是：</p>

<pre>
.2
#1 </pre>

<pre>
32
#1 </pre>

<p>我们可以从单元格 (1, 1) 移动到单元格 (0, 1)，因为欧几里得距离为 <code>sqrt((1 - 0)<sup>2</sup> + (1 - 1)<sup>2</sup>) = sqrt(1) &lt;= d</code>。</p>

<p>但是，我们不能从单元格 (1, 1) 移动到单元格 (0, 0)，因为欧几里得距离为 <code>sqrt((1 - 0)<sup>2</sup> + (1 - 0)<sup>2</sup>) = sqrt(2) &gt; d</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = ["..","#."], d = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>示例 1 中的两条路径也符合条件。另外两条路径是：</p>

<pre>
2.
#1 </pre>

<pre>
23
#1 </pre>

<p>注意，我们可以从 (1, 1) 移动到 (0, 0)，因为欧几里得距离 <code>sqrt(2) &lt;= d</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = ["#"], d = 750</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>我们无法选择任何单元格作为起始单元格。因此，不存在路径。</p>
</div>

<p><strong class="example">示例 4:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [".."], d = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>可能的路径为：</p>

<pre>
.1 </pre>

<pre>
1. </pre>

<pre>
12 </pre>

<pre>
21 </pre>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == grid.length &lt;= 750</code></li>
	<li><code>1 &lt;= m == grid[i].length &lt;= 750</code></li>
	<li><code>grid[i][j]</code> 为 <code>'.'</code> 或 <code>'#'</code>。</li>
	<li><code>1 &lt;= d &lt;= 750</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从最后一行爬到第一行，每步欧氏距离不超过 $d$ 且必须向上。网格不大时，对每个可用格预处理能一步到达的上方格子，再从底行向上 DP 累计方案数并对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Paths start on the last row and end on the first, each step has Euclidean length at most $d$ and must go upward. When the grid is modest we precompute the legal upward neighbors of every free cell, then DP from the bottom row, summing ways modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与步距上限 d"]) --> A["初始化底行合法格子方案数 dp 为 1"]
    A --> B["先计算同行水平间距 ≤ d 内的前缀和转移"]
    B --> C["向上一层推进，按欧氏距离计算横坐标可达范围"]
    C --> D["利用上一行前缀和 O(1) 累加可行方案并取模"]
    D --> E{"是否到达首行?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回首行所有合法格方案总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3797 Count Routes to Climb a Rectangular Grid.js](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/
 */

/**
 * @param {string[]} grid
 * @param {number} d
 * @return {number}
 */
var numberOfRoutes = function(grid, d) {
  const MOD = 1000000007;
  const n = grid.length;
  const m = grid[0].length;
  let dp = new Int32Array(m).fill(1);
  let tmp = new Int32Array(m);

  const update = (src, dist, row, dst) => {
    let curr = 0;
    const initEnd = Math.min(dist, m);
    for (let j = 0; j < initEnd; j++) {
      curr += src[j];
      if (curr >= MOD) curr -= MOD;
    }
    for (let j = 0; j < m; j++) {
      if (j - dist - 1 >= 0) {
        curr -= src[j - dist - 1];
        if (curr < 0) curr += MOD;
      }
      if (j + dist < m) {
        curr += src[j + dist];
        if (curr >= MOD) curr -= MOD;
      }
      dst[j] = row.charCodeAt(j) === 46 ? curr : 0;
    }
  };

  for (let i = n - 1; i >= 0; i--) {
    update(dp, i === n - 1 ? 0 : d - 1, grid[i], tmp);
    update(tmp, d, grid[i], dp);
  }
  let ans = 0;
  for (let j = 0; j < m; j++) {
    ans += dp[j];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
```

### Go

> 源码：[3797 Count Routes to Climb a Rectangular Grid.go](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/

//func numberOfRoutes1(grid []string, d int) int {
//	const mod = 1_000_000_007
//	m := len(grid[0])
//	f := make([]int, m+1)
//	g := make([]int, m+1)
//
//	for i, row := range grid {
//		s := make([]int, m+1)
//		for j, ch := range row {
//			if ch == '#' {
//				s[j+1] = s[j]
//			} else if i == 0 { // 第一行（起点）
//				s[j+1] = s[j] + 1 // 原地不动，算一种方案
//			} else {
//				s[j+1] = (s[j] + f[min(j+d, m)] - f[max(j-d+1, 0)] + g[min(j+d, m)] - g[max(j-d+1, 0)]) % mod
//			}
//		}
//		f = s
//
//		for j, ch := range row {
//			if ch == '#' {
//				g[j+1] = g[j]
//			} else {
//				g[j+1] = (g[j] + f[min(j+d+1, m)] - f[j+1] + f[j] - f[max(j-d, 0)]) % mod
//			}
//		}
//	}
//
//	return (f[m] + g[m] + mod*2) % mod // +mod*2 保证结果非负
//}
func numberOfRoutes1(grid []string, d int) int {
	const mod = 1_000_000_007
	m := len(grid[0])
	sum := make([]int, m+1)

	for i, row := range grid {
		// 从 i-1 行移动到 i 行的方案数
		f := make([]int, m)
		for j, ch := range row {
			if ch == '#' {
				continue
			}
			if i == 0 { // 第一行（起点）
				f[j] = 1 // DP 初始值
			} else {
				f[j] = sum[min(j+d, m)] - sum[max(j-d+1, 0)]
			}
		}

		// f 的前缀和
		sumF := make([]int, m+1)
		for j, v := range f {
			sumF[j+1] = (sumF[j] + v) % mod
		}

		// 从 i 行移动到 i 行的方案数
		g := make([]int, m)
		for j, ch := range row {
			if ch == '#' {
				continue
			}
			// 不能原地不动，减去 f[j]
			g[j] = sumF[min(j+d+1, m)] - sumF[max(j-d, 0)] - f[j]
		}

		// f[j] + g[j] 的前缀和
		for j, fj := range f {
			sum[j+1] = (sum[j] + fj + g[j]) % mod
		}
	}

	return (sum[m] + mod) % mod // +mod 保证结果非负
}

func numberOfRoutes(grid []string, d int) int {
	const mod = 1_000_000_007
	m := len(grid[0])
	sumF := make([]int, m+1)
	sum := make([]int, m+1)

	for i, row := range grid {
		// f 的前缀和
		for j, ch := range row {
			if ch == '#' {
				sumF[j+1] = sumF[j]
			} else if i == 0 { // 第一行（起点）
				sumF[j+1] = sumF[j] + 1 // DP 初始值
			} else {
				sumF[j+1] = (sumF[j] + sum[min(j+d, m)] - sum[max(j-d+1, 0)]) % mod
			}
		}

		// f[j] + g[j] 的前缀和
		for j, ch := range row {
			if ch == '#' {
				sum[j+1] = sum[j]
			} else {
				// -f[j] 和 +f[j] 抵消了
				sum[j+1] = (sum[j] + sumF[min(j+d+1, m)] - sumF[max(j-d, 0)]) % mod
			}
		}
	}

	return (sum[m] + mod) % mod // +mod 保证结果非负
}
```

### Rust

> 源码：[3797 Count Routes to Climb a Rectangular Grid.rs](./3797%20Count%20Routes%20to%20Climb%20a%20Rectangular%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/

impl Solution {
    pub fn number_of_routes(grid: Vec<String>, d: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = grid[0].len();
        let d = d as usize;
        let mut sum_f = vec![0i64; m + 1];
        let mut sum = vec![0i64; m + 1];

        for (i, row) in grid.iter().enumerate() {
            let bytes = row.as_bytes();
            for (j, &ch) in bytes.iter().enumerate() {
                if ch == b'#' {
                    sum_f[j + 1] = sum_f[j];
                } else if i == 0 {
                    sum_f[j + 1] = (sum_f[j] + 1) % MOD;
                } else {
                    let hi = (j + d).min(m);
                    let lo = (j + 1).saturating_sub(d);
                    sum_f[j + 1] = (sum_f[j] + sum[hi] - sum[lo]).rem_euclid(MOD);
                }
            }
            for (j, &ch) in bytes.iter().enumerate() {
                if ch == b'#' {
                    sum[j + 1] = sum[j];
                } else {
                    let hi = (j + d + 1).min(m);
                    let lo = j.saturating_sub(d);
                    sum[j + 1] = (sum[j] + sum_f[hi] - sum_f[lo]).rem_euclid(MOD);
                }
            }
        }

        sum[m].rem_euclid(MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3797](https://leetcode.cn/problems/count-routes-to-climb-a-rectangular-grid/description/) · [LeetCode #3797](https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/)。
