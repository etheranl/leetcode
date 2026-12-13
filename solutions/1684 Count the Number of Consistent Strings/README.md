# [1684. 统计一致字符串的数目 (Count the Number of Consistent Strings)](https://leetcode.cn/problems/count-the-number-of-consistent-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-consistent-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-consistent-strings/description/) | 源码：[JavaScript](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.js) · [Go](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.go) · [Rust](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.rs)

## 题目描述

<p>给你一个由不同字符组成的字符串 <code>allowed</code> 和一个字符串数组 <code>words</code> 。如果一个字符串的每一个字符都在 <code>allowed</code> 中，就称这个字符串是 <strong>一致字符串 </strong>。</p>

<p>请你返回 <code>words</code> 数组中 <strong>一致字符串</strong> 的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>allowed = "ab", words = ["ad","bd","aaab","baa","badab"]
<b>输出：</b>2
<b>解释：</b>字符串 "aaab" 和 "baa" 都是一致字符串，因为它们只包含字符 'a' 和 'b' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>allowed = "abc", words = ["a","b","c","ab","ac","bc","abc"]
<b>输出：</b>7
<b>解释：</b>所有字符串都是一致的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>allowed = "cad", words = ["cc","acd","b","ba","bac","bad","ac","d"]
<b>输出：</b>4
<b>解释：</b>字符串 "cc"，"acd"，"ac" 和 "d" 是一致字符串。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 10<sup>4</sup></code></li>
	<li><code>1 <= allowed.length <=<sup> </sup>26</code></li>
	<li><code>1 <= words[i].length <= 10</code></li>
	<li><code>allowed</code> 中的字符 <strong>互不相同</strong> 。</li>
	<li><code>words[i]</code> 和 <code>allowed</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 一致串的每个字符都出现在 $\textit{allowed}$ 中。把 $\textit{allowed}$ 放进集合，对每个单词检查字符是否都在集合内。

一种比较直接的思路是，用哈希表或数组 $s$ 记录 $\textit{allowed}$ 中的字符。然后遍历 `words` 数组，对于每个字符串 $w$，判断其是否由 $\textit{allowed}$ 中的字符组成。若是，答案加一。

时间复杂度 $O(m)$，空间复杂度 $O(C)$。其中 $m$ 为所有字符串的总长度，而 $C$ 为 $\textit{allowed}$ 字符集的大小。本题中 $C \leq 26$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> A consistent word uses only letters from $\textit{allowed}$. Put $\textit{allowed}$ in a set and test that every character of each word is inside it.

A straightforward approach is to use a hash table or array $s$ to record the characters in $\textit{allowed}$. Then iterate over the `words` array, for each string $w$, determine whether it is composed of characters in $\textit{allowed}$. If so, increment the answer.

The time complexity is $O(m)$, and the space complexity is $O(C)$, where $m$ is the total length of all strings, and $C$ is the size of the character set $\textit{allowed}$. In this problem, $C \leq 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 allowed 与 words"]) --> A["将 allowed 字符存入集合 set，ans = words.length"]
    A --> B["遍历每个单词 word"]
    B --> C["遍历 word 中的字符 c"]
    C --> D{"c 是否在 set 中?"}
    D -->|"否"| E["ans 减 1 并跳出当前单词"]
    D -->|"是"| C
    E --> B
    B --> Z(["所有单词检查完毕，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1684 Count the Number of Consistent Strings.js](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-consistent-strings/description/
 */

/**
 * @param {string} allowed
 * @param {string[]} words
 * @return {number}
 */
function countConsistentStrings(allowed, words) {
    const set = new Set([
        ...allowed
    ]);
    const n = words.length;
    let ans = n;
    for (const word of words){
        for (const c of word){
            if (!set.has(c)) {
                ans--;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1684 Count the Number of Consistent Strings.go](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-consistent-strings/description/

func countConsistentStrings(allowed string, words []string) (ans int) {
	s := [26]bool{}
	for _, c := range allowed {
		s[c-'a'] = true
	}
	check := func(w string) bool {
		for _, c := range w {
			if !s[c-'a'] {
				return false
			}
		}
		return true
	}
	for _, w := range words {
		if check(w) {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[1684 Count the Number of Consistent Strings.rs](./1684%20Count%20the%20Number%20of%20Consistent%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-consistent-strings/description/

impl Solution {
    pub fn count_consistent_strings(allowed: String, words: Vec<String>) -> i32 {
        let n = words.len();
        let mut make = [false; 26];
        for c in allowed.as_bytes() {
            make[(c - b'a') as usize] = true;
        }
        let mut ans = n as i32;
        for word in words.iter() {
            for c in word.as_bytes().iter() {
                if !make[(c - b'a') as usize] {
                    ans -= 1;
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1684](https://leetcode.cn/problems/count-the-number-of-consistent-strings/description/) · [LeetCode #1684](https://leetcode.com/problems/count-the-number-of-consistent-strings/description/)。
