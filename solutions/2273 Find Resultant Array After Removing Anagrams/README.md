# [2273. 移除字母异位词后的结果数组 (Find Resultant Array After Removing Anagrams)](https://leetcode.cn/problems/find-resultant-array-after-removing-anagrams/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-resultant-array-after-removing-anagrams/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/description/) | 源码：[JavaScript](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.js) · [Go](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.go) · [Rust](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组&nbsp;<code>words</code> ，其中 <code>words[i]</code> 由小写英文字符组成。</p>

<p>在一步操作中，需要选出任一下标 <code>i</code> ，从 <code>words</code> 中 <strong>删除</strong> <code>words[i]</code> 。其中下标 <code>i</code> 需要同时满足下述两个条件：</p>

<ol>
	<li><code>0 &lt; i &lt; words.length</code></li>
	<li><code>words[i - 1]</code> 和 <code>words[i]</code> 是 <strong>字母异位词</strong> 。</li>
</ol>

<p>只要可以选出满足条件的下标，就一直执行这个操作。</p>

<p>在执行所有操作后，返回 <code>words</code> 。可以证明，按任意顺序为每步操作选择下标都会得到相同的结果。</p>

<p><strong>字母异位词</strong> 是由重新排列源单词的字母得到的一个新单词，所有源单词中的字母通常恰好只用一次。例如，<code>"dacb"</code> 是 <code>"abdc"</code> 的一个字母异位词。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["abba","baba","bbaa","cd","cd"]
<strong>输出：</strong>["abba","cd"]
<strong>解释：</strong>
获取结果数组的方法之一是执行下述步骤：
- 由于 words[2] = "bbaa" 和 words[1] = "baba" 是字母异位词，选择下标 2 并删除 words[2] 。
  现在 words = ["abba","baba","cd","cd"] 。
- 由于 words[1] = "baba" 和 words[0] = "abba" 是字母异位词，选择下标 1 并删除 words[1] 。
  现在 words = ["abba","cd","cd"] 。
- 由于 words[2] = "cd" 和 words[1] = "cd" 是字母异位词，选择下标 2 并删除 words[2] 。
  现在 words = ["abba","cd"] 。
无法再执行任何操作，所以 ["abba","cd"] 是最终答案。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","b","c","d","e"]
<strong>输出：</strong>["a","b","c","d","e"]
<strong>解释：</strong>
words 中不存在互为字母异位词的两个相邻字符串，所以无需执行任何操作。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 反复删除与前一个词互为字母异位词的词，直到相邻都不是。词数与词长都很小，一次从左到右保留「与答案末尾不是异位词」的词即可，因为删除不影响更早已经合法的相邻对。
>
> 先放入 $\textit{words}[0]$，其后仅当 $\textit{check}(s,t)$ 判定不是异位词时追加。 $\textit{check}$ 用计数数组比较，长度不同则一定保留。

我们首先将 $\textit{words}[0]$ 加入答案数组，然后从 $\textit{words}[1]$ 开始遍历，如果 $\textit{words}[i - 1]$ 和 $\textit{words}[i]$ 不是字母异位词，我们就将 $\textit{words}[i]$ 加入答案数组。

问题转换为判断两个字符串是否是字母异位词，我们定义一个辅助函数 $\textit{check}(s, t)$ 来实现这个功能。如果 $s$ 和 $t$ 不是字母异位词，我们就返回 $\textit{true}$，否则返回 $\textit{false}$。

在函数 $\textit{check}(s, t)$ 中，我们首先判断 $s$ 和 $t$ 的长度是否相等，如果不相等，我们就返回 $\textit{true}$。否则，我们用一个长度为 $26$ 的数组 $\textit{cnt}$ 来统计 $s$ 中每个字符出现的次数，然后遍历 $t$ 中的每个字符，将 $\textit{cnt}[c]$ 减 $1$，如果 $\textit{cnt}[c]$ 小于 $0$，我们就返回 $\textit{true}$。如果正常遍历完 $t$ 中的每个字符，说明 $s$ 和 $t$ 是字母异位词，我们返回 $\textit{false}$。

