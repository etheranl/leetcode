# [848. 字母移位 (Shifting Letters)](https://leetcode.cn/problems/shifting-letters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/shifting-letters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shifting-letters/description/) | 源码：[JavaScript](./848%20Shifting%20Letters.js) · [Go](./848%20Shifting%20Letters.go) · [Rust](./848%20Shifting%20Letters.rs)

## 题目描述

<p>有一个由小写字母组成的字符串 <code>s</code>，和一个长度相同的整数数组 <code>shifts</code>。</p>

<p>我们将字母表中的下一个字母称为原字母的 <em>移位</em>&nbsp;<code>shift()</code>&nbsp;（由于字母表是环绕的， <code>'z'</code>&nbsp;将会变成&nbsp;<code>'a'</code>）。</p>

<ul>
	<li>例如，<code>shift('a') = 'b'<font color="#333333"><font face="Helvetica Neue, Helvetica, Arial, sans-serif"><span style="font-size:14px"><span style="background-color:#ffffff">,&nbsp;</span></span></font></font></code><code>shift('t') = 'u'</code>,&nbsp;以及&nbsp;<code>shift('z') = 'a'</code>。</li>
</ul>

<p>对于每个&nbsp;<code>shifts[i] = x</code>&nbsp;， 我们会将 <code>s</code>&nbsp;中的前&nbsp;<code>i + 1</code>&nbsp;个字母移位&nbsp;<code>x</code>&nbsp;次。</p>

<p>返回 <em>将所有这些移位都应用到 <code>s</code> 后最终得到的字符串</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abc", shifts = [3,5,9]
<strong>输出：</strong>"rpl"
<strong>解释： </strong>
我们以 "abc" 开始。
将 S 中的第 1 个字母移位 3 次后，我们得到 "dbc"。
再将 S 中的前 2 个字母移位 5 次后，我们得到 "igc"。
最后将 S 中的这 3 个字母移位 9 次后，我们得到答案 "rpl"。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "aaa", shifts = [1,2,3]
<strong>输出:</strong> "gfd"
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;由小写英文字母组成</li>
	<li><code>shifts.length == s.length</code></li>
	<li><code>0 &lt;= shifts[i] &lt;= 10<sup>9</sup></code></li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​​​​</span></span></span>

## 解题思路（中文）

### 方法一：后缀和

> **思考**
>
> $\textit{shifts}[i]$ 会使前 $i+1$ 个字母同时移位，直接按操作模拟在 $n\le 10^5$ 且移位值很大时过慢。第 $i$ 个字母实际移位次数是后缀 $\textit{shifts}[i:]$ 之和。
>
> 从右向左累加后缀和，对 $26$ 取模后改写该位。一次逆序扫描完成全部移位。

对于字符串 $s$ 中的每个字符，我们需要计算其最终的偏移量，即 $\textit{shifts}[i]$ 与 $\textit{shifts}[i + 1]$ 与 $\textit{shifts}[i + 2]$ ... 的和。我们可以使用后缀和的思想，从后往前遍历 $\textit{shifts}$，计算每个字符的最终偏移量，然后对 $26$ 取模，得到最终的字符。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Suffix Sum

> **Thinking**
>
> $\textit{shifts}[i]$ rotates the prefix of length $i+1$. Applying operations one by one is too slow for $n\le 10^5$ and large shift values. Letter $i$ moves by the suffix sum $\textit{shifts}[i:]$.
>
> Accumulate that suffix from the right, reduce modulo $26$, and rewrite the character. One reverse scan finishes every shift.

For each character in the string $s$, we need to calculate its final shift amount, which is the sum of $\textit{shifts}[i]$, $\textit{shifts}[i + 1]$, $\textit{shifts}[i + 2]$, and so on. We can use the concept of suffix sum, traversing $\textit{shifts}$ from back to front, calculating the final shift amount for each character, and then taking modulo $26$ to get the final character.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与数组 shifts"]) --> A["从右向左累加后缀和 cum[i] = (cum[i+1] + shifts[i]) % 26"]
    A --> B["遍历下标 i 从 0 到 n - 1"]
    B --> C["按 cum[i] 循环右移字母 s[i]"]
    C --> D{"是否处理完所有字符?"}
    D -->|"否"| B
    D -->|"是"| Z(["拼接并返回移位后字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[848 Shifting Letters.js](./848%20Shifting%20Letters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shifting-letters/description/
 */

/**
 * @param {string} s
 * @param {number[]} shifts
 * @return {string}
 */
var shiftingLetters = function(s, shifts) {
  const cumulativeShifts = new Array(s.length).fill(0);

  cumulativeShifts[s.length - 1] = shifts[s.length - 1] % 26;
  for (let i = s.length - 2; i >= 0; i--) {
    cumulativeShifts[i] = (cumulativeShifts[i + 1] + shifts[i]) % 26;
  }

  let result = '';
  for (let i = 0; i < s.length; i++) {
    const charCode = s.charCodeAt(i);
    const shiftedCode = ((charCode - 97 + cumulativeShifts[i]) % 26) + 97;
    result += String.fromCharCode(shiftedCode);
  }

  return result;
};
```

### Go

> 源码：[848 Shifting Letters.go](./848%20Shifting%20Letters.go)

```go
// @desc see:https://leetcode.com/problems/shifting-letters/description/

func shiftingLetters(s string, shifts []int) string {
	t := 0
	n := len(s)
	cs := []byte(s)
	for i := n - 1; i >= 0; i-- {
		t += shifts[i]
		j := (int(cs[i]-'a') + t) % 26
		cs[i] = byte('a' + j)
	}
	return string(cs)
}
```

### Rust

> 源码：[848 Shifting Letters.rs](./848%20Shifting%20Letters.rs)

```rust
// @desc see:https://leetcode.com/problems/shifting-letters/description/

impl Solution {
    pub fn shifting_letters(s: String, shifts: Vec<i32>) -> String {
        let mut s = s.into_bytes();
        let mut shift = 0;

        for (c, &extra_shift) in s.iter_mut().zip(&shifts).rev() {
            shift = ((u32::from(shift) + extra_shift.cast_unsigned()) % 26) as u8;

            *c += shift;

            if *c > b'z' {
                *c -= 26;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #848](https://leetcode.cn/problems/shifting-letters/description/) · [LeetCode #848](https://leetcode.com/problems/shifting-letters/description/)。
