# [4030. 判断 ASCII 值回文 (Check ASCII Palindromic)](https://leetcode.cn/problems/check-ascii-palindromic/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-ascii-palindromic/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-ascii-palindromic/description/) | 源码：[JavaScript](./4030%20Check%20ASCII%20Palindromic.js) · [Go](./4030%20Check%20ASCII%20Palindromic.go) · [Rust](./4030%20Check%20ASCII%20Palindromic.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>将 <code>s</code> 中的每个字符替换为其 ASCII 值对应的 8 位二进制表示，<strong>包括前导零</strong>，并保持字符原有顺序，从而构造一个<strong>二进制字符串</strong>。</p>

<p>如果得到的二进制字符串是一个&nbsp;<strong>回文串&nbsp;</strong>，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>二进制字符串</strong>&nbsp;是指仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成的字符串。</p>

<p><strong>回文串&nbsp;</strong>是指正着读和反着读都相同的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ff"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符 <code>f</code> 的 ASCII 值为 102，其 8 位二进制表示为 <code>01100110</code>。</li>
	<li>因此，得到的二进制字符串为 <code>0110011001100110</code>。</li>
	<li>由于该二进制字符串是一个&nbsp;<strong>回文串&nbsp;</strong>，因此输出为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "leet"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符 <code>l</code>、<code>e</code>、<code>e</code> 和 <code>t</code> 的 ASCII 值分别为 108、101、101 和 116 。</li>
	<li>它们对应的 8 位二进制表示分别为 <code>01101100</code>、<code>01100101</code>、<code>01100101</code> 和 <code>01110100</code>。</li>
	<li>因此，得到的二进制字符串为 <code>01101100011001010110010101110100</code>。</li>
	<li>由于该二进制字符串不是一个<strong>&nbsp;回文串</strong>&nbsp;，因此输出为 <code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每个字符固定编码成 $8$ 位二进制（含前导零），拼接后再判断回文。 $n$ 不大，不必在位级别上寻找关于字符对的等价条件。
>
> 按原顺序构造 $t$，再与 $t$ 的反串比较即可。

我们按照题意，将字符串 $s$ 中每个字符替换为其 ASCII 值的 $8$ 位二进制表示（包含前导零），按原顺序拼接得到二进制字符串 $t$，然后判断 $t$ 是否为回文串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each character expands to a fixed $8$-bit string, including leading zeros, and we test whether the concatenation is a palindrome. $n$ is small enough that we need not rewrite the test in terms of character pairs.
>
> Build $t$ in order and compare it with its reverse.

Following the problem statement, we replace each character of $s$ with the $8$-bit binary representation of its ASCII value (including leading zeros), concatenate them in order to obtain a binary string $t$, and then check whether $t$ is a palindrome.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["遍历字符取 ASCII 码并补前导零为 8 位二进制"]
    A --> B["按原顺序拼接所有 8 位二进制串得到 t"]
    B --> C["生成字符串 t 的反转串 rev"]
    C --> D{"t 是否与 rev 完全相等?"}
    D -->|"是"| Z1(["返回 true"])
    D -->|"否"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4030 Check ASCII Palindromic.js](./4030%20Check%20ASCII%20Palindromic.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-ascii-palindromic/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindromic(s) {
    const t = [
        ...s
    ].map((c)=>c.charCodeAt(0).toString(2).padStart(8, '0')).join('');
    return t === [
        ...t
    ].reverse().join('');
}
```

### Go

> 源码：[4030 Check ASCII Palindromic.go](./4030%20Check%20ASCII%20Palindromic.go)

```go
// @desc see:https://leetcode.com/problems/check-ascii-palindromic/description/

func isPalindromic(s string) bool {
	var t []byte
	for _, c := range []byte(s) {
		for i := 7; i >= 0; i-- {
			t = append(t, '0'+((c>>i)&1))
		}
	}
	for i := range t[:len(t)/2] {
		if t[i] != t[len(t)-1-i] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[4030 Check ASCII Palindromic.rs](./4030%20Check%20ASCII%20Palindromic.rs)

```rust
// @desc see:https://leetcode.com/problems/check-ascii-palindromic/description/

impl Solution {
    pub fn is_palindromic(s: String) -> bool {
        let s = s.as_bytes();
        let n = s.len();
        let half = n.div_ceil(2);

        s[..half]
            .iter()
            .zip(s[n - half..].iter().rev())
            .all(|(&left, &right)| left.reverse_bits() == right)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4030](https://leetcode.cn/problems/check-ascii-palindromic/description/) · [LeetCode #4030](https://leetcode.com/problems/check-ascii-palindromic/description/)。
