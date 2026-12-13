# [2047. 句子中的有效单词数 (Number of Valid Words in a Sentence)](https://leetcode.cn/problems/number-of-valid-words-in-a-sentence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-valid-words-in-a-sentence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-valid-words-in-a-sentence/description/) | 源码：[JavaScript](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.js) · [Go](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.go) · [Rust](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.rs)

## 题目描述

<p>句子仅由小写字母（<code>'a'</code> 到 <code>'z'</code>）、数字（<code>'0'</code> 到 <code>'9'</code>）、连字符（<code>'-'</code>）、标点符号（<code>'!'</code>、<code>'.'</code> 和 <code>','</code>）以及空格（<code>' '</code>）组成。每个句子可以根据空格分解成 <strong>一个或者多个 token</strong> ，这些 token 之间由一个或者多个空格 <code>' '</code> 分隔。</p>

<p>如果一个 token 同时满足下述条件，则认为这个 token 是一个有效单词：</p>

<ul>
	<li>仅由小写字母、连字符和/或标点（不含数字）组成。</li>
	<li><strong>至多一个</strong> 连字符 <code>'-'</code> 。如果存在，连字符两侧应当都存在小写字母（<code>"a-b"</code> 是一个有效单词，但 <code>"-ab"</code> 和 <code>"ab-"</code> 不是有效单词）。</li>
	<li><strong>至多一个 </strong>标点符号。如果存在，标点符号应当位于 token 的 <strong>末尾</strong> 。</li>
</ul>

<p>这里给出几个有效单词的例子：<code>"a-b."</code>、<code>"afad"</code>、<code>"ba-c"</code>、<code>"a!"</code> 和 <code>"!"</code> 。</p>

<p>给你一个字符串 <code>sentence</code> ，请你找出并返回<em> </em><code>sentence</code> 中<strong> 有效单词的数目</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sentence = "<em><strong>cat</strong></em> <em><strong>and</strong></em>  <em><strong>dog</strong></em>"
<strong>输出：</strong>3
<strong>解释：</strong>句子中的有效单词是 "cat"、"and" 和 "dog"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sentence = "!this  1-s b8d!"
<strong>输出：</strong>0
<strong>解释：</strong>句子中没有有效单词
"!this" 不是有效单词，因为它以一个标点开头
"1-s" 和 "b8d" 也不是有效单词，因为它们都包含数字
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>sentence = "<em><strong>alice</strong></em> <em><strong>and</strong></em>  <em><strong>bob</strong></em> <em><strong>are</strong></em> <em><strong>playing</strong></em> stone-game10"
<strong>输出：</strong>5
<strong>解释：</strong>句子中的有效单词是 "alice"、"and"、"bob"、"are" 和 "playing"
"stone-game10" 不是有效单词，因为它含有数字
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sentence.length &lt;= 1000</code></li>
	<li><code>sentence</code> 由小写英文字母、数字（<code>0-9</code>）、以及字符（<code>' '</code>、<code>'-'</code>、<code>'!'</code>、<code>'.'</code> 和 <code>','</code>）组成</li>
	<li>句子中至少有 <code>1</code> 个 token</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 句子长度 $\le 1000$，按空格拆词后逐词检查规则：无数字、标点只在末尾、连字符至多一个且两侧为字母。
>
> 用布尔量记录是否已出现连字符，扫描每个字符按题面约束判定。对拆出的 token 计数即可。

我们首先将句子按空格分割成单词，然后对每个单词进行检查，判断是否为有效单词。

对于每个单词，我们可以使用一个布尔变量 $st$ 来记录是否已经出现过连字符，然后遍历单词中的每个字符，根据题目描述的规则进行判断。

对于每个字符 $s[i]$，我们有以下几种情况：

- 如果 $s[i]$ 是数字，那么 $s$ 不是有效单词，直接返回 $\textit{false}$；
- 如果 $s[i]$ 是标点符号（'!'、'.'、','）且 $i < \textit{len}(s) - 1$，那么 $s$ 不是有效单词，直接返回 $\textit{false}$；
- 如果 $s[i]$ 是连字符，那么我们需要判断是否满足以下条件：
    - 连字符只能出现一次；
    - 连字符不能出现在单词的开头或结尾；
    - 连字符两侧必须是字母；
- 如果 $s[i]$ 是字母，那么我们不需要做任何处理。

最后，我们统计出句子中的有效单词数即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是句子的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The sentence is at most $1000$ characters. After splitting, each token must have no digits, punctuation only at the end, and at most one hyphen between letters.
>
> A flag tracks a seen hyphen; scan characters against those rules and count valid tokens.

