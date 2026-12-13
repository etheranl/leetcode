# [717. 1 比特与 2 比特字符 (1-bit and 2-bit Characters)](https://leetcode.cn/problems/1-bit-and-2-bit-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/1-bit-and-2-bit-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/1-bit-and-2-bit-characters/description/) | 源码：[JavaScript](./717%201-bit%20and%202-bit%20Characters.js) · [Go](./717%201-bit%20and%202-bit%20Characters.go) · [Rust](./717%201-bit%20and%202-bit%20Characters.rs)

## 题目描述

<p>有两种特殊字符：</p>

<ul>
	<li>第一种字符可以用一比特&nbsp;<code>0</code> 表示</li>
	<li>第二种字符可以用两比特（<code>10</code>&nbsp;或&nbsp;<code>11</code>）表示</li>
</ul>

<p>给你一个以 <code>0</code> 结尾的二进制数组&nbsp;<code>bits</code>&nbsp;，如果最后一个字符必须是一个一比特字符，则返回 <code>true</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> bits = [1, 0, 0]
<strong>输出:</strong> true
<strong>解释:</strong> 唯一的解码方式是将其解析为一个两比特字符和一个一比特字符。
所以最后一个字符是一比特字符。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入：</strong>bits = [1,1,1,0]
<strong>输出：</strong>false
<strong>解释：</strong>唯一的解码方式是将其解析为两比特字符和两比特字符。
所以最后一个字符不是一比特字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= bits.length &lt;= 1000</code></li>
	<li><code>bits[i]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 编码只含 $0$ 与 $10$、 $11$，问最后一位是否单独构成一个一比特字符。数组长度有限，从左到右按规则解码即可，无需回溯。
>
> 解码无歧义：遇到 $0$ 必是一比特，遇到 $1$ 必吞下后一位。因此只需模拟到倒数第二位之前，看停下来的位置是否恰好是最后一位。
>
> 下标 $i$ 每次增加 $\textit{bits}[i]+1$，循环条件为 $i<n-1$。结束后 $i=n-1$ 当且仅当最后一位是单独的 $0$。

我们可以直接遍历数组 $\textit{bits}$ 的前 $n-1$ 个元素，每次根据当前元素的值决定跳过多少个元素：

- 如果当前元素为 $0$，则跳过 $1$ 个元素（表示一个一比特字符）；
- 如果当前元素为 $1$，则跳过 $2$ 个元素（表示一个两比特字符）。

当遍历结束时，如果当前索引等于 $n-1$，则说明最后一个字符是一个一比特字符，返回 $\textit{true}$；否则，返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{bits}$ 的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> The code uses $0$ and $10$/$11$. We ask whether the last bit is a one-bit character. Decoding from the left is unique, so no search is needed.
>
> A $0$ is always one bit; a $1$ always consumes the next bit. Simulate until just before the last index and see whether we land on it.
>
> Advance $i$ by $\textit{bits}[i]+1$ while $i<n-1$. Then $i=n-1$ if and only if the last bit stands alone.

We can directly traverse the first $n-1$ elements of the array $\textit{bits}$, and each time decide how many elements to skip based on the value of the current element:

- If the current element is $0$, skip $1$ element (representing a one-bit character);
- If the current element is $1$, skip $2$ elements (representing a two-bit character).

When the traversal ends, if the current index equals $n-1$, it means the last character is a one-bit character, and we return $\textit{true}$; otherwise, return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{bits}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入比特数组 bits"]) --> A["初始化指针 i = 0"]
    A --> B{"i 小于 n - 1?"}
    B -->|"是"| C["i 前进 bits[i] + 1 步"]
    C --> B
    B -->|"否"| D{"停在最后一位 i 等于 n - 1?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[717 1-bit and 2-bit Characters.js](./717%201-bit%20and%202-bit%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/1-bit-and-2-bit-characters/description/
 */

/**
 * @param {number[]} bits
 * @return {boolean}
 */
var isOneBitCharacter = function (bits) {
    let i = 0;
    const n = bits.length;
    while (i < n - 1) {
        i += bits[i] + 1;
    }
    return i === n - 1;
};
```

### Go

> 源码：[717 1-bit and 2-bit Characters.go](./717%201-bit%20and%202-bit%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/1-bit-and-2-bit-characters/description/

func isOneBitCharacter(bits []int) bool {
	i, n := 0, len(bits)
	for i < n-1 {
		i += bits[i] + 1
	}
	return i == n-1
}
```

### Rust

> 源码：[717 1-bit and 2-bit Characters.rs](./717%201-bit%20and%202-bit%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/1-bit-and-2-bit-characters/description/

impl Solution {
    pub fn is_one_bit_character(bits: Vec<i32>) -> bool {
        let mut i = 0usize;
        let n = bits.len();
        while i < n - 1 {
            i += (bits[i] + 1) as usize;
        }
        i == n - 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #717](https://leetcode.cn/problems/1-bit-and-2-bit-characters/description/) · [LeetCode #717](https://leetcode.com/problems/1-bit-and-2-bit-characters/description/)。
