# [2414. 最长的字母序连续子字符串的长度 (Length of the Longest Alphabetical Continuous Substring)](https://leetcode.cn/problems/length-of-the-longest-alphabetical-continuous-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-the-longest-alphabetical-continuous-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/description/) | 源码：[JavaScript](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.js) · [Go](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.go) · [Rust](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.rs)

## 题目描述

<p><strong>字母序连续字符串</strong> 是由字母表中连续字母组成的字符串。换句话说，字符串 <code>"abcdefghijklmnopqrstuvwxyz"</code> 的任意子字符串都是 <strong>字母序连续字符串</strong> 。</p>

<ul>
	<li>例如，<code>"abc"</code> 是一个字母序连续字符串，而 <code>"acb"</code> 和 <code>"za"</code> 不是。</li>
</ul>

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code> ，返回其 <strong>最长</strong> 的 字母序连续子字符串 的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "abacaba"
<strong>输出：</strong>2
<strong>解释：</strong>共有 4 个不同的字母序连续子字符串 "a"、"b"、"c" 和 "ab" 。
"ab" 是最长的字母序连续子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "abcde"
<strong>输出：</strong>5
<strong>解释：</strong>"abcde" 是最长的字母序连续子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 连续字母序子串， $n \le 10^5$，枚举左右端点多余。相邻字符的 ASCII 差为 $1$ 则当前段延长，否则重置长度为 $1$，一遍扫描记录最大值。

我们可以遍历字符串 $s$，用一个变量 $\textit{ans}$ 记录最长的字母序连续子字符串的长度，用另一个变量 $\textit{cnt}$ 记录当前连续子字符串的长度。初始时 $\textit{ans} = \textit{cnt} = 1$。

接下来，我们从下标为 $1$ 的字符开始遍历字符串 $s$，对于每个字符 $s[i]$，如果 $s[i] - s[i - 1] = 1$，则说明当前字符和前一个字符是连续的，此时 $\textit{cnt} = \textit{cnt} + 1$，并更新 $\textit{ans} = \max(\textit{ans}, \textit{cnt})$；否则，说明当前字符和前一个字符不连续，此时 $\textit{cnt} = 1$。

最终返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Alphabetical runs in a string of length $n\le 10^5$ do not need endpoint enumeration. If consecutive ASCII codes differ by one, extend the current run; otherwise reset its length to $1$. A single pass records the maximum.

We can traverse the string $s$ and use a variable $\textit{ans}$ to record the length of the longest lexicographically consecutive substring, and another variable $\textit{cnt}$ to record the length of the current consecutive substring. Initially, $\textit{ans} = \textit{cnt} = 1$.

Next, we start traversing the string $s$ from the character at index $1$. For each character $s[i]$, if $s[i] - s[i - 1] = 1$, it means the current character and the previous character are consecutive. In this case, $\textit{cnt} = \textit{cnt} + 1$, and we update $\textit{ans} = \max(\textit{ans}, \textit{cnt})$. Otherwise, it means the current character and the previous character are not consecutive, so $\textit{cnt} = 1$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字符串 s"]) --> A["初始化最长长度 ans = 1，当前长度 cnt = 1"]
    A --> B["从下标 1 开始顺序遍历字符 s[i]"]
    B --> C{"ASCII 码差 s[i] - s[i - 1] == 1?"}
    C -->|"是"| D["连续递增延续，cnt 加 1 并更新 ans = max(ans, cnt)"]
    C -->|"否"| E["字母序中断，重置 cnt = 1"]
    D --> F{"是否遍历完字符串?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最长子串长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2414 Length of the Longest Alphabetical Continuous Substring.js](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestContinuousSubstring(s) {
    let [ans, cnt] = [
        1,
        1
    ];
    for(let i = 1; i < s.length; ++i){
        if (s.charCodeAt(i) - s.charCodeAt(i - 1) === 1) {
            ans = Math.max(ans, ++cnt);
        } else {
            cnt = 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2414 Length of the Longest Alphabetical Continuous Substring.go](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/description/

func longestContinuousSubstring(s string) int {
	ans, cnt := 1, 1
	for i := range s[1:] {
		if s[i+1]-s[i] == 1 {
			cnt++
			ans = max(ans, cnt)
		} else {
			cnt = 1
		}
	}
	return ans
}
```

### Rust

> 源码：[2414 Length of the Longest Alphabetical Continuous Substring.rs](./2414%20Length%20of%20the%20Longest%20Alphabetical%20Continuous%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/description/

impl Solution {
    pub fn longest_continuous_substring(s: String) -> i32 {
        let mut ans = 1;
        let mut cnt = 1;
        let s = s.as_bytes();
        for i in 1..s.len() {
            if s[i] - s[i - 1] == 1 {
                cnt += 1;
                ans = ans.max(cnt);
            } else {
                cnt = 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2414](https://leetcode.cn/problems/length-of-the-longest-alphabetical-continuous-substring/description/) · [LeetCode #2414](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/description/)。
