# [1961. 检查字符串是否为数组前缀 (Check If String Is a Prefix of Array)](https://leetcode.cn/problems/check-if-string-is-a-prefix-of-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-string-is-a-prefix-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/) | 源码：[JavaScript](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.js) · [Go](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.go) · [Rust](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符串数组 <code>words</code> ，请你判断 <code>s</code> 是否为 <code>words</code> 的 <strong>前缀字符串</strong> 。</p>

<p>字符串 <code>s</code> 要成为 <code>words</code> 的 <strong>前缀字符串</strong> ，需要满足：<code>s</code> 可以由 <code>words</code> 中的前 <code>k</code>（<code>k</code> 为 <strong>正数</strong> ）个字符串按顺序相连得到，且 <code>k</code> 不超过 <code>words.length</code> 。</p>

<p>如果 <code>s</code> 是 <code>words</code> 的 <strong>前缀字符串</strong> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "iloveleetcode", words = ["i","love","leetcode","apples"]
<strong>输出：</strong>true
<strong>解释：</strong>
s 可以由 "i"、"love" 和 "leetcode" 相连得到。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "iloveleetcode", words = ["apples","i","love","leetcode"]
<strong>输出：</strong>false
<strong>解释：</strong>
数组的前缀相连无法得到 s 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>words[i]</code> 和 <code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> $s$ 必须等于 $\textit{words}$ 某个前缀的拼接，多一个或少一个词都不行。累加词长，长度首次等于 $|s|$ 时比较拼接结果。
>
> 长度始终对不上则不是前缀字符串。不必在中途逐字符比对，一次拼接即可。

我们遍历数组 $\textit{words}$，用一个变量 $t$ 记录当前已经拼接的字符串，如果 $t$ 的长度大于 $s$ 的长度，说明 $s$ 不是 $\textit{words}$ 的前缀字符串，返回 $\textit{false}$；如果 $t$ 的长度等于 $s$ 的长度，返回 $t$ 是否等于 $s$。

遍历结束后，如果 $t$ 的长度小于 $s$ 的长度，说明 $s$ 不是 $\textit{words}$ 的前缀字符串，返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> $s$ must equal the concatenation of some prefix of $\textit{words}$, not more and not fewer. Accumulate lengths and, when they first equal $|s|$, compare the join.
>
> If no prefix matches the length, $s$ is not a prefix string.

We traverse the array $\textit{words}$, using a variable $t$ to record the currently concatenated string. If the length of $t$ is greater than the length of $s$, it means that $s$ is not a prefix string of $\textit{words}$, so we return $\textit{false}$; if the length of $t$ is equal to the length of $s$, we return whether $t$ is equal to $s$.

At the end of the traversal, if the length of $t$ is less than the length of $s$, it means that $s$ is not a prefix string of $\textit{words}$, so we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 words"]) --> A["初始化列表 t 与累加长度 m = 0"]
    A --> B["遍历 words 中单词 w，m += len(w)"]
    B --> C{"m 大于 len(s)?"}
    C -->|"是"| Z(["返回 false"])
    C -->|"否"| D{"将 w 加入 t 后 m == len(s)?"}
    D -->|"是"| E(["返回 t 拼接是否等于 s"])
    D -->|"否"| B
    B -->|"遍历结束"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1961 Check If String Is a Prefix of Array.js](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
function isPrefixString(s, words) {
    const t = [];
    const n = s.length;
    let m = 0;
    for (const w of words){
        m += w.length;
        if (m > n) {
            return false;
        }
        t.push(w);
        if (m === n) {
            return s === t.join('');
        }
    }
    return false;
}
```

### Go

> 源码：[1961 Check If String Is a Prefix of Array.go](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/

func isPrefixString(s string, words []string) bool {
	t := strings.Builder{}
	for _, w := range words {
		t.WriteString(w)
		if t.Len() > len(s) {
			return false
		}
		if t.Len() == len(s) {
			return t.String() == s
		}
	}
	return false
}
```

### Rust

> 源码：[1961 Check If String Is a Prefix of Array.rs](./1961%20Check%20If%20String%20Is%20a%20Prefix%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/

impl Solution {
    pub fn is_prefix_string(s: String, words: Vec<String>) -> bool {
        let mut s = s.as_str();

        for word in words {
            if let Some(next_s) = s.strip_prefix(word.as_str()) {
                s = next_s;
            } else {
                return s.is_empty();
            }
        }

        s.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1961](https://leetcode.cn/problems/check-if-string-is-a-prefix-of-array/description/) · [LeetCode #1961](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/)。
