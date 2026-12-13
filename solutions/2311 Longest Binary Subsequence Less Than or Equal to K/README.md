# [2311. 小于等于 K 的最长二进制子序列 (Longest Binary Subsequence Less Than or Equal to K)](https://leetcode.cn/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`记忆化`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/) | 源码：[JavaScript](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.js) · [Go](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.go) · [Rust](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个二进制字符串&nbsp;<code>s</code>&nbsp;和一个正整数&nbsp;<code>k</code>&nbsp;。</p>

<p>请你返回 <code>s</code>&nbsp;的 <strong>最长</strong>&nbsp;子序列的长度，且该子序列对应的 <strong>二进制</strong>&nbsp;数字小于等于 <code>k</code>&nbsp;。</p>

<p>注意：</p>

<ul>
	<li>子序列可以有 <strong>前导 0</strong>&nbsp;。</li>
	<li>空字符串视为&nbsp;<code>0</code>&nbsp;。</li>
	<li><strong>子序列</strong>&nbsp;是指从一个字符串中删除零个或者多个字符后，不改变顺序得到的剩余字符序列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "1001010", k = 5
<b>输出：</b>5
<b>解释：</b>s 中小于等于 5 的最长子序列是 "00010" ，对应的十进制数字是 2 。
注意 "00100" 和 "00101" 也是可行的最长子序列，十进制分别对应 4 和 5 。
最长子序列的长度为 5 ，所以返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "00101001", k = 1
<b>输出：</b>6
<b>解释：</b>"000001" 是 s 中小于等于 1 的最长子序列，对应的十进制数字是 1 。
最长子序列的长度为 6 ，所以返回 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code> 。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 子序列对应的数值须 $\le k$。 $s$ 长至多 $1000$，枚举子集不可行。所有 $0$ 不增加数值，理应全部保留。
>
> 高位的 $1$ 代价更大，因此从右向左考虑能否再收一个 $1$。用当前已选长度作为该 $1$ 的权值下标，若并入后仍 $\le k$ 则收下。超过约 $30$ 位必然大于 $k$，可直接跳过。

最长二进制子序列必然包含原字符串中所有的 $0$，在此基础上，我们从右到左遍历 $s$，若遇到 $1$，判断子序列能否添加 $1$，使得子序列对应的二进制数字 $v \leq k$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The subsequence must encode a value $\le k$. $|s| \le 1000$, so subset enumeration is impossible. Zeros never increase the value and should all be kept.
>
> A $1$ in a higher place costs more, so scan from the right and try to take each $1$. Treat the current length as its bit index; keep it if the new value stays $\le k$. Beyond about $30$ bits the value exceeds $k$, so those ones are skipped.

The longest binary subsequence must include all the $0$s in the original string. On this basis, we traverse $s$ from right to left. If we encounter a $1$, we check if adding this $1$ to the subsequence keeps the binary number $v \leq k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与整数 k"]) --> A["初始化 ans = 0, v = 0, 从右向左遍历 s[i]"]
    A -->|"仍有字符"| B{"s[i] 等于字符 0?"}
    A -->|"遍历结束"| Z(["返回最长子序列长度 ans"])
    B -->|"是"| C["全部保留, ans 加 1"]
    B -->|"否"| D{"ans 小于 30 且 v 并入第 ans 位后 ≤ k?"}
    D -->|"是"| E["v 置入第 ans 位, ans 加 1"]
    D -->|"否"| A
    C --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2311 Longest Binary Subsequence Less Than or Equal to K.js](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubsequence = function (s, k) {
    let ans = 0;
    for (let i = s.length - 1, v = 0; ~i; --i) {
        if (s[i] == '0') {
            ++ans;
        } else if (ans < 30 && (v | (1 << ans)) <= k) {
            v |= 1 << ans;
            ++ans;
        }
    }
    return ans;
};
```

### Go

> 源码：[2311 Longest Binary Subsequence Less Than or Equal to K.go](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/

func longestSubsequence(s string, k int) (ans int) {
	for i, v := len(s)-1, 0; i >= 0; i-- {
		if s[i] == '0' {
			ans++
		} else if ans < 30 && (v|1<<ans) <= k {
			v |= 1 << ans
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2311 Longest Binary Subsequence Less Than or Equal to K.rs](./2311%20Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/

impl Solution {
    pub fn longest_subsequence(s: String, k: i32) -> i32 {
        let mut ans = 0;
        let mut v = 0;
        let s = s.as_bytes();
        for i in (0..s.len()).rev() {
            if s[i] == b'0' {
                ans += 1;
            } else if ans < 30 && (v | (1 << ans)) <= k {
                v |= 1 << ans;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2311](https://leetcode.cn/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/) · [LeetCode #2311](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/description/)。
