# [2068. 检查两个字符串是否几乎相等 (Check Whether Two Strings are Almost Equivalent)](https://leetcode.cn/problems/check-whether-two-strings-are-almost-equivalent/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-whether-two-strings-are-almost-equivalent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/description/) | 源码：[JavaScript](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.js) · [Go](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.go) · [Rust](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.rs)

## 题目描述

<p>如果两个字符串 <code>word1</code>&nbsp;和 <code>word2</code>&nbsp;中从 <code>'a'</code>&nbsp;到 <code>'z'</code>&nbsp;每一个字母出现频率之差都 <strong>不超过</strong>&nbsp;<code>3</code>&nbsp;，那么我们称这两个字符串&nbsp;<code>word1</code> 和&nbsp;<code>word2</code> <strong>几乎相等</strong>&nbsp;。</p>

<p>给你两个长度都为&nbsp;<code>n</code>&nbsp;的字符串&nbsp;<code>word1</code> 和&nbsp;<code>word2</code>&nbsp;，如果&nbsp;<code>word1</code>&nbsp;和&nbsp;<code>word2</code>&nbsp;<strong>几乎相等</strong>&nbsp;，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>一个字母 <code>x</code>&nbsp;的出现 <strong>频率</strong>&nbsp;指的是它在字符串中出现的次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>word1 = "aaaa", word2 = "bccb"
<b>输出：</b>false
<b>解释：</b>字符串 "aaaa" 中有 4 个 'a' ，但是 "bccb" 中有 0 个 'a' 。
两者之差为 4 ，大于上限 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>word1 = "abcdeef", word2 = "abaaacc"
<b>输出：</b>true
<b>解释：</b>word1 和 word2 中每个字母出现频率之差至多为 3 ：
- 'a' 在 word1 中出现了 1 次，在 word2 中出现了 4 次，差为 3 。
- 'b' 在 word1 中出现了 1 次，在 word2 中出现了 1 次，差为 0 。
- 'c' 在 word1 中出现了 1 次，在 word2 中出现了 2 次，差为 1 。
- 'd' 在 word1 中出现了 1 次，在 word2 中出现了 0 次，差为 1 。
- 'e' 在 word1 中出现了 2 次，在 word2 中出现了 0 次，差为 2 。
- 'f' 在 word1 中出现了 1 次，在 word2 中出现了 0 次，差为 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>word1 = "cccddabba", word2 = "babababab"
<b>输出：</b>true
<b>解释：</b>word1 和 word2 中每个字母出现频率之差至多为 3 ：
- 'a' 在 word1 中出现了 2 次，在 word2 中出现了 4 次，差为 2 。
- 'b' 在 word1 中出现了 2 次，在 word2 中出现了 5 次，差为 3 。
- 'c' 在 word1 中出现了 3 次，在 word2 中出现了 0 次，差为 3 。
- 'd' 在 word1 中出现了 2 次，在 word2 中出现了 0 次，差为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == word1.length == word2.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>word1</code> 和&nbsp;<code>word2</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 两串等长且 $n \le 100$，比较 $26$ 个字母的频次差是否都不超过 $3$。用一个计数器对 $\textit{word1}$ 加、对 $\textit{word2}$ 减，最后看绝对值。

我们可以创建一个长度为 $26$ 的数组 $\textit{cnt}$，记录两个字符串中每个字母出现的次数之差。最后遍历 $\textit{cnt}$，如果有任意一个字母出现的次数之差大于 $3$，则返回 `false`，否则返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串的长度；而 $C$ 是字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Equal-length strings with $n \le 100$: every letter's frequency gap must be at most $3$. One counter adds $\textit{word1}$ and subtracts $\textit{word2}$; then inspect absolute values.

We can create an array $\textit{cnt}$ of length $26$ to record the difference in the number of times each letter appears in the two strings. Then we traverse $\textit{cnt}$, if any letter appears the difference in the number of times greater than $3$, then return `false`, otherwise return `true`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string, and $C$ is the size of the character set, and in this question $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 word1 与 word2"]) --> A["初始化字母差值计数器 cnt"]
    A --> B["同步遍历两串: word1 字符加 1, word2 字符减 1"]
    B --> C["检查 cnt 中每个字母频次差"]
    C --> D{"存在绝对值大于 3 的频次差?"}
    D -->|"是"| E(["返回 false"])
    D -->|"否"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2068 Check Whether Two Strings are Almost Equivalent.js](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var checkAlmostEquivalent = function (word1, word2) {
    const m = new Map();
    for (let i = 0; i < word1.length; i++) {
        m.set(word1[i], (m.get(word1[i]) || 0) + 1);
        m.set(word2[i], (m.get(word2[i]) || 0) - 1);
    }
    for (const v of m.values()) {
        if (Math.abs(v) > 3) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[2068 Check Whether Two Strings are Almost Equivalent.go](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.go)

```go
// @desc see:https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/description/

func checkAlmostEquivalent(word1 string, word2 string) bool {
	cnt := [26]int{}
	for _, c := range word1 {
		cnt[c-'a']++
	}
	for _, c := range word2 {
		cnt[c-'a']--
	}
	for _, x := range cnt {
		if x > 3 || x < -3 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2068 Check Whether Two Strings are Almost Equivalent.rs](./2068%20Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent.rs)

```rust
// @desc see:https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/description/

impl Solution {
    pub fn check_almost_equivalent(word1: String, word2: String) -> bool {
        let mut counts = [0_i8; 26];

        for c in word1.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        for c in word2.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] -= 1;
        }

        counts.iter().all(|&count| matches!(count, -3..=3))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2068](https://leetcode.cn/problems/check-whether-two-strings-are-almost-equivalent/description/) · [LeetCode #2068](https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/description/)。
