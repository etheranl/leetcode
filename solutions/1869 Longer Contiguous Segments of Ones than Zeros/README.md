# [1869. 哪种连续子字符串更长 (Longer Contiguous Segments of Ones than Zeros)](https://leetcode.cn/problems/longer-contiguous-segments-of-ones-than-zeros/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longer-contiguous-segments-of-ones-than-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/description/) | 源码：[JavaScript](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.js) · [Go](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.go) · [Rust](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> 。如果字符串中由 <code>1</code> 组成的 <strong>最长</strong> 连续子字符串 <strong>严格长于</strong> 由 <code>0</code> 组成的 <strong>最长</strong> 连续子字符串，返回 <code>true</code> ；否则，返回 <code>false</code><em> </em>。</p>

<ul>
	<li>例如，<code>s = "<strong>11</strong>01<strong>000</strong>10"</code> 中，由 <code>1</code> 组成的最长连续子字符串的长度是 <code>2</code> ，由 <code>0</code> 组成的最长连续子字符串的长度是 <code>3</code> 。</li>
</ul>

<p>注意，如果字符串中不存在 <code>0</code> ，此时认为由 <code>0</code> 组成的最长连续子字符串的长度是 <code>0</code> 。字符串中不存在 <code>1</code> 的情况也适用此规则。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1101"
<strong>输出：</strong>true
<strong>解释：</strong>
由 <code>1</code> 组成的最长连续子字符串的长度是 2："<strong>11</strong>01"
由 <code>0</code> 组成的最长连续子字符串的长度是 1："11<strong>0</strong>1"
由 1 组成的子字符串更长，故返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "111000"
<strong>输出：</strong>false
<strong>解释：</strong>
由 <code>1</code> 组成的最长连续子字符串的长度是 3："<strong>111</strong>000"
由<code> 0</code> 组成的最长连续子字符串的长度是 3："111<strong>000</strong>"
由 1 组成的子字符串不比由 0 组成的子字符串长，故返回 false 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "110100010"
<strong>输出：</strong>false
<strong>解释：</strong>
由 <code>1</code> 组成的最长连续子字符串的长度是 2："<strong>11</strong>0100010"
由 <code>0</code> 组成的最长连续子字符串的长度是 3："1101<strong>000</strong>10"
由 1 组成的子字符串不比由 0 组成的子字符串长，故返回 false 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 100</code></li>
	<li><code>s[i]</code> 不是 <code>'0'</code> 就是 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 比较由 $1$ 组成的最长连续段与由 $0$ 组成的最长连续段。一次扫描同时维护两种计数即可，分开写更清晰。
>
> 函数 $f(x)$ 扫一遍统计字符 $x$ 的最长连续长度。比较 $f(1)$ 与 $f(0)$ 即可。

我们设计一个函数 $f(x)$，表示字符串 $s$ 中由 $x$ 组成的最长连续子字符串的长度。如果 $f(1) \gt f(0)$，那么返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Passes

> **Thinking**
>
> Compare the longest run of ones with the longest run of zeros. One pass can track both, but two helpers are clearer.
>
> $f(x)$ scans $s$ and records the longest consecutive $x$. The answer is whether $f(1)>f(0)$.

We design a function $f(x)$, which represents the length of the longest consecutive substring in string $s$ composed of $x$. If $f(1) > f(0)$, then return `true`, otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["定义 f(x) 扫描统计字符 x 最长连续段"]) --> A["扫描求 '1' 的最长连续长度 len1 = f('1')"]
    A --> B["扫描求 '0' 的最长连续长度 len0 = f('0')"]
    B --> C{"len1 严格大于 len0?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1869 Longer Contiguous Segments of Ones than Zeros.js](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkZeroOnes = function (s) {
    const f = x => {
        let [mx, cnt] = [0, 0];
        for (const c of s) {
            if (c === x) {
                mx = Math.max(mx, ++cnt);
            } else {
                cnt = 0;
            }
        }
        return mx;
    };
    return f('1') > f('0');
};
```

### Go

> 源码：[1869 Longer Contiguous Segments of Ones than Zeros.go](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/description/

func checkZeroOnes(s string) bool {
	f := func(x rune) int {
		cnt, mx := 0, 0
		for _, c := range s {
			if c == x {
				cnt++
				mx = max(mx, cnt)
			} else {
				cnt = 0
			}
		}
		return mx
	}
	return f('1') > f('0')
}
```

### Rust

> 源码：[1869 Longer Contiguous Segments of Ones than Zeros.rs](./1869%20Longer%20Contiguous%20Segments%20of%20Ones%20than%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/description/

impl Solution {
    pub fn check_zero_ones(s: String) -> bool {
        let mut iter = s.bytes();
        let mut longest_zeros = 0_u8;
        let mut longest_ones = 0_u8;
        let mut length = 0_u8;

        'outer: loop {
            if let Some(c) = iter.next() {
                if c == b'0' {
                    length += 1;
                } else {
                    longest_zeros = longest_zeros.max(length);

                    length = 1;

                    loop {
                        if let Some(c) = iter.next() {
                            if c == b'0' {
                                longest_ones = longest_ones.max(length);

                                length = 1;

                                break;
                            }

                            length += 1;
                        } else {
                            longest_ones = longest_ones.max(length);

                            break 'outer;
                        }
                    }
                }
            } else {
                longest_zeros = longest_zeros.max(length);

                break;
            }
        }

        longest_ones > longest_zeros
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1869](https://leetcode.cn/problems/longer-contiguous-segments-of-ones-than-zeros/description/) · [LeetCode #1869](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/description/)。
