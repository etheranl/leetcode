# [524. 通过删除字母匹配到字典里最长单词 (Longest Word in Dictionary through Deleting)](https://leetcode.cn/problems/longest-word-in-dictionary-through-deleting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-word-in-dictionary-through-deleting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/) | 源码：[JavaScript](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.js) · [Go](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.go) · [Rust](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符串数组 <code>dictionary</code> ，找出并返回&nbsp;<code>dictionary</code> 中最长的字符串，该字符串可以通过删除 <code>s</code> 中的某些字符得到。</p>

<p>如果答案不止一个，返回长度最长且字母序最小的字符串。如果答案不存在，则返回空字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abpcplea", dictionary = ["ale","apple","monkey","plea"]
<strong>输出：</strong>"apple"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abpcplea", dictionary = ["a","b","c"]
<strong>输出：</strong>"a"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>1 &lt;= dictionary.length &lt;= 1000</code></li>
	<li><code>1 &lt;= dictionary[i].length &lt;= 1000</code></li>
	<li><code>s</code> 和 <code>dictionary[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：判断子序列

> **思考**
>
> 要从字典里选一个可通过删除 $s$ 中字符得到的最长串，并列时取字典序最小。对 $s$ 的每个子序列查字典不现实。
>
> 反过来对字典中每个词判断它是否为 $s$ 的子序列，双指针一次扫描即可。同时用长度优先、字典序其次的规则维护当前最优。字典大小与词长均不大，总代价可接受。

我们定义一个函数 $\textit{check}(s, t)$，用于判断字符串 $s$ 是否是字符串 $t$ 的子序列。我们可以使用双指针的方法，初始化两个指针 $i$ 和 $j$ 分别指向字符串 $s$ 和字符串 $t$ 的开头，然后不断移动指针 $j$，如果 $s[i]$ 和 $t[j]$ 相等，则移动指针 $i$，最后判断 $i$ 是否等于 $s$ 的长度即可。若 $i$ 等于 $s$ 的长度，则说明 $s$ 是 $t$ 的子序列。

我们初始化答案字符串 $\textit{ans}$ 为空字符串，然后遍历数组 $\textit{dictionary}$ 中的每个字符串 $t$，如果 $t$ 是 $s$ 的子序列，并且 $t$ 的长度大于 $\textit{ans}$ 的长度，或者 $t$ 的长度等于 $\textit{ans}$ 的长度且 $t$ 字典序小于 $\textit{ans}$，则更新 $\textit{ans}$ 为 $t$。

时间复杂度 $O(d(m + n))$，空间复杂度 $O(1)$。其中 $d$ 是字符串列表的长度，而 $m$ 和 $n$ 分别是字符串 $s$ 的长度和字符串列表中字符串的平均长度。

## Solution Explanation (English)

### Solution 1: Subsequence Judgment

> **Thinking**
>
> We want the longest dictionary word that is a subsequence of $s$, breaking ties lexicographically. Enumerating subsequences of $s$ is unrealistic.
>
> Test each dictionary word as a subsequence of $s$ with two pointers, and keep the best by length then lexicographic order. Dictionary size and word length are modest, so the total cost is acceptable.

We define a function $\textit{check}(s, t)$ to determine whether string $s$ is a subsequence of string $t$. We can use a two-pointer approach, initializing two pointers $i$ and $j$ to point to the beginning of strings $s$ and $t$ respectively, then continuously move pointer $j$. If $s[i]$ equals $t[j]$, then move pointer $i$. Finally, check if $i$ equals the length of $s$. If $i$ equals the length of $s$, it means $s$ is a subsequence of $t$.

We initialize the answer string $\textit{ans}$ as an empty string. Then, we iterate through each string $t$ in the array $\textit{dictionary}$. If $t$ is a subsequence of $s$, and the length of $t$ is greater than the length of $\textit{ans}$, or the length of $t$ is equal to the length of $\textit{ans}$ but $t$ is lexicographically smaller than $\textit{ans}$, then we update $\textit{ans}$ to $t$.

The time complexity is $O(d(m + n))$, and the space complexity is $O(1)$, where $d$ is the length of the string list, and $m$ and $n$ are the lengths of string $s$ and the average length of strings in the list, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s 与字典 dictionary"]) --> A["遍历字典单词 word, 初始化最优答案 best 为空"]
    A --> B{"word 长度小于 best 或同长但字典序 ≥ best?"}
    B -->|"是"| A
    B -->|"否"| C["双指针扫描检查 word 是否为 s 的子序列"]
    C --> D{"匹配成功?"}
    D -->|"是"| E["更新最优解 best = word"]
    D -->|"否"| A
    E --> A
    A --> Z(["遍历结束返回 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[524 Longest Word in Dictionary through Deleting.js](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/
 */

/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {string}
 */
var findLongestWord = function (s, dictionary) {
  let best = '';
  for (const word of dictionary) {
    if (word.length < best.length || (word.length === best.length && word >= best)) continue;
    let i = 0;
    for (let j = 0; j < s.length && i < word.length; j++) if (word[i] === s[j]) i++;
    if (i === word.length) best = word;
  }
  return best;
};
```

### Go

> 源码：[524 Longest Word in Dictionary through Deleting.go](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.go)

```go
// @desc see:https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/

func findLongestWord(s string, dictionary []string) string {
	ans := ""
	check := func(s, t string) bool {
		m, n := len(s), len(t)
		i := 0
		for j := 0; i < m && j < n; j++ {
			if s[i] == t[j] {
				i++
			}
		}
		return i == m
	}
	for _, t := range dictionary {
		a, b := len(ans), len(t)
		if check(t, s) && (a < b || (a == b && ans > t)) {
			ans = t
		}
	}
	return ans
}
```

### Rust

> 源码：[524 Longest Word in Dictionary through Deleting.rs](./524%20Longest%20Word%20in%20Dictionary%20through%20Deleting.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/

impl Solution {
    pub fn find_longest_word(s: String, dictionary: Vec<String>) -> String {
        let mut ans = String::new();
        for t in dictionary {
            let a = ans.len();
            let b = t.len();
            if Self::check(&t, &s) && (a < b || (a == b && t < ans)) {
                ans = t;
            }
        }
        ans
    }

    fn check(s: &str, t: &str) -> bool {
        let (m, n) = (s.len(), t.len());
        let mut i = 0;
        let mut j = 0;
        let s: Vec<char> = s.chars().collect();
        let t: Vec<char> = t.chars().collect();

        while i < m && j < n {
            if s[i] == t[j] {
                i += 1;
            }
            j += 1;
        }
        i == m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #524](https://leetcode.cn/problems/longest-word-in-dictionary-through-deleting/description/) · [LeetCode #524](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/)。
