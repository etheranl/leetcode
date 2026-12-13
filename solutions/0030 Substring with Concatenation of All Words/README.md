# [30. 串联所有单词的子串 (Substring with Concatenation of All Words)](https://leetcode.cn/problems/substring-with-concatenation-of-all-words/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/substring-with-concatenation-of-all-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/) | 源码：[JavaScript](./30%20Substring%20with%20Concatenation%20of%20All%20Words.js) · [Go](./30%20Substring%20with%20Concatenation%20of%20All%20Words.go) · [Rust](./30%20Substring%20with%20Concatenation%20of%20All%20Words.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code><strong>&nbsp;</strong>和一个字符串数组&nbsp;<code>words</code><strong>。</strong>&nbsp;<code>words</code>&nbsp;中所有字符串 <strong>长度相同</strong>。</p>

<p>&nbsp;<code>s</code><strong>&nbsp;</strong>中的 <strong>串联子串</strong> 是指一个包含&nbsp;&nbsp;<code>words</code>&nbsp;中所有字符串以任意顺序排列连接起来的子串。</p>

<ul>
	<li>例如，如果&nbsp;<code>words = ["ab","cd","ef"]</code>， 那么&nbsp;<code>"abcdef"</code>，&nbsp;<code>"abefcd"</code>，<code>"cdabef"</code>，&nbsp;<code>"cdefab"</code>，<code>"efabcd"</code>， 和&nbsp;<code>"efcdab"</code> 都是串联子串。&nbsp;<code>"acdbef"</code> 不是串联子串，因为他不是任何&nbsp;<code>words</code>&nbsp;排列的连接。</li>
</ul>

<p>返回所有串联子串在&nbsp;<code>s</code><strong>&nbsp;</strong>中的开始索引。你可以以 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "barfoothefoobarman", words = ["foo","bar"]
<strong>输出：</strong><code>[0,9]</code>
<strong>解释：</strong>因为 words.length == 2 同时 words[i].length == 3，连接的子字符串的长度必须为 6。
子串 "barfoo" 开始位置是 0。它是 words 中以 ["bar","foo"] 顺序排列的连接。
子串 "foobar" 开始位置是 9。它是 words 中以 ["foo","bar"] 顺序排列的连接。
输出顺序无关紧要。返回 [9,0] 也是可以的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "wordgoodgoodgoodbestword", words = ["word","good","best","word"]
<code><strong>输出：</strong>[]</code>
<strong>解释：</strong>因为<strong> </strong>words.length == 4 并且 words[i].length == 4，所以串联子串的长度必须为 16。
s 中没有子串长度为 16 并且等于 words 的任何顺序排列的连接。
所以我们返回一个空数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "barfoofoobarthefoobarman", words = ["bar","foo","the"]
<strong>输出：</strong>[6,9,12]
<strong>解释：</strong>因为 words.length == 3 并且 words[i].length == 3，所以串联子串的长度必须为 9。
子串 "foobarthe" 开始位置是 6。它是 words 中以 ["foo","bar","the"] 顺序排列的连接。
子串 "barthefoo" 开始位置是 9。它是 words 中以 ["bar","the","foo"] 顺序排列的连接。
子串 "thefoobar" 开始位置是 12。它是 words 中以 ["the","foo","bar"] 顺序排列的连接。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words.length &lt;= 5000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 30</code></li>
	<li><code>words[i]</code>&nbsp;和&nbsp;<code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 滑动窗口

> **思考**
>
> 串联子串的长度固定为 $n\cdot k$。若枚举 $s$ 的每个起点再判断该窗口是否为 $\textit{words}$ 的某个排列，每个窗口还需切成 $n$ 段，时间约为 $O(mnk)$。在 $m \le 10^4$、 $n \le 5000$、 $k \le 30$ 的范围下无法通过。
>
> 单词等长，合法窗口的起点必然落在模 $k$ 的同一剩余类中，且相邻窗口只相差一个单词。因此词频可以用哈希表沿窗口差分维护，而不必每个起点重新统计。对齐方式只有 $k$ 种。
>
> 为此对每个余数 $i \in [0, k)$ 维护一个滑动窗口：右端每次纳入一个长为 $k$ 的词；词不在 $\textit{cnt}$ 中则整窗作废；某词次数过多则收缩左端；窗口恰好含 $n$ 个词时记下左端。每个字符进出窗口常数次，总时间 $O(mk)$。

