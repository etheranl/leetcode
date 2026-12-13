# [1255. 得分最高的单词集合 (Maximum Score Words Formed by Letters)](https://leetcode.cn/problems/maximum-score-words-formed-by-letters/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`动态规划`、`回溯`、`位掩码`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-words-formed-by-letters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-words-formed-by-letters/description/) | 源码：[JavaScript](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.js) · [Go](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.go) · [Rust](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.rs)

## 题目描述

<p>你将会得到一份单词表&nbsp;<code>words</code>，一个字母表&nbsp;<code>letters</code>&nbsp;（可能会有重复字母），以及每个字母对应的得分情况表&nbsp;<code>score</code>。</p>

<p>请你帮忙计算玩家在单词拼写游戏中所能获得的「最高得分」：能够由&nbsp;<code>letters</code>&nbsp;里的字母拼写出的&nbsp;<strong>任意</strong>&nbsp;属于 <code>words</code>&nbsp;单词子集中，分数最高的单词集合的得分。</p>

<p>单词拼写游戏的规则概述如下：</p>

<ul>
	<li>玩家需要用字母表&nbsp;<code>letters</code> 里的字母来拼写单词表&nbsp;<code>words</code>&nbsp;中的单词。</li>
	<li>可以只使用字母表&nbsp;<code>letters</code> 中的部分字母，但是每个字母最多被使用一次。</li>
	<li>单词表 <code>words</code>&nbsp;中每个单词只能计分（使用）一次。</li>
	<li>根据字母得分情况表<code>score</code>，字母 <code>&#39;a&#39;</code>,&nbsp;<code>&#39;b&#39;</code>,&nbsp;<code>&#39;c&#39;</code>, ... ,&nbsp;<code>&#39;z&#39;</code> 对应的得分分别为 <code>score[0]</code>, <code>score[1]</code>,&nbsp;...,&nbsp;<code>score[25]</code>。</li>
	<li>本场游戏的「得分」是指：玩家所拼写出的单词集合里包含的所有字母的得分之和。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>words = [&quot;dog&quot;,&quot;cat&quot;,&quot;dad&quot;,&quot;good&quot;], letters = [&quot;a&quot;,&quot;a&quot;,&quot;c&quot;,&quot;d&quot;,&quot;d&quot;,&quot;d&quot;,&quot;g&quot;,&quot;o&quot;,&quot;o&quot;], score = [1,0,9,5,0,0,3,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0]
<strong>输出：</strong>23
<strong>解释：</strong>
字母得分为  a=1, c=9, d=5, g=3, o=2
使用给定的字母表 letters，我们可以拼写单词 &quot;dad&quot; (5+1+5)和 &quot;good&quot; (3+2+2+5)，得分为 23 。
而单词 &quot;dad&quot; 和 &quot;dog&quot; 只能得到 21 分。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>words = [&quot;xxxz&quot;,&quot;ax&quot;,&quot;bx&quot;,&quot;cx&quot;], letters = [&quot;z&quot;,&quot;a&quot;,&quot;b&quot;,&quot;c&quot;,&quot;x&quot;,&quot;x&quot;,&quot;x&quot;], score = [4,4,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,0,10]
<strong>输出：</strong>27
<strong>解释：</strong>
字母得分为  a=4, b=4, c=4, x=5, z=10
使用给定的字母表 letters，我们可以组成单词 &quot;ax&quot; (4+5)， &quot;bx&quot; (4+5) 和 &quot;cx&quot; (4+5) ，总得分为 27 。
单词 &quot;xxxz&quot; 的得分仅为 25 。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>words = [&quot;leetcode&quot;], letters = [&quot;l&quot;,&quot;e&quot;,&quot;t&quot;,&quot;c&quot;,&quot;o&quot;,&quot;d&quot;], score = [0,0,1,1,1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0]
<strong>输出：</strong>0
<strong>解释：</strong>
字母 &quot;e&quot; 在字母表 letters 中只出现了一次，所以无法组成单词表 words 中的单词。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 14</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 15</code></li>
	<li><code>1 &lt;= letters.length &lt;= 100</code></li>
	<li><code>letters[i].length == 1</code></li>
	<li><code>score.length ==&nbsp;26</code></li>
	<li><code>0 &lt;= score[i] &lt;= 10</code></li>
	<li><code>words[i]</code>&nbsp;和&nbsp;<code>letters[i]</code>&nbsp;只包含小写的英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 单词至多 $14$ 个，子集 $2^{14}$ 可枚举。一组单词合法当且仅当所用字母不超过 $\textit{letters}$ 的存量。
