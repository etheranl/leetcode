# [119. 杨辉三角 II (Pascal's Triangle II)](https://leetcode.cn/problems/pascals-triangle-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/pascals-triangle-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pascals-triangle-ii/description/) | 源码：[JavaScript](./119%20Pascal's%20Triangle%20II.js) · [Go](./119%20Pascal's%20Triangle%20II.go) · [Rust](./119%20Pascal's%20Triangle%20II.rs)

## 题目描述

<p>给定一个非负索引 <code>rowIndex</code>，返回「杨辉三角」的第 <code>rowIndex</code><em> </em>行。</p>

<p><small>在「杨辉三角」中，每个数是它左上方和右上方的数的和。</small></p>

<p><img alt="" src="./images/1626927345-DZmfxB-PascalTriangleAnimated2.gif" /></p>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> rowIndex = 3
<strong>输出:</strong> [1,3,3,1]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> rowIndex = 0
<strong>输出:</strong> [1]
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> rowIndex = 1
<strong>输出:</strong> [1,1]
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 <= rowIndex <= 33</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong></p>

<p>你可以优化你的算法到 <code><em>O</em>(<i>rowIndex</i>)</code> 空间复杂度吗？</p>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 只要第 $r$ 行，不必保存整个三角形。进阶还要求 $O(r)$ 空间。从后往前把 $f[j]$ 累加 $f[j-1]$，右侧已是新行、左侧仍是旧行，一行数组即可滚动到 $\textit{rowIndex}$。

我们创建一个长度为 $\textit{rowIndex} + 1$ 的数组 $f$，初始时所有元素均为 $1$。

接下来，我们从第 $2$ 行开始，从后往前计算当前行的第 $j$ 个元素的值 $f[j] = f[j] + f[j - 1]$，其中 $j \in [1, i - 1]$。

最后返回 $f$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是给定的行数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> We only need row $r$, not the whole triangle. The follow-up asks for $O(r)$ space. Updating $f[j] += f[j-1]$ from the right keeps the new row on the right and the old row on the left, so one array rolls forward to $\textit{rowIndex}$.

We create an array $f$ of length $\textit{rowIndex} + 1$, initially all elements are $1$.

Next, starting from the second row, we calculate the value of the $j$th element in the current row from back to front, $f[j] = f[j] + f[j - 1]$, where $j \in [1, i - 1]$.

Finally, return $f$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the given number of rows.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行索引 rowIndex"]) --> A["初始化长 rowIndex+1 数组 f 全为 1"]
    A --> B{"外层循环行号 i 从 2 至 rowIndex"}
    B -->|"完成"| Z(["返回第 rowIndex 行数组 f"])
    B -->|"继续"| C["内层倒序 j 从 i-1 至 1"]
    C --> D["原地累加 f[j] += f[j-1]"]
    D --> C
    C -->|"内层完成"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[119 Pascal's Triangle II.js](./119%20Pascal's%20Triangle%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pascals-triangle-ii/description/
 */

/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function (rowIndex) {
  const row = [1];
  for (let i = 1; i <= rowIndex; i++) row.push(row[i - 1] * (rowIndex - i + 1) / i);
  return row;
};
```

### Go

> 源码：[119 Pascal's Triangle II.go](./119%20Pascal's%20Triangle%20II.go)

```go
// @desc see:https://leetcode.com/problems/pascals-triangle-ii/description/

func getRow(rowIndex int) []int {
	f := make([]int, rowIndex+1)
	for i := range f {
		f[i] = 1
	}
	for i := 2; i < rowIndex+1; i++ {
		for j := i - 1; j > 0; j-- {
			f[j] += f[j-1]
		}
	}
	return f
}
```

### Rust

> 源码：[119 Pascal's Triangle II.rs](./119%20Pascal's%20Triangle%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/pascals-triangle-ii/description/

impl Solution {
    pub fn get_row(row_index: i32) -> Vec<i32> {
        let n = (row_index + 1) as usize;
        let mut f = vec![1; n];
        for i in 2..n {
            for j in (1..i).rev() {
                f[j] += f[j - 1];
            }
        }
        f
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #119](https://leetcode.cn/problems/pascals-triangle-ii/description/) · [LeetCode #119](https://leetcode.com/problems/pascals-triangle-ii/description/)。
