# [2527. 查询数组异或美丽值 (Find Xor-Beauty of Array)](https://leetcode.cn/problems/find-xor-beauty-of-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-xor-beauty-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-xor-beauty-of-array/description/) | 源码：[JavaScript](./2527%20Find%20Xor-Beauty%20of%20Array.js) · [Go](./2527%20Find%20Xor-Beauty%20of%20Array.go) · [Rust](./2527%20Find%20Xor-Beauty%20of%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>三个下标&nbsp;<code>i</code>&nbsp;，<code>j</code>&nbsp;和&nbsp;<code>k</code>&nbsp;的 <strong>有效值</strong>&nbsp;定义为&nbsp;<code>((nums[i] | nums[j]) &amp; nums[k])</code>&nbsp;。</p>

<p>一个数组的 <strong>异或美丽值</strong>&nbsp;是数组中所有满足&nbsp;<code>0 &lt;= i, j, k &lt; n</code>&nbsp;&nbsp;<strong>的三元组</strong>&nbsp;<code>(i, j, k)</code>&nbsp;的 <strong>有效值</strong>&nbsp;的异或结果。</p>

<p>请你返回&nbsp;<code>nums</code>&nbsp;的异或美丽值。</p>

<p><b>注意：</b></p>

<ul>
	<li><code>val1 | val2</code>&nbsp;是&nbsp;<code>val1</code> 和&nbsp;<code>val2</code>&nbsp;的按位或。</li>
	<li><code>val1 &amp; val2</code>&nbsp;是&nbsp;<code>val1</code> 和&nbsp;<code>val2</code>&nbsp;的按位与。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,4]
<b>输出：</b>5
<b>解释：</b>
三元组和它们对应的有效值如下：
- (0,0,0) 有效值为 ((1 | 1) &amp; 1) = 1
- (0,0,1) 有效值为 ((1 | 1) &amp; 4) = 0
- (0,1,0) 有效值为 ((1 | 4) &amp; 1) = 1
- (0,1,1) 有效值为 ((1 | 4) &amp; 4) = 4
- (1,0,0) 有效值为 ((4 | 1) &amp; 1) = 1
- (1,0,1) 有效值为 ((4 | 1) &amp; 4) = 4
- (1,1,0) 有效值为 ((4 | 4) &amp; 1) = 0
- (1,1,1) 有效值为 ((4 | 4) &amp; 4) = 4 
数组的异或美丽值为所有有效值的按位异或 1 ^ 0 ^ 1 ^ 4 ^ 1 ^ 4 ^ 0 ^ 4 = 5 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [15,45,20,2,34,35,5,44,32,30]
<b>输出：</b>34
<code><span style=""><b>解释：</b>数组的异或美丽值为</span> 34 。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 三重循环枚举 $(i,j,k)$ 并异或 $(\textit{nums}[i]\mid \textit{nums}[j])\&\textit{nums}[k]$，在 $n\le 10^5$ 下不可行。异或满足交换律，成对相同的项会抵消。
>
> $i\neq j$ 时 $(i,j,k)$ 与 $(j,i,k)$ 贡献相同，异或为 $0$。 $i=j$ 且 $i\neq k$ 时 $(\textit{nums}[i]\&\textit{nums}[k])$ 与对换后的项再次抵消。剩下 $i=j=k$，答案即全体元素的异或。

我们首先考虑 $i$ 与 $j$ 不相等的情况，此时 `((nums[i] | nums[j]) & nums[k])` 与 `((nums[j] | nums[i]) & nums[k])` 的结果是相同的，两者的异或结果为 $0$。

因此，我们只需要考虑 $i$ 与 $j$ 相等的情况。此时 `((nums[i] | nums[j]) & nums[k]) = (nums[i] & nums[k])`，如果 $i \neq k$，那么与 `nums[k] & nums[i]` 的结果是相同的，这些值的异或结果为 $0$。

因此，我们最终只需要考虑 $i = j = k$ 的情况，那么答案就是所有 $\textit{nums}[i]$ 的异或结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> XORing $(\textit{nums}[i]\mid \textit{nums}[j])\&\textit{nums}[k]$ over all triples is impossible at $n\le 10^5$. XOR cancels equal pairs.
>
> When $i\neq j$, $(i,j,k)$ matches $(j,i,k)$ and they cancel. When $i=j$ but $i\neq k$, $\textit{nums}[i]\&\textit{nums}[k]$ cancels with the swapped pair. Only $i=j=k$ remains, so the answer is the XOR of every element.

We first consider the case where $i$ and $j$ are not equal. In this case, `((nums[i] | nums[j]) & nums[k])` and `((nums[j] | nums[i]) & nums[k])` produce the same result, and their XOR result is $0$.

Therefore, we only need to consider the case where $i$ and $j$ are equal. In this case, `((nums[i] | nums[j]) & nums[k]) = (nums[i] & nums[k])`. If $i \neq k$, then this is the same as the result of `nums[k] & nums[i]`, and the XOR result of these values is $0$.

Therefore, we ultimately only need to consider the case where $i = j = k$, and the answer is the XOR result of all $\textit{nums}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["利用异或自反性化简三元组 (i, j, k)"]
    A --> B["成对对称项相互抵消，仅剩 i=j=k 项"]
    B --> C["初始化 ans = 0 并遍历数组元素 x"]
    C --> D["累算 ans = ans XOR x"]
    D --> Z(["返回全部元素异或美丽值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2527 Find Xor-Beauty of Array.js](./2527%20Find%20Xor-Beauty%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function xorBeauty(nums) {
    return nums.reduce((acc, cur)=>acc ^ cur, 0);
}
```

### Go

> 源码：[2527 Find Xor-Beauty of Array.go](./2527%20Find%20Xor-Beauty%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/

func xorBeauty(nums []int) (ans int) {
	for _, x := range nums {
		ans ^= x
	}
	return
}
```

### Rust

> 源码：[2527 Find Xor-Beauty of Array.rs](./2527%20Find%20Xor-Beauty%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/

impl Solution {
    pub fn xor_beauty(nums: Vec<i32>) -> i32 {
        nums.iter().fold(0, |xor, &num| xor ^ num)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2527](https://leetcode.cn/problems/find-xor-beauty-of-array/description/) · [LeetCode #2527](https://leetcode.com/problems/find-xor-beauty-of-array/description/)。
