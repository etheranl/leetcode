# [1736. 替换隐藏数字得到的最晚时间 (Latest Time by Replacing Hidden Digits)](https://leetcode.cn/problems/latest-time-by-replacing-hidden-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/latest-time-by-replacing-hidden-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/) | 源码：[JavaScript](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.js) · [Go](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.go) · [Rust](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.rs)

## 题目描述

<p>给你一个字符串 <code>time</code> ，格式为 <code> hh:mm</code>（小时：分钟），其中某几位数字被隐藏（用 <code>?</code> 表示）。</p>

<p>有效的时间为 <code>00:00</code> 到 <code>23:59</code> 之间的所有时间，包括 <code>00:00</code> 和 <code>23:59</code> 。</p>

<p>替换 <code>time</code> 中隐藏的数字，返回你可以得到的最晚有效时间。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>time = "2?:?0"
<strong>输出：</strong>"23:50"
<strong>解释：</strong>以数字 '2' 开头的最晚一小时是 23 ，以 '0' 结尾的最晚一分钟是 50 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>time = "0?:3?"
<strong>输出：</strong>"09:39"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>time = "1?:22"
<strong>输出：</strong>"19:22"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>time</code> 的格式为 <code>hh:mm</code></li>
	<li>题目数据保证你可以由输入的字符串生成有效的时间</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 合法时刻为 $00$:$00$ 到 $23$:$59$，要把 $?$ 换成数字使时刻尽量晚。各位约束局部，从左到右贪心取最大可行数字即可。
>
> 小时十位依赖个位是否已是 $4$– $9$；小时个位依赖十位是否为 $2$；分钟两位分别最大为 $5$ 与 $9$。

我们依次处理字符串的每一位，处理的规则如下：

1. 第一位：若第二位的值已确定，且值落在区间 $[4, 9]$ 内，那么第一位只能取 $1$，否则第一位最大取 $2$；
1. 第二位：若第一位的值已确定，且值为 $2$，那么第二位最大取 $3$，否则第二位最大取 $9$；
1. 第三位：第三位最大取 $5$；
1. 第四位：第四位最大取 $9$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A valid time lies in $00$:$00$– $23$:$59$. Hidden digits should be filled to make the latest such time. Constraints are local, so take the largest feasible digit from the left.
>
> The hour tens digit depends on whether the units digit is already $4$– $9$; the hour units digit depends on whether the tens digit is $2$; the minute digits max out at $5$ and $9$.

We process each digit of the string in order, following these rules:

1. First digit: If the value of the second digit is determined and falls within the range $[4, 9]$, then the first digit can only be $1$. Otherwise, the first digit can be up to $2$.
1. Second digit: If the value of the first digit is determined and is $2$, then the second digit can be up to $3$. Otherwise, the second digit can be up to $9$.
1. Third digit: The third digit can be up to $5$.
1. Fourth digit: The fourth digit can be up to $9$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含问号的时间串 time"]) --> A{"十位 t[0] 为问号?"}
    A -->|"是"| B["若 t[1] 在 4..9 则填 1，否则填 2"]
    A -->|"否"| C{"个位 t[1] 为问号?"}
    B --> C
    C -->|"是"| D["若 t[0] 为 2 则填 3，否则填 9"]
    C -->|"否"| E["分十位 t[3] 填 5，分个位 t[4] 填 9"]
    D --> E
    E --> Z(["拼接字符串并返回最晚合法时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1736 Latest Time by Replacing Hidden Digits.js](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/
 */

/**
 * @param {string} time
 * @return {string}
 */
var maximumTime = function (time) {
    const t = Array.from(time);
    if (t[0] === '?') {
        t[0] = t[1] >= '4' && t[1] <= '9' ? '1' : '2';
    }
    if (t[1] === '?') {
        t[1] = t[0] == '2' ? '3' : '9';
    }
    if (t[3] === '?') {
        t[3] = '5';
    }
    if (t[4] === '?') {
        t[4] = '9';
    }
    return t.join('');
};
```

### Go

> 源码：[1736 Latest Time by Replacing Hidden Digits.go](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/

func maximumTime(time string) string {
	t := []byte(time)
	if t[0] == '?' {
		if t[1] >= '4' && t[1] <= '9' {
			t[0] = '1'
		} else {
			t[0] = '2'
		}
	}
	if t[1] == '?' {
		if t[0] == '2' {
			t[1] = '3'
		} else {
			t[1] = '9'
		}
	}
	if t[3] == '?' {
		t[3] = '5'
	}
	if t[4] == '?' {
		t[4] = '9'
	}
	return string(t)
}
```

### Rust

> 源码：[1736 Latest Time by Replacing Hidden Digits.rs](./1736%20Latest%20Time%20by%20Replacing%20Hidden%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/

impl Solution {
    pub fn maximum_time(time: String) -> String {
        let mut time = time.into_bytes();
        let [h1, h2, _, m1, m2]: &mut [u8; 5] = time.as_mut_slice().try_into().unwrap();

        match h1 {
            b'0' | b'1' => {
                if *h2 == b'?' {
                    *h2 = b'9';
                }
            }
            b'2' => {
                if *h2 == b'?' {
                    *h2 = b'3';
                }
            }
            _ => {
                if *h2 < b'4' {
                    *h1 = b'2';
                } else if *h2 <= b'9' {
                    *h1 = b'1';
                } else {
                    *h1 = b'2';
                    *h2 = b'3';
                }
            }
        }

        if *m1 == b'?' {
            *m1 = b'5';
        }

        if *m2 == b'?' {
            *m2 = b'9';
        }

        String::from_utf8(time).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1736](https://leetcode.cn/problems/latest-time-by-replacing-hidden-digits/description/) · [LeetCode #1736](https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/description/)。
