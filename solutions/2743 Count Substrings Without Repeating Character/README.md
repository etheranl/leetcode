# [2743. 计算没有重复字符的子字符串数量 (Count Substrings Without Repeating Character) 🔒](https://leetcode.cn/problems/count-substrings-without-repeating-character/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-without-repeating-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-without-repeating-character/description/) | 源码：[JavaScript](./2743%20Count%20Substrings%20Without%20Repeating%20Character.js) · [Go](./2743%20Count%20Substrings%20Without%20Repeating%20Character.go) · [Rust](./2743%20Count%20Substrings%20Without%20Repeating%20Character.rs)

## 题目描述

<p>给定你一个只包含小写英文字母的字符串 <code>s</code> 。如果一个子字符串不包含任何字符至少出现两次（换句话说，它不包含重复字符），则称其为 <strong>特殊</strong> 子字符串。你的任务是计算 <strong>特殊</strong> 子字符串的数量。例如，在字符串 <code>"pop"</code> 中，子串 <code>"po"</code> 是一个特殊子字符串，然而 <code>"pop"</code> 不是 <strong>特殊</strong> 子字符串（因为 <code>'p'</code> 出现了两次）。</p>

<p>返回 <strong>特殊</strong> 子字符串的数量。</p>

<p><strong>子字符串</strong> 是指字符串中连续的字符序列。例如，<code>"abc"</code> 是 <code>"abcd"</code> 的一个子字符串，但 <code>"acd"</code> 不是。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abcd"
<b>输出：</b>10
<b>解释：</b>由于每个字符只出现一次，每个子串都是特殊子串。长度为 1 的子串有 4 个，长度为 2 的有 3 个，长度为 3 的有 2 个，长度为 4 的有 1 个。所以一共有 4 + 3 + 2 + 1 = 10 个特殊子串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "ooo"
<b>输出：</b>3
<b>解释：</b>任何长度至少为 2 的子串都包含重复字符。所以我们要计算长度为 1 的子串的数量，即 3 个。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>s = "abab"
<b>输出：</b>7
<b>解释：</b>特殊子串如下（按起始位置排序）： 
长度为 1 的特殊子串："a", "b", "a", "b" 
长度为 2 的特殊子串："ab", "ba", "ab" 
并且可以证明没有长度至少为 3 的特殊子串。所以答案是4 + 3 = 7。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 双指针

> **思考**
>
> 统计无重复字符的子串个数。枚举端点再查重是平方，在 $n\le 10^5$ 时不可接受。
>
> 右端点纳入字符后，若该字符计数超过 $1$，左端点右移直至再次互异。此时以右端点结尾的合法子串个数等于窗口长度，累加即可。

我们用两个指针 $j$ 和 $i$ 分别表示当前子串的左右边界，用一个长度为 $26$ 的数组 $\textit{cnt}$ 统计当前子串中每个字符出现的次数。我们从左到右遍历字符串，每次遍历到位置 $i$ 时，将 $s[i]$ 出现的次数加一，然后判断 $s[i]$ 是否出现了至少两次，如果是，那么我们需要将 $s[j]$ 出现的次数减一，并将 $j$ 右移一位，直到 $s[i]$ 出现的次数不超过一次为止。这样一来，我们就得到以 $s[i]$ 结尾的最长特殊子串的长度，即 $i - j + 1$，那么以 $s[i]$ 结尾的特殊子串的数量就是 $i - j + 1$。最后我们将每个位置结尾的特殊子串的数量累加起来，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $s$ 的长度；而 $C$ 是字符集的大小，这里字符集为小写英文字母，因此 $C = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Two Pointers

> **Thinking**
>
> Count substrings whose characters are all distinct. Testing every pair of endpoints is quadratic and too slow for $n\le 10^5$.
>
> After the right end takes a character, move the left end until that character’s count is $1$. Every substring that ends at the right end and stays inside the window is legal, so we add the window length.

We use two pointers $j$ and $i$ to represent the left and right boundaries of the current substring, and an array $\textit{cnt}$ of length $26$ to count the occurrence of each character in the current substring. We traverse the string from left to right. Each time we traverse to position $i$, we increase the occurrence of $s[i]$, and then check whether $s[i]$ appears at least twice. If so, we need to decrease the occurrence of $s[j]$ and move $j$ one step to the right, until the occurrence of $s[i]$ does not exceed once. In this way, we get the length of the longest special substring ending with $s[i]$, which is $i - j + 1$, so the number of special substrings ending with $s[i]$ is $i - j + 1$. Finally, we add up the number of special substrings ending at each position to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$, and $C$ is the size of the character set. In this problem, the character set consists of lowercase English letters, so $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字符串 s"]) --> A["初始化频次数组 cnt[26] 与左指针 j = 0"]
    A --> B["右指针 i 纳入 s[i]，cnt[k] += 1"]
    B --> C{"cnt[k] 大于 1（存在重复）?"}
    C -->|"是"| D["右移左指针 j 并将移出字符计数减 1"]
    D --> C
    C -->|"否"| E["累加无重复子串数 ans += i - j + 1"]
    E --> F{"i 是否到达串尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回总子串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2743 Count Substrings Without Repeating Character.js](./2743%20Count%20Substrings%20Without%20Repeating%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-without-repeating-character/description/
 */

function numberOfSpecialSubstrings(s) {
    const idx = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const n = s.length;
    const cnt = Array(26).fill(0);
    let ans = 0;
    for(let i = 0, j = 0; i < n; ++i){
        const k = idx(s[i]);
        ++cnt[k];
        while(cnt[k] > 1){
            --cnt[idx(s[j++])];
        }
        ans += i - j + 1;
    }
    return ans;
}
```

### Go

> 源码：[2743 Count Substrings Without Repeating Character.go](./2743%20Count%20Substrings%20Without%20Repeating%20Character.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-without-repeating-character/description/

func numberOfSpecialSubstrings(s string) (ans int) {
	j := 0
	cnt := [26]int{}
	for i, c := range s {
		k := c - 'a'
		cnt[k]++
		for cnt[k] > 1 {
			cnt[s[j]-'a']--
			j++
		}
		ans += i - j + 1
	}
	return
}
```

### Rust

> 源码：[2743 Count Substrings Without Repeating Character.rs](./2743%20Count%20Substrings%20Without%20Repeating%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-without-repeating-character/description/

impl Solution {
    pub fn number_of_special_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let mut cnt = [0i32; 26];
        let mut j = 0usize;
        let mut ans = 0i32;
        for (i, &b) in bytes.iter().enumerate() {
            let k = (b - b'a') as usize;
            cnt[k] += 1;
            while cnt[k] > 1 {
                cnt[(bytes[j] - b'a') as usize] -= 1;
                j += 1;
            }
            ans += (i - j + 1) as i32;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2743](https://leetcode.cn/problems/count-substrings-without-repeating-character/description/) · [LeetCode #2743](https://leetcode.com/problems/count-substrings-without-repeating-character/description/)。
