# [438. 找到字符串中所有字母异位词 (Find All Anagrams in a String)](https://leetcode.cn/problems/find-all-anagrams-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-anagrams-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-anagrams-in-a-string/description/) | 源码：[JavaScript](./438%20Find%20All%20Anagrams%20in%20a%20String.js) · [Go](./438%20Find%20All%20Anagrams%20in%20a%20String.go) · [Rust](./438%20Find%20All%20Anagrams%20in%20a%20String.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>s</code>&nbsp;和 <code>p</code>，找到&nbsp;<code>s</code><strong>&nbsp;</strong>中所有&nbsp;<code>p</code><strong>&nbsp;</strong>的&nbsp;<strong><span data-keyword="anagram">异位词</span>&nbsp;</strong>的子串，返回这些子串的起始索引。不考虑答案输出的顺序。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入: </strong>s = "cbaebabacd", p = "abc"
<strong>输出: </strong>[0,6]
<strong>解释:</strong>
起始索引等于 0 的子串是 "cba", 它是 "abc" 的异位词。
起始索引等于 6 的子串是 "bac", 它是 "abc" 的异位词。
</pre>

<p><strong>&nbsp;示例 2:</strong></p>

<pre>
<strong>输入: </strong>s = "abab", p = "ab"
<strong>输出: </strong>[0,1,2]
<strong>解释:</strong>
起始索引等于 0 的子串是 "ab", 它是 "ab" 的异位词。
起始索引等于 1 的子串是 "ba", 它是 "ab" 的异位词。
起始索引等于 2 的子串是 "ab", 它是 "ab" 的异位词。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length, p.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>p</code>&nbsp;仅包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 异位词是字母计数相同的等长子串。枚举每个起点再排序比较过慢。
>
> 固定长度 $n=|p|$ 的窗口，维护窗口计数与 $p$ 的计数，相等则记录左端。先放入前 $n-1$ 个字符，右端每进一步比较并弹出左端。
>
> 窗口长度始终为 $n$，只需比较两个长度为 $26$ 的计数。

我们不妨设字符串 $s$ 的长度为 $m$，字符串 $p$ 的长度为 $n$。

如果 $m \lt n$，那么 $s$ 中不可能存在任何一个子串同 $p$ 为异位词，返回空列表即可。

当 $m \ge n$ 时，我们可以使用一个固定长度为 $n$ 的滑动窗口来维护 $s$ 的子串。为了判断子串是否为 $p$ 的异位词，我们可以用一个固定长度为 $26$ 的数组 $\textit{cnt1}$ 记录 $p$ 中每个字母的出现次数，再用另一个数组 $\textit{cnt2}$ 记录当前滑动窗口中每个字母的出现次数，如果这两个数组相同，那么当前滑动窗口的子串就是 $p$ 的异位词，我们记录下起始位置。

时间复杂度 $O(m \times C)$，空间复杂度 $O(C)$。其中 $m$ 是字符串 $s$ 的长度；而 $C$ 是字符集大小，在本题中字符集为所有小写字母，所以 $C = 26$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An anagram is a same-length substring with the same letter counts. Sorting every window is too slow.
>
> Keep a window of length $n=|p|$ and compare its counter with $p$'s. Prefill $n-1$ characters, then on each step add the right character, compare, and drop the left one.
>
> The window length stays $n$, so only two $26$-slot counters are compared.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与模式串 p"]) --> A{"s 长度小于 p 长度?"}
    A -->|"是"| Z(["返回空数组 []"])
    A -->|"否"| B["统计首窗口与 p 的字符计数差 diff"]
    B --> C["若 diff 为 0 则记录起点 0"]
    C --> D["滑动窗口右进新字符并左出旧字符更新 diff"]
    D --> E{"当前窗口 diff 等于 0?"}
    E -->|"是"| F["将左端下标加入结果数组"]
    E -->|"否"| D
    F --> D
    D -->|"窗口滑到末尾"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[438 Find All Anagrams in a String.js](./438%20Find%20All%20Anagrams%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-anagrams-in-a-string/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
  const result = [], count = new Array(26).fill(0);
  if (s.length < p.length) return result;
  let diff = 0;
  const shift = (code, delta) => {
    if (count[code] === 0) diff++;
    count[code] += delta;
    if (count[code] === 0) diff--;
  };
  for (let i = 0; i < p.length; i++) {
    shift(p.charCodeAt(i) - 97, 1);
    shift(s.charCodeAt(i) - 97, -1);
  }
  if (diff === 0) result.push(0);
  for (let i = p.length; i < s.length; i++) {
    shift(s.charCodeAt(i) - 97, -1);
    shift(s.charCodeAt(i - p.length) - 97, 1);
    if (diff === 0) result.push(i - p.length + 1);
  }
  return result;
};
```

### Go

> 源码：[438 Find All Anagrams in a String.go](./438%20Find%20All%20Anagrams%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-all-anagrams-in-a-string/description/

func findAnagrams(s string, p string) (ans []int) {
	m, n := len(s), len(p)
	if m < n {
		return
	}
	cnt1 := [26]int{}
	cnt2 := [26]int{}
	for _, c := range p {
		cnt1[c-'a']++
	}
	for _, c := range s[:n-1] {
		cnt2[c-'a']++
	}
	for i := n - 1; i < m; i++ {
		cnt2[s[i]-'a']++
		if cnt1 == cnt2 {
			ans = append(ans, i-n+1)
		}
		cnt2[s[i-n+1]-'a']--
	}
	return
}
```

### Rust

> 源码：[438 Find All Anagrams in a String.rs](./438%20Find%20All%20Anagrams%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-anagrams-in-a-string/description/

impl Solution {
    pub fn find_anagrams(s: String, p: String) -> Vec<i32> {
        let (s, p) = (s.as_bytes(), p.as_bytes());
        let (m, n) = (s.len(), p.len());
        let mut ans = vec![];
        if m < n {
            return ans;
        }

        let mut cnt = [0; 26];
        for i in 0..n {
            cnt[(p[i] - b'a') as usize] += 1;
            cnt[(s[i] - b'a') as usize] -= 1;
        }
        for i in n..m {
            if cnt.iter().all(|&v| v == 0) {
                ans.push((i - n) as i32);
            }
            cnt[(s[i] - b'a') as usize] -= 1;
            cnt[(s[i - n] - b'a') as usize] += 1;
        }
        if cnt.iter().all(|&v| v == 0) {
            ans.push((m - n) as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #438](https://leetcode.cn/problems/find-all-anagrams-in-a-string/description/) · [LeetCode #438](https://leetcode.com/problems/find-all-anagrams-in-a-string/description/)。
