# [3276. 选择矩阵中单元格的最大得分 (Select Cells in Grid With Maximum Score)](https://leetcode.cn/problems/select-cells-in-grid-with-maximum-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/select-cells-in-grid-with-maximum-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/) | 源码：[JavaScript](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.js) · [Go](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.go) · [Rust](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.rs)

## 题目描述

<p>给你一个由正整数构成的二维矩阵 <code>grid</code>。</p>

<p>你需要从矩阵中选择<strong> 一个或多个 </strong>单元格，选中的单元格应满足以下条件：</p>

<ul>
	<li>所选单元格中的任意两个单元格都不会处于矩阵的 <strong>同一行</strong>。</li>
	<li>所选单元格的值 <strong>互不相同</strong>。</li>
</ul>

<p>你的得分为所选单元格值的<strong>总和</strong>。</p>

<p>返回你能获得的<strong> 最大 </strong>得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2,3],[4,3,2],[1,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/grid1drawio.png" /></p>

<p>选择上图中用彩色标记的单元格，对应的值分别为 1、3 和 4 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[8,7,6],[8,3,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/grid8_8drawio.png" style="width: 170px; height: 114px;" /></p>

<p>选择上图中用彩色标记的单元格，对应的值分别为 7 和 8 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length, grid[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 每行至多选一个、所选值互不相同，求最大和。行列至多 $10$，值 $\le 100$，按行枚举会与「值是否用过」纠缠。改按数值从大到小考虑是否选用，行集合用位压。
>
> $f[i][S]$ 为考虑到值 $i$、已选行集合 $S$ 的最大分。不选 $i$ 则继承 $f[i-1][S]$；选则枚举 $i$ 所在的行 $k\in S$。值到行的映射预处理成集合。

我们定义 $f[i][j]$ 表示在 $[1,..i]$ 的数中进行选择，且选择的数对应的行的状态为 $j$ 时的最大得分。初始时 $f[i][j] = 0$，答案为 $f[mx][2^m - 1]$。其中 $mx$ 表示矩阵中的最大值，而 $m$ 表示矩阵的行数。

我们首先对矩阵进行预处理，使用一个哈希表 $g$ 记录每个数对应的行的集合。然后我们可以使用状态压缩动态规划的方法求解答案。

对于状态 $f[i][j]$，我们可以不选择 $i$ 这个数，此时 $f[i][j] = f[i-1][j]$；也可以选择 $i$ 这个数，此时我们需要枚举 $i$ 对应的行的集合 $g[i]$ 中的每一个行 $k$，如果 $j$ 的第 $k$ 位为 $1$，则说明我们可以选择 $i$ 这个数，此时 $f[i][j] = \max(f[i][j], f[i-1][j \oplus 2^k] + i)$。

最后我们返回 $f[mx][2^m - 1]$ 即可。

时间复杂度 $O(m 2^m mx)$，空间复杂度 $O(mx 2^m)$。其中 $m$ 为矩阵的行数，而 $mx$ 为矩阵中的最大值。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming

> **Thinking**
>
> Pick at most one cell per row with distinct values, maximizing the sum. At most $10$ rows and values $\le 100$; choosing by row entangles “which values remain”. Decide values from large to small and bit-mask the used rows.
>
> $f[i][S]$ is the best score using values $\le i$ and row set $S$. Skip $i$ to copy $f[i-1][S]$; take $i$ from a row $k\in S$ that contains it. A map from value to rows is built first.

We define $f[i][j]$ to represent the maximum score when selecting numbers from $[1,..i]$ and the state of the rows corresponding to the selected numbers is $j$. Initially, $f[i][j] = 0$, and the answer is $f[mx][2^m - 1]$, where $mx$ represents the maximum value in the matrix, and $m$ represents the number of rows in the matrix.

First, we preprocess the matrix using a hash table $g$ to record the set of rows corresponding to each number. Then, we can use state compression dynamic programming to solve the problem.

For the state $f[i][j]$, we can choose not to select the number $i$, in which case $f[i][j] = f[i-1][j]$. Alternatively, we can choose the number $i$. In this case, we need to enumerate each row $k$ in the set $g[i]$ corresponding to the number $i$. If the $k$-th bit of $j$ is $1$, it means we can select the number $i$. Thus, $f[i][j] = \max(f[i][j], f[i-1][j \oplus 2^k] + i)$.

Finally, we return $f[mx][2^m - 1]$.

The time complexity is $O(m 2^m mx)$, and the space complexity is $O(mx 2^m)$, where $m$ is the number of rows in the matrix, and $mx$ is the maximum value in the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 grid"]) --> A["预处理每个数值 x 出现的行集合 g[x]"]
    A --> B["f[i][S] 表示选 1..i 的数覆盖行集 S 的最大分"]
    B --> C["从 1 到最大值 mx 遍历数值 i，枚举掩码 S"]
    C --> D["状态转移：不选 i 继承 f[i-1][S]，选则枚举 i 所在行 k ∈ S"]
    D --> E{"遍历完所有数值?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 f[mx][全行状态] 中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3276 Select Cells in Grid With Maximum Score.js](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxScore(grid) {
    const m = grid.length;
    let mx = 0;
    const g = Array.from({
        length: 101
    }, ()=>Array(m + 1).fill(false));
    for(let i = 0; i < m; ++i){
        for (const x of grid[i]){
            g[x][i] = true;
            mx = Math.max(mx, x);
        }
    }
    const f = Array.from({
        length: mx + 1
    }, ()=>Array(1 << m).fill(0));
    for(let i = 1; i <= mx; ++i){
        for(let j = 0; j < 1 << m; ++j){
            f[i][j] = f[i - 1][j];
            for(let k = 0; k < m; ++k){
                if (g[i][k] && (j >> k & 1) === 1) {
                    f[i][j] = Math.max(f[i][j], f[i - 1][j ^ 1 << k] + i);
                }
            }
        }
    }
    return f[mx][(1 << m) - 1];
}
```

### Go

> 源码：[3276 Select Cells in Grid With Maximum Score.go](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.go)

```go
// @desc see:https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/

func maxScore(grid [][]int) int {
	m := len(grid)
	mx := 0
	g := [101][11]bool{}
	for i, row := range grid {
		for _, x := range row {
			g[x][i] = true
			mx = max(mx, x)
		}
	}
	f := make([][]int, mx+1)
	for i := range f {
		f[i] = make([]int, 1<<m)
	}
	for i := 1; i <= mx; i++ {
		for j := 0; j < 1<<m; j++ {
			f[i][j] = f[i-1][j]
			for k := 0; k < m; k++ {
				if g[i][k] && (j>>k&1) == 1 {
					f[i][j] = max(f[i][j], f[i-1][j^1<<k]+i)
				}
			}
		}
	}
	return f[mx][1<<m-1]
}
```

### Rust

> 源码：[3276 Select Cells in Grid With Maximum Score.rs](./3276%20Select%20Cells%20in%20Grid%20With%20Maximum%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/

impl Solution {
    pub fn max_score(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let mut mx = 0usize;
        let mut has = [[false; 11]; 101];
        for (i, row) in grid.iter().enumerate() {
            for &x in row {
                let v = x as usize;
                has[v][i] = true;
                mx = mx.max(v);
            }
        }

        let full = 1usize << m;
        let mut f = vec![vec![0i32; full]; mx + 1];
        for i in 1..=mx {
            for j in 0..full {
                let mut best = f[i - 1][j];
                for k in 0..m {
                    if has[i][k] && ((j >> k) & 1) == 1 {
                        best = best.max(f[i - 1][j ^ (1 << k)] + i as i32);
                    }
                }
                f[i][j] = best;
            }
        }
        f[mx][full - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3276](https://leetcode.cn/problems/select-cells-in-grid-with-maximum-score/description/) · [LeetCode #3276](https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/)。
