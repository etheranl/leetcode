# [2317. 操作后的最大异或和 (Maximum XOR After Operations )](https://leetcode.cn/problems/maximum-xor-after-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-after-operations/description/) | 源码：[JavaScript](./2317%20Maximum%20XOR%20After%20Operations.js) · [Go](./2317%20Maximum%20XOR%20After%20Operations.go) · [Rust](./2317%20Maximum%20XOR%20After%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。一次操作中，选择 <strong>任意</strong>&nbsp;非负整数&nbsp;<code>x</code>&nbsp;和一个下标&nbsp;<code>i</code>&nbsp;，<strong>更新</strong>&nbsp;<code>nums[i]</code>&nbsp;为&nbsp;<code>nums[i] AND (nums[i] XOR x)</code>&nbsp;。</p>

<p>注意，<code>AND</code>&nbsp;是逐位与运算，<code>XOR</code>&nbsp;是逐位异或运算。</p>

<p>请你执行 <strong>任意次</strong>&nbsp;更新操作，并返回&nbsp;<code>nums</code>&nbsp;中所有元素&nbsp;<strong>最大</strong>&nbsp;逐位异或和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,2,4,6]
<b>输出：</b>7
<b>解释：</b>选择 x = 4 和 i = 3 进行操作，num[3] = 6 AND (6 XOR 4) = 6 AND 2 = 2 。
现在，nums = [3, 2, 4, 2] 且所有元素逐位异或得到 3 XOR 2 XOR 4 XOR 2 = 7 。
可知 7 是能得到的最大逐位异或和。
注意，其他操作可能也能得到逐位异或和 7 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,9,2]
<b>输出：</b>11
<b>解释：</b>执行 0 次操作。
所有元素的逐位异或和为 1 XOR 2 XOR 3 XOR 9 XOR 2 = 11 。
可知 11 是能得到的最大逐位异或和。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 一次操作能把 $\textit{nums}[i]$ 的若干 $1$ 变成 $0$，不能凭空制造 $1$。 $n \le 10^5$，需要 $O(n)$ 或接近线性的结论。
>
> 逐位异或的最大值在某一比特上为 $1$，当且仅当原数组中该位至少出现一次 $1$（可只保留其中一个）。因此答案等于全体元素的按位或。

在一次操作中，我们可以把 $\textit{nums}[i]$ 更新为 $\textit{nums}[i] \textit{AND} (\textit{nums}[i] \textit{XOR} x)$。由于 $x$ 是任意非负整数，因此 $\textit{nums}[i] \oplus x$ 的结果是一个任意值，再与 $\textit{nums}[i]$ 逐位与运算，可以把 $\textit{nums}[i]$ 的二进制表示中的若干位 $1$ 变为 $0$。

而题目中要获取的是 $\textit{nums}$ 所有元素的最大逐位异或和，对于一个二进制位，只要在 $\textit{nums}$ 中存在一个元素对应的二进制位为 $1$，那么这个二进制位对于最大逐位异或和的贡献就是 $1$。因此答案就是 $\textit{nums}$ 中所有元素的逐位或运算的结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> An operation may turn some $1$-bits of $\textit{nums}[i]$ into $0$, but cannot create a $1$. $n \le 10^5$ calls for a linear observation.
>
> The maximum XOR has a bit set if and only if some element already has that bit (we can keep exactly one). The answer is therefore the bitwise OR of the whole array.

In one operation, we can update $\textit{nums}[i]$ to $\textit{nums}[i] \textit{AND} (\textit{nums}[i] \textit{XOR} x)$. Since $x$ is any non-negative integer, the result of $\textit{nums}[i] \oplus x$ can be any value. By performing a bitwise AND operation with $\textit{nums}[i]$, we can change some of the $1$ bits in the binary representation of $\textit{nums}[i]$ to $0$.

The problem requires us to find the maximum bitwise XOR sum of all elements in $\textit{nums}$. For a binary bit, as long as there is an element in $\textit{nums}$ with the corresponding binary bit set to $1$, the contribution of this binary bit to the maximum bitwise XOR sum is $1$. Therefore, the answer is the result of the bitwise OR operation of all elements in $\textit{nums}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = 0"]
    A --> B["遍历元素 x"]
    B -->|"仍有元素"| C["将 ans 更新为 ans 按位或 x"]
    C --> B
    B -->|"遍历结束"| Z(["返回最大异或和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2317 Maximum XOR After Operations.js](./2317%20Maximum%20XOR%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumXOR(nums) {
    let ans = 0;
    for (const x of nums){
        ans |= x;
    }
    return ans;
}
```

### Go

> 源码：[2317 Maximum XOR After Operations.go](./2317%20Maximum%20XOR%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/

func maximumXOR(nums []int) (ans int) {
	for _, x := range nums {
		ans |= x
	}
	return
}
```

### Rust

> 源码：[2317 Maximum XOR After Operations.rs](./2317%20Maximum%20XOR%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/

impl Solution {
    pub fn maximum_xor(nums: Vec<i32>) -> i32 {
        nums.iter().fold(0, |acc, &num| acc | num)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2317](https://leetcode.cn/problems/maximum-xor-after-operations/description/) · [LeetCode #2317](https://leetcode.com/problems/maximum-xor-after-operations/description/)。
