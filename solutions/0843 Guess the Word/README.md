# [843. 猜猜这个单词 (Guess the Word)](https://leetcode.cn/problems/guess-the-word/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数组`、`数学`、`字符串`、`博弈`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-the-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-the-word/description/) | 源码：[JavaScript](./843%20Guess%20the%20Word.js) · [Go](./843%20Guess%20the%20Word.go) · [Rust](./843%20Guess%20the%20Word.rs)

## 题目描述

<p>给你一个由 <strong>不同</strong> 字符串组成的单词列表&nbsp;<code>words</code> ，其中 <code>words[i]</code>&nbsp;长度均为&nbsp;<code>6</code> 。<code>words</code> 中的一个单词将被选作秘密单词 <code>secret</code>&nbsp;。</p>

<p>另给你一个辅助对象&nbsp;<code>Master</code> ，你可以调用&nbsp;<code>Master.guess(word)</code> 来猜单词，其中参数 <code>word</code> 长度为 6 且必须是 <code>words</code> 中的字符串。</p>

<p><code>Master.guess(word)</code> 将会返回如下结果：</p>

<ul>
	<li>如果 <code>word</code> 不是 <code>words</code> 中的字符串，返回 <code>-1</code> ，或者</li>
	<li>一个整数，表示你所猜测的单词 <code>word</code> 与 <strong>秘密单词</strong>&nbsp;<code>secret</code>&nbsp;的准确匹配（值和位置同时匹配）的数目。</li>
</ul>

<p>每组测试用例都会包含一个参数 <code>allowedGuesses</code> ，其中 <code>allowedGuesses</code> 是你可以调用 <code>Master.guess(word)</code> 的最大次数。</p>

<p>对于每组测试用例，在不超过允许猜测的次数的前提下，你应该调用 <code>Master.guess</code> 来猜出秘密单词。最终，你将会得到以下结果：</p>

<ul>
	<li>如果你调用 <code>Master.guess</code> 的次数大于 <code>allowedGuesses</code> 所限定的次数或者你没有用 <code>Master.guess</code> 猜到秘密单词，则得到 <strong><code>"Either you took too many guesses, or you did not find the secret word."</code> 。</strong></li>
	<li>如果你调用 <code>Master.guess</code> 猜到秘密单词，且调用 <code>Master.guess</code> 的次数小于或等于 <code>allowedGuesses</code> ，则得到 <strong><code>"You guessed the secret word correctly."</code> 。</strong></li>
</ul>

<p>生成的测试用例保证你可以利用某种合理的策略（而不是暴力）猜到秘密单词。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>secret = "acckzz", words = ["acckzz","ccbazz","eiowzz","abcczz"], allowedGuesses = 10
<strong>输出：</strong>You guessed the secret word correctly.
<strong>解释：</strong>
master.guess("aaaaaa") 返回 -1 ，因为 "aaaaaa" 不在 words 中。
master.guess("acckzz") 返回 6 ，因为 "acckzz" 是秘密单词 secret ，共有 6 个字母匹配。
master.guess("ccbazz") 返回 3 ，因为 "ccbazz" 共有 3 个字母匹配。
master.guess("eiowzz") 返回 2 ，因为 "eiowzz" 共有 2 个字母匹配。
master.guess("abcczz") 返回 4 ，因为 "abcczz" 共有 4 个字母匹配。
一共调用 5 次 master.guess ，其中一个为秘密单词，所以通过测试用例。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>secret = "hamada", words = ["hamada","khaled"], allowedGuesses = 10
<strong>输出：</strong>You guessed the secret word correctly.
<strong>解释：</strong>共有 2 个单词，且其中一个为秘密单词，可以通过测试用例。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>words[i].length == 6</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
	<li><code>words</code> 中所有字符串 <strong>互不相同</strong></li>
	<li><code>secret</code> 存在于 <code>words</code> 中</li>
	<li><code>10 &lt;= allowedGuesses &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 秘密词在至多 $30$ 次猜测内找出，每次返回匹配位置数。单词仅 $100$ 个、长度均为 $6$，随机猜无法保证缩小候选。