我们用哈希表 $\textit{cnt}$ 统计 $\textit{words}$ 中每个单词出现的次数，用哈希表 $\textit{cnt1}$ 统计当前滑动窗口中每个单词出现的次数。我们记字符串 $s$ 的长度为 $m$，字符串数组 $\textit{words}$ 中单词的数量为 $n$，每个单词的长度为 $k$。

我们可以枚举滑动窗口的起点 $i$，其中 $0 \lt i \lt k$。对于每个起点，我们维护一个滑动窗口，左边界为 $l$，右边界为 $r$，滑动窗口中的单词个数为 $t$，另外用一个哈希表 $\textit{cnt1}$ 统计滑动窗口中每个单词出现的次数。

每一次，我们提取字符串 $s[r:r+k]$，如果 $s[r:r+k]$ 不在哈希表 $\textit{cnt}$ 中，说明当前滑动窗口中的单词不合法，我们将左边界 $l$ 更新为 $r$，同时将哈希表 $\textit{cnt1}$ 清空，单词个数 $t$ 重置为 0。如果 $s[r:r+k]$ 在哈希表 $\textit{cnt}$ 中，说明当前滑动窗口中的单词合法，我们将单词个数 $t$ 加 1，将哈希表 $\textit{cnt1}$ 中 $s[r:r+k]$ 的次数加 1。如果 $\textit{cnt1}[s[r:r+k]]$ 大于 $\textit{cnt}[s[r:r+k]]$，说明当前滑动窗口中 $s[r:r+k]$ 出现的次数过多，我们需要将左边界 $l$ 右移，直到 $\textit{cnt1}[s[r:r+k]] = \textit{cnt}[s[r:r+k]]$。如果 $t = n$，说明当前滑动窗口中的单词正好合法，我们将左边界 $l$ 加入答案数组。

时间复杂度 $O(mk)$，空间复杂度 $O(nk)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和字符串数组 $\textit{words}$ 的长度，而 $k$ 是字符串数组 $\textit{words}$ 中单词的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sliding Window

> **Thinking**
>
> The first idea is to try every start and test whether the length-$n\cdot k$ window is some permutation of $\textit{words}$. With $m \le 10^4$, $n \le 5000$, $k \le 30$, slicing $n$ words per start is worst-case $O(mnk)$ and will not pass.
>
> The bottleneck is recounting heavily overlapping windows from scratch. Words share one length $k$, so the window slides in steps of $k$ and frequencies can be maintained incrementally in a hash map.
>
> There are only $k$ alignments (starts $0,1,\ldots,k-1$). In each, the right end eats a length-$k$ token: a word outside $\textit{cnt}$ resets the window; an over-used word is spat out from the left until counts are legal; exactly $n$ words means we record the left index.
>
> Each character enters and leaves a window a constant number of times, so the total is $O(mk)$.

We use a hash table $\textit{cnt}$ to count the number of times each word appears in $\textit{words}$, and use a hash table $\textit{cnt1}$ to count the number of times each word appears in the current sliding window. We denote the length of the string $s$ as $m$, the number of words in the string array $\textit{words}$ as $n$, and the length of each word as $k$.

We can enumerate the starting point $i$ of the sliding window, where $0 \lt i < k$. For each starting point, we maintain a sliding window with the left boundary as $l$, the right boundary as $r$, and the number of words in the sliding window as $t$. Additionally, we use a hash table $\textit{cnt1}$ to count the number of times each word appears in the sliding window.

Each time, we extract the string $s[r:r+k]$. If $s[r:r+k]$ is not in the hash table $\textit{cnt}$, it means that the words in the current sliding window are not valid. We update the left boundary $l$ to $r$, clear the hash table $\textit{cnt1}$, and reset the word count $t$ to 0. If $s[r:r+k]$ is in the hash table $\textit{cnt}$, it means that the words in the current sliding window are valid. We increase the word count $t$ by 1, and increase the count of $s[r:r+k]$ in the hash table $\textit{cnt1}$ by 1. If $\textit{cnt1}[s[r:r+k]]$ is greater than $\textit{cnt}[s[r:r+k]]$, it means that $s[r:r+k]$ appears too many times in the current sliding window. We need to move the left boundary $l$ to the right until $\textit{cnt1}[s[r:r+k]] = \textit{cnt}[s[r:r+k]]$. If $t = n$, it means that the words in the current sliding window are exactly valid, and we add the left boundary $l$ to the answer array.

