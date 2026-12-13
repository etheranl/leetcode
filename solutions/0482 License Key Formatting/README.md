# [482. 密钥格式化 (License Key Formatting)](https://leetcode.cn/problems/license-key-formatting/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/license-key-formatting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/license-key-formatting/description/) | 源码：[JavaScript](./482%20License%20Key%20Formatting.js) · [Go](./482%20License%20Key%20Formatting.go) · [Rust](./482%20License%20Key%20Formatting.rs)

## 题目描述

<p>给定一个许可密钥字符串 <code>s</code>，仅由字母、数字字符和破折号组成。字符串由 <code>n</code> 个破折号分成 <code>n + 1</code> 组。你也会得到一个整数 <code>k</code> 。</p>

<p>我们想要重新格式化字符串&nbsp;<code>s</code>，使每一组包含 <code>k</code> 个字符，除了第一组，它可以比 <code>k</code> 短，但仍然必须包含至少一个字符。此外，两组之间必须插入破折号，并且应该将所有小写字母转换为大写字母。</p>

<p>返回 <em>重新格式化的许可密钥</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>S = "5F3Z-2e-9-w", k = 4
<strong>输出：</strong>"5F3Z-2E9W"
<strong>解释：</strong>字符串 S 被分成了两个部分，每部分 4 个字符；
&nbsp;    注意，两个额外的破折号需要删掉。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>S = "2-5g-3-J", k = 2
<strong>输出：</strong>"2-5G-3J"
<strong>解释：</strong>字符串 S 被分成了 3 个部分，按照前面的规则描述，第一部分的字符可以少于给定的数量，其余部分皆为 2 个字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含字母、数字和破折号&nbsp;<code>'-'</code>.</li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 去掉旧破折号后，从右每 $k$ 个字符一组，第一组可以更短，字母须大写。从右扫描再反转也可以，但要先知道第一组长度。
>
> 有效字符个数对 $k$ 取模得到第一组长度（模为 $0$ 则整组为 $k$）。从左写入大写，计数用尽就加破折号并重置为 $k$，最后去掉可能多写的尾部破折号。
>
> 第一组长度先算出来，从左输出就能保持「首组较短」而不用二次反转。

我们先统计出字符串 $s$ 中除去破折号之外的字符个数，并对 $k$ 取模，得到第一组字符的个数。如果为 $0$，则第一组字符个数为 $k$，否则为取模的结果。

接着我们遍历字符串 $s$，对于每个字符，如果是破折号，则跳过；否则将其转换为大写字母，并将其加入答案字符串中。同时，我们维护一个计数器 $\textit{cnt}$，表示当前组还剩余的字符个数，当 $\textit{cnt}$ 减为 $0$ 时，我们需要更新 $\textit{cnt}$ 为 $k$，并且如果当前字符不是最后一个字符，我们需要在答案字符串中加入一个破折号。

最后，我们移除答案字符串末尾的破折号，并返回答案字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> After dropping old dashes, groups of $k$ characters are written from the right; the first group may be shorter, and letters must be upper case. A right-to-left scan plus a reverse works, but we need the first group's length anyway.
>
> The count of alphanumerics modulo $k$ is that first length ($k$ when the remainder is $0$). Write upper-case characters from the left, insert a dash when the counter hits zero, and strip a trailing dash.
>
> Knowing the first group length up front lets a left-to-right pass keep the short head without a second reverse.

First, we count the number of characters in the string $s$ excluding the hyphens, and take the modulus of $k$ to determine the number of characters in the first group. If it is $0$, then the number of characters in the first group is $k$; otherwise, it is the result of the modulus operation.

Next, we iterate through the string $s$. For each character, if it is a hyphen, we skip it; otherwise, we convert it to an uppercase letter and add it to the answer string. Meanwhile, we maintain a counter $\textit{cnt}$, representing the remaining number of characters in the current group. When $\textit{cnt}$ decreases to $0$, we need to update $\textit{cnt}$ to $k$, and if the current character is not the last one, we need to add a hyphen to the answer string.

Finally, we remove the hyphen at the end of the answer string and return the answer string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密钥串 s 与分组大小 k"]) --> A["移除所有破折号并将字母全部转为大写"]
    A --> B["从字符串末尾向前每次截取长度为 k 的子串"]
    B --> C["将各分段存入数组 parts 直到到达头部"]
    C --> D["反转 parts 数组并用 '-' 连接成完整密钥"]
    D --> Z(["返回格式化后的密钥串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[482 License Key Formatting.js](./482%20License%20Key%20Formatting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/license-key-formatting/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var licenseKeyFormatting = function (s, k) {
  const chars = s.replace(/-/g, '').toUpperCase(), parts = [];
  for (let end = chars.length; end > 0; end -= k) parts.push(chars.slice(Math.max(0, end - k), end));
  return parts.reverse().join('-');
};
```

### Go

> 源码：[482 License Key Formatting.go](./482%20License%20Key%20Formatting.go)

```go
// @desc see:https://leetcode.com/problems/license-key-formatting/description/

func licenseKeyFormatting(s string, k int) string {
	n := len(s)
	cnt := (n - strings.Count(s, "-")) % k
	if cnt == 0 {
		cnt = k
	}

	var ans strings.Builder
	for i := 0; i < n; i++ {
		c := s[i]
		if c == '-' {
			continue
		}
		if cnt == 0 {
			cnt = k
			ans.WriteByte('-')
		}
		ans.WriteRune(unicode.ToUpper(rune(c)))
		cnt--
	}

	return ans.String()
}
```

### Rust

> 源码：[482 License Key Formatting.rs](./482%20License%20Key%20Formatting.rs)

```rust
// @desc see:https://leetcode.com/problems/license-key-formatting/description/

impl Solution {
    pub fn license_key_formatting(s: String, k: i32) -> String {
        let k = k as usize;
        let letters = s.bytes().filter(|&x| x != b'-').count();

        let mut iter = s
            .bytes()
            .filter_map(|x| if x == b'-' { None } else { Some(x.to_ascii_uppercase()) });

        let (first_group_size, rest_groups) = if letters % k == 0 {
            (k, (letters / k).saturating_sub(1))
        } else {
            (letters % k, letters / k)
        };

        let mut result = Vec::with_capacity(letters + rest_groups);

        result.extend(iter.by_ref().take(first_group_size));

        for _ in 0..rest_groups {
            result.push(b'-');
            result.extend(iter.by_ref().take(k));
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #482](https://leetcode.cn/problems/license-key-formatting/description/) · [LeetCode #482](https://leetcode.com/problems/license-key-formatting/description/)。