时间复杂度 $O(L)$，空间复杂度 $O(|\Sigma|)$。其中 $L$ 是数组 $\textit{words}$ 的长度，而 $\Sigma$ 是字符集，这里是小写英文字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We keep deleting a word that is an anagram of the previous one. There are few short words; a left-to-right pass that keeps a word only when it is not an anagram of the last kept word is enough, because earlier pairs stay valid.
>
> Start with $\textit{words}[0]$ and append $t$ when $\textit{check}(s,t)$ says they differ. The helper compares counts and treats unequal lengths as non-anagrams.

We first add $\textit{words}[0]$ to the answer array, then traverse from $\textit{words}[1]$. If $\textit{words}[i - 1]$ and $\textit{words}[i]$ are not anagrams, we add $\textit{words}[i]$ to the answer array.

The problem is converted to determining whether two strings are anagrams. We define a helper function $\textit{check}(s, t)$ to achieve this. If $s$ and $t$ are not anagrams, we return $\textit{true}$; otherwise, we return $\textit{false}$.

In the function $\textit{check}(s, t)$, we first check if the lengths of $s$ and $t$ are equal. If they are not, we return $\textit{true}$. Otherwise, we use an array $\textit{cnt}$ of length $26$ to count the occurrences of each character in $s$, then traverse each character in $t$ and decrement $\textit{cnt}[c]$ by $1$. If $\textit{cnt}[c]$ is less than $0$, we return $\textit{true}$. If we traverse all characters in $t$ without issues, it means $s$ and $t$ are anagrams, and we return $\textit{false}$.

The time complexity is $O(L)$, and the space complexity is $O(|\Sigma|)$, where $L$ is the length of the array $\textit{words}$, and $\Sigma$ is the character set, which is lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["先将 words[0] 加入结果数组 ans"]
    A --> B["从 words[1] 开始顺序遍历 w"]
    B --> C["用 26 字母频次比对 w 与 ans 末尾串"]
    C --> D{"两者互为字母异位词?"}
    D -->|"是"| B
    D -->|"否"| E["将 w 追加至 ans 末尾"]
    E --> B
    B -->|"遍历完成"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2273 Find Resultant Array After Removing Anagrams.js](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
var removeAnagrams = function (words) {
    const ans = [words[0]];
    const check = (s, t) => {
        if (s.length !== t.length) {
            return true;
        }
        const cnt = Array(26).fill(0);
        for (const c of s) {
            ++cnt[c.charCodeAt() - 97];
        }
        for (const c of t) {
            if (--cnt[c.charCodeAt() - 97] < 0) {
                return true;
            }
        }
        return false;
    };
    for (let i = 1; i < words.length; ++i) {
        if (check(words[i - 1], words[i])) {
            ans.push(words[i]);
        }
    }
    return ans;
};
```

### Go

> 源码：[2273 Find Resultant Array After Removing Anagrams.go](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.go)

```go
// @desc see:https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/description/

func removeAnagrams(words []string) []string {
	ans := []string{words[0]}
	check := func(s, t string) bool {
		if len(s) != len(t) {
			return true
		}
		cnt := [26]int{}
		for _, c := range s {
			cnt[c-'a']++
		}
		for _, c := range t {
			cnt[c-'a']--
			if cnt[c-'a'] < 0 {
				return true
			}
		}
		return false
	}
	for i, t := range words[1:] {
		if check(words[i], t) {
			ans = append(ans, t)
		}
	}
	return ans
}
```

### Rust

> 源码：[2273 Find Resultant Array After Removing Anagrams.rs](./2273%20Find%20Resultant%20Array%20After%20Removing%20Anagrams.rs)

```rust
// @desc see:https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/description/

impl Solution {
    pub fn remove_anagrams(words: Vec<String>) -> Vec<String> {
        fn check(s: &str, t: &str) -> bool {
            if s.len() != t.len() {
                return true;
            }
            let mut cnt = [0; 26];
            for c in s.bytes() {
                cnt[(c - b'a') as usize] += 1;
            }
            for c in t.bytes() {
                let idx = (c - b'a') as usize;
                cnt[idx] -= 1;
                if cnt[idx] < 0 {
                    return true;
                }
            }
            false
        }

        let mut ans = vec![words[0].clone()];
        for i in 1..words.len() {
            if check(&words[i - 1], &words[i]) {
                ans.push(words[i].clone());
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2273](https://leetcode.cn/problems/find-resultant-array-after-removing-anagrams/description/) · [LeetCode #2273](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/description/)。
