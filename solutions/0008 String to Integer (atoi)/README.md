# [8. 字符串转换整数 (atoi) (String to Integer (atoi))](https://leetcode.cn/problems/string-to-integer-atoi/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/string-to-integer-atoi/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-to-integer-atoi/description/) | 源码：[JavaScript](./8%20String%20to%20Integer%20%28atoi%29.js) · [Go](./8%20String%20to%20Integer%20%28atoi%29.go) · [Rust](./8%20String%20to%20Integer%20%28atoi%29.rs)

## 题目描述

<p>请你来实现一个&nbsp;<code>myAtoi(string s)</code>&nbsp;函数，使其能将字符串转换成一个 32 位有符号整数。</p>

<p>函数&nbsp;<code>myAtoi(string s)</code> 的算法如下：</p>

<ol>
	<li><strong>空格：</strong>读入字符串并丢弃无用的前导空格（<code>" "</code>）</li>
	<li><strong>符号：</strong>检查下一个字符（假设还未到字符末尾）为&nbsp;<code>'-'</code> 还是 <code>'+'</code>。如果两者都不存在，则假定结果为正。</li>
	<li><strong>转换：</strong>通过跳过前置零来读取该整数，直到遇到非数字字符或到达字符串的结尾。如果没有读取数字，则结果为0。</li>
	<li><b>舍入：</b>如果整数数超过 32 位有符号整数范围 <code>[−2<sup>31</sup>,&nbsp; 2<sup>31&nbsp;</sup>− 1]</code> ，需要截断这个整数，使其保持在这个范围内。具体来说，小于 <code>−2<sup>31</sup></code> 的整数应该被舍入为 <code>−2<sup>31</sup></code> ，大于 <code>2<sup>31&nbsp;</sup>− 1</code> 的整数应该被舍入为 <code>2<sup>31&nbsp;</sup>− 1</code> 。</li>
</ol>

<p>返回整数作为最终结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例&nbsp;1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "42"</span></p>

<p><strong>输出：</strong><span class="example-io">42</span></p>

<p><strong>解释：</strong>加粗的字符串为已经读入的字符，插入符号是当前读取的字符。</p>

<pre>
带下划线线的字符是所读的内容，插入符号是当前读入位置。
第 1 步："42"（当前没有读入字符，因为没有前导空格）
         ^
第 2 步："42"（当前没有读入字符，因为这里不存在 '-' 或者 '+'）
         ^
第 3 步："<u>42</u>"（读入 "42"）
           ^
</pre>
</div>

<p><strong class="example">示例&nbsp;2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = " -042"</span></p>

<p><strong>输出：</strong><span class="example-io">-42</span></p>

<p><strong>解释：</strong></p>

<pre>
第 1 步："<u><strong>   </strong></u>-042"（读入前导空格，但忽视掉）
            ^
第 2 步："   <u>-</u>042"（读入 '-' 字符，所以结果应该是负数）
             ^
第 3 步："   <u>-042</u>"（读入 "042"，在结果中忽略前导零）
               ^
</pre>
</div>

<p><strong class="example">示例&nbsp;3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "</span>1337c0d3<span class="example-io">"</span></p>

<p><strong>输出：</strong><span class="example-io">1337</span></p>

<p><strong>解释：</strong></p>

<pre>
第 1 步："1337c0d3"（当前没有读入字符，因为没有前导空格）
         ^
第 2 步："1337c0d3"（当前没有读入字符，因为这里不存在 '-' 或者 '+'）
         ^
第 3 步："1337c0d3"（读入 "1337"；由于下一个字符不是一个数字，所以读入停止）
             ^
</pre>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "0-1"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<pre>
第 1 步："0-1" (当前没有读入字符，因为没有前导空格)
         ^
第 2 步："0-1" (当前没有读入字符，因为这里不存在 '-' 或者 '+')
         ^
第 3 步："<u>0</u>-1" (读入 "0"；由于下一个字符不是一个数字，所以读入停止)
          ^
</pre>
</div>

<p><strong class="example">示例 5：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "words and 987"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>读取在第一个非数字字符“w”处停止。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 200</code></li>
	<li><code>s</code> 由英文字母（大写和小写）、数字（<code>0-9</code>）、<code>' '</code>、<code>'+'</code>、<code>'-'</code> 和 <code>'.'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：遍历字符串

> **思考**
>
> 转换规则只需从左到右扫描一遍，时间复杂度为 $O(n)$， $n \le 200$ 可以接受。顺序不可颠倒：符号出现在数字之前，数字必须连续，一旦遇到非数字就应停止；最后还要把结果限制在 $32$ 位整数范围内。
>
> 若不允许使用 $64$ 位整数，则不能先算出完整结果再截断。我们累加绝对值，每次乘 $10$ 之前与 $\lfloor (2^{31}-1)/10 \rfloor$ 比较，一旦越界则按符号分别返回 $2^{31}-1$ 或 $-2^{31}$。正负情形共用同一上界，最后再乘以 $\textit{sign}$；空串或全空格没有数字，返回 $0$。

我们首先判断字符串是否为空，如果是，直接返回 $0$。

否则，我们需要遍历字符串，跳过前导空格，判断第一个非空格字符是否为正负号。

接着遍历后面的字符，如果是数字，我们判断添加该数字是否会导致整数溢出，如果会，我们根据正负号返回结果。否则我们将数字添加到结果中。继续遍历后面的字符，直到遇到非数字字符或者遍历结束。

