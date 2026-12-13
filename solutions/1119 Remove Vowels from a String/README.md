# [1119. 删去字符串中的元音 (Remove Vowels from a String) 🔒](https://leetcode.cn/problems/remove-vowels-from-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-vowels-from-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-vowels-from-a-string/description/) | 源码：[JavaScript](./1119%20Remove%20Vowels%20from%20a%20String.js) · [Go](./1119%20Remove%20Vowels%20from%20a%20String.go) · [Rust](./1119%20Remove%20Vowels%20from%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>&nbsp;，请你删去其中的所有元音字母&nbsp;<code>'a'</code>，<code>'e'</code>，<code>'i'</code>，<code>'o'</code>，<code>'u'</code>，并返回这个新字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcodeisacommunityforcoders"
<strong>输出：</strong>"ltcdscmmntyfrcdrs"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aeiou"
<strong>输出：</strong>""
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= S.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 过滤元音是逐字符判定，一次扫描并跳过 `aeiou` 即可拼出结果。多次调用替换函数会重复遍历，没有必要。

我们直接按照题目要求，遍历字符串，将不是元音字母的字符拼接到结果字符串中即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Dropping vowels is a per-character test: one scan that skips `aeiou` builds the answer. Repeated replace calls would walk the string several times for no gain.

We can directly traverse the string according to the requirements of the problem, and append characters that are not vowels to the result string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化结果缓冲并遍历每个字符 c"]
    A --> B{"c 属于元音字母 a, e, i, o, u?"}
    B -->|"是"| C["跳过该字符"]
    B -->|"否"| D["将 c 追加到结果字符串"]
    C -->|"继续遍历"| A
    D -->|"继续遍历"| A
    A -->|"遍历结束"| Z(["返回过滤后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1119 Remove Vowels from a String.js](./1119%20Remove%20Vowels%20from%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-vowels-from-a-string/description/
 */

function removeVowels(s) {
    return s.replace(/[aeiou]/g, '');
}
```

### Go

> 源码：[1119 Remove Vowels from a String.go](./1119%20Remove%20Vowels%20from%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/remove-vowels-from-a-string/description/

func removeVowels(s string) string {
	ans := []rune{}
	for _, c := range s {
		if !(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
			ans = append(ans, c)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1119 Remove Vowels from a String.rs](./1119%20Remove%20Vowels%20from%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-vowels-from-a-string/description/

impl Solution {
    pub fn remove_vowels(s: String) -> String {
        s.chars()
            .filter(|&c| !matches!(c, 'a' | 'e' | 'i' | 'o' | 'u'))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1119](https://leetcode.cn/problems/remove-vowels-from-a-string/description/) · [LeetCode #1119](https://leetcode.com/problems/remove-vowels-from-a-string/description/)。
