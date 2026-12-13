# [1738. 找出第 K 大的异或坐标值 (Find Kth Largest XOR Coordinate Value)](https://leetcode.cn/problems/find-kth-largest-xor-coordinate-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`分治`、`矩阵`、`前缀和`、`快速选择`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-kth-largest-xor-coordinate-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/) | 源码：[JavaScript](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.js) · [Go](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.go) · [Rust](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.rs)

## 题目描述

<p>给你一个二维矩阵 <code>matrix</code> 和一个整数 <code>k</code> ，矩阵大小为&nbsp;<code>m x n</code> 由非负整数组成。</p>

<p>矩阵中坐标 <code>(a, b)</code> 的 <strong>目标值</strong>&nbsp;可以通过对所有元素 <code>matrix[i][j]</code>&nbsp;执行异或运算得到，其中&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code> 满足 <code>0 &lt;= i &lt;= a &lt; m</code> 且 <code>0 &lt;= j &lt;= b &lt; n</code>（<strong>下标从 0 开始计数</strong>）。</p>

<p>请你找出&nbsp;<code>matrix</code> 的所有坐标中第 <code>k</code> 大的目标值（<strong><code>k</code> 的值从 1 开始计数</strong>）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[5,2],[1,6]], k = 1
<strong>输出：</strong>7
<strong>解释：</strong>坐标 (0,1) 的目标值是 5 XOR 2 = 7 ，为最大的目标值。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[5,2],[1,6]], k = 2
<strong>输出：</strong>5
<strong>解释：</strong>坐标 (0,0) 的目标值是 5 = 5 ，为第 2 大的目标值。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[5,2],[1,6]], k = 3
<strong>输出：</strong>4
<strong>解释：</strong>坐标 (1,0) 的目标值是 5 XOR 1 = 4 ，为第 3 大的目标值。</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[5,2],[1,6]], k = 4
<strong>输出：</strong>0
<strong>解释：</strong>坐标 (1,1) 的目标值是 5 XOR 2 XOR 1 XOR 6 = 0 ，为第 4 大的目标值。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>0 &lt;= matrix[i][j] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= m * n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀异或 + 排序或快速选择

> **思考**
>
> 坐标 $(i,j)$ 的值是左上矩形的异或。直接对每个矩形重算是 $O(m^2n^2)$， $m,n\le 1000$ 不可行。
>
> 二维前缀异或满足 $s[i][j]=s[i-1][j]\oplus s[i][j-1]\oplus s[i-1][j-1]\oplus \textit{matrix}[i-1][j-1]$，可 $O(mn)$ 列出全部值。
>
> 在列表上取第 $k$ 大（排序或堆选择）即可。

我们定义一个二维前缀异或数组 $s$，其中 $s[i][j]$ 表示矩阵前 $i$ 行和前 $j$ 列的元素异或运算的结果，即：

$$
s[i][j] = \bigoplus_{0 \leq x \leq i, 0 \leq y \leq j} \textit{matrix}[x][y]
$$

而 $s[i][j]$ 可以由 $s[i - 1][j]$, $s[i][j - 1]$ 和 $s[i - 1][j - 1]$ 三个元素计算得到，即：

$$
s[i][j] = s[i - 1][j] \oplus s[i][j - 1] \oplus s[i - 1][j - 1] \oplus \textit{matrix}[i - 1][j - 1]
$$

我们遍历矩阵，计算出所有的 $s[i][j]$，然后将其排序，最后返回第 $k$ 大的元素即可。如果不想使用排序，也可以使用快速选择算法，这样可以优化时间复杂度。

时间复杂度 $O(mn \log (mn))$ 或 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Two-dimensional Prefix XOR + Sorting or Quick Selection

> **Thinking**
>
> The value at $(i,j)$ is the XOR of the prefix rectangle. Recomputing each rectangle is $O(m^2n^2)$ and fails for $m,n\le 1000$.
>
> 2D prefix XOR obeys $s[i][j]=s[i-1][j]\oplus s[i][j-1]\oplus s[i-1][j-1]\oplus \textit{matrix}[i-1][j-1]$, so all values are listed in $O(mn)$.
>
> Select the $k$-th largest from that list by sorting or a heap.

