# [1813. 句子相似性 III (Sentence Similarity III)](https://leetcode.cn/problems/sentence-similarity-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/sentence-similarity-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sentence-similarity-iii/description/) | 源码：[JavaScript](./1813%20Sentence%20Similarity%20III.js) · [Go](./1813%20Sentence%20Similarity%20III.go) · [Rust](./1813%20Sentence%20Similarity%20III.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>sentence1</code>&nbsp;和&nbsp;<code>sentence2</code>，每个表示由一些单词组成的一个句子。句子是一系列由&nbsp;<strong>单个 </strong>空格分隔的&nbsp;<strong>单词</strong>，且开头和结尾没有多余空格。每个单词都只包含大写和小写英文字母。</p>

<p>如果两个句子&nbsp;<code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;，可以通过往其中一个句子插入一个任意的句子（可以是空句子）而得到另一个句子，那么我们称这两个句子是 <strong>相似的</strong>&nbsp;。<strong>注意</strong>，插入的句子必须与现有单词用空白隔开。&nbsp;</p>

<p>比方说，</p>

<ul>
	<li><code>s1 = "Hello Jane"</code> 与&nbsp;<code>s2 = "Hello my name is Jane"</code>，我们可以往 <code>s1</code>&nbsp;中&nbsp;<code>"Hello"</code> 和&nbsp;<code>"Jane"</code>&nbsp;之间插入&nbsp;<code>"my name is"</code>&nbsp;得到 <code>s2</code>&nbsp;。</li>
	<li><code>s1 = "Frog cool"</code>&nbsp;与 <code>s2 = "Frogs are cool"</code>&nbsp;不是相似的，因为尽管往&nbsp;<code>s1</code>&nbsp;中插入&nbsp;<code>"s are"</code>，它没有与&nbsp;<code>"Frog"</code>&nbsp;用空格隔开。</li>
</ul>

<p>给你两个句子&nbsp;<code>sentence1</code> 和&nbsp;<code>sentence2</code>&nbsp;，如果<em>&nbsp;</em><code>sentence1</code> 和<em>&nbsp;</em><code>sentence2</code> 是 <strong>相似</strong> 的，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block"><b>输入：</b>sentence1 = "My name is Haley", sentence2 = "My Haley"</div>

<div class="example-block"><b>输出：</b>true</div>

<div class="example-block"><b>解释：</b>可以往 <code>sentence2</code> 中 "My" 和 "Haley" 之间插入 "name is" ，得到 <code>sentence1</code> 。</div>

<div class="example-block">&nbsp;</div>

<p><strong>示例 2：</strong></p>

<div class="example-block"><b>输入：</b>sentence1 = "of", sentence2 = "A lot of words"</div>

<div class="example-block"><b>输出：</b>false</div>

<div class="example-block"><strong>解释：</strong>没法往这两个句子中的一个句子只插入一个句子就得到另一个句子。</div>

<div class="example-block">&nbsp;</div>

<p><strong>示例 3：</strong></p>

<div class="example-block"><b>输入：</b>sentence1 = "Eating right now", sentence2 = "Eating"</div>

<div class="example-block"><b>输出：</b>true</div>

<div class="example-block"><b>解释：</b>可以往 <code>sentence2</code> 的结尾插入 "right now" 得到 <code>sentence1</code> 。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sentence1.length, sentence2.length &lt;= 100</code></li>
	<li><code>sentence1</code>&nbsp;和&nbsp;<code>sentence2</code>&nbsp;都只包含大小写英文字母和空格。</li>
	<li><code>sentence1</code>&nbsp;和&nbsp;<code>sentence2</code>&nbsp;中的单词都只由单个空格隔开。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 较短句须能通过在某一处插入一段连续单词变成较长句，即较短句是较长句的一个「前缀加后缀」拼接。若枚举插入位置并逐词比较，单词数虽不大，但逻辑易与「可在多处插入」混淆。
>
> 将两句按空格拆成词数组并保证第一句不短于第二句。从左对齐统计公共前缀，从右对齐统计公共后缀；若二者长度之和覆盖较短句的全部单词，则中间缺口至多一段，恰为一次插入。

我们将两个句子按照空格分割成两个单词数组 `words1` 和 `words2`，假设 `words1` 和 `words2` 的长度分别为 $m$ 和 $n$，不妨设 $m \geq n$。

我们使用双指针 $i$ 和 $j$，初始时 $i = j = 0$。接下来，我们循环判断 `words1[i]` 是否等于 `words2[i]`，是则指针 $i$ 继续右移；然后我们循环判断 `words1[m - 1 - j]` 是否等于 `words2[n - 1 - j]`，是则指针 $j$ 继续右移。

