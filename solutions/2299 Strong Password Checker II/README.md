# [2299. 强密码检验器 II (Strong Password Checker II)](https://leetcode.cn/problems/strong-password-checker-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/strong-password-checker-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strong-password-checker-ii/description/) | 源码：[JavaScript](./2299%20Strong%20Password%20Checker%20II.js) · [Go](./2299%20Strong%20Password%20Checker%20II.go) · [Rust](./2299%20Strong%20Password%20Checker%20II.rs)

## 题目描述

<p>如果一个密码满足以下所有条件，我们称它是一个 <strong>强</strong>&nbsp;密码：</p>

<ul>
	<li>它有至少 <code>8</code>&nbsp;个字符。</li>
	<li>至少包含 <strong>一个小写英文</strong>&nbsp;字母。</li>
	<li>至少包含 <strong>一个大写英文</strong>&nbsp;字母。</li>
	<li>至少包含 <strong>一个数字</strong>&nbsp;。</li>
	<li>至少包含 <strong>一个特殊字符</strong>&nbsp;。特殊字符为：<code>"!@#$%^&amp;*()-+"</code>&nbsp;中的一个。</li>
	<li>它 <strong>不</strong>&nbsp;包含&nbsp;<code>2</code>&nbsp;个连续相同的字符（比方说&nbsp;<code>"aab"</code>&nbsp;不符合该条件，但是&nbsp;<code>"aba"</code>&nbsp;符合该条件）。</li>
</ul>

<p>给你一个字符串&nbsp;<code>password</code>&nbsp;，如果它是一个&nbsp;<strong>强</strong>&nbsp;密码，返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>password = "IloveLe3tcode!"
<b>输出：</b>true
<b>解释：</b>密码满足所有的要求，所以我们返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>password = "Me+You--IsMyDream"
<b>输出：</b>false
<b>解释：</b>密码不包含数字，且包含 2 个连续相同的字符。所以我们返回 false 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>password = "1aB!"
<b>输出：</b>false
<b>解释：</b>密码不符合长度要求。所以我们返回 false 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= password.length &lt;= 100</code></li>
	<li><code>password</code>&nbsp;包含字母，数字和&nbsp;<code>"!@#$%^&amp;*()-+"</code>&nbsp;这些特殊字符。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 位运算

> **思考**
>
> 密码需长度至少 $8$，含大小写、数字与特殊字符，且无相邻相同字符。长度不超过 $100$，一遍扫描即可同时检查。四类字符是否出现可用四位掩码记录。
>
> 长度不足直接失败；遍历时若与前一字符相同也失败；按类型把掩码对应位置 $1$。结束时掩码为 $15$ 则四类齐全。

根据题目描述，我们可以模拟检查密码是否满足题目要求的过程。

首先，我们检查密码的长度是否小于 $8$，如果是，则返回 $\textit{false}$。

接下来，我们用一个掩码 $\textit{mask}$ 来记录密码是否包含小写字母、大写字母、数字和特殊字符。我们遍历密码，每次遍历到一个字符，先判断它是否和前一个字符相同，如果是，则返回 $\textit{false}$。然后，根据字符的类型更新掩码 $\textit{mask}$。最后，我们检查掩码 $\textit{mask}$ 是否为 $15$，如果是，则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为密码的长度。

## Solution Explanation (English)

### Solution 1: Simulation + Bit Manipulation

> **Thinking**
>
> A password needs length at least $8$, all four character classes, and no two equal neighbors. The length is at most $100$, so one scan can check everything. A four-bit mask records which classes appeared.
>
> Reject a short string or an equal adjacent pair; set the mask bit for the current class. A final mask of $15$ means all four classes are present.

According to the problem description, we can simulate the process of checking whether the password meets the requirements.

First, we check if the length of the password is less than $8$. If it is, we return $\textit{false}$.

Next, we use a mask $\textit{mask}$ to record whether the password contains lowercase letters, uppercase letters, digits, and special characters. We traverse the password, and for each character, we first check if it is the same as the previous character. If it is, we return $\textit{false}$. Then, we update the mask $\textit{mask}$ based on the character type. Finally, we check if the mask $\textit{mask}$ is $15$. If it is, we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the password.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密码串 password"]) --> A{"长度 小于 8?"}
    A -->|"是"| Z1(["返回 false"])
    A -->|"否"| B["遍历字符并用 4 位 mask 标记类型"]
    B --> C{"存在相邻相同字符?"}
    C -->|"是"| Z1
    C -->|"否"| D["遍历后检验四类字符掩码 mask == 15"]
    D --> Z2(["返回校验布尔值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2299 Strong Password Checker II.js](./2299%20Strong%20Password%20Checker%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strong-password-checker-ii/description/
 */

/**
 * @param {string} password
 * @return {boolean}
 */
function strongPasswordCheckerII(password) {
    if (password.length < 8) {
        return false;
    }
    let mask = 0;
    for(let i = 0; i < password.length; ++i){
        const c = password[i];
        if (i && c == password[i - 1]) {
            return false;
        }
        if (c >= 'a' && c <= 'z') {
            mask |= 1;
        } else if (c >= 'A' && c <= 'Z') {
            mask |= 2;
        } else if (c >= '0' && c <= '9') {
            mask |= 4;
        } else {
            mask |= 8;
        }
    }
    return mask == 15;
}
```

### Go

> 源码：[2299 Strong Password Checker II.go](./2299%20Strong%20Password%20Checker%20II.go)

```go
// @desc see:https://leetcode.com/problems/strong-password-checker-ii/description/

func strongPasswordCheckerII(password string) bool {
	if len(password) < 8 {
		return false
	}
	mask := 0
	for i, c := range password {
		if i > 0 && byte(c) == password[i-1] {
			return false
		}
		if unicode.IsLower(c) {
			mask |= 1
		} else if unicode.IsUpper(c) {
			mask |= 2
		} else if unicode.IsDigit(c) {
			mask |= 4
		} else {
			mask |= 8
		}
	}
	return mask == 15
}
```

### Rust

> 源码：[2299 Strong Password Checker II.rs](./2299%20Strong%20Password%20Checker%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/strong-password-checker-ii/description/

impl Solution {
    pub fn strong_password_checker_ii(password: String) -> bool {
        let s = password.as_bytes();
        let n = password.len();
        if n < 8 {
            return false;
        }
        let mut mask = 0;
        let mut prev = b' ';
        for &c in s.iter() {
            if c == prev {
                return false;
            }
            mask |= if c.is_ascii_uppercase() {
                0b1000
            } else if c.is_ascii_lowercase() {
                0b100
            } else if c.is_ascii_digit() {
                0b10
            } else {
                0b1
            };
            prev = c;
        }
        mask == 0b1111
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2299](https://leetcode.cn/problems/strong-password-checker-ii/description/) · [LeetCode #2299](https://leetcode.com/problems/strong-password-checker-ii/description/)。
