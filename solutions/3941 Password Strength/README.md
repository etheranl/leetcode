# [3941. 密码强度 (Password Strength)](https://leetcode.cn/problems/password-strength/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/password-strength/description/) · [LeetCode 英文题面](https://leetcode.com/problems/password-strength/description/) | 源码：[JavaScript](./3941%20Password%20Strength.js) · [Go](./3941%20Password%20Strength.go) · [Rust](./3941%20Password%20Strength.rs)

## 题目描述

<p>给你一个字符串 <code>password</code>。</p>

<p>密码的<strong>&nbsp;强度&nbsp;</strong>按照以下规则计算：</p>

<ul>
	<li>每个不同的小写字母（<code>'a'</code> 到 <code>'z'</code>）计 1 分。</li>
	<li>每个不同的大写字母（<code>'A'</code> 到 <code>'Z'</code>）计 2 分。</li>
	<li>每个不同的数字（<code>'0'</code> 到 <code>'9'</code>）计 3 分。</li>
	<li>每个来自集合 <code>"!@#$"</code> 的不同特殊字符计 5 分。</li>
</ul>

<p>每个字符最多只贡献一次分数，即使它出现多次也是如此。</p>

<p>返回一个整数，表示该密码的强度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">password = "aA1!"</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不同的字符为 <code>'a'</code>、<code>'A'</code>、<code>'1'</code> 和 <code>'!'</code>。</li>
	<li>因此，<code>strength = 1 + 2 + 3 + 5 = 11</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">password = "bbB11#"</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不同的字符为 <code>'b'</code>、<code>'B'</code>、<code>'1'</code> 和 <code>'#'</code>。</li>
	<li>因此，<code>strength = 1 + 2 + 3 + 5 = 11</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= password.length &lt;= 10<sup>5</sup></code></li>
	<li><code>password</code> 由大小写英文字母、数字以及来自 <code>"!@#$"</code> 的特殊字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 强度按「出现过的不同字符」计分，同一字符出现多次只计一次，因此先把串放入集合。
>
> 再按字符种类加分：小写 $1$、大写 $2$、数字 $3$、特殊字符 $5$。 $n\le 10^5$，一次建集加一次遍历即可。

我们将输入字符串中的每个字符存储在一个哈希表 $st$ 中，以便我们可以快速地检查每个字符是否已经出现过。

接下来，我们遍历哈希表 $st$ 中的每个字符，并根据题目中给出的规则计算密码的强度：

- 如果字符是小写字母（'a' 到 'z'），则强度增加 1 分。
- 如果字符是大写字母（'A' 到 'Z'），则强度增加 2 分。
- 如果字符是数字（'0' 到 '9'），则强度增加 3 分。
- 如果字符是特殊字符（来自集合 `"!@#$"`），则强度增加 5 分。

最后，我们返回计算得到的密码强度。

时间复杂度 $O(n)$，空间复杂度 $O(m)$。其中 $n$ 是输入字符串的长度，而 $m$ 是输入字符串中不同字符的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Strength scores each distinct character once, so the string is first inserted into a set.
>
> Points then follow the character class: $1$ for lowercase, $2$ for uppercase, $3$ for a digit, $5$ for a special. $n\le 10^5$, so one set-build plus one scan suffice.

We store each character in the input string in a hash set $st$, so we can quickly ensure each distinct character is counted only once.

Then, we iterate through each character in $st$ and compute the password strength according to the rules:

- If the character is a lowercase letter ('a' to 'z'), add 1 point.
- If the character is an uppercase letter ('A' to 'Z'), add 2 points.
- If the character is a digit ('0' to '9'), add 3 points.
- If the character is a special character (from the set `"!@#$"`), add 5 points.

Finally, return the computed password strength.

The time complexity is $O(n)$, and the space complexity is $O(m)$, where $n$ is the length of the input string, and $m$ is the number of distinct characters in the input string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密码字符串 password"]) --> A["存入 Set 集合去重得到唯一字符"]
    A --> B["遍历每个唯一字符 ch"]
    B --> C{"判断 ch 所属字符类别?"}
    C -->|"小写 / 大写"| D["按规则分别加 1 分或 2 分"]
    C -->|"数字 / 特殊"| E["按规则分别加 3 分或 5 分"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回总强度分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3941 Password Strength.js](./3941%20Password%20Strength.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/password-strength/description/
 */

/**
 * @param {string} password
 * @return {number}
 */
function passwordStrength(password) {
    const st = new Set(password);
    let ans = 0;
    for (const ch of st){
        if (/[a-z]/u.test(ch)) {
            ans += 1;
        } else if (/[A-Z]/u.test(ch)) {
            ans += 2;
        } else if (/\d/u.test(ch)) {
            ans += 3;
        } else {
            ans += 5;
        }
    }
    return ans;
}
```

### Go

> 源码：[3941 Password Strength.go](./3941%20Password%20Strength.go)

```go
// @desc see:https://leetcode.com/problems/password-strength/description/

func passwordStrength(password string) (ans int) {
	st := map[rune]struct{}{}

	for _, ch := range password {
		st[ch] = struct{}{}
	}

	for ch := range st {
		switch {
		case unicode.IsLower(ch):
			ans += 1
		case unicode.IsUpper(ch):
			ans += 2
		case unicode.IsDigit(ch):
			ans += 3
		default:
			ans += 5
		}
	}

	return
}
```

### Rust

> 源码：[3941 Password Strength.rs](./3941%20Password%20Strength.rs)

```rust
// @desc see:https://leetcode.com/problems/password-strength/description/

impl Solution {
    pub fn password_strength(password: String) -> i32 {
        let mut lower_cases = 0_u32;
        let mut upper_cases = 0_u32;
        let mut digits = 0_u16;
        let mut specials = 0_u8;

        for c in password.into_bytes() {
            match c {
                b'a'..=b'z' => lower_cases |= 1 << (c - b'a'),
                b'A'..=b'Z' => upper_cases |= 1 << (c - b'A'),
                b'0'..=b'9' => digits |= 1 << (c - b'0'),
                b'!' => specials |= 1,
                b'#' => specials |= 2,
                b'$' => specials |= 4,
                _ => specials |= 8,
            }
        }

        (lower_cases.count_ones() + upper_cases.count_ones() * 2 + digits.count_ones() * 3 + specials.count_ones() * 5)
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3941](https://leetcode.cn/problems/password-strength/description/) · [LeetCode #3941](https://leetcode.com/problems/password-strength/description/)。
