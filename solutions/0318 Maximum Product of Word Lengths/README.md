# [318. 最大单词长度乘积 (Maximum Product of Word Lengths)](https://leetcode.cn/problems/maximum-product-of-word-lengths/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-word-lengths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-word-lengths/description/) | 源码：[JavaScript](./318%20Maximum%20Product%20of%20Word%20Lengths.js) · [Go](./318%20Maximum%20Product%20of%20Word%20Lengths.go) · [Rust](./318%20Maximum%20Product%20of%20Word%20Lengths.rs)

## 题目描述

<p>给你一个字符串数组&nbsp;<code>words</code> ，找出并返回 <code>length(words[i]) * length(words[j])</code>&nbsp;的最大值，并且这两个单词不含有公共字母。如果不存在这样的两个单词，返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>words = <code>["abcw","baz","foo","bar","xtfn","abcdef"]</code>
<strong>输出：</strong><code>16 
<strong>解释</strong></code><strong>：</strong><code>这两个单词为<strong> </strong>"abcw", "xtfn"</code>。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = <code>["a","ab","abc","d","cd","bcd","abcd"]</code>
<strong>输出：</strong><code>4 
<strong>解释</strong></code><strong>：</strong>这两个单词为 <code>"ab", "cd"</code>。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = <code>["a","aa","aaa","aaaa"]</code>
<strong>输出：</strong><code>0 
<strong>解释</strong></code><strong>：</strong><code>不存在这样的两个单词。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 1000</code></li>
	<li><code>words[i]</code>&nbsp;仅包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 两词无公共字母时长度乘积才计入。集合求交为 $O(\sigma)$，词数较多时需更快的正交判定。
>
> 把每个词压成 $26$ 位掩码，按位与为零即无公共字母。对每对 $i>j$ 检查掩码并更新最大乘积。 $n\le 1000$ 时 $O(n^2)$ 可接受。

题目需要我们找到两个没有公共字母的字符串，使得它们的长度乘积最大。我们可以将每个字符串用一个二进制数 $\textit{mask}[i]$ 表示，这个二进制数的每一位表示字符串中是否含有某个字母。如果两个字符串没有公共字母，那么这两个字符串对应的二进制数的按位与的结果为 $0$，即 $\textit{mask}[i] \& \textit{mask}[j] = 0$。

我们遍历每个字符串，对于当前遍历到的字符串 $\textit{words}[i]$，我们先算出对应的二进制数 $\textit{mask}[i]$，然后再遍历 $j \in [0, i)$ 的所有字符串 $\textit{words}[j]$，检查 $\textit{mask}[i] \& \textit{mask}[j] = 0$ 是否成立，如果成立就更新答案为 $\max(\textit{ans}, |\textit{words}[i]| \times |\textit{words}[j]|)$。

遍历结束后，返回答案即可。

时间复杂度 $O(n^2 + L)$，空间复杂度 $O(n)$。其中 $n$ 是字符串数组 $\textit{words}$ 的长度，而 $L$ 是字符串数组所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> A product counts only when two words share no letter. Set intersection is $O(\sigma)$ per pair; we need a cheaper disjointness test.
>
> Pack each word into a $26$-bit mask; bitwise AND zero means disjoint. Check every pair $i>j$ and keep the max product. $n\le 1000$ allows $O(n^2)$.

The problem requires us to find two strings without common letters, so that their length product is maximized. We can represent each string with a binary number $\textit{mask}[i]$, where each bit of this binary number indicates whether the string contains a certain letter. If two strings do not have common letters, then the bitwise AND result of the two binary numbers corresponding to these strings is $0$, that is, $\textit{mask}[i] \& \textit{mask}[j] = 0$.

We traverse each string. For the current string $\textit{words}[i]$ we are traversing, we first calculate the corresponding binary number $\textit{mask}[i]$, and then traverse all strings $\textit{words}[j]$ where $j \in [0, i)$. We check whether $\textit{mask}[i] \& \textit{mask}[j] = 0$ holds. If it holds, we update the answer to $\max(\textit{ans}, |\textit{words}[i]| \times |\textit{words}[j]|)$.

After the traversal, we return the answer.

The time complexity is $O(n^2 + L)$, and the space complexity is $O(n)$, where $n$ is the length of the string array $\textit{words}$, and $L$ is the sum of the lengths of all strings in the string array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["为每个词计算 26 位字母存在掩码 mask[i]"]
    A --> B["枚举所有单词对 (i, j)"]
    B --> C{"mask[i] & mask[j] 等于 0?"}
    C -->|"是"| D["无公共字母, 更新 max(len[i] × len[j])"]
    C -->|"否"| E["存在公共字母, 跳过"]
    D --> B
    E --> B
    B -->|"结束"| Z(["返回最大乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[318 Maximum Product of Word Lengths.js](./318%20Maximum%20Product%20of%20Word%20Lengths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-word-lengths/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var maxProduct = function (words) {
  const masks = words.map((word) => {
    let mask = 0;
    for (let i = 0; i < word.length; i++) mask |= 1 << (word.charCodeAt(i) - 97);
    return mask;
  });
  let best = 0;
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if ((masks[i] & masks[j]) === 0) best = Math.max(best, words[i].length * words[j].length);
    }
  }
  return best;
};
```

### Go

> 源码：[318 Maximum Product of Word Lengths.go](./318%20Maximum%20Product%20of%20Word%20Lengths.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-word-lengths/description/

func maxProduct(words []string) (ans int) {
	n := len(words)
	mask := make([]int, n)
	for i, s := range words {
		for _, c := range s {
			mask[i] |= 1 << (c - 'a')
		}
		for j, t := range words[:i] {
			if mask[i]&mask[j] == 0 {
				ans = max(ans, len(s)*len(t))
			}
		}
	}
	return
}
```

### Rust

> 源码：[318 Maximum Product of Word Lengths.rs](./318%20Maximum%20Product%20of%20Word%20Lengths.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-word-lengths/description/

impl Solution {
    pub fn max_product(words: Vec<String>) -> i32 {
        let mut result = 0;

        if words.len() > 1 {
            let mut word_ids = vec![0; words.len()];

            for (target, word) in word_ids.iter_mut().zip(&words) {
                for c in word.bytes() {
                    *target |= 1 << u32::from(c - b'a');
                }
            }

            for (i, lhs_id) in word_ids[..word_ids.len() - 1].iter().enumerate() {
                for (j, rhs_id) in word_ids.iter().enumerate().skip(i + 1) {
                    if lhs_id & rhs_id == 0 {
                        result = result.max(words[i].len() * words[j].len());
                    }
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #318](https://leetcode.cn/problems/maximum-product-of-word-lengths/description/) · [LeetCode #318](https://leetcode.com/problems/maximum-product-of-word-lengths/description/)。
