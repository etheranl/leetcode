# [2639. 查询网格图中每一列的宽度 (Find the Width of Columns of a Grid)](https://leetcode.cn/problems/find-the-width-of-columns-of-a-grid/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-width-of-columns-of-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/) | 源码：[JavaScript](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.js) · [Go](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.go) · [Rust](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的&nbsp;<code>m x n</code>&nbsp;整数矩阵&nbsp;<code>grid</code>&nbsp;。矩阵中某一列的宽度是这一列数字的最大 <strong>字符串长度</strong>&nbsp;。</p>

<ul>
	<li>比方说，如果&nbsp;<code>grid = [[-10], [3], [12]]</code>&nbsp;，那么唯一一列的宽度是&nbsp;<code>3</code>&nbsp;，因为&nbsp;<code>-10</code>&nbsp;的字符串长度为&nbsp;<code>3</code>&nbsp;。</li>
</ul>

<p>请你返回一个大小为 <code>n</code>&nbsp;的整数数组&nbsp;<code>ans</code>&nbsp;，其中&nbsp;<code>ans[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;列的宽度。</p>

<p>一个有 <code>len</code>&nbsp;个数位的整数 <code>x</code>&nbsp;，如果是非负数，那么&nbsp;<strong>字符串</strong><strong>长度</strong>&nbsp;为&nbsp;<code>len</code>&nbsp;，否则为&nbsp;<code>len + 1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>grid = [[1],[22],[333]]
<b>输出：</b>[3]
<b>解释：</b>第 0 列中，333 字符串长度为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>grid = [[-15,1,3],[15,7,12],[5,6,-2]]
<b>输出：</b>[3,1,2]
<b>解释：</b>
第 0 列中，只有 -15 字符串长度为 3 。
第 1 列中，所有整数的字符串长度都是 1 。
第 2 列中，12 和 -2 的字符串长度都为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100 </code></li>
	<li><code>-10<sup>9</sup> &lt;= grid[r][c] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 列宽是该列数字十进制表示的最大长度，含负号。矩阵不超过 $100 \times 100$，按列取 `str` 长度的最大值即可，无需更复杂结构。

我们记矩阵的列数为 $n$，创建一个长度为 $n$ 的数组 $\textit{ans}$，其中 $\textit{ans}[i]$ 表示第 $i$ 列的宽度。初始时 $\textit{ans}[i] = 0$。

遍历矩阵中的每一行，对于每一行中的每个元素，计算其字符串长度 $w$，并更新 $\textit{ans}[j]$ 的值为 $\max(\textit{ans}[j], w)$。

遍历完所有行后，数组 $\textit{ans}$ 中的每个元素即为对应列的宽度。

时间复杂度 $O(mn)$，空间复杂度 $O(\log M)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数，而 $M$ 为矩阵中的最大元素绝对值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A column width is the longest decimal representation in that column, including a minus sign. The grid is at most $100 \times 100$, so the maximum `str` length per column is enough.

We denote the number of columns in the matrix as $n$, and create an array $\textit{ans}$ of length $n$, where $\textit{ans}[i]$ represents the width of the $i$-th column. Initially, $\textit{ans}[i] = 0$.

We traverse each row in the matrix. For each element in each row, we calculate its string length $w$, and update the value of $\textit{ans}[j]$ to be $\max(\textit{ans}[j], w)$.

After traversing all rows, each element in the array $\textit{ans}$ is the width of the corresponding column.

The time complexity is $O(mn)$, and the space complexity is $O(\log M)$, where $m$ and $n$ are the number of rows and columns in the matrix respectively, and $M$ is the absolute value of the maximum element in the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["初始化列宽数组 ans (长 n, 初值 0)"]
    A --> B["逐行遍历矩阵及列下标 j = 0..n-1"]
    B --> C["计算元素十进制串长度 w = String(row[j]).length"]
    C --> D["更新列宽 ans[j] = max(ans[j], w)"]
    D --> E{"遍历完所有单元格?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回每列最大宽度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2639 Find the Width of Columns of a Grid.js](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function findColumnWidth(grid) {
    const n = grid[0].length;
    const ans = new Array(n).fill(0);
    for (const row of grid){
        for(let j = 0; j < n; ++j){
            const w = String(row[j]).length;
            ans[j] = Math.max(ans[j], w);
        }
    }
    return ans;
}
```

### Go

> 源码：[2639 Find the Width of Columns of a Grid.go](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/

func findColumnWidth(grid [][]int) []int {
	ans := make([]int, len(grid[0]))
	for _, row := range grid {
		for j, x := range row {
			w := len(strconv.Itoa(x))
			ans[j] = max(ans[j], w)
		}
	}
	return ans
}
```

### Rust

> 源码：[2639 Find the Width of Columns of a Grid.rs](./2639%20Find%20the%20Width%20of%20Columns%20of%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/

impl Solution {
    pub fn find_column_width(grid: Vec<Vec<i32>>) -> Vec<i32> {
        let mut ans = vec![0; grid[0].len()];

        for row in grid.iter() {
            for (j, num) in row.iter().enumerate() {
                let width = num.to_string().len() as i32;
                ans[j] = std::cmp::max(ans[j], width);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2639](https://leetcode.cn/problems/find-the-width-of-columns-of-a-grid/description/) · [LeetCode #2639](https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/)。
