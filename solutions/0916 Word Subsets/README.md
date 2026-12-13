# [916. 单词子集 (Word Subsets)](https://leetcode.cn/problems/word-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/word-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-subsets/description/) | 源码：[JavaScript](./916%20Word%20Subsets.js) · [Go](./916%20Word%20Subsets.go) · [Rust](./916%20Word%20Subsets.rs)

## 题目描述

<p>给你两个字符串数组 <code>words1</code>&nbsp;和&nbsp;<code>words2</code>。</p>

<p>现在，如果&nbsp;<code>b</code> 中的每个字母都出现在 <code>a</code> 中，<strong>包括重复出现的字母</strong>，那么称字符串 <code>b</code> 是字符串 <code>a</code> 的 <strong>子集</strong> 。</p>

<ul>
	<li>例如，<code>"wrr"</code> 是 <code>"warrior"</code> 的子集，但不是 <code>"world"</code> 的子集。</li>
</ul>

<p>如果对 <code>words2</code> 中的每一个单词&nbsp;<code>b</code>，<code>b</code> 都是 <code>a</code> 的子集，那么我们称&nbsp;<code>words1</code> 中的单词 <code>a</code> 是<em> </em><strong>通用单词</strong><em> </em>。</p>

<p>以数组形式返回&nbsp;<code>words1</code> 中所有的 <strong>通用</strong> 单词。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>words1 = ["amazon","apple","facebook","google","leetcode"], words2 = ["e","o"]</span></p>

<p><span class="example-io"><b>输出：</b>["facebook","google","leetcode"]</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">words1 = ["amazon","apple","facebook","google","leetcode"], words2 = ["lc","eo"]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">["leetcode"]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">words1 = ["acaac","cccbb","aacbb","caacc","bcbbb"], words2 = ["c","cc","b"]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">["cccbb"]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words1.length, words2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words1[i].length, words2[i].length &lt;= 10</code></li>
	<li><code>words1[i]</code> 和 <code>words2[i]</code> 仅由小写英文字母组成</li>
	<li><code>words1</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $a$ 要覆盖 $\textit{words2}$ 中每一个词的字母需求。对每个 $a$ 逐个检查每个 $b$ 仍可，但 $b$ 之间的约束可以合并：每个字母取 $\textit{words2}$ 中的最大需求，得到一份总约束 $\textit{cnt}$，再对 $a$ 做一次计数比较即可。

遍历 $\textit{words2}$ 中的每个单词 `b`，统计每个字母出现的最大次数，记为 $\textit{cnt}$。

然后遍历 `words1` 中的每个单词 `a`，统计每个字母出现的次数，记为 `t`。如果 $\textit{cnt}$ 中的每个字母的出现次数都不大于 `t` 中的出现次数，则 `a` 是通用单词，将其加入答案。

时间复杂度 $O(L)$。其中 $L$ 为 $\textit{words1}$ 和 $\textit{words2}$ 中所有单词的长度之和。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $a$ must cover every word of $\textit{words2}$. Checking each $b$ against each $a$ works, but the constraints merge: for every letter take the maximum demand over $\textit{words2}$, then compare that single counter $\textit{cnt}$ with the count of $a$.

Traverse each word `b` in $\textit{words2}$, count the maximum occurrence of each letter, and record it as $\textit{cnt}$.

Then traverse each word `a` in `words1`, count the occurrence of each letter, and record it as `t`. If the occurrence of each letter in $\textit{cnt}$ is not greater than the occurrence in `t`, then `a` is a universal word, and add it to the answer.

The time complexity is $O(L)$, where $L$ is the sum of the lengths of all words in $\textit{words1}$ and $\textit{words2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words1 与 words2"]) --> A["遍历 words2 统计每词字母频次"]
    A --> B["合并各字母最大需求到 cnt[0..25]"]
    B --> C["遍历 words1 中单词 a 并计数 t"]
    C --> D{"所有字母均满足 t[i] ≥ cnt[i]?"}
    D -->|"是"| E["将 a 加入答案列表"]
    D -->|"否"| F["跳过 a"]
    E --> Z(["返回通用单词列表"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[916 Word Subsets.js](./916%20Word%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-subsets/description/
 */

/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @return {string[]}
 */
var wordSubsets = function (words1, words2) {
    const cnt = Array(26).fill(0);

    for (const b of words2) {
        const t = Array(26).fill(0);

        for (const c of b) {
            t[c.charCodeAt(0) - 97]++;
        }

        for (let i = 0; i < 26; i++) {
            cnt[i] = Math.max(cnt[i], t[i]);
        }
    }

    const ans = [];

    for (const a of words1) {
        const t = Array(26).fill(0);

        for (const c of a) {
            t[c.charCodeAt(0) - 97]++;
        }

        let ok = true;
        for (let i = 0; i < 26; i++) {
            if (cnt[i] > t[i]) {
                ok = false;
                break;
            }
        }

        if (ok) {
            ans.push(a);
        }
    }

    return ans;
};
```

### Go

> 源码：[916 Word Subsets.go](./916%20Word%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/word-subsets/description/

func wordSubsets(words1 []string, words2 []string) (ans []string) {
	cnt := [26]int{}
	for _, b := range words2 {
		t := [26]int{}
		for _, c := range b {
			t[c-'a']++
		}
		for i := range cnt {
			cnt[i] = max(cnt[i], t[i])
		}
	}
	for _, a := range words1 {
		t := [26]int{}
		for _, c := range a {
			t[c-'a']++
		}
		ok := true
		for i, v := range cnt {
			if v > t[i] {
				ok = false
				break
			}
		}
		if ok {
			ans = append(ans, a)
		}
	}
	return
}
```

### Rust

> 源码：[916 Word Subsets.rs](./916%20Word%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/word-subsets/description/

impl Solution {
    fn count_letters(word: &str) -> [u8; 26] {
        let mut counts = [0; 26];

        for c in word.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        counts
    }

    pub fn word_subsets(words1: Vec<String>, words2: Vec<String>) -> Vec<String> {
        let mut required = [0_u8; 26];

        for word in &words2 {
            for (target, &source) in required.iter_mut().zip(&Self::count_letters(word)) {
                *target = (*target).max(source);
            }
        }

        let mut words1 = words1;

        words1.retain(|word| Self::count_letters(word).iter().zip(&required).all(|(c, r)| c >= r));

        words1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #916](https://leetcode.cn/problems/word-subsets/description/) · [LeetCode #916](https://leetcode.com/problems/word-subsets/description/)。
