# [639. 解码方法 II (Decode Ways II)](https://leetcode.cn/problems/decode-ways-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-ways-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-ways-ii/description/) | 源码：[JavaScript](./639%20Decode%20Ways%20II.js) · [Go](./639%20Decode%20Ways%20II.go) · [Rust](./639%20Decode%20Ways%20II.rs)

## 题目描述

<p>一条包含字母&nbsp;<code>A-Z</code> 的消息通过以下的方式进行了 <strong>编码</strong> ：</p>

<pre>
'A' -&gt; "1"
'B' -&gt; "2"
...
'Z' -&gt; "26"</pre>

<p>要 <strong>解码</strong> 一条已编码的消息，所有的数字都必须分组，然后按原来的编码方案反向映射回字母（可能存在多种方式）。例如，<code>"11106"</code> 可以映射为：</p>

<ul>
	<li><code>"AAJF"</code> 对应分组 <code>(1 1 10 6)</code></li>
	<li><code>"KJF"</code> 对应分组 <code>(11 10 6)</code></li>
</ul>

<p>注意，像 <code>(1 11 06)</code> 这样的分组是无效的，因为 <code>"06"</code> 不可以映射为 <code>'F'</code> ，因为 <code>"6"</code> 与 <code>"06"</code> 不同。</p>

<p><strong>除了</strong> 上面描述的数字字母映射方案，编码消息中可能包含 <code>'*'</code> 字符，可以表示从 <code>'1'</code> 到 <code>'9'</code> 的任一数字（不包括 <code>'0'</code>）。例如，编码字符串 <code>"1*"</code> 可以表示 <code>"11"</code>、<code>"12"</code>、<code>"13"</code>、<code>"14"</code>、<code>"15"</code>、<code>"16"</code>、<code>"17"</code>、<code>"18"</code> 或 <code>"19"</code> 中的任意一条消息。对 <code>"1*"</code> 进行解码，相当于解码该字符串可以表示的任何编码消息。</p>

<p>给你一个字符串 <code>s</code> ，由数字和 <code>'*'</code> 字符组成，返回 <strong>解码</strong> 该字符串的方法 <strong>数目</strong> 。</p>