循环结束后，如果 $i + j \geq n$，说明两个句子相似，返回 `true`，否则返回 `false`。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为两个句子的长度之和。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The shorter sentence must become the longer one by inserting one contiguous block of words, i.e. it is a prefix of the longer sentence glued to a suffix. Trying every insertion point is messy and easy to confuse with inserting in several places.
>
> Split both sentences and swap so the first is no shorter. Count the shared prefix from the left and the shared suffix from the right. If those two lengths cover the shorter sentence, the unmatched gap is a single interval and one insertion suffices.

We split the two sentences into two word arrays `words1` and `words2` by spaces. Let the lengths of `words1` and `words2` be $m$ and $n$, respectively, and assume that $m \ge n$.

We use two pointers $i$ and $j$, initially $i = j = 0$. Next, we loop to check whether `words1[i]` is equal to `words2[i]`, and if so, pointer $i$ continues to move right; then we loop to check whether `words1[m - 1 - j]` is equal to `words2[n - 1 - j]`, and if so, pointer $j$ continues to move right.

After the loop, if $i + j \ge n$, it means that the two sentences are similar, and we return `true`; otherwise, we return `false`.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of the two sentences.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 sentence1 与 sentence2"]) --> A["按空格拆词并保证 words1 长度 ≤ words2 长度"]
    A --> B["双指针从左向右统计公共前缀长度 i"]
    B --> C["从右向左统计公共后缀长度 j"]
    C --> D{"i + j ≥ words1.length?"}
    D -->|"是"| E(["短句可由前后缀覆盖，返回 true"])
    D -->|"否"| Z(["缺口不止一处，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1813 Sentence Similarity III.js](./1813%20Sentence%20Similarity%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sentence-similarity-iii/description/
 */

/**
 * @param {string} sentence1
 * @param {string} sentence2
 * @return {boolean}
 */
function areSentencesSimilar(sentence1, sentence2) {
    const [words1, words2] = [sentence1.split(' '), sentence2.split(' ')];
    const [m, n] = [words1.length, words2.length];

    if (m > n) return areSentencesSimilar(sentence2, sentence1);

    let [l, r] = [0, 0];
    for (let i = 0; i < n; i++) {
        if (l === i && words1[i] === words2[i]) l++;
        if (r === i && words2[n - i - 1] === words1[m - r - 1]) r++;
    }

    return l + r >= m;
}
```

### Go

> 源码：[1813 Sentence Similarity III.go](./1813%20Sentence%20Similarity%20III.go)

```go
// @desc see:https://leetcode.com/problems/sentence-similarity-iii/description/

func areSentencesSimilar(sentence1 string, sentence2 string) bool {
	words1, words2 := strings.Fields(sentence1), strings.Fields(sentence2)
	if len(words1) < len(words2) {
		words1, words2 = words2, words1
	}
	m, n := len(words1), len(words2)
	i, j := 0, 0
	for i < n && words1[i] == words2[i] {
		i++
	}
	for j < n && words1[m-1-j] == words2[n-1-j] {
		j++
	}
	return i+j >= n
}
```

### Rust

> 源码：[1813 Sentence Similarity III.rs](./1813%20Sentence%20Similarity%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/sentence-similarity-iii/description/

impl Solution {
    fn check(source: &str, target: &str) -> bool {
        let source = source.as_bytes();
        let target = target.as_bytes();
        let mut word_start = 0;
        let mut iter = (1..).zip(source.iter().zip(target));

        loop {
            if let Some((i, (&lhs, &rhs))) = iter.next() {
                if lhs != rhs {
                    break;
                }

                if lhs == b' ' {
                    word_start = i;
                }
            } else {
                if target.get(source.len()).is_none_or(|&c| c == b' ') {
                    return true;
                }

                break;
            }
        }

        let split = target.len() - (source.len() - word_start);

        target.get(split.wrapping_sub(1)).is_none_or(|&c| c == b' ') && source[word_start..] == target[split..]
    }

    pub fn are_sentences_similar(sentence1: String, sentence2: String) -> bool {
        if sentence2.len() < sentence1.len() {
            Self::check(&sentence2, &sentence1)
        } else {
            Self::check(&sentence1, &sentence2)
                || (sentence1.len() == sentence2.len() && Self::check(&sentence2, &sentence1))
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1813](https://leetcode.cn/problems/sentence-similarity-iii/description/) · [LeetCode #1813](https://leetcode.com/problems/sentence-similarity-iii/description/)。