>
> 应维护仍可能的候选集合，每次猜测后按返回的匹配数过滤。在缺少实现代码的情况下，核心仍是用匹配计数把搜索空间压到下一次猜测可处理的规模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The secret must be found in at most $30$ guesses, each returning a match count. There are only $100$ length-$6$ words, yet random guesses need not shrink the candidate set.
>
> Keep the words still consistent with all answers, and filter by the match count after each guess. Even without implementation code here, the core is using that count to reduce the search to a manageable set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入候选单词集 words 与 master"]) --> A["从 words 选取单词调用 master.guess"]
    A --> B{"返回匹配数 matchCount == 6?"}
    B -->|"是"| Z(["猜中秘密词，结束"])
    B -->|"否"| C["保留与当前词恰好匹配 matchCount 位的单词"]
    C --> D{"尝试次数未满 30?"}
    D -->|"是"| A
    D -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[843 Guess the Word.js](./843%20Guess%20the%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-the-word/description/
 */

/**
 * @param {string[]} words
 * @param {Master} master
 * @return {void}
 */
var findSecretWord = function(words, master) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    const matchCount = master.guess(randomWord);

    if (matchCount === 6) return;

    words = words.filter(word =>
      matchCount === -1
        ? countMatches(word, randomWord) === 0
        : countMatches(word, randomWord) === matchCount
    );
  }

  function countMatches(word1, word2) {
    let matches = 0;
    for (let i = 0; i < word1.length; i++) {
      if (word1[i] === word2[i]) matches++;
    }
    return matches;
  }
};
```

### Go

> 源码：[843 Guess the Word.go](./843%20Guess%20the%20Word.go)

```go
// @desc see:https://leetcode.com/problems/guess-the-word/description/

import "math/rand"

/**
 * // This is the Master's API interface.
 * // You should not implement it, or speculate about its implementation
 * type Master struct {
 * }
 *
 * func (this *Master) Guess(word string) int {}
 */
func findSecretWord(words []string, master *Master) {
	countMatches := func(w1, w2 string) int {
		matches := 0
		for i := 0; i < len(w1); i++ {
			if w1[i] == w2[i] {
				matches++
			}
		}
		return matches
	}

	for attempt := 0; attempt < 30 && len(words) > 0; attempt++ {
		randomWord := words[rand.Intn(len(words))]
		matchCount := master.Guess(randomWord)
		if matchCount == 6 {
			return
		}
		target := matchCount
		if target == -1 {
			target = 0
		}
		filtered := words[:0]
		for _, w := range words {
			if countMatches(w, randomWord) == target {
				filtered = append(filtered, w)
			}
		}
		words = filtered
	}
}
```

### Rust

> 源码：[843 Guess the Word.rs](./843%20Guess%20the%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/guess-the-word/description/

impl Solution {
    pub fn find_secret_word(mut words: Vec<String>, master: &Master) {
        let mut rng: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_rand = || -> usize {
            rng ^= rng << 13;
            rng ^= rng >> 7;
            rng ^= rng << 17;
            rng as usize
        };

        for _ in 0..30 {
            if words.is_empty() {
                break;
            }
            let idx = next_rand() % words.len();
            let candidate = words[idx].clone();
            let matches = master.guess(candidate.clone());
            if matches == 6 {
                return;
            }
            let target = if matches == -1 { 0 } else { matches };
            words.retain(|w| Self::count_matches(w, &candidate) == target);
        }
    }

    fn count_matches(a: &str, b: &str) -> i32 {
        a.bytes()
            .zip(b.bytes())
            .filter(|(x, y)| x == y)
            .count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #843](https://leetcode.cn/problems/guess-the-word/description/) · [LeetCode #843](https://leetcode.com/problems/guess-the-word/description/)。
