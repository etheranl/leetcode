# [291. 单词规律 II (Word Pattern II) 🔒](https://leetcode.cn/problems/word-pattern-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/word-pattern-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-pattern-ii/description/) | 源码：[JavaScript](./291%20Word%20Pattern%20II.js) · [Go](./291%20Word%20Pattern%20II.go) · [Rust](./291%20Word%20Pattern%20II.rs)

## 题目描述

<p>给你一种规律&nbsp;<code>pattern</code>&nbsp;和一个字符串&nbsp;<code>s</code>，请你判断&nbsp;<code>s</code>&nbsp;是否和<em>&nbsp;</em><code>pattern</code>&nbsp;的规律<strong>相匹配</strong>。</p>

<p>如果存在单个字符到 <strong>非空</strong> 字符串的 <strong>双射映射</strong> ，那么字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;匹配<meta charset="UTF-8" />&nbsp;<code>pattern</code>&nbsp;，即：如果&nbsp;<meta charset="UTF-8" /><code>pattern</code>&nbsp;中的每个字符都被它映射到的字符串替换，那么最终的字符串则为 <code>s</code> 。<strong>双射</strong> 意味着映射双方一一对应，不会存在两个字符映射到同一个字符串，也不会存在一个字符分别映射到两个不同的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>pattern = "abab", s = "redblueredblue"
<strong>输出：</strong>true
<strong>解释：</strong>一种可能的映射如下：
'a' -&gt; "red"
'b' -&gt; "blue"</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>pattern = "aaaa", s = "asdasdasdasd"
<strong>输出：</strong>true
<strong>解释：</strong>一种可能的映射如下：
'a' -&gt; "asd"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>pattern = "aabb", s = "xyzabcxzyabc"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length, s.length &lt;= 20</code></li>
	<li><code>pattern</code> 和 <code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 模式字符对应的单词长度不固定，不能按空格切开。需枚举每个模式字符匹配的子串，并保持双向唯一。
>
> $\textit{dfs}(i,j)$ 尝试把 $s[j..k]$ 配给 $\textit{pattern}[i]$：已有映射须一致，否则在子串未被占用时绑定并继续，失败则回溯。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A pattern character may match a substring of any length, so we cannot split on spaces. We enumerate those substrings under a bijection.
>
> $\textit{dfs}(i,j)$ tries $s[j..k]$ for $\textit{pattern}[i]$: reuse an existing mapping if it matches, otherwise bind an unused substring and backtrack on failure.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 pattern 与 s"]) --> A["回溯 backtrack(pi, si), 维护映射表与已用词集合"]
    A --> B{"pi 与 si 同时到达末尾?"}
    B -->|"是"| C(["返回 true"])
    B -->|"否"| D{"pattern[pi] 已有映射 word?"}
    D -->|"是"| E["检查 s[si..] 是否以 word 开头并递归"]
    D -->|"否"| F["枚举未用子串 s[si..k] 绑定映射并递归"]
    E --> Z(["失败回溯, 全部失败返回 false"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[291 Word Pattern II.js](./291%20Word%20Pattern%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-pattern-ii/description/
 */

/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPatternMatch = function(pattern, s) {
  const charToWord = new Map();
  const usedWords = new Set();

  return backtrack(0, 0);

  function backtrack(patIndex, strIndex) {
    if (patIndex === pattern.length && strIndex === s.length) return true;
    if (patIndex >= pattern.length || strIndex >= s.length) return false;

    const char = pattern[patIndex];
    if (charToWord.has(char)) {
      const word = charToWord.get(char);
      if (!s.startsWith(word, strIndex)) return false;
      return backtrack(patIndex + 1, strIndex + word.length);
    }

    for (let i = strIndex + 1; i <= s.length; i++) {
      const word = s.slice(strIndex, i);
      if (usedWords.has(word)) continue;

      charToWord.set(char, word);
      usedWords.add(word);

      if (backtrack(patIndex + 1, strIndex + word.length)) return true;

      charToWord.delete(char);
      usedWords.delete(word);
    }

    return false;
  }
};
```

### Go

> 源码：[291 Word Pattern II.go](./291%20Word%20Pattern%20II.go)

```go
// @desc see:https://leetcode.com/problems/word-pattern-ii/description/

func wordPatternMatch(pattern string, s string) bool {
	m, n := len(pattern), len(s)
	vis := map[string]bool{}
	d := map[byte]string{}
	var dfs func(i, j int) bool
	dfs = func(i, j int) bool {
		if i == m && j == n {
			return true
		}
		if i == m || j == n || m-i > n-j {
			return false
		}
		c := pattern[i]
		for k := j + 1; k <= n; k++ {
			t := s[j:k]
			if v, ok := d[c]; ok && v == t {
				if dfs(i+1, k) {
					return true
				}
			}
			if _, ok := d[c]; !ok && !vis[t] {
				d[c] = t
				vis[t] = true
				if dfs(i+1, k) {
					return true
				}
				delete(d, c)
				vis[t] = false
			}
		}
		return false
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[291 Word Pattern II.rs](./291%20Word%20Pattern%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/word-pattern-ii/description/

use std::collections::HashSet;

impl Solution {
    pub fn word_pattern_match(pattern: String, s: String) -> bool {
        let mut map: Vec<&str> = vec![""; 26];
        let mut set: HashSet<&str> = HashSet::new();
        let n = pattern.len();
        let pattern: Vec<char> = pattern.chars().collect();
        Self::dfs(0, &mut map, &mut set, &pattern, &s, n)
    }

    fn dfs<'a>(
        start: usize,
        map: &mut Vec<&'a str>,
        set: &mut HashSet<&'a str>,
        pattern: &[char],
        s: &'a str,
        n: usize,
    ) -> bool {
        if start == n {
            s.is_empty()
        } else {
            let i = (pattern[start] as u8 - b'a') as usize;
            if !map[i].is_empty() {
                let size = map[i].len();
                if s.starts_with(&map[i]) {
                    Self::dfs(start + 1, map, set, pattern, &s[size..], n)
                } else {
                    false
                }
            } else {
                let k = s.len();
                for size in 1..=k {
                    let t = &s[..size];
                    if !set.contains(t) {
                        map[i] = t;
                        set.insert(t);
                        if Self::dfs(start + 1, map, set, pattern, &s[size..], n) {
                            return true;
                        }
                        map[i] = "";
                        set.remove(t);
                    }
                }
                false
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #291](https://leetcode.cn/problems/word-pattern-ii/description/) · [LeetCode #291](https://leetcode.com/problems/word-pattern-ii/description/)。
