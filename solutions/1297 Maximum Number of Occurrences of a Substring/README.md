# [1297. 子串的最大出现次数 (Maximum Number of Occurrences of a Substring)](https://leetcode.cn/problems/maximum-number-of-occurrences-of-a-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-occurrences-of-a-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/) | 源码：[JavaScript](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.js) · [Go](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.go) · [Rust](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code> ，请你返回满足以下条件且出现次数最大的&nbsp;<strong>任意</strong>&nbsp;子串的出现次数：</p>

<ul>
	<li>子串中不同字母的数目必须小于等于 <code>maxLetters</code> 。</li>
	<li>子串的长度必须大于等于&nbsp;<code>minSize</code> 且小于等于&nbsp;<code>maxSize</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;aababcaab&quot;, maxLetters = 2, minSize = 3, maxSize = 4
<strong>输出：</strong>2
<strong>解释：</strong>子串 &quot;aab&quot; 在原字符串中出现了 2 次。
它满足所有的要求：2 个不同的字母，长度为 3 （在 minSize 和 maxSize 范围内）。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;aaaa&quot;, maxLetters = 1, minSize = 3, maxSize = 3
<strong>输出：</strong>2
<strong>解释：</strong>子串 &quot;aaa&quot; 在原字符串中出现了 2 次，且它们有重叠部分。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;aabcabcab&quot;, maxLetters = 2, minSize = 2, maxSize = 3
<strong>输出：</strong>3
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;abcde&quot;, maxLetters = 2, minSize = 3, maxSize = 3
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= maxLetters &lt;= 26</code></li>
	<li><code>1 &lt;= minSize &lt;= maxSize &lt;= min(26, s.length)</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 满足字母种类与长度约束的子串中，出现次数最大者。更长的合法串若出现 $t$ 次，其长度为 $\textit{minSize}$ 的前缀也至少出现 $t$ 次，故只需统计长度为 $\textit{minSize}$ 且字母种类不超过 $\textit{maxLetters}$ 的子串。
>
> $n \le 10^5$、 $\textit{minSize} \le 26$，枚举所有该长窗口并用集合判种类，哈希表计数取最大。

根据题目描述，如果一个长串满足条件，那么这个长串的长度为 $\textit{minSize}$ 的子串也一定满足条件。因此，我们只需要枚举 $s$ 中所有长度为 $\textit{minSize}$ 的子串，然后利用哈希表记录所有子串的出现次数，找出最大的次数作为答案即可。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 的长度以及 $\textit{minSize}$ 的大小。本题中 $m$ 不超过 $26$。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Among substrings that obey the letter-count and length bounds, we want the maximum frequency. If a longer legal string occurs $t$ times, each of its $\textit{minSize}$ prefixes occurs at least $t$ times, so we only count windows of length $\textit{minSize}$ with at most $\textit{maxLetters}$ distinct letters.
>
> $n \le 10^5$ and $\textit{minSize} \le 26$: enumerate those windows, test the alphabet with a set, and take the maximum hash-map count.

According to the problem description, if a long string meets the condition, then its substring of length $\textit{minSize}$ must also meet the condition. Therefore, we only need to enumerate all substrings of length $\textit{minSize}$ in $s$, then use a hash table to record the occurrence frequency of all substrings, and find the maximum frequency as the answer.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the lengths of the string $s$ and $\textit{minSize}$, respectively. In this problem, $m$ does not exceed $26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, maxLetters, minSize, maxSize"]) --> A["只考虑最短长度 L = minSize 的子串"]
    A --> B["枚举起点 i 截取长 L 的子串 t"]
    B --> C{"t 中去重字符数 ≤ maxLetters?"}
    C -->|"是"| D["哈希表 cnt[t] 加 1 并更新最大值 ans"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回最大出现次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1297 Maximum Number of Occurrences of a Substring.js](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/
 */

/**
 * @param {string} s
 * @param {number} maxLetters
 * @param {number} minSize
 * @param {number} maxSize
 * @return {number}
 */
function maxFreq(s, maxLetters, minSize, maxSize) {
    const cnt = new Map();
    let ans = 0;
    for(let i = 0; i < s.length - minSize + 1; ++i){
        const t = s.slice(i, i + minSize);
        const ss = new Set(t.split(''));
        if (ss.size <= maxLetters) {
            cnt.set(t, (cnt.get(t) || 0) + 1);
            ans = Math.max(ans, cnt.get(t));
        }
    }
    return ans;
}
```

### Go

> 源码：[1297 Maximum Number of Occurrences of a Substring.go](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/

func maxFreq(s string, maxLetters int, minSize int, maxSize int) (ans int) {
	cnt := map[string]int{}
	for i := 0; i < len(s)-minSize+1; i++ {
		t := s[i : i+minSize]
		ss := map[rune]bool{}
		for _, c := range t {
			ss[c] = true
		}
		if len(ss) <= maxLetters {
			cnt[t]++
			if ans < cnt[t] {
				ans = cnt[t]
			}
		}
	}
	return
}
```

### Rust

> 源码：[1297 Maximum Number of Occurrences of a Substring.rs](./1297%20Maximum%20Number%20of%20Occurrences%20of%20a%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn max_freq(s: String, max_letters: i32, min_size: i32, _max_size: i32) -> i32 {
        let n = s.len();
        let m = min_size as usize;
        let max_letters = max_letters as usize;
        let bytes = s.as_bytes();
        let mut cnt: HashMap<&[u8], i32> = HashMap::new();
        let mut ans = 0;

        for i in 0..=n - m {
            let t = &bytes[i..i + m];

            let mut set = HashSet::new();
            for &c in t {
                set.insert(c);
                if set.len() > max_letters {
                    break;
                }
            }
            if set.len() <= max_letters {
                let v = cnt.entry(t).or_insert(0);
                *v += 1;
                ans = ans.max(*v);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1297](https://leetcode.cn/problems/maximum-number-of-occurrences-of-a-substring/description/) · [LeetCode #1297](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/)。
