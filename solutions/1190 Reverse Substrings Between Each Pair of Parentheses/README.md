# [1190. 反转每对括号间的子串 (Reverse Substrings Between Each Pair of Parentheses)](https://leetcode.cn/problems/reverse-substrings-between-each-pair-of-parentheses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-substrings-between-each-pair-of-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/description/) | 源码：[JavaScript](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.js) · [Go](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.go) · [Rust](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.rs)

## 题目描述

<p>给出一个字符串&nbsp;<code>s</code>（仅含有小写英文字母和括号）。</p>

<p>请你按照从括号内到外的顺序，逐层反转每对匹配括号中的字符串，并返回最终的结果。</p>

<p>注意，您的结果中 <strong>不应</strong> 包含任何括号。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "(abcd)"
<strong>输出：</strong>"dcba"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "(u(love)i)"
<strong>输出：</strong>"iloveu"
<strong>解释：</strong>先反转子字符串 "love" ，然后反转整个字符串。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "(ed(et(oc))el)"
<strong>输出：</strong>"leetcode"
<strong>解释：</strong>先反转子字符串 "oc" ，接着反转 "etco" ，然后反转整个字符串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code> 中只有小写英文字母和括号</li>
	<li>题目测试用例确保所有括号都是成对出现的</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 括号从内向外反转，可用栈模拟：遇 `)` 则弹出至配对 `(`，倒序再压回。每层反转可能移动 $O(n)$ 个字符，最坏 $O(n^2)$，但 $n\le 2000$ 可接受。

我们可以直接用栈来模拟反转的过程。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Parentheses reverse inside-out. A stack pops until the matching `'('` on `')'` and pushes the characters back reversed. Each layer may move $O(n)$ characters, worst-case $O(n^2)$, which is acceptable for $n\le 2000$.

We can directly use a stack to simulate the reversal process.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含括号字符串 s"]) --> A["初始化空栈 stk 并遍历字符 c"]
    A --> B{"c = 右括号 )?"}
    B -->|"否"| C["将字符 c 压入栈 stk"]
    B -->|"是"| D["不断出栈存入临时数组 t 直到遇见左括号 ("]
    D --> E["弹出左括号并将反转列表 t 顺序压回 stk"]
    C --> F{"遍历完字符串?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["拼接栈内剩余字符返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1190 Reverse Substrings Between Each Pair of Parentheses.js](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseParentheses = function (s) {
    const stk = [];
    for (const c of s) {
        if (c === ')') {
            const t = [];
            while (stk.at(-1) !== '(') {
                t.push(stk.pop());
            }
            stk.pop();
            stk.push(...t);
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
};
```

### Go

> 源码：[1190 Reverse Substrings Between Each Pair of Parentheses.go](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/description/

func reverseParentheses(s string) string {
	stk := []byte{}
	for i := range s {
		if s[i] == ')' {
			t := []byte{}
			for stk[len(stk)-1] != '(' {
				t = append(t, stk[len(stk)-1])
				stk = stk[:len(stk)-1]
			}
			stk = stk[:len(stk)-1]
			stk = append(stk, t...)
		} else {
			stk = append(stk, s[i])
		}
	}
	return string(stk)
}
```

### Rust

> 源码：[1190 Reverse Substrings Between Each Pair of Parentheses.rs](./1190%20Reverse%20Substrings%20Between%20Each%20Pair%20of%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/description/

impl Solution {
    pub fn reverse_parentheses(s: String) -> String {
        let mut stk = Vec::new();
        for c in s.chars() {
            if c == ')' {
                let mut t = Vec::new();
                while *stk.last().unwrap() != '(' {
                    t.push(stk.pop().unwrap());
                }
                stk.pop();
                stk.extend(t);
            } else {
                stk.push(c);
            }
        }
        stk.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1190](https://leetcode.cn/problems/reverse-substrings-between-each-pair-of-parentheses/description/) · [LeetCode #1190](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/description/)。
