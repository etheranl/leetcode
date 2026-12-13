# [1796. 字符串中第二大的数字 (Second Largest Digit in a String)](https://leetcode.cn/problems/second-largest-digit-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/second-largest-digit-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-largest-digit-in-a-string/description/) | 源码：[JavaScript](./1796%20Second%20Largest%20Digit%20in%20a%20String.js) · [Go](./1796%20Second%20Largest%20Digit%20in%20a%20String.go) · [Rust](./1796%20Second%20Largest%20Digit%20in%20a%20String.rs)

## 题目描述

<p>给你一个混合字符串 <code>s</code> ，请你返回 <code>s</code> 中 <strong>第二大 </strong>的数字，如果不存在第二大的数字，请你返回 <code>-1</code> 。</p>

<p><strong>混合字符串 </strong>由小写英文字母和数字组成。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "dfa12321afd"
<b>输出：</b>2
<b>解释：</b>出现在 s 中的数字包括 [1, 2, 3] 。第二大的数字是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "abc1111"
<b>输出：</b>-1
<b>解释：</b>出现在 s 中的数字只包含 [1] 。没有第二大的数字。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 500</code></li>
	<li><code>s</code> 只包含小写英文字母和（或）数字。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 只要数字中严格第二大的值，没有则 $-1$。一遍扫描维护最大 $a$ 与次大 $b$ 即可。
>
> 遇到更大数字则次大接过原最大；介于两者之间则只更新次大。

我们定义 $a$ 和 $b$ 分别表示字符串中出现的最大数字和第二大数字，初始时 $a = b = -1$。

遍历字符串 $s$，如果当前字符是数字，我们将其转换为数字 $v$，如果 $v \gt a$，说明 $v$ 是当前出现的最大数字，我们将 $b$ 更新为 $a$，并将 $a$ 更新为 $v$；如果 $v \lt a$，说明 $v$ 是当前出现的第二大数字，我们将 $b$ 更新为 $v$。

遍历结束，返回 $b$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: One Pass

> **Thinking**
>
> We need the strict second-largest digit, or $-1$. One scan keeping the largest $a$ and second $b$ is enough.
>
> A new maximum shifts the old maximum into second place; a value strictly between them updates only the second.

We define $a$ and $b$ to represent the largest and second largest numbers in the string, initially $a = b = -1$.

We traverse the string $s$. If the current character is a digit, we convert it to a number $v$. If $v > a$, it means that $v$ is the largest number currently appearing, we update $b$ to $a$, and update $a$ to $v$; if $v < a$, it means that $v$ is the second largest number currently appearing, we update $b$ to $v$.

After the traversal, we return $b$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化最大数字 first = -1，次大 second = -1"]
    A --> B["遍历字符 c，筛选数字字符转为 num"]
    B --> C{"num 大于 first?"}
    C -->|"是"| D["second = first，first = num"]
    C -->|"否"| E{"num ≠ first 且 num 大于 second?"}
    E -->|"是"| F["更新 second = num"]
    D --> Z(["遍历结束返回 second"])
    E -->|"否"| Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1796 Second Largest Digit in a String.js](./1796%20Second%20Largest%20Digit%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/second-largest-digit-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function secondHighest(s) {
    let first = -1;
    let second = -1;
    for (const c of s){
        if (c >= '0' && c <= '9') {
            const num = c.charCodeAt(0) - '0'.charCodeAt(0);
            if (first < num) {
                [first, second] = [
                    num,
                    first
                ];
            } else if (first !== num && second < num) {
                second = num;
            }
        }
    }
    return second;
}
```

### Go

> 源码：[1796 Second Largest Digit in a String.go](./1796%20Second%20Largest%20Digit%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/second-largest-digit-in-a-string/description/

func secondHighest(s string) int {
	a, b := -1, -1
	for _, c := range s {
		if c >= '0' && c <= '9' {
			v := int(c - '0')
			if v > a {
				b, a = a, v
			} else if v > b && v < a {
				b = v
			}
		}
	}
	return b
}
```

### Rust

> 源码：[1796 Second Largest Digit in a String.rs](./1796%20Second%20Largest%20Digit%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/second-largest-digit-in-a-string/description/

impl Solution {
    pub fn second_highest(s: String) -> i32 {
        let mut first = -1;
        let mut second = -1;
        for c in s.as_bytes() {
            if char::is_digit(*c as char, 10) {
                let num = (c - b'0') as i32;
                if first < num {
                    second = first;
                    first = num;
                } else if num < first && second < num {
                    second = num;
                }
            }
        }
        second
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1796](https://leetcode.cn/problems/second-largest-digit-in-a-string/description/) · [LeetCode #1796](https://leetcode.com/problems/second-largest-digit-in-a-string/description/)。
