# [1289. 下降路径最小和 II (Minimum Falling Path Sum II)](https://leetcode.cn/problems/minimum-falling-path-sum-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-falling-path-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-falling-path-sum-ii/description/) | 源码：[JavaScript](./1289%20Minimum%20Falling%20Path%20Sum%20II.js) · [Go](./1289%20Minimum%20Falling%20Path%20Sum%20II.go) · [Rust](./1289%20Minimum%20Falling%20Path%20Sum%20II.rs)

## 题目描述

<p>给你一个&nbsp;<code>n x n</code> 整数矩阵&nbsp;<code>grid</code>&nbsp;，请你返回 <strong>非零偏移下降路径</strong> 数字和的最小值。</p>

<p><strong>非零偏移下降路径</strong> 定义为：从&nbsp;<code>grid</code> 数组中的每一行选择一个数字，且按顺序选出来的数字中，相邻数字不在原数组的同一列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/falling-grid.jpg" style="width: 244px; height: 245px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>13
<strong>解释：</strong>
所有非零偏移下降路径包括：
[1,5,9], [1,5,7], [1,6,7], [1,6,8],
[2,4,8], [2,4,9], [2,6,7], [2,6,8],
[3,4,8], [3,4,9], [3,5,7], [3,5,9]
下降路径中数字和最小的是&nbsp;[1,5,7] ，所以答案是&nbsp;13 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[7]]
<strong>输出：</strong>7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>-99 &lt;= grid[i][j] &lt;= 99</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（滚动数组）

> **思考**
>
> 下降路径相邻行不能同列。 $n \le 200$，朴素 $O(n^3)$ 可过。第 $i$ 行选列 $j$ 的最优值是上一行除 $j$ 外的最小路径和加上 $\textit{grid}[i][j]$。
>
> 只保留上一行的 $n$ 个值，当前行现场加上「除本列外的最小前缀」。滚动数组去掉行维。

定义 $f[i][j]$ 表示前 $i$ 行且最后一个数字在第 $j$ 列的最小路径和：

$$
f[i][j] = \min_{k \neq j} f[i - 1][k] + \textit{grid}[i - 1][j]
$$

答案为 $\min_{0 \leq j < n} f[n][j]$。滚动之后只保留最后一行，也就是一维数组 $f$ 的最小值。

$f[i][j]$ 只依赖上一行，因此用两个长度为 $n$ 的一维数组 $f$、 $g$ 滚动即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n)$。其中 $n$ 为矩阵的行数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Rolling Array)

> **Thinking**
>
> A falling path cannot reuse a column on the next row. $n \le 200$ allows $O(n^3)$. The best way to end row $i$ in column $j$ is the previous row's minimum excluding $j$, plus $\textit{grid}[i][j]$.
>
> We keep only the previous $n$ values and add “min except this column” in place. A rolling array drops the row dimension.

Let $f[i][j]$ be the minimum path sum using the first $i$ rows and ending in column $j$:

$$
f[i][j] = \min_{k \neq j} f[i - 1][k] + \textit{grid}[i - 1][j]
$$

The answer is $\min_{0 \leq j < n} f[n][j]$. After rolling, only the last row remains, so this is the minimum of the 1D array $f$.

$f[i][j]$ depends only on the previous row, so we keep two arrays $f$ and $g$ of length $n$.

The time complexity is $O(n^3)$, and the space complexity is $O(n)$, where $n$ is the number of rows.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方阵 grid"]) --> A["初始化上一行状态 f[0..n-1] = 0"]
    A --> B["逐行遍历 grid 的当前行 row"]
    B --> C["枚举当前列 i, 取 f 中非 i 列的最小值 t"]
    C --> D["更新 g[i] = row[i] + t"]
    D --> E["令 f = g 滚动进入下一行"]
    E --> Z(["返回 min(f)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1289 Minimum Falling Path Sum II.js](./1289%20Minimum%20Falling%20Path%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-falling-path-sum-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minFallingPathSum(grid) {
    const n = grid.length;
    const f = Array(n).fill(0);
    for (const row of grid){
        const g = [
            ...row
        ];
        for(let i = 0; i < n; ++i){
            let t = Infinity;
            for(let j = 0; j < n; ++j){
                if (j !== i) {
                    t = Math.min(t, f[j]);
                }
            }
            g[i] += t === Infinity ? 0 : t;
        }
        f.splice(0, n, ...g);
    }
    return Math.min(...f);
}
```

### Go

> 源码：[1289 Minimum Falling Path Sum II.go](./1289%20Minimum%20Falling%20Path%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-falling-path-sum-ii/description/

func minFallingPathSum(grid [][]int) int {
	f := make([]int, len(grid))
	const inf = math.MaxInt32
	for _, row := range grid {
		g := slices.Clone(row)
		for i := range f {
			t := inf
			for j := range row {
				if j != i {
					t = min(t, f[j])
				}
			}
			if t != inf {
				g[i] += t
			}
		}
		f = g
	}
	return slices.Min(f)
}
```

### Rust

> 源码：[1289 Minimum Falling Path Sum II.rs](./1289%20Minimum%20Falling%20Path%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-falling-path-sum-ii/description/

impl Solution {
    pub fn min_falling_path_sum(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let mut f = vec![0; n];
        let inf = i32::MAX;

        for row in grid {
            let mut g = row.clone();
            for i in 0..n {
                let mut t = inf;
                for j in 0..n {
                    if j != i {
                        t = t.min(f[j]);
                    }
                }
                g[i] += if t == inf { 0 } else { t };
            }
            f = g;
        }

        *f.iter().min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1289](https://leetcode.cn/problems/minimum-falling-path-sum-ii/description/) · [LeetCode #1289](https://leetcode.com/problems/minimum-falling-path-sum-ii/description/)。
