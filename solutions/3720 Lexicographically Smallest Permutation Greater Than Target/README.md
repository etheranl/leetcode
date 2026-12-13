# [3720. 大于目标字符串的最小字典序排列 (Lexicographically Smallest Permutation Greater Than Target)](https://leetcode.cn/problems/lexicographically-smallest-permutation-greater-than-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-permutation-greater-than-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/description/) | 源码：[JavaScript](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.js) · [Go](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.go) · [Rust](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.rs)

## 题目描述

<p>给你两个长度均为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code> 和 <code>target</code>。</p>

<p>返回 <code>s</code> 的&nbsp;<strong class="something">字典序最小的排列</strong>，要求该排列&nbsp;<strong class="something">严格&nbsp;</strong>大于 <code>target</code>。如果 <code>s</code> 不存在任何字典序严格大于 <code>target</code> 的排列，则返回一个空字符串。</p>

<p>如果两个长度相同的字符串 <code>a</code> 和 <code>b</code> 在它们首次出现不同字符的位置上，字符串 <code>a</code> 对应的字母在字母表中出现在 <code>b</code> 对应字母的&nbsp;<strong class="something">后面&nbsp;</strong>，则字符串 <code>a</code>&nbsp;<strong class="something">字典序严格大于&nbsp;</strong>字符串 <code>b</code>。</p>

<p><strong class="something">排列&nbsp;</strong>是字符串中所有字符的一种重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc", target = "bba"</span></p>

<p><strong>输出:</strong> <span class="example-io">"bca"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"abc"</code>, <code>"acb"</code>, <code>"bac"</code>, <code>"bca"</code>, <code>"cab"</code> 和 <code>"cba"</code>。</li>
	<li>字典序严格大于 <code>target</code> 的最小排列是 <code>"bca"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "leet", target = "code"</span></p>

<p><strong>输出:</strong> <span class="example-io">"eelt"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"eelt"</code>&nbsp;，<code>"eetl"</code>&nbsp;，<code>"elet"</code>&nbsp;，<code>"elte"</code>&nbsp;，<code>"etel"</code>&nbsp;，<code>"etle"</code>&nbsp;，<code>"leet"</code>&nbsp;，<code>"lete"</code>&nbsp;，<code>"ltee"</code>&nbsp;，<code>"teel"</code> ，<code>"tele"</code> 和 <code>"tlee"</code>。</li>
	<li>字典序严格大于 <code>target</code> 的最小排列是 <code>"eelt"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "baba", target = "bbaa"</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 的排列（按字典序）有 <code>"aabb"</code>&nbsp;，<code>"abab"</code>&nbsp;，<code>"abba"</code>&nbsp;，<code>"baab"</code>&nbsp;，<code>"baba"</code> 和 <code>"bbaa"</code>。</li>
	<li>其中没有一个排列的字典序严格大于 <code>target</code>。因此，答案是 <code>""</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong class="something">提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length == target.length &lt;= 300</code></li>
	<li><code>s</code> 和 <code>target</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 回退

> **思考**
>
> 严格大于 $\textit{target}$ 的排列形如「公共前缀 + 更大字母 + 剩余升序」，公共前缀越长字典序越小。先尽量匹配 $\textit{target}$ 得到最长前缀，再从该处回退，在分歧位换上仍有剩余的最小更大字母。

答案要严格大于 $\textit{target}$，那么它一定形如：与 $\textit{target}$ 的某个前缀完全相同，在紧接着的位置放一个比 $\textit{target}$ 对应字符更大的字符，剩下的字符按升序排列。并且公共前缀越长，得到的排列越小，因此我们希望公共前缀尽可能长。

我们先用 $\textit{cnt}$ 统计字符串 $s$ 中每个字符的出现次数，然后从左到右尽可能多地匹配 $\textit{target}$：只要当前字符还有剩余就取出来接到答案后面，直到某个字符不够用为止，这样得到的就是最长的公共前缀。

