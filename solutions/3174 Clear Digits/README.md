# [3174. 清除数字 (Clear Digits)](https://leetcode.cn/problems/clear-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/clear-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/clear-digits/description/) | 源码：[JavaScript](./3174%20Clear%20Digits.js) · [Go](./3174%20Clear%20Digits.go) · [Rust](./3174%20Clear%20Digits.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>你的任务是重复以下操作删除 <strong>所有</strong>&nbsp;数字字符：</p>

<ul>
	<li>删除 <strong>第一个数字字符</strong>&nbsp;以及它左边 <strong>最近</strong>&nbsp;的 <strong>非数字</strong>&nbsp;字符。</li>
</ul>

<p>请你返回删除所有数字字符以后剩下的字符串。</p>

<p><strong>注意</strong>，该操作不能对左侧没有任何非数字字符的数字执行。</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>"abc"</span></p>

<p><strong>解释：</strong></p>

<p>字符串中没有数字。<!-- notionvc: ff07e34f-b1d6-41fb-9f83-5d0ba3c1ecde --></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "cb34"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>

<p><b>解释：</b></p>

<p>一开始，我们对&nbsp;<code>s[2]</code>&nbsp;执行操作，<code>s</code>&nbsp;变为&nbsp;<code>"c4"</code>&nbsp;。</p>

<p>然后对&nbsp;<code>s[1]</code>&nbsp;执行操作，<code>s</code>&nbsp;变为&nbsp;<code>""</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母和数字字符。</li>
	<li>输入保证所有数字都可以按以上操作被删除。</li>
</ul>

## 解题思路（中文）

### 方法一：栈 + 模拟

> **思考**
>
> 每遇到数字就删掉它和左侧最近的非数字。反复在字符串上 `remove` 是平方的。
>
> 从左扫描时，栈顶恰是「当前左侧最近仍保留的字符」，遇数字弹栈即模拟一次删除。
>
> 字母入栈、数字弹栈，最后把栈拼回字符串。每个字符进出一次。

我们用一个栈 `stk` 来模拟这个过程，遍历字符串 `s`，如果当前字符是数字，就弹出栈顶元素，否则将当前字符入栈。

最后将栈中的元素拼接成字符串返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack + Simulation

> **Thinking**
>
> A digit deletes itself and the closest letter to its left. Repeatedly editing the string is quadratic.
>
> While scanning left to right the stack top is the nearest surviving character, so a digit simply pops.
>
> Push letters and pop on digits, then join the stack. Each character enters at most once.

We use a stack `stk` to simulate this process. We traverse the string `s`. If the current character is a digit, we pop the top element from the stack. Otherwise, we push the current character into the stack.

Finally, we concatenate the elements in the stack into a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化空栈 stk"]
    A --> B{"遍历字符 c: c 是数字?"}
    B -->|"是"| C["弹出栈顶非数字字符"]
    B -->|"否"| D["将字符 c 压入 stk"]
    C --> B
    D --> B
    B --> Z(["将栈内字符拼接返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3174 Clear Digits.js](./3174%20Clear%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/clear-digits/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function clearDigits(s) {
    const stk = [];
    for (const c of s){
        if (!isNaN(parseInt(c))) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
}
```

### Go

> 源码：[3174 Clear Digits.go](./3174%20Clear%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/clear-digits/description/

func clearDigits(s string) string {
	stk := []byte{}
	for i := range s {
		if s[i] >= '0' && s[i] <= '9' {
			stk = stk[:len(stk)-1]
		} else {
			stk = append(stk, s[i])
		}
	}
	return string(stk)
}
```

### Rust

> 源码：[3174 Clear Digits.rs](./3174%20Clear%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/clear-digits/description/

impl Solution {
    pub fn clear_digits(s: String) -> String {
        let mut s = s.into_bytes();
        let mut retained = 0;

        for i in 0..s.len() {
            let c = s[i];

            if c.is_ascii_digit() {
                retained -= 1;
            } else {
                s[retained] = c;
                retained += 1;
            }
        }

        s.truncate(retained);

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3174](https://leetcode.cn/problems/clear-digits/description/) · [LeetCode #3174](https://leetcode.com/problems/clear-digits/description/)。
