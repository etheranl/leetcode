# [1523. 在区间范围内统计奇数数目 (Count Odd Numbers in an Interval Range)](https://leetcode.cn/problems/count-odd-numbers-in-an-interval-range/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-odd-numbers-in-an-interval-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/) | 源码：[JavaScript](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.js) · [Go](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.go) · [Rust](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.rs)

## 题目描述

<p>给你两个非负整数&nbsp;<code>low</code> 和&nbsp;<code>high</code>&nbsp;。请你返回<em>&nbsp;</em><code>low</code><em> </em>和<em>&nbsp;</em><code>high</code><em>&nbsp;</em>之间（包括二者）奇数的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>low = 3, high = 7
<strong>输出：</strong>3
<strong>解释：</strong>3 到 7 之间奇数数字为 [3,5,7] 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>low = 8, high = 10
<strong>输出：</strong>1
<strong>解释：</strong>8 到 10 之间奇数数字为 [9] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= low &lt;= high&nbsp;&lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和思想

> **思考**
>
> 统计闭区间 $[\textit{low},\textit{high}]$ 中的奇数个数。区间长度可达 $10^9$，不能逐个数判断奇偶。
>
> $[0,x]$ 中奇数的个数为 $\lfloor (x+1)/2\rfloor$。因此答案等于 $[0,\textit{high}]$ 的奇数个数减去 $[0,\textit{low}-1]$ 的奇数个数，即 $\lfloor(\textit{high}+1)/2\rfloor-\lfloor \textit{low}/2\rfloor$，可用移位在常数时间内求出。

我们知道，在 $[0, x]$ 范围内奇数的个数为 $\lfloor\frac{x+1}{2}\rfloor$。因此， $[\textit{low}, \textit{high}]$ 范围内奇数的个数为 $\lfloor\frac{\textit{high}+1}{2}\rfloor - \lfloor\frac{\textit{low}}{2}\rfloor$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Prefix Sum Concept

> **Thinking**
>
> Count the odds in the closed interval $[\textit{low},\textit{high}]$. The span can reach $10^9$, so we cannot test each integer.
>
> The range $[0,x]$ contains $\lfloor(x+1)/2\rfloor$ odds. Subtracting the count for $[0,\textit{low}-1]$ from that for $[0,\textit{high}]$ gives $\lfloor(\textit{high}+1)/2\rfloor-\lfloor \textit{low}/2\rfloor$, which a shift computes in constant time.

We know that the count of odd numbers in the range $[0, x]$ is $\lfloor\frac{x+1}{2}\rfloor$. Therefore, the count of odd numbers in the range $[\textit{low}, \textit{high}]$ is $\lfloor\frac{\textit{high}+1}{2}\rfloor - \lfloor\frac{\textit{low}}{2}\rfloor$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间端点 low 与 high"]) --> A["利用前缀规律：[0, x] 含 (x + 1) // 2 个奇数"]
    A --> B["计算 [0, high] 的奇数个数 (high + 1) // 2"]
    B --> C["计算 [0, low - 1] 的奇数个数 low // 2"]
    C --> Z(["两前缀相减返回区间内奇数数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1523 Count Odd Numbers in an Interval Range.js](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
function countOdds(low, high) {
    return (high + 1 >> 1) - (low >> 1);
}
```

### Go

> 源码：[1523 Count Odd Numbers in an Interval Range.go](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/

func countOdds(low int, high int) int {
	return ((high + 1) >> 1) - (low >> 1)
}
```

### Rust

> 源码：[1523 Count Odd Numbers in an Interval Range.rs](./1523%20Count%20Odd%20Numbers%20in%20an%20Interval%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/

impl Solution {
    pub fn count_odds(low: i32, high: i32) -> i32 {
        ((high + 1) >> 1) - (low >> 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1523](https://leetcode.cn/problems/count-odd-numbers-in-an-interval-range/description/) · [LeetCode #1523](https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/)。
