# [190. 颠倒二进制位 (Reverse Bits)](https://leetcode.cn/problems/reverse-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-bits/description/) | 源码：[JavaScript](./190%20Reverse%20Bits.js) · [Go](./190%20Reverse%20Bits.go) · [Rust](./190%20Reverse%20Bits.rs)

## 题目描述

<p>颠倒给定的 32 位有符号整数的二进制位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 43261596</span></p>

<p><span class="example-io"><b>输出：</b>964176192</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>整数</th>
			<th>二进制</th>
		</tr>
		<tr>
			<td>43261596</td>
			<td>00000010100101000001111010011100</td>
		</tr>
		<tr>
			<td>964176192</td>
			<td>00111001011110000010100101000000</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 2147483644</span></p>

<p><span class="example-io"><b>输出：</b>1073741822</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>整数</th>
			<th>二进制</th>
		</tr>
		<tr>
			<td>2147483644</td>
			<td>01111111111111111111111111111100</td>
		</tr>
		<tr>
			<td>1073741822</td>
			<td>00111111111111111111111111111110</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 2<sup>31</sup>&nbsp;- 2</code></li>
	<li><code>n</code>&nbsp;为偶数</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶</strong>: 如果多次调用这个函数，你将如何优化你的算法？</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 把 $32$ 位无符号整数的比特左右对调。可以按位取出再放到对称位置。从低到高扫 $32$ 次：取出 $n$ 的最低位，写入答案的 $31-i$ 位，然后 $n$ 右移。位数固定，时间常数。

我们可以从低位到高位，逐个取出 $n$ 的每一位，然后将其放到 $\textit{ans}$ 的对应位置上。

比如，对于第 $i$ 位，我们可以通过 $(n \& 1) \ll (31 - i)$ 来取出 $n$ 的第 $i$ 位，并将其放到 $\textit{ans}$ 的第 $31 - i$ 位上，然后将 $n$ 右移一位。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Reverse the $32$ bits of an unsigned integer. Pull each bit and write it to the mirrored index. Scan $32$ times from the low end: take $n$'s lowest bit, write it at position $31-i$, then shift $n$ right. The width is fixed.

We can extract each bit of $n$ from the lowest bit to the highest bit, and then place it at the corresponding position of $\textit{ans}$.

For example, for the $i$-th bit, we can extract the $i$-th bit of $n$ and place it at the $(31 - i)$-th bit of $\textit{ans}$ by $(n \& 1) \ll (31 - i)$, and then right shift $n$ by one bit.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 32 位无符号整数 n"]) --> A["初始化结果 result = 0, 循环 32 次"]
    A --> B["result 左移 1 位并或上 n 的最低位 n & 1"]
    B --> C["将 n 无符号右移 1 位"]
    C --> D{"是否处理完 32 位?"}
    D -->|"否"| B
    D -->|"是"| Z(["转为无符号整数返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[190 Reverse Bits.js](./190%20Reverse%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-bits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var reverseBits = function (n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
};
```

### Go

> 源码：[190 Reverse Bits.go](./190%20Reverse%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/reverse-bits/description/

func reverseBits(n uint32) (ans uint32) {
	for i := 0; i < 32; i++ {
		ans |= (n & 1) << (31 - i)
		n >>= 1
	}
	return
}
```

### Rust

> 源码：[190 Reverse Bits.rs](./190%20Reverse%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-bits/description/

impl Solution {
    pub fn reverse_bits(mut n: u32) -> u32 {
        let mut ans = 0;
        for i in 0..32 {
            ans |= (n & 1) << (31 - i);
            n >>= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #190](https://leetcode.cn/problems/reverse-bits/description/) · [LeetCode #190](https://leetcode.com/problems/reverse-bits/description/)。
