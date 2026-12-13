# [424. 替换后的最长重复字符 (Longest Repeating Character Replacement)](https://leetcode.cn/problems/longest-repeating-character-replacement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-repeating-character-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-repeating-character-replacement/description/) | 源码：[JavaScript](./424%20Longest%20Repeating%20Character%20Replacement.js) · [Go](./424%20Longest%20Repeating%20Character%20Replacement.go) · [Rust](./424%20Longest%20Repeating%20Character%20Replacement.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code> 。你可以选择字符串中的任一字符，并将其更改为任何其他大写英文字符。该操作最多可执行 <code>k</code> 次。</p>

<p>在执行上述操作后，返回 <em>包含相同字母的最长子字符串的长度。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ABAB", k = 2
<strong>输出：</strong>4
<strong>解释：</strong>用两个'A'替换为两个'B',反之亦然。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "AABABBA", k = 1
<strong>输出：</strong>4
<strong>解释：</strong>
将中间的一个'A'替换为'B',字符串变为 "AABBBBA"。
子串 "BBBB" 有最长重复字母, 答案为 4。
可能存在其他的方法来得到同样的结果。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由大写英文字母组成</li>
	<li><code>0 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 窗口内最多修改 $k$ 个字符使之全相同，即「窗口长度减去众数次数 $\le k$」。枚举左右端点是 $O(n^2)$， $n\le 10^4$ 偏紧。
>
> 右指针扩张并维护窗口内最大频次 $mx$；当 $r-l+1-mx>k$ 时左端右移一格。只需最大合法窗口，答案为 $n-l$。
>
> 左移时不必减小 $mx$：窗口只关心最大长度，偏大的 $mx$ 只会使判定更严，不会漏掉更长的合法段。

我们使用一个哈希表 `cnt` 统计字符串中每个字符出现的次数，使用双指针 `l` 和 `r` 维护一个滑动窗口，使得窗口的大小减去出现次数最多的字符的次数，结果不超过 $k$。

我们遍历字符串，每次更新窗口的右边界 `r`，并更新窗口内的字符出现次数，同时更新出现过的字符的最大出现次数 `mx`。当窗口的大小减去 `mx` 大于 $k$ 时，我们需要缩小窗口的左边界 `l`，同时更新窗口内的字符出现次数，直到窗口的大小减去 `mx` 不大于 $k$。

最后，答案为 $n - l$，其中 $n$ 为字符串的长度。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串的长度，而 $|\Sigma|$ 为字符集的大小，本题中字符集为大写英文字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A window can be made uniform with at most $k$ changes iff its length minus the majority count is at most $k$. Trying every pair of ends is $O(n^2)$.
>
> Expand the right end while tracking the maximum frequency $mx$. When $r-l+1-mx>k$, shift the left end by one. The longest legal window has length $n-l$.
>
> There is no need to decrease $mx$ on a left move: we only want the maximum length, and an overestimate of $mx$ only makes the test stricter.

We use a hash table `cnt` to count the occurrence of each character in the string, and two pointers `l` and `r` to maintain a sliding window, such that the size of the window minus the count of the most frequent character does not exceed $k$.

We iterate through the string, updating the right boundary `r` of the window each time, updating the count of characters within the window, and updating the maximum count `mx` of the characters that have appeared. When the size of the window minus `mx` is greater than $k$, we need to shrink the left boundary `l` of the window, updating the count of characters within the window, until the size of the window minus `mx` is no longer greater than $k$.

Finally, the answer is $n - l$, where $n$ is the length of the string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set. In this problem, the character set is uppercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与允许替换数 k"]) --> A["初始化 left = 0 maxCount = 0 与频次数组"]
    A --> B["右指针 right 遍历字符并累加频次"]
    B --> C["更新历史最大字符频次 maxCount"]
    C --> D{"窗口长度减去 maxCount 大于 k?"}
    D -->|"是"| E["左指针字符频次减 1 且 left 右移一格"]
    D -->|"否"| F["保持左边界继续扩张右指针"]
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回最长窗口长度 n - left"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[424 Longest Repeating Character Replacement.js](./424%20Longest%20Repeating%20Character%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-repeating-character-replacement/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
  const count = new Array(26).fill(0);
  let left = 0, maxCount = 0;
  for (let right = 0; right < s.length; right++) {
    maxCount = Math.max(maxCount, ++count[s.charCodeAt(right) - 65]);
    if (right - left + 1 - maxCount > k) count[s.charCodeAt(left++) - 65]--;
  }
  return s.length - left;
};
```

### Go

> 源码：[424 Longest Repeating Character Replacement.go](./424%20Longest%20Repeating%20Character%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/longest-repeating-character-replacement/description/

func characterReplacement(s string, k int) int {
	cnt := [26]int{}
	l, mx := 0, 0
	for r, c := range s {
		cnt[c-'A']++
		mx = max(mx, cnt[c-'A'])
		if r-l+1-mx > k {
			cnt[s[l]-'A']--
			l++
		}
	}
	return len(s) - l
}
```

### Rust

> 源码：[424 Longest Repeating Character Replacement.rs](./424%20Longest%20Repeating%20Character%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-repeating-character-replacement/description/

impl Solution {
    pub fn character_replacement(s: String, k: i32) -> i32 {
        let s = s.into_bytes();
        let k = k as usize;

        if k + 1 < s.len() {
            let mut letters = [0_u16; 26];

            for &c in &s {
                letters[usize::from(c - b'A')] += 1;
            }

            if usize::from(letters.iter().copied().max().unwrap()) + k < s.len() {
                let mut result = 0;

                for (c, &count) in (b'A'..).zip(&letters) {
                    if count != 0 {
                        let mut start = 0;
                        let mut end = 0;
                        let mut remaining = k;

                        while remaining != 0 {
                            if s[end] != c {
                                remaining -= 1;
                            }

                            end += 1;
                        }

                        result = result.max(end);

                        while let Some(&c_2) = s.get(end) {
                            if c_2 != c {
                                while s[start] == c {
                                    start += 1;
                                }

                                start += 1;
                            }

                            end += 1;

                            result = result.max(end - start);
                        }
                    }
                }

                result as _
            } else {
                s.len() as _
            }
        } else {
            s.len() as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #424](https://leetcode.cn/problems/longest-repeating-character-replacement/description/) · [LeetCode #424](https://leetcode.com/problems/longest-repeating-character-replacement/description/)。
