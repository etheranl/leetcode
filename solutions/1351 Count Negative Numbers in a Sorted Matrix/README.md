# [1351. 统计有序矩阵中的负数 (Count Negative Numbers in a Sorted Matrix)](https://leetcode.cn/problems/count-negative-numbers-in-a-sorted-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-negative-numbers-in-a-sorted-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/description/) | 源码：[JavaScript](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.js) · [Go](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.go) · [Rust](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.rs)

## 题目描述

<p>给你一个&nbsp;<code>m&nbsp;* n</code>&nbsp;的矩阵&nbsp;<code>grid</code>，矩阵中的元素无论是按行还是按列，都以非严格递减顺序排列。&nbsp;请你统计并返回&nbsp;<code>grid</code>&nbsp;中 <strong>负数</strong> 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]
<strong>输出：</strong>8
<strong>解释：</strong>矩阵中共有 8 个负数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[3,2],[1,0]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>-100 &lt;= grid[i][j] &lt;= 100</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计一个时间复杂度为 <code>O(n + m)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一：从左下角开始遍历

> **思考**
>
> 每行每列非严格递减，统计负数个数。逐格扫描为 $O(mn)$。左下角是「当前行最小、当前列最大」的分界：该格非负则本行左侧皆非负，右移；为负则本行从这里到右端全负，计入 $n-j$ 后上移。行列各走一遍，复杂度 $O(m+n)$。

由于矩阵是按行和按列非严格递减排序的，我们可以从矩阵的左下角开始遍历，记当前位置为 $(i, j)$。

如果当前位置的元素大于等于 $0$，说明该行的前面所有元素也都大于等于 $0$，因此我们将列索引 $j$ 向右移动一位，即 $j = j + 1$。

如果当前位置的元素小于 $0$，说明该列的当前元素以及其右侧的所有元素都是负数，因此我们可以将负数的数量增加 $n - j$（其中 $n$ 是矩阵的列数），然后将行索引 $i$ 向上移动一位，即 $i = i - 1$。

我们重复上述过程，直到行索引 $i$ 小于 $0$ 或列索引 $j$ 大于等于 $n$。最终，负数的数量即为答案。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Traverse from the Bottom-Left Corner

> **Thinking**
>
> Rows and columns are nonincreasing; count the negatives. A full scan is $O(mn)$. The bottom-left cell splits “smallest in this row / largest in this column”: a nonnegative value skips the rest of the row to the left by moving right; a negative adds $n-j$ and moves up. Each index changes once, in $O(m+n)$.

Since the matrix is sorted in non-strictly decreasing order both row-wise and column-wise, we can start traversing from the bottom-left corner of the matrix. Let the current position be $(i, j)$.

If the element at the current position is greater than or equal to $0$, it means all preceding elements in that row are also greater than or equal to $0$. Therefore, we move the column index $j$ one position to the right, i.e., $j = j + 1$.

If the element at the current position is less than $0$, it means the current element and all elements to its right in that row are negative. Therefore, we can add $n - j$ to the count of negative numbers (where $n$ is the number of columns in the matrix), and then move the row index $i$ one position upward, i.e., $i = i - 1$.

We repeat the above process until the row index $i$ is less than $0$ or the column index $j$ is greater than or equal to $n$. Finally, the count of negative numbers is the answer.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行列非递增矩阵 grid"]) --> A["指针初始化在左下角 (m-1, 0)"]
    A --> B{"下标未越界 (i ≥ 0 且 j 小于 n)?"}
    B -->|"否"| Z(["返回负数总数 ans"])
    B -->|"是"| C{"grid[i][j] ≥ 0?"}
    C -->|"是"| D["列指针右移 j += 1"]
    C -->|"否"| E["本行右侧全负, ans += n - j 且上移 i -= 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1351 Count Negative Numbers in a Sorted Matrix.js](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var countNegatives = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    let i = m - 1;
    let j = 0;
    let ans = 0;
    while (i >= 0 && j < n) {
        if (grid[i][j] >= 0) {
            j++;
        } else {
            ans += n - j;
            i--;
        }
    }
    return ans;
};
```

### Go

> 源码：[1351 Count Negative Numbers in a Sorted Matrix.go](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/description/

func countNegatives(grid [][]int) (ans int) {
	m := len(grid)
	n := len(grid[0])
	i := m - 1
	j := 0
	for i >= 0 && j < n {
		if grid[i][j] >= 0 {
			j++
		} else {
			ans += n - j
			i--
		}
	}
	return
}
```

### Rust

> 源码：[1351 Count Negative Numbers in a Sorted Matrix.rs](./1351%20Count%20Negative%20Numbers%20in%20a%20Sorted%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/description/

impl Solution {
    pub fn count_negatives(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut i: i32 = m as i32 - 1;
        let mut j: usize = 0;
        let mut ans: i32 = 0;
        while i >= 0 && j < n {
            if grid[i as usize][j] >= 0 {
                j += 1;
            } else {
                ans += (n - j) as i32;
                i -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1351](https://leetcode.cn/problems/count-negative-numbers-in-a-sorted-matrix/description/) · [LeetCode #1351](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/description/)。
