# [1835. 所有数对按位与结果的异或和 (Find XOR Sum of All Pairs Bitwise AND)](https://leetcode.cn/problems/find-xor-sum-of-all-pairs-bitwise-and/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-xor-sum-of-all-pairs-bitwise-and/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/) | 源码：[JavaScript](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.js) · [Go](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.go) · [Rust](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.rs)

## 题目描述

<p>列表的 <strong>异或和</strong>（<strong>XOR sum</strong>）指对所有元素进行按位 <code>XOR</code> 运算的结果。如果列表中仅有一个元素，那么其 <strong>异或和</strong> 就等于该元素。</p>

<ul>
	<li>例如，<code>[1,2,3,4]</code> 的 <strong>异或和</strong> 等于 <code>1 XOR 2 XOR 3 XOR 4 = 4</code> ，而 <code>[3]</code> 的 <strong>异或和</strong> 等于 <code>3</code> 。</li>
</ul>

<p>给你两个下标 <strong>从 0 开始</strong> 计数的数组 <code>arr1</code> 和 <code>arr2</code> ，两数组均由非负整数组成。</p>

<p>根据每个 <code>(i, j)</code> 数对，构造一个由 <code>arr1[i] AND arr2[j]</code>（按位 <code>AND</code> 运算）结果组成的列表。其中 <code>0 &lt;= i &lt; arr1.length</code> 且 <code>0 &lt;= j &lt; arr2.length</code> 。</p>

<p>返回上述列表的 <strong>异或和</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr1 = [1,2,3], arr2 = [6,5]
<strong>输出：</strong>0
<strong>解释：</strong>列表 = [1 AND 6, 1 AND 5, 2 AND 6, 2 AND 5, 3 AND 6, 3 AND 5] = [0,1,2,0,2,1] ，
异或和 = 0 XOR 1 XOR 2 XOR 0 XOR 2 XOR 1 = 0 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr1 = [12], arr2 = [4]
<strong>输出：</strong>4
<strong>解释：</strong>列表 = [12 AND 4] = [4] ，异或和 = 4 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr1.length, arr2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= arr1[i], arr2[j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 要求 $\bigoplus_{i,j}(\textit{arr1}[i]\wedge \textit{arr2}[j])$。若枚举全部数对， $n,m$ 达 $10^5$ 时不可行。
>
> 按位看，与运算相当于乘法、异或相当于不进位加法，因而整个式子等于 $(\bigoplus \textit{arr1})\wedge(\bigoplus \textit{arr2})$。分别求两数组的异或再取与即可。

假设数组 $\textit{arr1}$ 的元素分别为 $a_1, a_2, \cdots, a_n$，数组 $\textit{arr2}$ 的元素分别为 $b_1, b_2, \cdots, b_m$，那么题目答案为：

$$
\begin{aligned}
\textit{ans} &= (a_1 \wedge b_1) \oplus (a_1 \wedge b_2) ... (a_1 \wedge b_m) \\
&\quad \oplus (a_2 \wedge b_1) \oplus (a_2 \wedge b_2) ... (a_2 \wedge b_m) \\
&\quad \oplus \cdots \\
&\quad \oplus (a_n \wedge b_1) \oplus (a_n \wedge b_2) ... (a_n \wedge b_m) \\
\end{aligned}
$$

由于布尔代数中，异或运算就是不进位的加法，与运算就是乘法，所以上式可以简化为：

$$
\textit{ans} = (a_1 \oplus a_2 \oplus \cdots \oplus a_n) \wedge (b_1 \oplus b_2 \oplus \cdots \oplus b_m)
$$

即，数组 $\textit{arr1}$ 的异或和与数组 $\textit{arr2}$ 的异或和的与运算结果。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为数组 $\textit{arr1}$ 和 $\textit{arr2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> We need $\bigoplus_{i,j}(\textit{arr1}[i]\wedge \textit{arr2}[j])$. Enumerating pairs is impossible for lengths up to $10^5$.
>
> Bitwise, AND behaves like multiplication and XOR like addition without carry, so the expression equals $(\bigoplus \textit{arr1})\wedge(\bigoplus \textit{arr2})$. XOR each array and AND the two results.

Assume that the elements of array $\textit{arr1}$ are $a_1, a_2, ..., a_n$, and the elements of array $\textit{arr2}$ are $b_1, b_2, ..., b_m$. Then, the answer to the problem is:

$$
\begin{aligned}
\textit{ans} &= (a_1 \wedge b_1) \oplus (a_1 \wedge b_2) ... (a_1 \wedge b_m) \\
&\quad \oplus (a_2 \wedge b_1) \oplus (a_2 \wedge b_2) ... (a_2 \wedge b_m) \\
&\quad \oplus \cdots \\
&\quad \oplus (a_n \wedge b_1) \oplus (a_n \wedge b_2) ... (a_n \wedge b_m) \\
\end{aligned}
$$

Since in Boolean algebra, the XOR operation is addition without carry, and the AND operation is multiplication, the above formula can be simplified as:

$$
\textit{ans} = (a_1 \oplus a_2 \oplus \cdots \oplus a_n) \wedge (b_1 \oplus b_2 \oplus \cdots \oplus b_m)
$$

That is, the bitwise AND of the XOR sum of array $\textit{arr1}$ and the XOR sum of array $\textit{arr2}$.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of arrays $\textit{arr1}$ and $\textit{arr2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr1 与 arr2"]) --> A["计算 arr1 全部元素的异或和 a"]
    A --> B["计算 arr2 全部元素的异或和 b"]
    B --> C["利用与对异或分配律计算 a & b"]
    C --> Z(["返回结果 a & b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1835 Find XOR Sum of All Pairs Bitwise AND.js](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
function getXORSum(arr1, arr2) {
    const a = arr1.reduce((acc, x)=>acc ^ x);
    const b = arr2.reduce((acc, x)=>acc ^ x);
    return a & b;
}
```

### Go

> 源码：[1835 Find XOR Sum of All Pairs Bitwise AND.go](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.go)

```go
// @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/

func getXORSum(arr1 []int, arr2 []int) int {
	var a, b int
	for _, v := range arr1 {
		a ^= v
	}
	for _, v := range arr2 {
		b ^= v
	}
	return a & b
}
```

### Rust

> 源码：[1835 Find XOR Sum of All Pairs Bitwise AND.rs](./1835%20Find%20XOR%20Sum%20of%20All%20Pairs%20Bitwise%20AND.rs)

```rust
// @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/

impl Solution {
    fn fold_xor(arr: &[i32]) -> i32 {
        arr.iter().fold(0, |result, x| result ^ x)
    }

    pub fn get_xor_sum(arr1: Vec<i32>, arr2: Vec<i32>) -> i32 {
        Self::fold_xor(&arr1) & Self::fold_xor(&arr2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1835](https://leetcode.cn/problems/find-xor-sum-of-all-pairs-bitwise-and/description/) · [LeetCode #1835](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/)。
