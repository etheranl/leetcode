# [880. 索引处的解码字符串 (Decoded String at Index)](https://leetcode.cn/problems/decoded-string-at-index/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/decoded-string-at-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decoded-string-at-index/description/) | 源码：[JavaScript](./880%20Decoded%20String%20at%20Index.js) · [Go](./880%20Decoded%20String%20at%20Index.go) · [Rust](./880%20Decoded%20String%20at%20Index.rs)

## 题目描述

<p>给定一个编码字符串 <code>s</code> 。请你找出<em> </em><strong>解码字符串</strong> 并将其写入磁带。解码时，从编码字符串中<strong> 每次读取一个字符 </strong>，并采取以下步骤：</p>

<ul>
	<li>如果所读的字符是字母，则将该字母写在磁带上。</li>
	<li>如果所读的字符是数字（例如 <code>d</code>），则整个当前磁带总共会被重复写&nbsp;<code>d-1</code> 次。</li>
</ul>

<p>现在，对于给定的编码字符串 <code>s</code> 和索引 <code>k</code>，查找并返回解码字符串中的第 <code>k</code> 个字母。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leet2code3", k = 10
<strong>输出：</strong>"o"
<strong>解释：</strong>
解码后的字符串为 "leetleetcodeleetleetcodeleetleetcode"。
字符串中的第 10 个字母是 "o"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ha22", k = 5
<strong>输出：</strong>"h"
<strong>解释：</strong>
解码后的字符串为 "hahahaha"。第 5 个字母是 "h"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "a2345678999999999999999", k = 1
<strong>输出：</strong>"a"
<strong>解释：</strong>
解码后的字符串为 "a" 重复 8301530446056247680 次。第 1 个字母是 "a"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 只包含小写字母与数字 <code>2</code> 到 <code>9</code> 。</li>
	<li><code>s</code> 以字母开头。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li>题目保证 <code>k</code> 小于或等于解码字符串的长度。</li>
	<li>解码后的字符串保证少于&nbsp;<code>2<sup>63</sup></code>&nbsp;个字母。</li>
</ul>

## 解题思路（中文）

### 方法一：逆向思维

> **思考**
>
> 解码串由字母与重复数字生成，长度可达 $10^{18}$ 量级， $k$ 达 $10^9$，不能真正展开。第 $k$ 个字符由最后一次使长度覆盖 $k$ 的操作决定。
>
> 先正向累加解码长度 $m$，再逆向：数字把 $k$ 对当前长度取模并缩短 $m$，字母在 $k\equiv 0$ 时即为所求。这样只走两遍原串。

我们可以先计算出解码字符串的总长度 $m$，然后从后向前遍历字符串，每次更新 $k$ 为 $k \bmod m$，直到 $k$ 为 $0$ 且当前字符为字母，返回当前字符。否则，如果当前字符为数字，则将 $m$ 除以该数字。如果当前字符为字母，则将 $m$ 减 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Reverse Thinking

> **Thinking**
>
> The decoded tape is built from letters and repeat digits and can be far longer than $10^{18}$; $k$ is up to $10^9$, so we must not materialize it. The $k$-th character is fixed by the last operation whose length covers $k$.
>
> Accumulate the decoded length $m$ forward, then walk backward: a digit reduces $k$ modulo the current length, and a letter with $k\equiv 0$ is the answer. Two passes over $s$ suffice.

We can first calculate the total length $m$ of the decoded string, then traverse the string from back to front. Each time, we update $k$ to be $k \bmod m$, until $k$ is $0$ and the current character is a letter, then we return the current character. Otherwise, if the current character is a number, we divide $m$ by this number. If the current character is a letter, we subtract $1$ from $m$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码串 s 与目标位置 k"]) --> A["正向扫描 s，遇数字乘倍数、遇字母加 1 得总长 m"]
    A --> B["从末尾向首部逆向遍历字符 c"]
    B --> C["令 k = k % m"]
    C --> D{"k == 0 且 c 为字母?"}
    D -->|"是"| Z(["返回当前字母 c"])
    D -->|"否"| E{"c 为数字 d?"}
    E -->|"是"| F["缩小长度 m = m / d"]
    E -->|"否"| G["长度减一 m--"]
    F --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[880 Decoded String at Index.js](./880%20Decoded%20String%20at%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decoded-string-at-index/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function decodeAtIndex(s, k) {
    let m = 0n;
    for (const c of s){
        if (c >= '1' && c <= '9') {
            m *= BigInt(c);
        } else {
            ++m;
        }
    }
    for(let i = s.length - 1;; --i){
        if (k >= m) {
            k %= Number(m);
        }
        if (k === 0 && s[i] >= 'a' && s[i] <= 'z') {
            return s[i];
        }
        if (s[i] >= '1' && s[i] <= '9') {
            m = m / BigInt(s[i]) | 0n;
        } else {
            --m;
        }
    }
}
```

### Go

> 源码：[880 Decoded String at Index.go](./880%20Decoded%20String%20at%20Index.go)

```go
// @desc see:https://leetcode.com/problems/decoded-string-at-index/description/

func decodeAtIndex(s string, k int) string {
	m := 0
	for _, c := range s {
		if c >= '0' && c <= '9' {
			m *= int(c - '0')
		} else {
			m++
		}
	}
	for i := len(s) - 1; ; i-- {
		k %= m
		if k == 0 && s[i] >= 'a' && s[i] <= 'z' {
			return string(s[i])
		}
		if s[i] >= '0' && s[i] <= '9' {
			m /= int(s[i] - '0')
		} else {
			m--
		}
	}
}
```

### Rust

> 源码：[880 Decoded String at Index.rs](./880%20Decoded%20String%20at%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/decoded-string-at-index/description/

impl Solution {
    pub fn decode_at_index(s: String, k: i32) -> String {
        let s = s.as_bytes();
        let mut k = (k - 1) as u64;
        let mut cursor = 0;
        let mut tape_length = 0;

        while k != 0 {
            let c = s[cursor];

            if c.is_ascii_digit() {
                let extra_length = tape_length * u64::from(c - b'1');

                if k < extra_length {
                    k %= tape_length;
                    cursor = 0;
                    tape_length = 0;
                } else {
                    k -= extra_length;
                    cursor += 1;
                    tape_length += extra_length;
                }
            } else {
                k -= 1;
                cursor += 1;
                tape_length += 1;
            }
        }

        let result = s[cursor];

        char::from(if result.is_ascii_digit() { s[0] } else { result }).to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #880](https://leetcode.cn/problems/decoded-string-at-index/description/) · [LeetCode #880](https://leetcode.com/problems/decoded-string-at-index/description/)。