<p>由于答案数目可能非常大，返回&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;的&nbsp;<b>模</b>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "*"
<strong>输出：</strong>9
<strong>解释：</strong>这一条编码消息可以表示 "1"、"2"、"3"、"4"、"5"、"6"、"7"、"8" 或 "9" 中的任意一条。
可以分别解码成字符串 "A"、"B"、"C"、"D"、"E"、"F"、"G"、"H" 和 "I" 。
因此，"*" 总共有 9 种解码方法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "1*"
<strong>输出：</strong>18
<strong>解释：</strong>这一条编码消息可以表示 "11"、"12"、"13"、"14"、"15"、"16"、"17"、"18" 或 "19" 中的任意一条。
每种消息都可以由 2 种方法解码（例如，"11" 可以解码成 "AA" 或 "K"）。
因此，"1*" 共有 9 * 2 = 18 种解码方法。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "2*"
<strong>输出：</strong>15
<strong>解释：</strong>这一条编码消息可以表示 "21"、"22"、"23"、"24"、"25"、"26"、"27"、"28" 或 "29" 中的任意一条。
"21"、"22"、"23"、"24"、"25" 和 "26" 由 2 种解码方法，但 "27"、"28" 和 "29" 仅有 1 种解码方法。
因此，"2*" 共有 (6 * 2) + (3 * 1) = 12 + 3 = 15 种解码方法。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 是 <code>0 - 9</code> 中的一位数字或字符 <code>'*'</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在 Decode Ways 上多了 `*`，一位可当 $1..9$，两位组合更多。长度 $10^5$，不能回溯。
>
> 仍是线性 DP：当前方案数只依赖前两个位置。按 `*` 与数字的组合分类累加一位、两位解码数，滚动三个变量即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> `*` expands one-digit and two-digit decodings. Length $10^5$ rules out backtracking.
>
> The same linear DP applies: the count depends on the previous two states. Casework on `*` versus digits adds the one- and two-digit contributions; three rolling variables suffice.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码字符串 s"]) --> A["初始化状态 i0 = 1, i1 = 0, i2 = 0"]
    A --> B{"遍历字符 c?"}
    B -->|"遍历结束"| Z(["返回取模后的 i0"])
    B -->|"c == '*'"| C["新总方案 i3 = 9×i0 + 9×i1 + 6×i2"]
    C --> D["更新前置状态 i1 = i0, i2 = i0"]
    B -->|"c 为数字"| E["i3 = (c大于0)×i0 + i1 + (c≤6)×i2"]
    E --> F["更新 i1 = (c==1)×i0, i2 = (c==2)×i0"]
    D --> G["i0 = i3 mod (10^9+7)"]
    F --> G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[639 Decode Ways II.js](./639%20Decode%20Ways%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-ways-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {
  const mod = 1e9 + 7;
  let [i0, i1, i2, i3] = [1, 0, 0, 0];

  for (const c of s) {
    if (c == '*') {
      i3 = 9 * i0 + 9 * i1 + 6 * i2;
      i1 = i0;
      i2 = i0;
    } else {
      i3 = (c > '0') * i0 + i1 + (c <= '6') * i2;
      i1 = (c == '1') * i0;
      i2 = (c == '2') * i0;
    }
    i0 = i3 % mod;
  }

  return i0;
};
```

### Go

> 源码：[639 Decode Ways II.go](./639%20Decode%20Ways%20II.go)

```go
// @desc see:https://leetcode.com/problems/decode-ways-ii/description/

const mod int = 1e9 + 7

func numDecodings(s string) int {
	n := len(s)

	// dp[i - 2], dp[i - 1], dp[i]
	a, b, c := 0, 1, 0
	for i := 1; i <= n; i++ {
		// 1 digit
		if s[i-1] == '*' {
			c = 9 * b % mod
		} else if s[i-1] != '0' {
			c = b
		} else {
			c = 0
		}

		// 2 digits
		if i > 1 {
			if s[i-2] == '*' && s[i-1] == '*' {
				c = (c + 15*a) % mod
			} else if s[i-2] == '*' {
				if s[i-1] > '6' {
					c = (c + a) % mod
				} else {
					c = (c + 2*a) % mod
				}
			} else if s[i-1] == '*' {
				if s[i-2] == '1' {
					c = (c + 9*a) % mod
				} else if s[i-2] == '2' {
					c = (c + 6*a) % mod
				}
			} else if s[i-2] != '0' && (s[i-2]-'0')*10+s[i-1]-'0' <= 26 {
				c = (c + a) % mod
			}
		}

		a, b = b, c
	}
	return c
}
```

### Rust

> 源码：[639 Decode Ways II.rs](./639%20Decode%20Ways%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-ways-ii/description/

use std::mem;

impl Solution {
    pub fn num_decodings(s: String) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let s = s.into_bytes();

        let mut cache_2 = 1;

        let mut cache_1 = match s.last().unwrap() {
            b'0' => 0,
            b'*' => 9,
            _ => 1,
        };

        for window in s.iter().zip(&s[1..]).rev() {
            let count = match window {
                (b'0', _) => 0,
                (b'1', b'0'..=b'9') | (b'2', b'0'..=b'6') => cache_1 + cache_2,
                (b'1', b'*') => cache_1 + cache_2 * 9,
                (b'2', b'7'..=b'9') | (b'3'..=b'9', _) => cache_1,
                (b'2', b'*') => cache_1 + cache_2 * 6,
                (b'*', b'0'..=b'6') => cache_1 * 9 + cache_2 * 2,
                (b'*', b'7'..=b'9') => cache_1 * 9 + cache_2,
                _ => cache_1 * 9 + cache_2 * 15,
            };

            cache_2 = mem::replace(&mut cache_1, count % MODULUS);
        }

        cache_1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #639](https://leetcode.cn/problems/decode-ways-ii/description/) · [LeetCode #639](https://leetcode.com/problems/decode-ways-ii/description/)。
