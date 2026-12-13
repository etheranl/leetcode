# [91. 解码方法 (Decode Ways)](https://leetcode.cn/problems/decode-ways/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-ways/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-ways/description/) | 源码：[JavaScript](./91%20Decode%20Ways.js) · [Go](./91%20Decode%20Ways.go) · [Rust](./91%20Decode%20Ways.rs)

## 题目描述

<p>一条包含字母&nbsp;<code>A-Z</code> 的消息通过以下映射进行了 <strong>编码</strong> ：</p>

<p><code>"1" -&gt; 'A'<br />
"2" -&gt; 'B'<br />
...<br />
"25" -&gt; 'Y'<br />
"26" -&gt; 'Z'</code></p>

<p>然而，在&nbsp;<strong>解码</strong> 已编码的消息时，你意识到有许多不同的方式来解码，因为有些编码被包含在其它编码当中（<code>"2"</code> 和 <code>"5"</code> 与 <code>"25"</code>）。</p>

<p>例如，<code>"11106"</code> 可以映射为：</p>

<ul>
	<li><code>"AAJF"</code> ，将消息分组为 <code>(1, 1, 10, 6)</code></li>
	<li><code>"KJF"</code> ，将消息分组为 <code>(11, 10, 6)</code></li>
	<li>消息不能分组为&nbsp; <code>(1, 11, 06)</code> ，因为 <code>"06"</code>&nbsp;不是一个合法编码（只有 "6" 是合法的）。</li>
</ul>

<p>注意，可能存在无法解码的字符串。</p>

<p>给你一个只含数字的 <strong>非空 </strong>字符串 <code>s</code> ，请计算并返回 <strong>解码</strong> 方法的 <strong>总数</strong> 。如果没有合法的方式解码整个字符串，返回 <code>0</code>。</p>

<p>题目数据保证答案肯定是一个 <strong>32 位</strong> 的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "12"
<strong>输出：</strong>2
<strong>解释：</strong>它可以解码为 "AB"（1 2）或者 "L"（12）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "226"
<strong>输出：</strong>3
<strong>解释：</strong>它可以解码为 "BZ" (2 26), "VF" (22 6), 或者 "BBF" (2 2 6) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "06"
<strong>输出：</strong>0
<strong>解释：</strong>"06" 无法映射到 "F" ，因为存在前导零（"6" 和 "06" 并不等价）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 只包含数字，并且可能包含前导零。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 递归走到第 $i$ 位时，可以单独解码 $s[i]$（非 $0$），或与前一位拼成 $10$– $26$。 $n \le 100$，若不记忆化，同一前缀会被反复计算，搜索规模过大。
>
> 「前 $i$ 个字符有多少种解法」只取决于更短前缀，且合法划分只有一位或两位两种。结构与爬楼梯相同，约束换成数字编码是否合法。
>
> 令 $f[i]$ 为前 $i$ 个字符的方案数。空串一种； $0$ 不能单独成码， $10$– $26$ 才能两位成码。按位递推即可，不必枚举所有划分。

我们定义 $f[i]$ 表示字符串的前 $i$ 个字符的解码方法数，初始时 $f[0]=1$，其余 $f[i]=0$。

考虑 $f[i]$ 如何进行状态转移。

- 如果第 $i$ 个字符（即 $s[i-1]$）单独形成编码，那么它对应一种解码方式，即 $f[i]=f[i-1]$。前提是 $s[i-1] \neq 0$。
- 如果第 $i-1$ 个字符和第 $i$ 个字符组成的字符串在 $[1,26]$ 范围内，那么它们可以作为一个整体，对应一种解码方式，即 $f[i] = f[i] + f[i-2]$。前提是 $s[i-2] \neq 0$，且 $s[i-2]s[i-1]$ 在 $[1,26]$ 范围内。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is recursion: at index $i$, decode $s[i]$ alone (if not $0$), or pair it with the previous digit into $10$– $26$. $n \le 100$, but without memoization the tree is exponential because the same prefix is decoded again and again.
>
> The bottleneck is that the number of ways to decode the first $i$ characters depends only on shorter prefixes, and a valid split is only “one digit / two digits”. That is climbing stairs with encoding constraints.
>
> So let $f[i]$ be the number of ways for the first $i$ characters. The empty string has one way; $0$ cannot stand alone; only $10$– $26$ can be a pair. Scan once instead of enumerating every partition.

We define $f[i]$ to represent the number of decoding methods for the first $i$ characters of the string. Initially, $f[0]=1$, and the rest $f[i]=0$.

Consider how $f[i]$ transitions.

- If the $i$th character (i.e., $s[i-1]$) forms a code on its own, it corresponds to one decoding method, i.e., $f[i]=f[i-1]$. The premise is $s[i-1] \neq 0$.
- If the string formed by the $i-1$th character and the $i$th character is within the range $[1,26]$, then they can be treated as a whole, corresponding to one decoding method, i.e., $f[i] = f[i] + f[i-2]$. The premise is $s[i-2] \neq 0$, and $s[i-2]s[i-1]$ is within the range $[1,26]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["初始化 prev2 = 1 与首位解码数 prev1"]
    A --> B{"从 i = 1 遍历至 s 末尾"}
    B -->|"遍历结束"| Z(["返回 prev1"])
    B -->|"继续"| C{"s[i] 不等于 '0'?"}
    C -->|"是"| D["cur = prev1"]
    C -->|"否"| E["cur = 0"]
    D --> F{"两位子串在 10 到 26 之间?"}
    E --> F
    F -->|"是"| G["cur += prev2 并滚动更新 prev2, prev1"]
    F -->|"否"| G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[91 Decode Ways.js](./91%20Decode%20Ways.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-ways/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
  let prev2 = 1, prev1 = s[0] === '0' ? 0 : 1;
  for (let i = 1; i < s.length; i++) {
    let cur = s[i] === '0' ? 0 : prev1;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
};
```

### Go

> 源码：[91 Decode Ways.go](./91%20Decode%20Ways.go)

```go
// @desc see:https://leetcode.com/problems/decode-ways/description/

func numDecodings(s string) int {
	n := len(s)
	f := make([]int, n+1)
	f[0] = 1
	for i := 1; i <= n; i++ {
		if s[i-1] != '0' {
			f[i] = f[i-1]
		}
		if i > 1 && (s[i-2] == '1' || (s[i-2] == '2' && s[i-1] <= '6')) {
			f[i] += f[i-2]
		}
	}
	return f[n]
}
```

### Rust

> 源码：[91 Decode Ways.rs](./91%20Decode%20Ways.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-ways/description/

use std::mem;

impl Solution {
    pub fn num_decodings(s: String) -> i32 {
        let s = s.into_bytes();

        s.last().map_or(1, |last| {
            let mut cache_2 = 1;
            let mut cache_1 = i32::from(*last != b'0');

            for window in s.windows(2).rev() {
                cache_2 = match window {
                    [b'0', _] => mem::replace(&mut cache_1, 0),
                    [b'1', _] | [b'2', b'0'..=b'6'] => {
                        let new_cache_1 = cache_1 + cache_2;

                        mem::replace(&mut cache_1, new_cache_1)
                    }
                    _ => cache_1,
                };
            }

            cache_1
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #91](https://leetcode.cn/problems/decode-ways/description/) · [LeetCode #91](https://leetcode.com/problems/decode-ways/description/)。
