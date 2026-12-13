# [340. 至多包含 K 个不同字符的最长子串 (Longest Substring with At Most K Distinct Characters) 🔒](https://leetcode.cn/problems/longest-substring-with-at-most-k-distinct-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-with-at-most-k-distinct-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/) | 源码：[JavaScript](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.js) · [Go](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.go) · [Rust](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code> ，请你找出&nbsp;<strong>至多&nbsp;</strong>包含<em> <code>k</code></em> 个 <strong>不同</strong> 字符的最长<span data-keyword="substring-nonempty">子串</span>，并返回该子串的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "eceba", k = 2
<strong>输出：</strong>3
<strong>解释：</strong>满足题目要求的子串是 "ece" ，长度为 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aa", k = 1
<strong>输出：</strong>2
<strong>解释：</strong>满足题目要求的子串是 "aa" ，长度为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 枚举每个起点并向右扩展统计不同字符的个数需要 $O(n^2)$ 时间，在 $n \le 5 \times 10^4$ 下会超时。由于区间扩展时不同字符数单调不减，可以用哈希表 $\textit{cnt}$ 维护滑动窗口内的字符计数，用 $l$ 记录窗口左边界。
>
> 题目只求最长合法子串的长度，窗口长度只需单调不减：右端纳入字符后，若不同字符数超过 $k$，本次窗口长度无法增长，只需将左边界 $l$ 右移一位以保持原长度，而不必循环收缩至合法状态。遍历结束后，窗口长度 $n - l$ 即为答案。

我们可以使用滑动窗口的思想，用一个哈希表 $\textit{cnt}$ 记录窗口中每个字符的出现次数，用 $l$ 记录窗口的左边界。

遍历字符串 $s$，每次将右边界的字符加入哈希表 $\textit{cnt}$，如果哈希表中不同字符的个数超过了 $k$，则将左边界的字符从哈希表中移除，并将左边界 $l$ 右移一位。

注意，在上述过程中，我们不需要循环将窗口的左边界 $l$ 右移，而是直接将其右移一位。这是因为题目求的是最长子串的长度，窗口的长度只会增加而不会减少，所以不需要循环右移左边界。

最后返回字符串的长度 $n$ 减去左边界 $l$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集的大小。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> Enumerating each starting position and extending to the right while counting distinct characters takes $O(n^2)$ time, which times out for $n \le 5 \times 10^4$. Since the number of distinct characters is monotonically non-decreasing as the interval expands, we can maintain character counts in a sliding window using a hash table $\textit{cnt}$, with $l$ recording the left boundary.
>
> Since only the maximum valid substring length is required, the window length only needs to be monotonically non-decreasing: after adding the right character, if the number of distinct characters exceeds $k$, the window length cannot grow in this step, so we only move the left boundary $l$ one position to the right to preserve the previous length rather than shrinking in a loop until valid. After the traversal, the window length $n - l$ is the answer.

We can use the idea of a sliding window, with a hash table $\textit{cnt}$ to record the occurrence count of each character within the window, and $l$ to denote the left boundary of the window.

Iterate through the string $s$, adding the character at the right boundary to the hash table $\textit{cnt}$ each time. If the number of distinct characters in the hash table exceeds $k$, remove one occurrence of the character at the left boundary from the hash table, and move the left boundary $l$ one position to the right.

Note that in the process above, we do not need to loop to move the left boundary $l$ to the right; instead, we move it to the right by one position directly. This is because the problem asks for the maximum length of a valid substring, so the length of the window will only increase and never decrease.

Finally, return the length of the string $n$ minus the left boundary $l$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与上限 k"]) --> A["初始化字符频次表 cnt 与左边界 l = 0"]
    A --> B["右移枚举字符 c 加入 cnt"]
    B --> C{"cnt.size 大于 k?"}
    C -->|"是"| D["将 s[l] 频次减 1 (归零删除) 并令 l++ 维持最大长度"]
    C -->|"否"| B
    D --> B
    B -->|"遍历完毕"| Z(["返回 s.length - l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[340 Longest Substring with At Most K Distinct Characters.js](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/
 */

function lengthOfLongestSubstringKDistinct(s, k) {
    const cnt = new Map();
    let l = 0;
    for (const c of s){
        cnt.set(c, (cnt.get(c) ?? 0) + 1);
        if (cnt.size > k) {
            cnt.set(s[l], cnt.get(s[l]) - 1);
            if (cnt.get(s[l]) === 0) {
                cnt.delete(s[l]);
            }
            l++;
        }
    }
    return s.length - l;
}
```

### Go

> 源码：[340 Longest Substring with At Most K Distinct Characters.go](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/

func lengthOfLongestSubstringKDistinct(s string, k int) int {
	cnt := map[byte]int{}
	l := 0
	for _, c := range s {
		cnt[byte(c)]++
		if len(cnt) > k {
			cnt[s[l]]--
			if cnt[s[l]] == 0 {
				delete(cnt, s[l])
			}
			l++
		}
	}
	return len(s) - l
}
```

### Rust

> 源码：[340 Longest Substring with At Most K Distinct Characters.rs](./340%20Longest%20Substring%20with%20At%20Most%20K%20Distinct%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/

use std::collections::HashMap;

impl Solution {
    pub fn length_of_longest_substring_k_distinct(s: String, k: i32) -> i32 {
        let k = k as usize;
        let n = s.len();
        let mut start = 0;
        let mut end = 0;
        let s: Vec<char> = s.chars().collect();
        let mut count: HashMap<char, usize> = HashMap::new();
        let mut res = 0;
        while end < n {
            *count.entry(s[end]).or_default() += 1;
            end += 1;
            while count
                .values()
                .fold(0, |acc, &v| acc + if v > 0 { 1 } else { 0 })
                > k
            {
                *count.get_mut(&s[start]).unwrap() -= 1;
                start += 1;
            }
            res = res.max(end - start);
        }
        res as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #340](https://leetcode.cn/problems/longest-substring-with-at-most-k-distinct-characters/description/) · [LeetCode #340](https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/)。
