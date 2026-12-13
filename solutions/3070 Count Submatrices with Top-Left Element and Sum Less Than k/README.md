# [3070. 元素和小于等于 k 的子矩阵的数目 (Count Submatrices with Top-Left Element and Sum Less Than k)](https://leetcode.cn/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/) | 源码：[JavaScript](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.js) · [Go](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.go) · [Rust](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数矩阵 <code>grid</code> 和一个整数 <code>k</code>。</p>

<p>返回包含 <code>grid</code> 左上角元素、元素和小于或等于 <code>k</code> 的 <strong><span data-keyword="submatrix">子矩阵</span></strong>的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example1.png" style="padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>grid = [[7,6,3],[6,6,1]], k = 18
<strong>输出：</strong>4
<strong>解释：</strong>如上图所示，只有 4 个子矩阵满足：包含 grid 的左上角元素，并且元素和小于或等于 18 。</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example21.png" style="padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>grid = [[7,2,9],[1,5,0],[2,6,6]], k = 20
<strong>输出：</strong>6
<strong>解释：</strong>如上图所示，只有 6 个子矩阵满足：包含 grid 的左上角元素，并且元素和小于或等于 20 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length </code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n, m &lt;= 1000 </code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀和

> **思考**
>
> 子矩阵必须包含左上角，即都是前缀子矩阵。 $n,m \le 1000$，不能枚举右下角后再求和。
>
> 二维前缀和在 $O(1)$ 给出每个 $(i,j)$ 为右下角的前缀和，与 $k$ 比较即可计数。
>
> 按公式 $s_{i,j}=s_{i-1,j}+s_{i,j-1}-s_{i-1,j-1}+x$ 填表。

题目实际上求的是二维矩阵有多少个和小于等于 $k$ 的前缀子矩阵。

二维前缀和的计算公式为：

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + x
$$

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Two-Dimensional Prefix Sum

> **Thinking**
>
> Every counted submatrix contains the top-left cell, so they are prefix submatrices. $n,m \le 1000$ forbids summing each one from scratch.
>
> A 2D prefix table gives the sum ending at $(i,j)$ in $O(1)$, which we compare with $k$.
>
> We fill $s_{i,j}=s_{i-1,j}+s_{i,j-1}-s_{i-1,j-1}+x$.

The problem is actually asking for the number of prefix submatrices in a two-dimensional matrix whose sum is less than or equal to $k$.

The calculation formula for the two-dimensional prefix sum is:

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + x
$$

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid 与阈值 k"]) --> A["初始化二维前缀和数组 s, ans = 0"]
    A --> B["逐行逐列遍历网格位置 (i, j)"]
    B --> C["计算 s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + grid[i-1][j-1]"]
    C --> D{"s[i][j] ≤ k?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| F["跳过"]
    E --> G{"遍历完所有网格?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3070 Count Submatrices with Top-Left Element and Sum Less Than k.js](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function countSubmatrices(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    let ans = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + grid[i - 1][j - 1];
            if (s[i][j] <= k) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3070 Count Submatrices with Top-Left Element and Sum Less Than k.go](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.go)

```go
// @desc see:https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/

func countSubmatrices(grid [][]int, k int) (ans int) {
	s := make([][]int, len(grid)+1)
	for i := range s {
		s[i] = make([]int, len(grid[0])+1)
	}
	for i, row := range grid {
		for j, x := range row {
			s[i+1][j+1] = s[i+1][j] + s[i][j+1] - s[i][j] + x
			if s[i+1][j+1] <= k {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3070 Count Submatrices with Top-Left Element and Sum Less Than k.rs](./3070%20Count%20Submatrices%20with%20Top-Left%20Element%20and%20Sum%20Less%20Than%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/

impl Solution {
    pub fn count_submatrices(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut s = vec![vec![0; n + 1]; m + 1];
        let mut ans = 0;
        for i in 1..=m {
            for j in 1..=n {
                s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + grid[i - 1][j - 1];
                if s[i][j] <= k {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3070](https://leetcode.cn/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/) · [LeetCode #3070](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/)。
