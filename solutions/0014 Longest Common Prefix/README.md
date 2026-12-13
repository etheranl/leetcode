# [14. 最长公共前缀 (Longest Common Prefix)](https://leetcode.cn/problems/longest-common-prefix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-prefix/description/) | 源码：[JavaScript](./14%20Longest%20Common%20Prefix.js) · [Go](./14%20Longest%20Common%20Prefix.go) · [Rust](./14%20Longest%20Common%20Prefix.rs)

## 题目描述

<p>编写一个函数来查找字符串数组中的最长公共前缀。</p>

<p>如果不存在公共前缀，返回空字符串&nbsp;<code>""</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["flower","flow","flight"]
<strong>输出：</strong>"fl"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>strs = ["dog","racecar","car"]
<strong>输出：</strong>""
<strong>解释：</strong>输入不存在公共前缀。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 200</code></li>
	<li><code>0 &lt;= strs[i].length &lt;= 200</code></li>
	<li><code>strs[i]</code>&nbsp;如果非空，则仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符比较

> **思考**
>
> 拿第一个字符串作为候选前缀，再依次用其余字符串去截短它，时间复杂度为 $O(nm)$。 $n, m \le 200$，可以接受。字典树也能维护公共前缀，但对这道题而言结构过重。
>
> 公共前缀只会变短：某一列一旦对不上，更长的前缀不可能存在。把各串按列对齐，第 $i$ 列全部相同，才可能把前缀延长到位置 $i$。因此以 $\textit{strs}[0]$ 为基准按列比较，遇到长度不够或字符不同就立即返回，不必先建树。

我们以第一个字符串 $\textit{strs}[0]$ 为基准，依次比较后面的字符串的第 $i$ 个字符是否与 $\textit{strs}[0]$ 的第 $i$ 个字符相同，如果相同则继续比较下一个字符，否则返回 $\textit{strs}[0]$ 的前 $i$ 个字符。

遍历结束，说明所有字符串的前 $i$ 个字符都相同，返回 $\textit{strs}[0]$ 即可。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为字符串数组的长度以及字符串的最小长度。

## Solution Explanation (English)

### Solution 1: Character Comparison

> **Thinking**
>
> The first idea is to take the first string as the prefix and shrink it against each later string. $n,m\le 200$, so even a triple loop would pass. A trie works too, but it is heavier than this problem needs.
>
> The prefix only ever shrinks: once a column disagrees, a longer prefix cannot exist. Align the strings vertically; position $i$ can extend the prefix only if every string matches there.
>
> So we compare column by column against $\textit{strs}[0]$ and return as soon as a string is too short or a character differs. No trie.

We use the first string $\textit{strs}[0]$ as a benchmark, and compare whether the $i$-th character of the subsequent strings is the same as the $i$-th character of $\textit{strs}[0]$. If they are the same, we continue to compare the next character. Otherwise, we return the first $i$ characters of $\textit{strs}[0]$.

If the traversal ends, it means that the first $i$ characters of all strings are the same, and we return $\textit{strs}[0]$.

The time complexity is $O(nm)$, and the space complexity is $O(1)$, where $n$ and $m$ are the length of the string array and the minimum length of the strings, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["设基准前缀 prefix = strs[0]"]
    A --> B["遍历后续字符串 strs[i]"]
    B --> C["从 j = 0 逐位比较 prefix[j] 与 strs[i][j]"]
    C --> D["遇到不等或越界则截断 prefix = prefix[0..j]"]
    D --> E{"prefix 为空或所有串比较完?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最长公共前缀 prefix"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[14 Longest Common Prefix.js](./14%20Longest%20Common%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix/description/
 */

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  let prefix = strs[0];
  for (let i = 1; i < strs.length && prefix; i++) {
    let j = 0;
    while (j < prefix.length && j < strs[i].length && prefix[j] === strs[i][j]) j++;
    prefix = prefix.slice(0, j);
  }
  return prefix;
};
```

### Go

> 源码：[14 Longest Common Prefix.go](./14%20Longest%20Common%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-prefix/description/

func longestCommonPrefix(strs []string) string {
	n := len(strs)
	for i := range strs[0] {
		for j := 1; j < n; j++ {
			if len(strs[j]) <= i || strs[j][i] != strs[0][i] {
				return strs[0][:i]
			}
		}
	}
	return strs[0]
}
```

### Rust

> 源码：[14 Longest Common Prefix.rs](./14%20Longest%20Common%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-prefix/description/

impl Solution {
    pub fn longest_common_prefix(strs: Vec<String>) -> String {
        let mut len = strs.iter().map(|s| s.len()).min().unwrap();
        for i in (1..=len).rev() {
            let mut is_equal = true;
            let target = strs[0][0..i].to_string();
            if strs.iter().all(|s| target == s[0..i]) {
                return target;
            }
        }
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #14](https://leetcode.cn/problems/longest-common-prefix/description/) · [LeetCode #14](https://leetcode.com/problems/longest-common-prefix/description/)。
