# [3. 无重复字符的最长子串 (Longest Substring Without Repeating Characters)](https://leetcode.cn/problems/longest-substring-without-repeating-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-without-repeating-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-without-repeating-characters/description/) | 源码：[JavaScript](./3%20Longest%20Substring%20Without%20Repeating%20Characters.js) · [Go](./3%20Longest%20Substring%20Without%20Repeating%20Characters.go) · [Rust](./3%20Longest%20Substring%20Without%20Repeating%20Characters.rs)

## 题目描述

<p>给定一个字符串 <code>s</code> ，请你找出其中不含有重复字符的&nbsp;<strong>最长 <span data-keyword="substring-nonempty">子串</span></strong><strong>&nbsp;</strong>的长度。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入: </strong>s = "abcabcbb"
<strong>输出: </strong>3 
<strong>解释:</strong> 因为无重复字符的最长子串是 <code>"abc"</code>，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>s = "bbbbb"
<strong>输出: </strong>1
<strong>解释: </strong>因为无重复字符的最长子串是 <code>"b"</code>，所以其长度为 1。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入: </strong>s = "pwwkew"
<strong>输出: </strong>3
<strong>解释: </strong>因为无重复字符的最长子串是&nbsp;<code>"wke"</code>，所以其长度为 3。
&nbsp;    请注意，你的答案必须是 <strong>子串 </strong>的长度，<code>"pwke"</code>&nbsp;是一个<em>子序列，</em>不是子串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;由英文字母、数字、符号和空格组成</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 若枚举所有子串再判断是否含有重复字符，时间复杂度至少为 $O(n^2)$。 $n \le 10^5$，无法通过。
>
> 子串之间大量重叠：一旦区间 $[l, r]$ 已经不含重复字符，右端再纳入字符 $c$ 时，只需处理 $c$ 是否在窗口内再次出现，而不必重新扫描整段。若出现重复，合法解不可能再包含左侧多出来的那个 $c$，应当右移 $l$。用计数表维护 $\textit{cnt}[c]$，大于 $1$ 时收缩左端，直到 $c$ 只出现一次；此时当前窗口就是以 $r$ 结尾的最长无重复子串。

我们可以用两个指针 $l$ 和 $r$ 维护一个滑动窗口，使其始终满足窗口内没有重复字符，初始时 $l$ 和 $r$ 都指向字符串的第一个字符。用一个哈希表或者长度为 $128$ 的数组 $\textit{cnt}$ 来记录每个字符出现的次数，其中 $\textit{cnt}[c]$ 表示字符 $c$ 出现的次数。

接下来，我们依次移动右指针 $r$，每次移动时，将 $\textit{cnt}[s[r]]$ 的值加 $1$，然后判断当前窗口 $[l, r]$ 内 $\textit{cnt}[s[r]]$ 是否大于 $1$，如果大于 $1$，说明当前窗口内有重复字符，我们需要移动左指针 $l$，直到窗口内没有重复字符为止。然后，我们更新答案 $\textit{ans} = \max(\textit{ans}, r - l + 1)$。

最终，我们返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串的长度，而 $\Sigma$ 表示字符集，这里 $\Sigma$ 的大小为 $128$。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> The first idea is to try every substring and test uniqueness. Correct, but at least $O(n^2)$. $n \le 10^5$ will time out.
>
> The waste is overlap: once $[l,r]$ has no repeats, adding a character $c$ on the right only needs to fix whether $c$ broke the window—not a full rescan.
>
> A duplicate means the valid answer cannot keep the extra $c$ on the left, so $l$ must move right. A count table telling whether $\textit{cnt}[c] > 1$ is enough to decide shrinking; after $c$ appears once, the window is the longest unique substring ending at $r$.

We can use two pointers $l$ and $r$ to maintain a sliding window that always satisfies the condition of having no repeating characters within the window. Initially, both $l$ and $r$ point to the first character of the string. We use a hash table or an array of length $128$ called $\textit{cnt}$ to record the number of occurrences of each character, where $\textit{cnt}[c]$ represents the number of occurrences of character $c$.

Next, we move the right pointer $r$ one step at a time. Each time we move it, we increment the value of $\textit{cnt}[s[r]]$ by $1$, and then check if the value of $\textit{cnt}[s[r]]$ is greater than $1$ within the current window $[l, r]$. If it is greater than $1$, it means there are repeating characters within the current window, and we need to move the left pointer $l$ until there are no repeating characters within the window. Then, we update the answer $\textit{ans} = \max(\textit{ans}, r - l + 1)$.

Finally, we return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ represents the character set, and the size of $\Sigma$ is $128$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化窗口左界 start = 0, last 表, best = 0"]
    A --> B["右指针 i 遍历字符 s[i]"]
    B --> C{"last[s[i]] ≥ start?"}
    C -->|"是"| D["左界跳至 last[s[i]] + 1"]
    C -->|"否"| E["保持 start 不变"]
    D --> F["记录 last[s[i]] = i 并更新 best"]
    E --> F
    F --> B
    F -->|"遍历结束"| Z(["返回最长无重复子串长度 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3 Longest Substring Without Repeating Characters.js](./3%20Longest%20Substring%20Without%20Repeating%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-without-repeating-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  const last = new Map();
  let best = 0, start = 0;
  for (let i = 0; i < s.length; i++) {
    const prev = last.get(s[i]);
    if (prev !== undefined && prev >= start) start = prev + 1;
    last.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
};
```

### Go

> 源码：[3 Longest Substring Without Repeating Characters.go](./3%20Longest%20Substring%20Without%20Repeating%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/longest-substring-without-repeating-characters/description/

func lengthOfLongestSubstring(s string) (ans int) {
	cnt := [128]int{}
	l := 0
	for r, c := range s {
		cnt[c]++
		for cnt[c] > 1 {
			cnt[s[l]]--
			l++
		}
		ans = max(ans, r-l+1)
	}
	return
}
```

### Rust

> 源码：[3 Longest Substring Without Repeating Characters.rs](./3%20Longest%20Substring%20Without%20Repeating%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-substring-without-repeating-characters/description/

impl Solution {
    pub fn length_of_longest_substring(s: String) -> i32 {
        let mut cnt = [0; 128];
        let mut ans = 0;
        let mut l = 0;
        let chars: Vec<char> = s.chars().collect();
        let n = chars.len();
        for (r, &c) in chars.iter().enumerate() {
            cnt[c as usize] += 1;
            while cnt[c as usize] > 1 {
                cnt[chars[l] as usize] -= 1;
                l += 1;
            }
            ans = ans.max((r - l + 1) as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3](https://leetcode.cn/problems/longest-substring-without-repeating-characters/description/) · [LeetCode #3](https://leetcode.com/problems/longest-substring-without-repeating-characters/description/)。
