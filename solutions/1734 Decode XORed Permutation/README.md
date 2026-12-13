# [1734. 解码异或后的排列 (Decode XORed Permutation)](https://leetcode.cn/problems/decode-xored-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-xored-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-xored-permutation/description/) | 源码：[JavaScript](./1734%20Decode%20XORed%20Permutation.js) · [Go](./1734%20Decode%20XORed%20Permutation.go) · [Rust](./1734%20Decode%20XORed%20Permutation.rs)

## 题目描述

<p>给你一个整数数组 <code>perm</code> ，它是前 <code>n</code> 个正整数的排列，且 <code>n</code> 是个 <strong>奇数</strong> 。</p>

<p>它被加密成另一个长度为 <code>n - 1</code> 的整数数组 <code>encoded</code> ，满足 <code>encoded[i] = perm[i] XOR perm[i + 1]</code> 。比方说，如果 <code>perm = [1,3,2]</code> ，那么 <code>encoded = [2,1]</code> 。</p>

<p>给你 <code>encoded</code> 数组，请你返回原始数组 <code>perm</code> 。题目保证答案存在且唯一。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>encoded = [3,1]
<b>输出：</b>[1,2,3]
<b>解释：</b>如果 perm = [1,2,3] ，那么 encoded = [1 XOR 2,2 XOR 3] = [3,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>encoded = [6,5,4,6]
<b>输出：</b>[2,4,1,5,3]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt; 10<sup>5</sup></code></li>
	<li><code>n</code> 是奇数。</li>
	<li><code>encoded.length == n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $\textit{perm}$ 是 $1..n$ 的排列且 $n$ 为奇数， $\textit{encoded}[i]=\textit{perm}[i]\oplus\textit{perm}[i+1]$。缺一个起始值便无法递推。
>
> $1\oplus\cdots\oplus n$ 可知。把 $\textit{encoded}$ 的偶数下标异或起来，恰好比全集少了 $\textit{perm}[n-1]$，因此能还原末元。
>
> 从末元逆序用 $\textit{perm}[i]=\textit{encoded}[i]\oplus\textit{perm}[i+1]$ 推出整个排列。

我们注意到，数组 $\textit{perm}$ 是前 $n$ 个正整数的排列，因此 $\textit{perm}$ 的所有元素的异或和为 $1 \oplus 2 \oplus \cdots \oplus n$，记为 $a$。而 $\textit{encode}[i]=\textit{perm}[i] \oplus \textit{perm}[i+1]$，如果我们将 $\textit{encode}[0],\textit{encode}[2],\cdots,\textit{encode}[n-3]$ 的所有元素的异或和记为 $b$，则 $\textit{perm}[n-1]=a \oplus b$。知道了 $\textit{perm}$ 的最后一个元素，我们就可以通过逆序遍历数组 $\textit{encode}$ 求出 $\textit{perm}$ 的所有元素。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{perm}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> $\textit{perm}$ is a permutation of $1..n$ with $n$ odd, and $\textit{encoded}[i]=\textit{perm}[i]\oplus\textit{perm}[i+1]$. Without one endpoint we cannot recur.
>
> $1\oplus\cdots\oplus n$ is known. XOR of even indices of $\textit{encoded}$ omits exactly $\textit{perm}[n-1]$, recovering the last value.
>
> Walk backward with $\textit{perm}[i]=\textit{encoded}[i]\oplus\textit{perm}[i+1]$.

We notice that the array $\textit{perm}$ is a permutation of the first $n$ positive integers, so the XOR of all elements in $\textit{perm}$ is $1 \oplus 2 \oplus \cdots \oplus n$, denoted as $a$. And $\textit{encode}[i]=\textit{perm}[i] \oplus \textit{perm}[i+1]$, if we denote the XOR of all elements $\textit{encode}[0],\textit{encode}[2],\cdots,\textit{encode}[n-3]$ as $b$, then $\textit{perm}[n-1]=a \oplus b$. Knowing the last element of $\textit{perm}$, we can find all elements of $\textit{perm}$ by traversing the array $\textit{encode}$ in reverse order.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{perm}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码数组 encoded（原长 n 为奇数）"]) --> A["计算 1 到 n 的总异或和 totalXor"]
    A --> B["每隔一位异或 encoded 奇数下标得 oddXor"]
    B --> C["推导首位元素 result[0] = totalXor ^ oddXor"]
    C --> D["从 i = 0 递推 result[i + 1] = result[i] ^ encoded[i]"]
    D --> Z(["返回完整排列 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1734 Decode XORed Permutation.js](./1734%20Decode%20XORed%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-xored-permutation/description/
 */

/**
 * @param {number[]} encoded
 * @return {number[]}
 */
var decode = function(encoded) {
  const n = encoded.length + 1;
  let totalXor = 0;
  for (let i = 1; i <= n; i++) {
    totalXor ^= i;
  }

  let oddXor = 0;
  for (let i = 1; i < encoded.length; i += 2) {
    oddXor ^= encoded[i];
  }

  const result = new Array(n);
  result[0] = totalXor ^ oddXor;

  for (let i = 0; i < n - 1; i++) {
    result[i + 1] = result[i] ^ encoded[i];
  }

  return result;
};
```

### Go

> 源码：[1734 Decode XORed Permutation.go](./1734%20Decode%20XORed%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/decode-xored-permutation/description/

func decode(encoded []int) []int {
	n := len(encoded) + 1
	a, b := 0, 0
	for i := 0; i < n-1; i += 2 {
		a ^= encoded[i]
	}
	for i := 1; i <= n; i++ {
		b ^= i
	}
	perm := make([]int, n)
	perm[n-1] = a ^ b
	for i := n - 2; i >= 0; i-- {
		perm[i] = encoded[i] ^ perm[i+1]
	}
	return perm
}
```

### Rust

> 源码：[1734 Decode XORed Permutation.rs](./1734%20Decode%20XORed%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-xored-permutation/description/

impl Solution {
    pub fn decode(encoded: Vec<i32>) -> Vec<i32> {
        let n = encoded.len() as i32 + 1;
        let total_xor = i32::from(n & 3 == 1); // Calculates `1 ^ 2 ^ 3 ^ ... ^ n` where `n` is odd.
        let rest_xor = encoded[1..].iter().step_by(2).fold(0, |x, i| x ^ i);
        let mut next = total_xor ^ rest_xor;

        let mut result = encoded;

        for target in &mut result {
            let new_next = next ^ *target;

            *target = next;
            next = new_next;
        }

        result.push(next);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1734](https://leetcode.cn/problems/decode-xored-permutation/description/) · [LeetCode #1734](https://leetcode.com/problems/decode-xored-permutation/description/)。
