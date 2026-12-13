# [2579. 统计染色格子数 (Count Total Number of Colored Cells)](https://leetcode.cn/problems/count-total-number-of-colored-cells/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-total-number-of-colored-cells/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-total-number-of-colored-cells/description/) | 源码：[JavaScript](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.js) · [Go](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.go) · [Rust](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.rs)

## 题目描述

<p>有一个无穷大的二维网格图，一开始所有格子都未染色。给你一个正整数&nbsp;<code>n</code>&nbsp;，表示你需要执行以下步骤&nbsp;<code>n</code>&nbsp;分钟：</p>

<ul>
	<li>第一分钟，将 <strong>任一</strong> 格子染成蓝色。</li>
	<li>之后的每一分钟，将与蓝色格子相邻的 <strong>所有</strong> 未染色格子染成蓝色。</li>
</ul>

<p>下图分别是 1、2、3 分钟后的网格图。</p>
<img alt="" src="./images/example-copy-2.png" style="width: 500px; height: 279px;">
<p>请你返回 <code>n</code>&nbsp;分钟之后 <strong>被染色的格子&nbsp;</strong>数目。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre><b>输入：</b>n = 1
<b>输出：</b>1
<b>解释：</b>1 分钟后，只有 1 个蓝色的格子，所以返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 2
<b>输出：</b>5
<b>解释：</b>2 分钟后，有 4 个在边缘的蓝色格子和 1 个在中间的蓝色格子，所以返回 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 第 $1$ 分钟涂一格，之后每分钟在已涂格子的四邻新涂一圈。模拟 $n$ 分钟在 $n\le 10^5$ 时格子数量平方增长，不必落盘。
>
> 第 $n$ 分钟的图形是菱形，十字方向各有 $n$ 格，面积为 $1+4(1+2+\cdots+(n-1))=2n(n-1)+1$。

我们观察发现，第 $n$ 分钟后，网格中共有 $2 \times n - 1$ 列，每一列上的数字分别为 $1, 3, 5, \cdots, 2 \times n - 1, 2 \times n - 3, \cdots, 3, 1$。左右两部分均为等差数列，求和可以得到答案 $2 \times n \times (n - 1) + 1$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Minute $1$ paints one cell; each later minute paints the uncolored neighbours of the current shape. Simulating $n\le 10^5$ minutes would materialize a quadratic number of cells.
>
> After $n$ minutes the figure is a diamond: $n$ cells along each axis, with area $1+4(1+2+\cdots+(n-1))=2n(n-1)+1$.

We find that after the $n$th minute, there are a total of $2 \times n - 1$ columns in the grid, and the numbers on each column are respectively $1, 3, 5, \cdots, 2 \times n - 1, 2 \times n - 3, \cdots, 3, 1$. The left and right parts are both arithmetic progressions, and the sum can be obtained by $2 \times n \times (n - 1) + 1$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入分钟数 n"]) --> A["观察染色区域为逐层外扩的对称菱形"]
    A --> B["第 k 分钟外圈新涂 4 × (k - 1) 个格子"]
    B --> C["等差数列求和：1 + 4 × n × (n - 1) / 2"]
    C --> D["化简得到封闭公式 2 × n × (n - 1) + 1"]
    D --> Z(["O(1) 计算并返回染色格子总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2579 Count Total Number of Colored Cells.js](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-total-number-of-colored-cells/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function coloredCells(n) {
    return 2 * n * (n - 1) + 1;
}
```

### Go

> 源码：[2579 Count Total Number of Colored Cells.go](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.go)

```go
// @desc see:https://leetcode.com/problems/count-total-number-of-colored-cells/description/

func coloredCells(n int) int64 {
	return int64(2*n*(n-1) + 1)
}
```

### Rust

> 源码：[2579 Count Total Number of Colored Cells.rs](./2579%20Count%20Total%20Number%20of%20Colored%20Cells.rs)

```rust
// @desc see:https://leetcode.com/problems/count-total-number-of-colored-cells/description/

impl Solution {
    pub fn colored_cells(n: i32) -> i64 {
        2 * (n as i64) * ((n as i64) - 1) + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2579](https://leetcode.cn/problems/count-total-number-of-colored-cells/description/) · [LeetCode #2579](https://leetcode.com/problems/count-total-number-of-colored-cells/description/)。