遍历结束后，我们根据正负号返回结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。我们只需要依次处理所有字符。

同[面试题 67. 把字符串转换成整数](https://github.com/doocs/leetcode/blob/main/lcof/面试题67.%20把字符串转换成整数/README.md)。

## Solution Explanation (English)

### Solution 1: Traverse the String

> **Thinking**
>
> A single left-to-right scan is enough; $n \le 200$ is not a complexity issue. The easy mistakes are the order of rules: skip leading spaces, consume at most one sign, then take consecutive digits, stop at the first non-digit, and clamp to 32 bits.
>
> Without 64-bit integers we cannot finish the product and clip later. We accumulate the absolute value, comparing against $\lfloor (2^{31}-1)/10 \rfloor$ before multiplying by $10$, and saturate to $2^{31}-1$ or $-2^{31}$ on overflow.
>
> Both signs share that upper bound; the sign is applied at the end. An empty string or all spaces has no digits, so we return $0$.

First, we determine whether the string is empty. If it is, we directly return $0$.

Otherwise, we need to traverse the string, skip the leading spaces, and determine whether the first non-space character is a positive or negative sign.

Then we traverse the following characters. If it is a digit, we judge whether adding this digit will cause integer overflow. If it does, we return the result according to the positive or negative sign. Otherwise, we add the digit to the result. We continue to traverse the following characters until we encounter a non-digit character or the traversal ends.

After the traversal ends, we return the result according to the positive or negative sign.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string. We only need to process all characters in turn.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["跳过前导空格并读取正负号 sign"]
    A --> B{"当前字符为数字?"}
    B -->|"否"| Z(["返回 sign * ans"])
    B -->|"是"| C{"ans * 10 + d 超出 32 位边界?"}
    C -->|"是"| D(["截断返回 INT_MAX 或 INT_MIN"])
    C -->|"否"| E["累加 ans = ans * 10 + d 并右移指针"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[8 String to Integer (atoi).js](./8%20String%20to%20Integer%20%28atoi%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-to-integer-atoi/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function (s) {
  let i = 0;
  while (s[i] === ' ') i++;
  let sign = 1;
  if (s[i] === '+' || s[i] === '-') sign = s[i++] === '-' ? -1 : 1;
  let num = 0;
  while (i < s.length && s[i] >= '0' && s[i] <= '9') {
    num = num * 10 + (s.charCodeAt(i++) - 48);
    if (num > 2 ** 31) break;
  }
  return Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, num * sign));
};
```

### Go

> 源码：[8 String to Integer (atoi).go](./8%20String%20to%20Integer%20%28atoi%29.go)

```go
// @desc see:https://leetcode.com/problems/string-to-integer-atoi/description/

func myAtoi(s string) int {
	i, n := 0, len(s)
	num := 0

	for i < n && s[i] == ' ' {
		i++
	}
	if i == n {
		return 0
	}

	sign := 1
	if s[i] == '-' {
		sign = -1
		i++
	} else if s[i] == '+' {
		i++
	}

	for i < n && s[i] >= '0' && s[i] <= '9' {
		num = num*10 + int(s[i]-'0')
		i++
		if num > math.MaxInt32 {
			break
		}
	}

	if num > math.MaxInt32 {
		if sign == -1 {
			return math.MinInt32
		}
		return math.MaxInt32
	}
	return sign * num
}
```

### Rust

> 源码：[8 String to Integer (atoi).rs](./8%20String%20to%20Integer%20%28atoi%29.rs)

```rust
// @desc see:https://leetcode.com/problems/string-to-integer-atoi/description/

use std::vec;

impl Solution {
    fn parse_positive(first_char: u8, iter: vec::IntoIter<u8>) -> i32 {
        let mut result = i32::from(first_char - b'0');

        for c in iter {
            if c.is_ascii_digit() {
                if let Some(new_result) = result.checked_mul(10).and_then(|r| r.checked_add(i32::from(c - b'0'))) {
                    result = new_result;
                } else {
                    return i32::MAX;
                }
            } else {
                break;
            }
        }

        result
    }

    fn parse_negaitive(mut iter: vec::IntoIter<u8>) -> i32 {
        for c in iter.by_ref() {
            match c {
                b'0' => {}
                b'1'..=b'9' => {
                    let mut result = -i32::from(c - b'0');

                    for c in iter {
                        if c.is_ascii_digit() {
                            if let Some(new_result) =
                                result.checked_mul(10).and_then(|r| r.checked_sub(i32::from(c - b'0')))
                            {
                                result = new_result;
                            } else {
                                return i32::MIN;
                            }
                        } else {
                            break;
                        }
                    }

                    return result;
                }
                _ => break,
            }
        }

        0
    }

    pub fn my_atoi(str: String) -> i32 {
        // \s*[+-]?\d+

        let mut iter = str.into_bytes().into_iter();

        for c in iter.by_ref() {
            match c {
                b'+' => match iter.next() {
                    Some(c) if c.is_ascii_digit() => return Self::parse_positive(c, iter),
                    _ => break,
                },
                b'-' => return Self::parse_negaitive(iter),
                b'0'..=b'9' => return Self::parse_positive(c, iter),
                _ => {
                    if !c.is_ascii_whitespace() {
                        break;
                    }
                }
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #8](https://leetcode.cn/problems/string-to-integer-atoi/description/) · [LeetCode #8](https://leetcode.com/problems/string-to-integer-atoi/description/)。