We define a two-dimensional prefix XOR array $s$, where $s[i][j]$ represents the XOR result of the elements in the first $i$ rows and the first $j$ columns of the matrix, i.e.,

$$
s[i][j] = \bigoplus_{0 \leq x \leq i, 0 \leq y \leq j} \textit{matrix}[x][y]
$$

And $s[i][j]$ can be calculated from the three elements $s[i - 1][j]$, $s[i][j - 1]$ and $s[i - 1][j - 1]$, i.e.,

$$
s[i][j] = s[i - 1][j] \oplus s[i][j - 1] \oplus s[i - 1][j - 1] \oplus \textit{matrix}[i - 1][j - 1]
$$

We traverse the matrix, calculate all $s[i][j]$, then sort them, and finally return the $k$th largest element. If you don't want to use sorting, you can also use the quick selection algorithm, which can optimize the time complexity.

The time complexity is $O(mn \log (mn))$ or $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix 与整数 k"]) --> A["初始化二维前缀异或表 s[m+1][n+1]"]
    A --> B["遍历坐标计算 s[i+1][j+1] = 上 ^ 左 ^ 左上 ^ 当前值"]
    B --> C["将所有坐标的异或值收集至数组 ans"]
    C --> D["对 ans 降序排序（或快速选择）"]
    D --> Z(["返回第 k 大元素 ans[k - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1738 Find Kth Largest XOR Coordinate Value.js](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
function kthLargestValue(matrix, k) {
    const m = matrix.length;
    const n = matrix[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>0));
    const ans = [];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            s[i + 1][j + 1] = s[i + 1][j] ^ s[i][j + 1] ^ s[i][j] ^ matrix[i][j];
            ans.push(s[i + 1][j + 1]);
        }
    }
    ans.sort((a, b)=>b - a);
    return ans[k - 1];
}
```

### Go

> 源码：[1738 Find Kth Largest XOR Coordinate Value.go](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.go)

```go
// @desc see:https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/

func kthLargestValue(matrix [][]int, k int) int {
	m, n := len(matrix), len(matrix[0])
	s := make([][]int, m+1)
	for i := range s {
		s[i] = make([]int, n+1)
	}
	var ans []int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			s[i+1][j+1] = s[i+1][j] ^ s[i][j+1] ^ s[i][j] ^ matrix[i][j]
			ans = append(ans, s[i+1][j+1])
		}
	}
	sort.Ints(ans)
	return ans[len(ans)-k]
}
```

### Rust

> 源码：[1738 Find Kth Largest XOR Coordinate Value.rs](./1738%20Find%20Kth%20Largest%20XOR%20Coordinate%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/

use std::cmp::Reverse;

impl Solution {
    pub fn kth_largest_value(matrix: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut matrix = matrix;
        let rows = matrix.len();
        let columns = matrix.first().map_or(0, Vec::len);
        let mut values = Vec::with_capacity(columns * rows);
        let mut iter = matrix.iter_mut().map(Vec::as_mut_slice);
        let mut top_row = iter.next().unwrap();
        let mut xor = 0;

        for value in &mut *top_row {
            xor ^= *value;
            *value = xor;

            values.push(xor);
        }

        for row in iter {
            let mut top_left = 0;
            let mut left = 0;

            for (value, top) in row.iter_mut().zip(top_row) {
                *value ^= top_left ^ *top ^ left;

                top_left = *top;
                left = *value;

                values.push(*value);
            }

            top_row = row;
        }

        *values
            .select_nth_unstable_by_key(k.cast_unsigned() as usize - 1, |&x| Reverse(x))
            .1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1738](https://leetcode.cn/problems/find-kth-largest-xor-coordinate-value/description/) · [LeetCode #1738](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/)。
