# [290. 单词规律 (Word Pattern)](https://leetcode.cn/problems/word-pattern/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/word-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-pattern/description/) | 源码：[JavaScript](./290%20Word%20Pattern.js) · [Go](./290%20Word%20Pattern.go) · [Rust](./290%20Word%20Pattern.rs)

## 题目描述

<p>给定一种规律 <code>pattern</code>&nbsp;和一个字符串&nbsp;<code>s</code>&nbsp;，判断 <code>s</code>&nbsp;是否遵循相同的规律。</p>

<p>这里的&nbsp;<strong>遵循&nbsp;</strong>指完全匹配，例如，&nbsp;<code>pattern</code>&nbsp;里的每个字母和字符串&nbsp;<code>s</code><strong>&nbsp;</strong>中的每个非空单词之间存在着双向连接的对应规律。具体来说：</p>

<ul>
	<li><code>pattern</code>&nbsp;中的每个字母都 <strong>恰好</strong> 映射到 <code>s</code> 中的一个唯一单词。</li>
	<li><code>s</code> 中的每个唯一单词都 <strong>恰好</strong> 映射到&nbsp;<code>pattern</code> 中的一个字母。</li>
	<li>没有两个字母映射到同一个单词，也没有两个单词映射到同一个字母。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例1:</strong></p>

<pre>
<strong>输入:</strong> pattern = <code>"abba"</code>, s = <code>"dog cat cat dog"</code>
<strong>输出:</strong> true</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong>pattern = <code>"abba"</code>, s = <code>"dog cat cat fish"</code>
<strong>输出:</strong> false</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入:</strong> pattern = <code>"aaaa"</code>, s = <code>"dog cat cat dog"</code>
<strong>输出:</strong> false</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt;= 300</code></li>
	<li><code>pattern</code>&nbsp;只包含小写英文字母</li>
	<li><code>1 &lt;= s.length &lt;= 3000</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母和&nbsp;<code>' '</code></li>
	<li><code>s</code>&nbsp;<strong>不包含</strong> 任何前导或尾随对空格</li>
	<li><code>s</code>&nbsp;中每个单词都被 <strong>单个空格 </strong>分隔</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 模式与单词须一一对应，长度不等则否。与同构字符串相同，用两张表分别记录字符到单词、单词到字符。
>
> 一旦与已有映射冲突则失败。

我们先将字符串 $s$ 按照空格分割成单词数组 $ws$，如果 $\textit{pattern}$ 和 $ws$ 的长度不相等，直接返回 `false`。否则，我们使用两个哈希表 $d_1$ 和 $d_2$，分别记录 $\textit{pattern}$ 和 $ws$ 中每个字符和单词的对应关系。

接下来，我们遍历 $\textit{pattern}$ 和 $ws$，对于每个字符 $a$ 和单词 $b$，如果 $d_1$ 中存在 $a$ 的映射，且映射的单词不是 $b$，或者 $d_2$ 中存在 $b$ 的映射，且映射的字符不是 $a$，则返回 `false`。否则，我们将 $a$ 和 $b$ 的映射分别加入 $d_1$ 和 $d_2$ 中。

遍历结束后，返回 `true`。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是 $\textit{pattern}$ 和字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The pattern and the words must be bijections; unequal lengths fail. As with isomorphic strings, two maps record char-to-word and word-to-char.
>
> A conflict with an existing mapping fails.

First, we split the string $s$ into a word array $ws$ with spaces. If the length of $\textit{pattern}$ and $ws$ is not equal, return `false` directly. Otherwise, we use two hash tables $d_1$ and $d_2$ to record the correspondence between each character and word in $\textit{pattern}$ and $ws$.

Then, we traverse $\textit{pattern}$ and $ws$. For each character $a$ and word $b$, if there is a mapping for $a$ in $d_1$, and the mapped word is not $b$, or there is a mapping for $b$ in $d_2$, and the mapped character is not $a$, return `false`. Otherwise, we add the mapping of $a$ and $b$ to $d_1$ and $d_2$ respectively.

After the traversal, return `true`.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the length of $\textit{pattern}$ and string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 pattern 与 s"]) --> A["按空格切分 s 为 words 数组"]
    A --> B{"words.length ≠ pattern.length?"}
    B -->|"是"| Z(["返回 false"])
    B -->|"否"| C["双表 toWord 与 toChar 逐位校验"]
    C --> D{"字符与单词双向映射是否冲突?"}
    D -->|"是"| Z
    D -->|"否"| E(["全部匹配则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[290 Word Pattern.js](./290%20Word%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-pattern/description/
 */

/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function (pattern, s) {
  const words = s.split(' ');
  if (words.length !== pattern.length) return false;
  const toWord = new Map(), toChar = new Map();
  for (let i = 0; i < words.length; i++) {
    const ch = pattern[i], word = words[i];
    if (toWord.has(ch) ? toWord.get(ch) !== word : toChar.has(word)) return false;
    toWord.set(ch, word);
    toChar.set(word, ch);
  }
  return true;
};
```

### Go

> 源码：[290 Word Pattern.go](./290%20Word%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/word-pattern/description/

func wordPattern(pattern string, s string) bool {
	ws := strings.Split(s, " ")
	if len(ws) != len(pattern) {
		return false
	}
	d1 := map[rune]string{}
	d2 := map[string]rune{}
	for i, a := range pattern {
		b := ws[i]
		if v, ok := d1[a]; ok && v != b {
			return false
		}
		if v, ok := d2[b]; ok && v != a {
			return false
		}
		d1[a] = b
		d2[b] = a
	}
	return true
}
```

### Rust

> 源码：[290 Word Pattern.rs](./290%20Word%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/word-pattern/description/

use std::collections::HashMap;

impl Solution {
    pub fn word_pattern(pattern: String, s: String) -> bool {
        let cs1: Vec<char> = pattern.chars().collect();
        let cs2: Vec<&str> = s.split_whitespace().collect();
        let n = cs1.len();
        if n != cs2.len() {
            return false;
        }
        let mut map1 = HashMap::new();
        let mut map2 = HashMap::new();
        for i in 0..n {
            let c = cs1[i];
            let s = cs2[i];
            if !map1.contains_key(&c) {
                map1.insert(c, i);
            }
            if !map2.contains_key(&s) {
                map2.insert(s, i);
            }
            if map1.get(&c) != map2.get(&s) {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #290](https://leetcode.cn/problems/word-pattern/description/) · [LeetCode #290](https://leetcode.com/problems/word-pattern/description/)。
