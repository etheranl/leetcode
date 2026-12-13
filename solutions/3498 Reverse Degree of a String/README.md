# [3498. 字符串的反转度 (Reverse Degree of a String)](https://leetcode.cn/problems/reverse-degree-of-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-degree-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-degree-of-a-string/description/) | 源码：[JavaScript](./3498%20Reverse%20Degree%20of%20a%20String.js) · [Go](./3498%20Reverse%20Degree%20of%20a%20String.go) · [Rust](./3498%20Reverse%20Degree%20of%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，计算其 <strong>反转度</strong>。</p>

<p><strong>反转度</strong>的计算方法如下：</p>

<ol>
	<li>对于每个字符，将其在 <strong>反转</strong> 字母表中的位置（<code>'a'</code> = 26, <code>'b'</code> = 25, ..., <code>'z'</code> = 1）与其在字符串中的位置（下标从<strong>1 </strong>开始）相乘。</li>
	<li>将这些乘积加起来，得到字符串中所有字符的和。</li>
</ol>

<p>返回 <strong>反转度</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">148</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">字母</th>
			<th style="border: 1px solid black;">反转字母表中的位置</th>
			<th style="border: 1px solid black;">字符串中的位置</th>
			<th style="border: 1px solid black;">乘积</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'a'</code></td>
			<td style="border: 1px solid black;">26</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">26</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'b'</code></td>
			<td style="border: 1px solid black;">25</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">50</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'c'</code></td>
			<td style="border: 1px solid black;">24</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">72</td>
		</tr>
	</tbody>
</table>

<p>反转度是 <code>26 + 50 + 72 = 148</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "zaza"</span></p>

<p><strong>输出：</strong> <span class="example-io">160</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">字母</th>
			<th style="border: 1px solid black;">反转字母表中的位置</th>
			<th style="border: 1px solid black;">字符串中的位置</th>
			<th style="border: 1px solid black;">乘积</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'z'</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'a'</code></td>
			<td style="border: 1px solid black;">26</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">52</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'z'</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>'a'</code></td>
			<td style="border: 1px solid black;">26</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">104</td>
		</tr>
	</tbody>
</table>
</div>

<p>反转度是 <code>1 + 52 + 3 + 104 = 160</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 仅包含小写字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 反转度定义为：字母在倒序字母表中的序号乘以它的 $1$ 起始下标，再求和。 $|s|\le 1000$，一遍扫描即可。
>
> $\texttt{a}$ 对应 $26$， $\texttt{z}$ 对应 $1$，即 $26-(\textit{ord}(c)-\textit{ord}(\texttt{a}))$。
>
> 枚举 $(i,c)$（ $i$ 从 $1$ 计），累加 $i$ 与该序号之积。

我们可以模拟字符串中每个字符的反转度。对于每个字符，我们计算它在反转字母表中的位置，然后乘以它在字符串中的位置，最后将所有结果相加即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The reverse degree is the reversed-alphabet rank of each letter times its $1$-based index, summed. $|s|\le 1000$, so one scan is enough.
>
> $\texttt{a}$ maps to $26$ and $\texttt{z}$ to $1$, i.e. $26-(\textit{ord}(c)-\textit{ord}(\texttt{a}))$.
>
> Enumerate $(i,c)$ with $i$ starting at $1$ and add the product.

We can simulate the reverse degree of each character in the string. For each character, calculate its position in the reverse alphabet, multiply it by its position in the string, and then sum up all the results.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化反转度总和 ans = 0，遍历 1-起始下标 i"]
    A --> B["计算字符倒序序号 26 - (ord(c) - ord('a'))"]
    B --> C["将序号乘以下标 i 累加到 ans"]
    C --> Z(["返回最终反转度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3498 Reverse Degree of a String.js](./3498%20Reverse%20Degree%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-degree-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function reverseDegree(s) {
    let ans = 0;
    for(let i = 1; i <= s.length; ++i){
        const x = 26 - (s.charCodeAt(i - 1) - 'a'.charCodeAt(0));
        ans += i * x;
    }
    return ans;
}
```

### Go

> 源码：[3498 Reverse Degree of a String.go](./3498%20Reverse%20Degree%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/reverse-degree-of-a-string/description/

func reverseDegree(s string) (ans int) {
	for i, c := range s {
		x := 26 - int(c-'a')
		ans += (i + 1) * x
	}
	return
}
```

### Rust

> 源码：[3498 Reverse Degree of a String.rs](./3498%20Reverse%20Degree%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-degree-of-a-string/description/

impl Solution {
    pub fn reverse_degree(s: String) -> i32 {
        (1..).zip(s.bytes()).map(|(i, c)| i * i32::from(b'z' + 1 - c)).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3498](https://leetcode.cn/problems/reverse-degree-of-a-string/description/) · [LeetCode #3498](https://leetcode.com/problems/reverse-degree-of-a-string/description/)。