>
> 先统计字母表，再对每个非空掩码拼接被选单词并核对计数，合法则按 $\textit{score}$ 计分取最大。二进制枚举穷尽选择，计数比较落实字母约束。

我们注意到题目的数据范围不大，因此对于给定的单词表，我们可以使用二进制枚举的方法，枚举出所有的单词组合，然后判断每个单词组合是否满足题目要求，如果满足则计算其得分，最后取得分最大的单词组合。

我们首先用哈希表或数组 $\textit{cnt}$ 记录字母表 $\textit{letters}$ 中每个字母出现的次数。

接下来，我们使用二进制枚举的方法，枚举出所有的单词组合。二进制的每一位表示单词表中的每一个单词是否被选中，如果第 $i$ 位为 $1$，则表示第 $i$ 个单词被选中，否则表示第 $i$ 个单词没有被选中。

然后我们统计当前单词组合中每个字母出现的次数，记录在哈希表或数组 $\textit{cur}$ 中。如果 $\textit{cur}$ 中的每个字母的出现次数都不大于 $\textit{cnt}$ 中的对应字母的出现次数，则说明当前单词组合满足题目要求，我们计算当前单词组合的得分，取得分最大的单词组合。

时间复杂度 $O(2^n n \times M)$，空间复杂度 $O(C)$。其中 $n$ 和 $M$ 分别为单词集合中单词的个数和单词的最大长度；而 $C$ 为字母表中字母的个数，本题中 $C=26$。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> There are at most $14$ words, so $2^{14}$ subsets are enumerable. A subset is legal iff it does not exceed the stock in $\textit{letters}$.
>
> We count the letter bank, then for each nonempty mask concatenate the chosen words, check the counts, and score legal ones. The masks exhaust the choices; the count test enforces the bank.

Given the small data range in the problem, we can use binary enumeration to enumerate all word combinations for the given word list. Then, we check whether each word combination meets the requirements of the problem. If it does, we calculate its score and finally take the word combination with the highest score.

First, we use a hash table or array $\textit{cnt}$ to record the number of occurrences of each letter in the alphabet $\textit{letters}$.

Next, we use binary enumeration to enumerate all word combinations. Each bit in the binary represents whether each word in the word list is selected. If the $i$th bit is $1$, it means the $i$th word is selected; otherwise, the $i$th word is not selected.

Then, we count the number of occurrences of each letter in the current word combination and record it in the hash table or array $\textit{cur}$. If the number of occurrences of each letter in $\textit{cur}$ is not greater than the corresponding letter in $\textit{cnt}$, it means the current word combination meets the requirements of the problem. We calculate the score of the current word combination and take the word combination with the highest score.

