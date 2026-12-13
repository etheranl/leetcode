# [1410. HTML 实体解析器 (HTML Entity Parser)](https://leetcode.cn/problems/html-entity-parser/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/html-entity-parser/description/) · [LeetCode 英文题面](https://leetcode.com/problems/html-entity-parser/description/) | 源码：[JavaScript](./1410%20HTML%20Entity%20Parser.js) · [Go](./1410%20HTML%20Entity%20Parser.go) · [Rust](./1410%20HTML%20Entity%20Parser.rs)

## 题目描述

<p>「HTML&nbsp;实体解析器」 是一种特殊的解析器，它将 HTML 代码作为输入，并用字符本身替换掉所有这些特殊的字符实体。</p>

<p>HTML 里这些特殊字符和它们对应的字符实体包括：</p>

<ul>
	<li><strong>双引号：</strong>字符实体为&nbsp;<code>&amp;quot;</code>&nbsp;，对应的字符是&nbsp;<code>&quot;</code>&nbsp;。</li>
	<li><strong>单引号：</strong>字符实体为&nbsp;<code>&amp;apos;</code>&nbsp;，对应的字符是&nbsp;<code>&#39;</code>&nbsp;。</li>
	<li><strong>与符号：</strong>字符实体为&nbsp;<code>&amp;amp;</code>&nbsp;，对应对的字符是&nbsp;<code>&amp;</code>&nbsp;。</li>
	<li><strong>大于号：</strong>字符实体为&nbsp;<code>&amp;gt;</code>&nbsp;，对应的字符是&nbsp;<code>&gt;</code>&nbsp;。</li>
	<li><strong>小于号：</strong>字符实体为&nbsp;<code>&amp;lt;</code>&nbsp;，对应的字符是&nbsp;<code>&lt;</code>&nbsp;。</li>
	<li><strong>斜线号：</strong>字符实体为&nbsp;<code>&amp;frasl;</code>&nbsp;，对应的字符是&nbsp;<code>/</code>&nbsp;。</li>
</ul>

<p>给你输入字符串&nbsp;<code>text</code>&nbsp;，请你实现一个 HTML&nbsp;实体解析器，返回解析器解析后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>text = &quot;&amp;amp; is an HTML entity but &amp;ambassador; is not.&quot;
<strong>输出：</strong>&quot;&amp; is an HTML entity but &amp;ambassador; is not.&quot;
<strong>解释：</strong>解析器把字符实体 &amp;amp; 用 &amp; 替换
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>text = &quot;and I quote: &amp;quot;...&amp;quot;&quot;
<strong>输出：</strong>&quot;and I quote: \&quot;...\&quot;&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>text = &quot;Stay home! Practice on Leetcode :)&quot;
<strong>输出：</strong>&quot;Stay home! Practice on Leetcode :)&quot;
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>text = &quot;x &amp;gt; y &amp;amp;&amp;amp; x &amp;lt; y is always false&quot;
<strong>输出：</strong>&quot;x &gt; y &amp;&amp; x &lt; y is always false&quot;
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>text = &quot;leetcode.com&amp;frasl;problemset&amp;frasl;all&quot;
<strong>输出：</strong>&quot;leetcode.com/problemset/all&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 10^5</code></li>
	<li>字符串可能包含 256 个ASCII 字符中的任意字符。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 实体最长为 $7$ 个字符，且种类固定。 $n\le 10^5$ 时，从每个位置尝试匹配长度为 $1$～ $7$ 的前缀即可，无需通用解析器。
>
> 用哈希表保存实体到字符的映射。扫描时若 $s[i:i+\ell]$ 命中某实体则替换并跳过，否则输出当前字符。这样 `&amp;gt;` 会按最长（实为先匹配到的实体）正确拆成 `&` 与 `gt;`。

我们可以使用哈希表来存储每个字符实体对应的字符，然后遍历字符串，当遇到字符实体时，我们就将其替换为对应的字符。

