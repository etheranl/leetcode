# [3136. 有效单词 (Valid Word)](https://leetcode.cn/problems/valid-word/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-word/description/) | 源码：[JavaScript](./3136%20Valid%20Word.js) · [Go](./3136%20Valid%20Word.go) · [Rust](./3136%20Valid%20Word.rs)

## 题目描述

<p><strong>有效单词</strong> 需要满足以下几个条件：</p>

<ul>
	<li><strong>至少 </strong>包含 3 个字符。</li>
	<li>由数字 0-9 和英文大小写字母组成。（不必包含所有这类字符。）</li>
	<li><strong>至少</strong> 包含一个 <strong>元音字母 </strong>。</li>
	<li><strong>至少</strong> 包含一个 <strong>辅音字母 </strong>。</li>
</ul>

<p>给你一个字符串 <code>word</code> 。如果 <code>word</code> 是一个有效单词，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code>、<code>'u'</code> 及其大写形式都属于<strong> 元音字母 </strong>。</li>
	<li>英文中的 <strong>辅音字母 </strong>是指那些除元音字母之外的字母。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "234Adas"</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>这个单词满足所有条件。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "b3"</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>这个单词的长度少于 3 且没有包含元音字母。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "a3$e"</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>这个单词包含了 <code>'$'</code> 字符且没有包含辅音字母。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 20</code></li>
	<li><code>word</code> 由英文大写和小写字母、数字、<code>'@'</code>、<code>'#'</code> 和 <code>'$'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 合法单词需长度至少 $3$、仅含字母数字，且同时出现元音与辅音。条件彼此独立，一次扫描即可判定。
>
> 无需自动机或多次遍历。非字母数字立即失败；字母再按元音集合分类。
>
> 先判长度，再维护 $\textit{has\_vowel}$ 与 $\textit{has\_consonant}$，结束时二者均为真则合法。

我们首先判断字符串的长度是否小于 3，如果是则返回 `false`。

然后我们遍历字符串，判断每个字符是否是字母或数字，如果不是则返回 `false`。否则我们判断该字符是否是元音字母，如果是则将 $\textit{has\_vowel}$ 置为 `true`，否则将 $\textit{has\_consonant}$ 置为 `true`。

最后，如果 $\textit{has\_vowel}$ 和 $\textit{has\_consonant}$ 都为 `true`，则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A valid word has length at least $3$, only alphanumerics, and at least one vowel and one consonant. The checks are independent and fit in one scan.
>
> No automaton is required. A non-alphanumeric character fails immediately; letters are classified by a vowel set.
>
> Reject short strings, then track $\textit{has\_vowel}$ and $\textit{has\_consonant}$. Both flags must be true at the end.

First, we check if the length of the string is less than 3. If it is, we return `false`.

Next, we iterate through the string, checking if each character is a letter or a number. If it's not, we return `false`. Otherwise, we check if the character is a vowel. If it is, we set $\textit{has\_vowel}$ to `true`. If it's not, we set $\textit{has\_consonant}$ to `true`.

Finally, if both $\textit{has\_vowel}$ and $\textit{has\_consonant}$ are `true`, we return `true`. Otherwise, we return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A{"长度小于 3?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["遍历每个字符检查是否字母或数字"]
    C --> D{"含非法字符?"}
    D -->|"是"| B
    D -->|"否"| E["分类标记 hasVowel 与 hasConsonant"]
    E --> Z(["二者均为真返回 true 否则 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3136 Valid Word.js](./3136%20Valid%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-word/description/
 */

/**
 * @param {string} word
 * @return {boolean}
 */
function isValid(word) {
    if (word.length < 3) {
        return false;
    }
    let hasVowel = false;
    let hasConsonant = false;
    const vowels = new Set([
        'a',
        'e',
        'i',
        'o',
        'u',
        'A',
        'E',
        'I',
        'O',
        'U'
    ]);
    for (const c of word){
        if (!c.match(/[a-zA-Z0-9]/)) {
            return false;
        }
        if (/[a-zA-Z]/.test(c)) {
            if (vowels.has(c)) {
                hasVowel = true;
            } else {
                hasConsonant = true;
            }
        }
    }
    return hasVowel && hasConsonant;
}
```

### Go

> 源码：[3136 Valid Word.go](./3136%20Valid%20Word.go)

```go
// @desc see:https://leetcode.com/problems/valid-word/description/

func isValid(word string) bool {
	if len(word) < 3 {
		return false
	}
	hasVowel := false
	hasConsonant := false
	vs := make([]bool, 26)
	for _, c := range "aeiou" {
		vs[c-'a'] = true
	}
	for _, c := range word {
		if unicode.IsLetter(c) {
			if vs[unicode.ToLower(c)-'a'] {
				hasVowel = true
			} else {
				hasConsonant = true
			}
		} else if !unicode.IsDigit(c) {
			return false
		}
	}
	return hasVowel && hasConsonant
}
```

### Rust

> 源码：[3136 Valid Word.rs](./3136%20Valid%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-word/description/

impl Solution {
    pub fn is_valid(word: String) -> bool {
        if word.len() < 3 {
            return false;
        }

        let mut has_vowel = false;
        let mut has_consonant = false;
        let vowels = ['a', 'e', 'i', 'o', 'u'];

        for c in word.chars() {
            if !c.is_alphanumeric() {
                return false;
            }
            if c.is_alphabetic() {
                let lower_c = c.to_ascii_lowercase();
                if vowels.contains(&lower_c) {
                    has_vowel = true;
                } else {
                    has_consonant = true;
                }
            }
        }

        has_vowel && has_consonant
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3136](https://leetcode.cn/problems/valid-word/description/) · [LeetCode #3136](https://leetcode.com/problems/valid-word/description/)。
