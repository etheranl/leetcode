# [1183. 矩阵中 1 的最大数量 (Maximum Number of Ones) 🔒](https://leetcode.cn/problems/maximum-number-of-ones/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-ones/description/) | 源码：[JavaScript](./1183%20Maximum%20Number%20of%20Ones.js) · [Go](./1183%20Maximum%20Number%20of%20Ones.go) · [Rust](./1183%20Maximum%20Number%20of%20Ones.rs)

## 题目描述

<p>现在有一个尺寸为 <code>width * height</code>&nbsp;的矩阵&nbsp;<code>M</code>，矩阵中的每个单元格的值不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>。</p>

<p>而且矩阵 <code>M</code> 中每个大小为&nbsp;<code>sideLength * sideLength</code>&nbsp;的 <strong>正方形</strong> 子阵中，<code>1</code> 的数量不得超过&nbsp;<code>maxOnes</code>。</p>

<p>请你设计一个算法，计算矩阵中最多可以有多少个 <code>1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>width = 3, height = 3, sideLength = 2, maxOnes = 1
<strong>输出：</strong>4
<strong>解释：</strong>
题目要求：在一个 3*3 的矩阵中，每一个 2*2 的子阵中的 1 的数目不超过 1 个。
最好的解决方案中，矩阵 M 里最多可以有 4 个 1，如下所示：
[1,0,1]
[0,0,0]
[1,0,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>width = 3, height = 3, sideLength = 2, maxOnes = 2
<strong>输出：</strong>6
<strong>解释：</strong>
[1,0,1]
[1,0,1]
[1,0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= width, height &lt;= 100</code></li>
	<li><code>1 &lt;= sideLength &lt;= width, height</code></li>
	<li><code>0 &lt;= maxOnes &lt;= sideLength * sideLength</code></li>
</ul>

## 解题思路（中文）

### 方法一：统计等效位置

> **思考**
>
> 矩阵由 $\textit{sideLength}\times \textit{sideLength}$ 的图案平铺，且每个图案中 $1$ 的个数不超过 $\textit{maxOnes}$。位置 $(i,j)$ 与 $(i\bmod x, j\bmod x)$ 同步，该 residual 在全图中出现的次数即放 $1$ 的收益。统计 $x^2$ 个 residual 的出现次数，取最大的 $\textit{maxOnes}$ 个之和。

为了方便说明，我们不妨令 $x = \textit{sideLength}$。

考虑一个 $x\times x$ 的正方形，我们需要在正方形里面取最多 $\textit{maxOnes}$ 个点，将其置为 1。注意到当坐标 $(i, j)$ 处的点被选取后，所有坐标为 $(i\pm k_1 \times x, j\pm k_2 \times x)$ 的点都可以等效地置为 1。因此，我们算出坐标 $(i, j)$ 在矩阵中的等效位置的数量，取数量最多的前 $\textit{maxOnes}$ 个即可。

时间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Count Equivalent Positions

> **Thinking**
>
> The matrix tiles a $\textit{sideLength}\times \textit{sideLength}$ motif that holds at most $\textit{maxOnes}$ ones. Cell $(i,j)$ is tied to $(i\bmod x,j\bmod x)$; that residual's frequency is the payoff of placing a one there. Count the $x^2$ residuals and sum the largest $\textit{maxOnes}$.

For convenience, let's denote $x = \textit{sideLength}$.

Consider a $x \times x$ square, we need to select at most $\textit{maxOnes}$ points inside the square and set them to 1. Note that when the point at coordinate $(i, j)$ is selected, all points at coordinates $(i\pm k_1 \times x, j\pm k_2 \times x)$ can be equivalently set to 1. Therefore, we calculate the number of equivalent positions of the coordinate $(i, j)$ in the matrix, and select the top $\textit{maxOnes}$ with the most quantities.

The time complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵宽高, sideLength 与 maxOnes"]) --> A["记 x = sideLength, 建长 x×x 的数组 cnt"]
    A --> B["遍历矩阵坐标 (i, j) 对 x 取模得周期位置"]
    B --> C["累加该等效位置在矩阵中出现次数 cnt"]
    C --> D["将所有 x×x 个频次按降序排列"]
    D --> E["取前 maxOnes 个最大频次求和"]
    E --> Z(["返回矩阵中 1 的最大数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1183 Maximum Number of Ones.js](./1183%20Maximum%20Number%20of%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-ones/description/
 */

/**
 * @param {number} width
 * @param {number} height
 * @param {number} sideLength
 * @param {number} maxOnes
 * @return {number}
 */
var maximumNumberOfOnes = function (width, height, sideLength, maxOnes) {
    const x = sideLength;
    const cnt = new Array(x * x).fill(0);
    for (let i = 0; i < width; ++i) {
        for (let j = 0; j < height; ++j) {
            const k = (i % x) * x + (j % x);
            ++cnt[k];
        }
    }
    cnt.sort((a, b) => b - a);
    return cnt.slice(0, maxOnes).reduce((a, b) => a + b, 0);
};
```

### Go

> 源码：[1183 Maximum Number of Ones.go](./1183%20Maximum%20Number%20of%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-ones/description/

func maximumNumberOfOnes(width int, height int, sideLength int, maxOnes int) int {
	x := sideLength
	cnt := make([]int, x*x)
	for i := 0; i < width; i++ {
		for j := 0; j < height; j++ {
			k := (i%x)*x + (j % x)
			cnt[k]++
		}
	}
	sort.Ints(cnt)
	ans := 0
	for i := range cnt[:maxOnes] {
		ans += cnt[len(cnt)-i-1]
	}
	return ans
}
```

### Rust

> 源码：[1183 Maximum Number of Ones.rs](./1183%20Maximum%20Number%20of%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-ones/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn maximum_number_of_ones(width: i32, height: i32, side_length: i32, max_ones: i32) -> i32 {
        let width = width as usize;
        let height = height as usize;
        let side_length = side_length as usize;
        let max_ones = max_ones as usize;
        let mut queue: BinaryHeap<Reverse<usize>> = BinaryHeap::new();
        for i in 0..side_length {
            for j in 0..side_length {
                let rows = 1 + (height - (i + 1)) / side_length;
                let cols = 1 + (width - (j + 1)) / side_length;
                queue.push(Reverse(rows * cols));
                if queue.len() > max_ones {
                    queue.pop();
                }
            }
        }
        queue.into_iter().map(|t| t.0).sum::<usize>() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1183](https://leetcode.cn/problems/maximum-number-of-ones/description/) · [LeetCode #1183](https://leetcode.com/problems/maximum-number-of-ones/description/)。