时间复杂度 $O(nl)$，空间复杂度 $O(l)$。其中 $n$ 是字符串的长度，而 $l$ 是字符实体的总长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> Entities are at most $7$ characters and come from a fixed set. For $n\le 10^5$, trying prefixes of length $1$– $7$ at each index is enough.
>
> Map each entity to its character. On a hit, emit the replacement and skip ahead; otherwise emit the current character. This also handles overlapping cases such as `&amp;gt;`.

We can use a hash table to store the corresponding character for each character entity. Then, we traverse the string, and when we encounter a character entity, we replace it with the corresponding character.

The time complexity is $O(nl)$, and the space complexity is $O(l)$, where $n$ is the length of the string, and $l$ is the total length of the character entities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本串 text"]) --> A["建立 6 种 HTML 实体到字符的哈希映射"]
    A --> B["初始化指针 i = 0 与结果串 ans"]
    B --> C{"i 小于 text 长度?"}
    C -->|"否"| Z(["返回解析后的字符串 ans"])
    C -->|"是"| D["尝试截取长度 1 到 7 的前缀匹配哈希表"]
    D --> E{"命中已知 HTML 实体?"}
    E -->|"是"| F["追加对应字符，i 前移实体长度"]
    E -->|"否"| G["原样追加 text[i]，i 加 1"]
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1410 HTML Entity Parser.js](./1410%20HTML%20Entity%20Parser.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/html-entity-parser/description/
 */

/**
 * @param {string} text
 * @return {string}
 */
function entityParser(text) {
    const d = {
        '&quot;': '"',
        '&apos;': "'",
        '&amp;': '&',
        '&gt;': '>',
        '&lt;': '<',
        '&frasl;': '/'
    };
    let ans = '';
    let i = 0;
    const n = text.length;
    while(i < n){
        let found = false;
        for(let l = 1; l < 8; ++l){
            const j = i + l;
            if (j <= n) {
                const t = text.substring(i, j);
                if (d.hasOwnProperty(t)) {
                    ans += d[t];
                    i = j;
                    found = true;
                    break;
                }
            }
        }
        if (!found) {
            ans += text[i++];
        }
    }
    return ans;
}
```

### Go

> 源码：[1410 HTML Entity Parser.go](./1410%20HTML%20Entity%20Parser.go)

```go
// @desc see:https://leetcode.com/problems/html-entity-parser/description/

func entityParser(text string) string {
	d := map[string]string{
		"&quot;":  "\"",
		"&apos;":  "'",
		"&amp;":   "&",
		"&gt;":    ">",
		"&lt;":    "<",
		"&frasl;": "/",
	}
	var ans strings.Builder
	i, n := 0, len(text)

	for i < n {
		found := false
		for l := 1; l < 8; l++ {
			j := i + l
			if j <= n {
				t := text[i:j]
				if val, ok := d[t]; ok {
					ans.WriteString(val)
					i = j
					found = true
					break
				}
			}
		}
		if !found {
			ans.WriteByte(text[i])
			i++
		}
	}

	return ans.String()
}
```

### Rust

> 源码：[1410 HTML Entity Parser.rs](./1410%20HTML%20Entity%20Parser.rs)

```rust
// @desc see:https://leetcode.com/problems/html-entity-parser/description/

impl Solution {
    pub fn entity_parser(text: String) -> String {
        let mut result = Vec::new();
        let mut bytes = text.as_bytes();

        loop {
            let (c, rest) = match bytes {
                [b'&', b'q', b'u', b'o', b't', b';', rest @ ..] => (b'"', rest),
                [b'&', b'a', b'p', b'o', b's', b';', rest @ ..] => (b'\'', rest),
                [b'&', b'a', b'm', b'p', b';', rest @ ..] => (b'&', rest),
                [b'&', b'g', b't', b';', rest @ ..] => (b'>', rest),
                [b'&', b'l', b't', b';', rest @ ..] => (b'<', rest),
                [b'&', b'f', b'r', b'a', b's', b'l', b';', rest @ ..] => (b'/', rest),
                [c, rest @ ..] => (*c, rest),
                [] => break,
            };

            result.push(c);
            bytes = rest;
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1410](https://leetcode.cn/problems/html-entity-parser/description/) · [LeetCode #1410](https://leetcode.com/problems/html-entity-parser/description/)。