接着我们从最长前缀处开始往回枚举「分歧位置」 $i$：在位置 $i$ 上放一个比 $\textit{target}[i]$ 大且仍有剩余的最小字符，如果放得下，就把剩余字符按升序拼接到后面并返回；否则把 $\textit{target}[i - 1]$ 退回 $\textit{cnt}$ 中，继续尝试更靠前的位置。注意当 $\textit{target}$ 本身就是 $s$ 的一个排列时，由于要求严格大于，位置 $n$ 上无字符可放，必须直接从最后一个位置开始回退。若所有位置都失败，说明不存在这样的排列，返回空字符串。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(n + |\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|\Sigma| = 26$ 是字符集大小。

## Solution Explanation (English)

### Solution 1: Greedy + Backtracking

> **Thinking**
>
> A permutation strictly larger than $\textit{target}$ has the form “common prefix + a larger letter + the rest in sorted order”, and a longer prefix is lexicographically smaller. Match $\textit{target}$ as far as the letter counts allow, then walk back and at the first feasible position place the smallest remaining letter larger than $\textit{target}[i]$.

To be strictly greater than $\textit{target}$, the answer must look like this: it matches some prefix of $\textit{target}$ exactly, places a character greater than the corresponding character of $\textit{target}$ at the next position, and arranges the remaining characters in ascending order. The longer this common prefix is, the smaller the resulting permutation, so we want the common prefix to be as long as possible.

We first count the occurrences of every character of $s$ in $\textit{cnt}$, then match $\textit{target}$ from left to right as far as we can: as long as the current character is still available we take it and append it to the answer, stopping once some character runs out. This yields the longest common prefix.

Next we walk back from the end of that prefix, trying each position $i$ as the place where the answer diverges: we put the smallest still available character greater than $\textit{target}[i]$ at position $i$, and if that succeeds we append the remaining characters in ascending order and return. Otherwise we give $\textit{target}[i - 1]$ back to $\textit{cnt}$ and try an earlier position. Note that when $\textit{target}$ itself is a permutation of $s$, no character can be placed at position $n$, so we have to start backtracking from the last position because the answer must be strictly greater. If every position fails, no such permutation exists and we return an empty string.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(n + |\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma| = 26$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 target"]) --> A["统计 s 中 26 个字母剩余频次 cnt"]
    A --> B["尽量按 target 匹配前缀字符，不足则停止"]
    B --> C{"当前位能否换成大于 target[i] 的最小可用字母?"}
    C -->|"是"| D["填入该更大字母，剩余字符按升序补齐"]
    D --> Z(["返回最小更大排列"])
    C -->|"否"| E["弹出已匹配字符恢复 cnt 并向前回退一位"]
    E --> F{"仍可继续回退?"}
    F -->|"是"| C
    F -->|"否"| G(["返回空串无解"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3720 Lexicographically Smallest Permutation Greater Than Target.js](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
    const cnt = new Array(26).fill(0);
    const n = target.length;
    for (const ch of s) {
        ++cnt[ch.charCodeAt(0) - 97];
    }
    const ans = [];
    for (const ch of target) {
        const code = ch.charCodeAt(0) - 97;
        if (cnt[code] === 0) {
            break;
        }
        --cnt[code];
        ans.push(ch);
    }
    for (let i = ans.length; i >= 0; --i) {
        if (i < n) {
            for (let c = target.charCodeAt(i) - 97 + 1; c < 26; ++c) {
                if (cnt[c] === 0) {
                    continue;
                }
                --cnt[c];
                let rest = '';
                for (let x = 0; x < 26; ++x) {
                    rest += String.fromCharCode(97 + x).repeat(cnt[x]);
                }
                return ans.slice(0, i).join('') + String.fromCharCode(97 + c) + rest;
            }
        }
        if (i > 0) {
            ++cnt[ans[i - 1].charCodeAt(0) - 97];
        }
    }
    return '';
};
```

### Go

> 源码：[3720 Lexicographically Smallest Permutation Greater Than Target.go](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/description/

func lexGreaterPermutation(s string, target string) string {
	cnt := [26]int{}
	n := len(target)
	for i := 0; i < len(s); i++ {
		cnt[s[i]-'a']++
	}
	ans := make([]byte, 0, n)
	for i := 0; i < n; i++ {
		c := target[i]
		if cnt[c-'a'] == 0 {
			break
		}
		cnt[c-'a']--
		ans = append(ans, c)
	}
	for i := len(ans); i >= 0; i-- {
		if i < n {
			for c := int(target[i]-'a') + 1; c < 26; c++ {
				if cnt[c] == 0 {
					continue
				}
				cnt[c]--
				rest := make([]byte, 0, n-i-1)
				for x := 0; x < 26; x++ {
					for cnt[x] > 0 {
						rest = append(rest, byte('a'+x))
						cnt[x]--
					}
				}
				return string(ans[:i]) + string(byte('a'+c)) + string(rest)
			}
		}
		if i > 0 {
			cnt[ans[i-1]-'a']++
		}
	}
	return ""
}
```

### Rust

> 源码：[3720 Lexicographically Smallest Permutation Greater Than Target.rs](./3720%20Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/description/

impl Solution {
    pub fn lex_greater_permutation(s: String, target: String) -> String {
        let mut permutation = s.into_bytes();
        let target_bytes = target.as_bytes();
        let mut letter_counts = [0usize; 26];
        for &byte in &permutation {
            letter_counts[(byte - b'a') as usize] += 1;
        }
        let mut prefix_length = 0;
        while prefix_length < target_bytes.len() {
            let target_letter = (target_bytes[prefix_length] - b'a') as usize;
            if letter_counts[target_letter] == 0 {
                break;
            }
            permutation[prefix_length] = target_bytes[prefix_length];
            letter_counts[target_letter] -= 1;
            prefix_length += 1;
        }
        loop {
            if prefix_length < target_bytes.len() {
                let next_letter = (target_bytes[prefix_length] - b'a') as usize + 1;
                if let Some(replacement_letter) =
                    (next_letter..26).find(|&letter| letter_counts[letter] > 0)
                {
                    permutation[prefix_length] = b'a' + replacement_letter as u8;
                    letter_counts[replacement_letter] -= 1;
                    let mut write_index = prefix_length + 1;
                    for (letter, &count) in letter_counts.iter().enumerate() {
                        for _ in 0..count {
                            permutation[write_index] = b'a' + letter as u8;
                            write_index += 1;
                        }
                    }
                    return String::from_utf8(permutation).unwrap();
                }
            }
            if prefix_length == 0 {
                return String::new();
            }
            prefix_length -= 1;
            letter_counts[(target_bytes[prefix_length] - b'a') as usize] += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3720](https://leetcode.cn/problems/lexicographically-smallest-permutation-greater-than-target/description/) · [LeetCode #3720](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/description/)。
