# [598. 区间加法 II (Range Addition II)](https://leetcode.cn/problems/range-addition-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/range-addition-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-addition-ii/description/) | 源码：[JavaScript](./598%20Range%20Addition%20II.js) · [Go](./598%20Range%20Addition%20II.go) · [Rust](./598%20Range%20Addition%20II.rs)

## 题目描述

<p>给你一个 <code>m x&nbsp;n</code> 的矩阵&nbsp;<code>M</code><strong> </strong>和一个操作数组 <code>op</code> 。矩阵初始化时所有的单元格都为 <code>0</code> 。<code>ops[i] = [ai, bi]</code> 意味着当所有的 <code>0 &lt;= x &lt; ai</code> 和 <code>0 &lt;= y &lt; bi</code> 时， <code>M[x][y]</code> 应该加 1。</p>

<p>在&nbsp;<em>执行完所有操作后</em>&nbsp;，计算并返回&nbsp;<em>矩阵中最大整数的个数</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/ex1.jpg" style="height: 176px; width: 750px;" /></p>

<pre>
<strong>输入:</strong> m = 3, n = 3，ops = [[2,2],[3,3]]
<strong>输出:</strong> 4
<strong>解释:</strong> M 中最大的整数是 2, 而且 M 中有4个值为2的元素。因此返回 4。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> m = 3, n = 3, ops = [[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3]]
<strong>输出:</strong> 4
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> m = 3, n = 3, ops = []
<strong>输出:</strong> 9
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= ops.length &lt;= 10<sup>4</sup></code></li>
	<li><code>ops[i].length == 2</code></li>
	<li><code>1 &lt;= a<sub>i</sub>&nbsp;&lt;= m</code></li>
	<li><code>1 &lt;= b<sub>i</sub>&nbsp;&lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每次给左上角子矩阵加一，最后的最大值等于操作次数，其出现次数等于所有操作子矩阵的交集面积。子矩阵都从 $(0,0)$ 出发，交集就是最小的 $a$ 与最小的 $b$。
>
> 扫一遍操作取 $\min a_i$ 与 $\min b_i$，乘积即答案。无需真正建 $m \times n$ 的差分数组。

我们注意到，所有操作子矩阵的交集就是最终的最大整数所在的子矩阵，并且每个操作子矩阵都是从左上角 $(0, 0)$ 开始的，因此，我们遍历所有操作子矩阵，求出行数和列数的最小值，最后返回这两个值的乘积即可。

注意，如果操作数组为空，那么矩阵中的最大整数个数就是 $m \times n$。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。其中 $k$ 是操作数组 $\textit{ops}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Each update adds one to a top-left submatrix. The final maximum equals the number of updates, and it occupies the intersection of those submatrices. Every update starts at $(0,0)$, so the intersection is $\min a_i$ by $\min b_i$.
>
> One pass over the operations; the product is the answer. No $m \times n$ difference array is required.

We notice that the intersection of all operation submatrices is the submatrix where the final maximum integer is located, and each operation submatrix starts from the top-left corner $(0, 0)$. Therefore, we traverse all operation submatrices to find the minimum number of rows and columns. Finally, we return the product of these two values.

Note that if the operation array is empty, the number of maximum integers in the matrix is $m \times n$.

The time complexity is $O(k)$, and the space complexity is $O(1)$, where $k$ is the length of the operation array $\textit{ops}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与操作数组 ops"]) --> A["遍历每项操作 [a, b]"]
    A --> B["更新交集行边界 m = min(m, a)"]
    B --> C["更新交集列边界 n = min(n, b)"]
    C --> A
    A --> Z(["返回交集面积 m × n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[598 Range Addition II.js](./598%20Range%20Addition%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-addition-ii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} ops
 * @return {number}
 */
var maxCount = function (m, n, ops) {
  for (const [a, b] of ops) {
    m = Math.min(m, a);
    n = Math.min(n, b);
  }
  return m * n;
};
```

### Go

> 源码：[598 Range Addition II.go](./598%20Range%20Addition%20II.go)

```go
// @desc see:https://leetcode.com/problems/range-addition-ii/description/

func maxCount(m int, n int, ops [][]int) int {
	for _, op := range ops {
		m = min(m, op[0])
		n = min(n, op[1])
	}
	return m * n
}
```

### Rust

> 源码：[598 Range Addition II.rs](./598%20Range%20Addition%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/range-addition-ii/description/

impl Solution {
    pub fn max_count(mut m: i32, mut n: i32, ops: Vec<Vec<i32>>) -> i32 {
        for op in ops {
            m = m.min(op[0]);
            n = n.min(op[1]);
        }
        m * n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #598](https://leetcode.cn/problems/range-addition-ii/description/) · [LeetCode #598](https://leetcode.com/problems/range-addition-ii/description/)。