First, we split the sentence into words by spaces, and then check each word to determine if it is a valid word.

For each word, we can use a boolean variable $st$ to record whether a hyphen has already appeared, and then traverse each character in the word, judging according to the rules described in the problem.

For each character $s[i]$, we have the following cases:

- If $s[i]$ is a digit, then $s$ is not a valid word, and we return $\textit{false}$ directly;
- If $s[i]$ is a punctuation mark ('!', '.', ','), and $i < \textit{len}(s) - 1$, then $s$ is not a valid word, and we return $\textit{false}$ directly;
- If $s[i]$ is a hyphen, then we need to check if the following conditions are met:
    - The hyphen can only appear once;
    - The hyphen cannot appear at the beginning or end of the word;
    - Both sides of the hyphen must be letters;
- If $s[i]$ is a letter, then we do not need to do anything.

Finally, we count the number of valid words in the sentence.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the sentence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 sentence"]) --> A["按空格分割出所有非空单词 token"]
    A --> B["遍历每个单词并重置连字符标记"]
    B --> C{"含数字、非末尾标点或非法连字符?"}
    C -->|"是"| D["判定无效, 跳过该词"]
    C -->|"否"| E["判定有效, 计数 ans 加 1"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回有效单词数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2047 Number of Valid Words in a Sentence.js](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-valid-words-in-a-sentence/description/
 */

/**
 * @param {string} sentence
 * @return {number}
 */
function countValidWords(sentence) {
    const check = (s)=>{
        if (s.length === 0) {
            return 0;
        }
        let st = false;
        for(let i = 0; i < s.length; ++i){
            if (/\d/.test(s[i])) {
                return 0;
            }
            if ([
                '!',
                '.',
                ','
            ].includes(s[i]) && i < s.length - 1) {
                return 0;
            }
            if (s[i] === '-') {
                if (st || [
                    0,
                    s.length - 1
                ].includes(i)) {
                    return 0;
                }
                if (!/[a-zA-Z]/.test(s[i - 1]) || !/[a-zA-Z]/.test(s[i + 1])) {
                    return 0;
                }
                st = true;
            }
        }
        return 1;
    };
    return sentence.split(/\s+/).reduce((acc, s)=>acc + check(s), 0);
}
```

### Go

> 源码：[2047 Number of Valid Words in a Sentence.go](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.go)

```go
// @desc see:https://leetcode.com/problems/number-of-valid-words-in-a-sentence/description/

func countValidWords(sentence string) (ans int) {
	check := func(s string) int {
		if len(s) == 0 {
			return 0
		}
		st := false
		for i, r := range s {
			if unicode.IsDigit(r) {
				return 0
			}
			if (r == '!' || r == '.' || r == ',') && i < len(s)-1 {
				return 0
			}
			if r == '-' {
				if st || i == 0 || i == len(s)-1 {
					return 0
				}
				if !unicode.IsLetter(rune(s[i-1])) || !unicode.IsLetter(rune(s[i+1])) {
					return 0
				}
				st = true
			}
		}
		return 1
	}
	for _, s := range strings.Fields(sentence) {
		ans += check(s)
	}
	return ans
}
```

### Rust

> 源码：[2047 Number of Valid Words in a Sentence.rs](./2047%20Number%20of%20Valid%20Words%20in%20a%20Sentence.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-valid-words-in-a-sentence/description/

impl Solution {
    fn check(word: &str) -> bool {
        let mut iter = word.bytes();

        match iter.next() {
            Some(b'a'..=b'z') => {}
            Some(b'0'..=b'9' | b'-') => return false,
            _ => return iter.len() == 0,
        }

        while let Some(c) = iter.next() {
            match c {
                b'a'..=b'z' => {}
                b'0'..=b'9' => return false,
                b'-' => {
                    if let Some(b'a'..=b'z') = iter.next() {
                    } else {
                        return false;
                    }

                    while let Some(c) = iter.next() {
                        match c {
                            b'a'..=b'z' => {}
                            b'0'..=b'9' | b'-' => return false,
                            _ => return iter.len() == 0,
                        }
                    }

                    break;
                }
                _ => return iter.len() == 0,
            }
        }

        true
    }

    pub fn count_valid_words(sentence: String) -> i32 {
        sentence.split_whitespace().filter(|&word| Self::check(word)).count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2047](https://leetcode.cn/problems/number-of-valid-words-in-a-sentence/description/) · [LeetCode #2047](https://leetcode.com/problems/number-of-valid-words-in-a-sentence/description/)。