The time complexity is $O(2^n n \times M)$, and the space complexity is $O(C)$, where $n$ and $M$ are the number of words in the word set and the maximum length of the word, respectively; and $C$ is the number of letters in the alphabet, in this problem, $C=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words, letters 与得分数组 score"]) --> A["统计可用字母频次表 cnt[26]"]
    A --> B["二进制枚举单词子集掩码 mask"]
    B --> C["累加所选单词的字母需求表 need"]
    C --> D{"所有字母均满足 need ≤ cnt?"}
    D -->|"是"| E["按 score 累计总分并更新最大值 ans"]
    D -->|"否"| B
    E --> Z(["枚举全部子集后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1255 Maximum Score Words Formed by Letters.js](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-words-formed-by-letters/description/
 */

/**
 * @param {string[]} words
 * @param {character[]} letters
 * @param {number[]} score
 * @return {number}
 */
var maxScoreWords = function(words, letters, score) {
  const letterCount = new Array(26).fill(0);
  for (const letter of letters) {
    letterCount[letter.charCodeAt(0) - 97]++;
  }
  return calculateMaxScore(0, letterCount);

  function calculateMaxScore(index, available) {
    if (index === words.length) return 0;

    const skipScore = calculateMaxScore(index + 1, available);
    const word = words[index];
    const tempCount = [...available];
    let canUse = true;
    let wordScore = 0;

    for (const char of word) {
      const charIndex = char.charCodeAt(0) - 97;
      if (tempCount[charIndex] === 0) {
        canUse = false;
        break;
      }
      tempCount[charIndex]--;
      wordScore += score[charIndex];
    }

    const useScore = canUse ? wordScore + calculateMaxScore(index + 1, tempCount) : 0;
    return Math.max(skipScore, useScore);
  }
};
```

### Go

> 源码：[1255 Maximum Score Words Formed by Letters.go](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-words-formed-by-letters/description/

func maxScoreWords(words []string, letters []byte, score []int) (ans int) {
	cnt := [26]int{}
	for _, c := range letters {
		cnt[c-'a']++
	}
	n := len(words)
	for i := 0; i < 1<<n; i++ {
		cur := [26]int{}
		for j := 0; j < n; j++ {
			if i>>j&1 == 1 {
				for _, c := range words[j] {
					cur[c-'a']++
				}
			}
		}
		ok := true
		t := 0
		for i, v := range cur {
			if v > cnt[i] {
				ok = false
				break
			}
			t += v * score[i]
		}
		if ok && ans < t {
			ans = t
		}
	}
	return
}
```

### Rust

> 源码：[1255 Maximum Score Words Formed by Letters.rs](./1255%20Maximum%20Score%20Words%20Formed%20by%20Letters.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-words-formed-by-letters/description/

use std::slice::Iter;

impl Solution {
    fn helper(scores: &[u8; 26], score: u32, mut words: Iter<String>, letters: &mut [u8; 26], result: &mut u32) {
        if let Some(word) = words.next().map(String::as_str) {
            let mut counts = [0; 26];

            for c in word.bytes() {
                counts[usize::from(c) - usize::from(b'a')] += 1;
            }

            if letters.iter().zip(counts).all(|(lhs, rhs)| *lhs >= rhs) {
                for (lhs, rhs) in letters.iter_mut().zip(counts) {
                    *lhs -= rhs;
                }

                let new_score = score
                    + counts
                        .iter()
                        .zip(scores)
                        .map(|(&count, &score)| u32::from(count) * u32::from(score))
                        .sum::<u32>();

                Self::helper(scores, new_score, words.clone(), letters, result);

                for (lhs, rhs) in letters.iter_mut().zip(counts) {
                    *lhs += rhs;
                }
            }

            Self::helper(scores, score, words, letters, result);
        } else {
            *result = (*result).max(score);
        }
    }

    pub fn max_score_words(words: Vec<String>, letters: Vec<char>, score: Vec<i32>) -> i32 {
        let mut new_letters = [0; 26];

        for c in letters {
            new_letters[c as usize - usize::from(b'a')] += 1;
        }

        let scores = <[_; 26]>::map(score.try_into().ok().unwrap(), |score| score as u8);
        let mut result = 0;

        Self::helper(&scores, 0, words.iter(), &mut new_letters, &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1255](https://leetcode.cn/problems/maximum-score-words-formed-by-letters/description/) · [LeetCode #1255](https://leetcode.com/problems/maximum-score-words-formed-by-letters/description/)。
