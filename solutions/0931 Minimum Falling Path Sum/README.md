# [931. 下降路径最小和 (Minimum Falling Path Sum)](https://leetcode.cn/problems/minimum-falling-path-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-falling-path-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-falling-path-sum/description/) | 源码：[JavaScript](./931%20Minimum%20Falling%20Path%20Sum.js) · [Go](./931%20Minimum%20Falling%20Path%20Sum.go) · [Rust](./931%20Minimum%20Falling%20Path%20Sum.rs)

## 题目描述

<p>给你一个 <code>n x n</code> 的<strong> 方形 </strong>整数数组&nbsp;<code>matrix</code> ，请你找出并返回通过 <code>matrix</code> 的<strong>下降路径</strong><em> </em>的<strong> </strong><strong>最小和</strong> 。</p>

<p><strong>下降路径</strong> 可以从第一行中的任何元素开始，并从每一行中选择一个元素。在下一行选择的元素和当前行所选元素最多相隔一列（即位于正下方或者沿对角线向左或者向右的第一个元素）。具体来说，位置 <code>(row, col)</code> 的下一个元素应当是 <code>(row + 1, col - 1)</code>、<code>(row + 1, col)</code> 或者 <code>(row + 1, col + 1)</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1729566253-aneDag-image.png" style="height: 500px; width: 499px;" /></p>

<pre>
<strong>输入：</strong>matrix = [[2,1,3],[6,5,4],[7,8,9]]
<strong>输出：</strong>13
<strong>解释：</strong>如图所示，为和最小的两条下降路径
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1729566282-dtXwRd-image.png" style="height: 365px; width: 164px;" /></p>

<pre>
<strong>输入：</strong>matrix = [[-19,57],[-40,-5]]
<strong>输出：</strong>-59
<strong>解释：</strong>如图所示，为和最小的下降路径
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == matrix.length == matrix[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>-100 &lt;= matrix[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（滚动数组）

> **思考**
>
> 下降路径每步只能走到下一行相邻三列， $n\le 100$。枚举全部路径不可行。到达 $(i,j)$ 的最小和只依赖上一行 $j-1,j,j+1$。逐行递推，并用一维数组滚动，空间降为 $O(n)$。

定义 $f[i][j]$ 表示从第一行下降到第 $i$ 行第 $j$ 列的最小路径和：

$$
f[i][j] = \textit{matrix}[i][j] + \min \left\{ \begin{aligned} & f[i - 1][j - 1], & j > 0 \\ & f[i - 1][j], & 0 \leq j < n \\ & f[i - 1][j + 1], & j + 1 < n \end{aligned} \right.
$$

答案为 $\min_{0 \leq j < n} f[n - 1][j]$。

$f[i][j]$ 只依赖上一行，因此只用两个长度为 $n$ 的一维数组 $f$、 $g$ 滚动即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Rolling Array)

> **Thinking**
>
> A falling path may step only to the three adjacent cells in the next row, and $n\le 100$. Enumerating paths is impossible. The best way to $(i,j)$ depends only on the previous row at $j-1,j,j+1$. Compute this row by row and roll a one-dimensional array, using $O(n)$ extra space.

Let $f[i][j]$ be the minimum falling path sum that ends at row $i$, column $j$:

$$
f[i][j] = \textit{matrix}[i][j] + \min \left\{ \begin{aligned} & f[i - 1][j - 1], & j > 0 \\ & f[i - 1][j], & 0 \leq j < n \\ & f[i - 1][j + 1], & j + 1 < n \end{aligned} \right.
$$

The answer is $\min_{0 \leq j < n} f[n - 1][j]$.

$f[i][j]$ depends only on the previous row, so we keep two arrays $f$ and $g$ of length $n$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix"]) --> A["初始化一维滚动数组 f 为全 0"]
    A --> B["逐行遍历 matrix, 复制 f 到 g"]
    B --> C["对第 j 列取 f[j-1], f[j], f[j+1] 最小值"]
    C --> D["状态转移 g[j] += matrix[i][j]"]
    D --> E["令 f = g 进入下一行"]
    E --> Z(["返回最后一行 f 中的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[931 Minimum Falling Path Sum.js](./931%20Minimum%20Falling%20Path%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-falling-path-sum/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
function minFallingPathSum(matrix) {
    const n = matrix.length;
    const f = new Array(n).fill(0);
    for (const row of matrix){
        const g = f.slice();
        for(let j = 0; j < n; ++j){
            if (j > 0) {
                g[j] = Math.min(g[j], f[j - 1]);
            }
            if (j + 1 < n) {
                g[j] = Math.min(g[j], f[j + 1]);
            }
            g[j] += row[j];
        }
        f.splice(0, n, ...g);
    }
    return Math.min(...f);
}
```

### Go

> 源码：[931 Minimum Falling Path Sum.go](./931%20Minimum%20Falling%20Path%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-falling-path-sum/description/

func minFallingPathSum(matrix [][]int) int {
	n := len(matrix)
	f := make([]int, n)
	for _, row := range matrix {
		g := make([]int, n)
		copy(g, f)
		for j, x := range row {
			if j > 0 {
				g[j] = min(g[j], f[j-1])
			}
			if j+1 < n {
				g[j] = min(g[j], f[j+1])
			}
			g[j] += x
		}
		f = g
	}
	return slices.Min(f)
}
```

### Rust

> 源码：[931 Minimum Falling Path Sum.rs](./931%20Minimum%20Falling%20Path%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-falling-path-sum/description/

impl Solution {
    pub fn min_falling_path_sum(matrix: Vec<Vec<i32>>) -> i32 {
        let mut matrix = matrix;
        let (cache, rest) = matrix.split_first_mut().unwrap();
        let mut cache = cache.as_slice();

        for row in rest {
            for (i, (target, &middle)) in row.iter_mut().zip(cache).enumerate() {
                let left = cache.get(i.wrapping_sub(1)).copied().unwrap_or(i32::MAX);
                let right = cache.get(i + 1).copied().unwrap_or(i32::MAX);

                *target += left.min(middle).min(right);
            }

            cache = row.as_slice();
        }

        cache.iter().copied().min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #931](https://leetcode.cn/problems/minimum-falling-path-sum/description/) · [LeetCode #931](https://leetcode.com/problems/minimum-falling-path-sum/description/)。
