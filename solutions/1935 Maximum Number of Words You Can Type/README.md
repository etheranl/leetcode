# [1935. 可以输入的最大单词数 (Maximum Number of Words You Can Type)](https://leetcode.cn/problems/maximum-number-of-words-you-can-type/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-words-you-can-type/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-words-you-can-type/description/) | 源码：[JavaScript](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.js) · [Go](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.go) · [Rust](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.rs)

## 题目描述

<p>键盘出现了一些故障，有些字母键无法正常工作。而键盘上所有其他键都能够正常工作。</p>

<p>给你一个由若干单词组成的字符串 <code>text</code> ，单词间由单个空格组成（不含前导和尾随空格）；另有一个字符串 <code>brokenLetters</code> ，由所有已损坏的不同字母键组成，返回你可以使用此键盘完全输入的 <code>text</code> 中单词的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>text = "hello world", brokenLetters = "ad"
<strong>输出：</strong>1
<strong>解释：</strong>无法输入 "world" ，因为字母键 'd' 已损坏。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>text = "leet code", brokenLetters = "lt"
<strong>输出：</strong>1
<strong>解释：</strong>无法输入 "leet" ，因为字母键 'l' 和 't' 已损坏。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>text = "leet code", brokenLetters = "e"
<strong>输出：</strong>0
<strong>解释：</strong>无法输入任何单词，因为字母键 'e' 已损坏。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= brokenLetters.length &lt;= 26</code></li>
	<li><code>text</code> 由若干用单个空格分隔的单词组成，且不含任何前导和尾随空格</li>
	<li>每个单词仅由小写英文字母组成</li>
	<li><code>brokenLetters</code> 由 <strong>互不相同</strong> 的小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 一个单词能打出，当且仅当它不含任何损坏字母。先把损坏字母放入集合，再对 $\textit{text}$ 按空格分词。
>
> 对每个词检查全部字符均不在集合中，计数即可。字母表大小为常数，总时间与文本长度线性。

我们可以用哈希表或者一个长度为 $26$ 的数组 $s$ 来记录所有损坏的字母键。

然后，我们遍历字符串 $\textit{text}$ 中的每个单词 $w$，如果 $w$ 中的某个字母 $c$ 在 $s$ 中出现过，那么说明这个单词无法输入，答案不需要加一，否则答案需要加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $\textit{text}$ 的长度，而 $|\Sigma|$ 是字母表的大小，本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> A word is typable iff it contains no broken letter. Put broken letters in a set and split $\textit{text}$ on spaces.
>
> Count words whose every character misses the set. The alphabet is constant, so the pass is linear in the text length.

We can use a hash table or an array $s$ of length $26$ to record all the broken letter keys.

Then, we traverse each word $w$ in the string $\textit{text}$, and if any letter $c$ in $w$ appears in $s$, it means that the word cannot be typed, and we do not need to add one to the answer. Otherwise, we need to add one to the answer.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{text}$, and $|\Sigma|$ is the size of the alphabet. In this problem, $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本 text 与损坏键 brokenLetters"]) --> A["将损坏字母标记到布尔集合/长度 26 数组 s"]
    A --> B["将 text 按空格切分为单词数组"]
    B --> C["逐词检查每个字符是否出现在损坏集合 s 中"]
    C --> D{"单词中含任意损坏字母?"}
    D -->|"否"| E["可输入单词计数 ans 加 1"]
    D -->|"是"| F["跳过该单词"]
    E --> G{"所有单词检查完毕?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1935 Maximum Number of Words You Can Type.js](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-words-you-can-type/description/
 */

/**
 * @param {string} text
 * @param {string} brokenLetters
 * @return {number}
 */
function canBeTypedWords(text, brokenLetters) {
    const s = Array(26).fill(false);
    for (const c of brokenLetters){
        s[c.charCodeAt(0) - 'a'.charCodeAt(0)] = true;
    }
    let ans = 0;
    for (const w of text.split(' ')){
        for (const c of w){
            if (s[c.charCodeAt(0) - 'a'.charCodeAt(0)]) {
                --ans;
                break;
            }
        }
        ++ans;
    }
    return ans;
}
```

### Go

> 源码：[1935 Maximum Number of Words You Can Type.go](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-words-you-can-type/description/

func canBeTypedWords(text string, brokenLetters string) (ans int) {
	s := [26]bool{}
	for _, c := range brokenLetters {
		s[c-'a'] = true
	}
	for _, w := range strings.Split(text, " ") {
		for _, c := range w {
			if s[c-'a'] {
				ans--
				break
			}
		}
		ans++
	}
	return
}
```

### Rust

> 源码：[1935 Maximum Number of Words You Can Type.rs](./1935%20Maximum%20Number%20of%20Words%20You%20Can%20Type.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-words-you-can-type/description/

impl Solution {
    pub fn can_be_typed_words(text: String, broken_letters: String) -> i32 {
        let mut s = vec![false; 26];
        for c in broken_letters.chars() {
            s[(c as usize) - ('a' as usize)] = true;
        }
        let mut ans = 0;
        let words = text.split_whitespace();
        for w in words {
            for c in w.chars() {
                if s[(c as usize) - ('a' as usize)] {
                    ans -= 1;
                    break;
                }
            }
            ans += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1935](https://leetcode.cn/problems/maximum-number-of-words-you-can-type/description/) · [LeetCode #1935](https://leetcode.com/problems/maximum-number-of-words-you-can-type/description/)。