The time complexity is $O(mk)$, and the space complexity is $O(nk)$, where $m$ and $n$ are the lengths of the string $s$ and the string array $\textit{words}$ respectively, and $k$ is the length of the words in the string array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与单词列表 words (词长 k)"]) --> A["统计 words 目标词频表 need"]
    A --> B["枚举起始偏移 offset 从 0 到 k - 1"]
    B --> C["按步长 k 右移窗口读取单词 w 更新 window"]
    C --> D{"w 不在 need 或词频超出?"}
    D -->|"是"| E["左边界按步长 k 收缩并调整计数"]
    D -->|"否"| F{"窗口词数等于 words 总数?"}
    E --> F
    F -->|"是"| G["记录窗口起点并继续向右滑动"]
    G --> C
    B -->|"全部偏移遍历完"| Z(["返回所有起始下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[30 Substring with Concatenation of All Words.js](./30%20Substring%20with%20Concatenation%20of%20All%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function (s, words) {
  const wordLen = words[0].length, count = words.length, result = [];
  const need = new Map();
  for (const w of words) need.set(w, (need.get(w) || 0) + 1);
  for (let offset = 0; offset < wordLen; offset++) {
    const seen = new Map();
    let left = offset, used = 0;
    for (let right = offset; right + wordLen <= s.length; right += wordLen) {
      const word = s.slice(right, right + wordLen);
      if (!need.has(word)) {
        seen.clear();
        used = 0;
        left = right + wordLen;
        continue;
      }
      seen.set(word, (seen.get(word) || 0) + 1);
      used++;
      while (seen.get(word) > need.get(word)) {
        const drop = s.slice(left, left + wordLen);
        seen.set(drop, seen.get(drop) - 1);
        used--;
        left += wordLen;
      }
      if (used === count) result.push(left);
    }
  }
  return result;
};
```

### Go

> 源码：[30 Substring with Concatenation of All Words.go](./30%20Substring%20with%20Concatenation%20of%20All%20Words.go)

```go
// @desc see:https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/

func findSubstring(s string, words []string) (ans []int) {
	cnt := make(map[string]int)
	for _, w := range words {
		cnt[w]++
	}
	m, n, k := len(s), len(words), len(words[0])
	for i := 0; i < k; i++ {
		l, r := i, i
		cnt1 := make(map[string]int)
		for r+k <= m {
			t := s[r : r+k]
			r += k

			if _, exists := cnt[t]; !exists {
				cnt1 = make(map[string]int)
				l = r
				continue
			}
			cnt1[t]++
			for cnt1[t] > cnt[t] {
				w := s[l : l+k]
				cnt1[w]--
				if cnt1[w] == 0 {
					delete(cnt1, w)
				}
				l += k
			}
			if r-l == n*k {
				ans = append(ans, l)
			}
		}
	}
	return
}
```

### Rust

> 源码：[30 Substring with Concatenation of All Words.rs](./30%20Substring%20with%20Concatenation%20of%20All%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/

impl Solution {
    pub fn find_substring(s: String, words: Vec<String>) -> Vec<i32> {
        if words.is_empty() {
            Vec::new()
        } else {
            let word_length = words[0].len();
            let num_words = words.len();
            let window_length = word_length * num_words;
            let mut words = words;

            words.sort_unstable_by(|lhs, rhs| lhs.as_bytes().cmp(rhs.as_bytes()));

            s.as_bytes()
                .windows(window_length)
                .enumerate()
                .filter_map(move |(i, window)| {
                    let mut window_words = window.chunks(word_length).collect::<Box<_>>();

                    window_words.sort_unstable();

                    window_words
                        .iter()
                        .map(AsRef::as_ref)
                        .eq(words.iter().map(String::as_bytes))
                        .then_some(i as _)
                })
                .collect()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #30](https://leetcode.cn/problems/substring-with-concatenation-of-all-words/description/) · [LeetCode #30](https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/)。
