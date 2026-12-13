# [227. 基本计算器 II (Basic Calculator II)](https://leetcode.cn/problems/basic-calculator-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/basic-calculator-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/basic-calculator-ii/description/) | 源码：[JavaScript](./227%20Basic%20Calculator%20II.js) · [Go](./227%20Basic%20Calculator%20II.go) · [Rust](./227%20Basic%20Calculator%20II.rs)

## 题目描述

<p>给你一个字符串表达式 <code>s</code> ，请你实现一个基本计算器来计算并返回它的值。</p>

<p>整数除法仅保留整数部分。</p>

<p>你可以假设给定的表达式总是有效的。所有中间结果将在&nbsp;<code>[-2<sup>31</sup>, 2<sup>31</sup>&nbsp;- 1]</code> 的范围内。</p>

<p><strong>注意：</strong>不允许使用任何将字符串作为数学表达式计算的内置函数，比如 <code>eval()</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "3+2*2"
<strong>输出：</strong>7
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = " 3/2 "
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = " 3+5 / 2 "
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>s</code> 由整数和算符 <code>('+', '-', '*', '/')</code> 组成，中间由一些空格隔开</li>
	<li><code>s</code> 表示一个有效表达式</li>
	<li>表达式中的所有整数都是非负整数，且在范围 <code>[0, 2<sup>31</sup> - 1]</code> 内</li>
	<li>题目数据 <strong>保证</strong> 答案是一个 <strong>32-bit 整数</strong></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 乘除优先于加减，且无括号，不能把每个数直接加到答案上。把加减看成向栈中放入带符号的项，乘除则立即与栈顶合并。
>
> 用 $\textit{sign}$ 记住上一运算符，读完一个数后按 $\textit{sign}$ 入栈或改栈顶，最后对栈求和。

遍历字符串 $s$，并用变量 $\textit{sign}$ 记录每个数字之前的运算符，对于第一个数字，其之前的运算符视为加号。每次遍历到数字末尾时，根据 $\textit{sign}$ 来决定计算方式：

- 加号：将数字压入栈；
- 减号：将数字的相反数压入栈；
- 乘除号：计算数字与栈顶元素，并将栈顶元素替换为计算结果。

遍历结束后，将栈中元素求和即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Multiplication and division bind tighter than addition, and there are no parentheses, so we cannot add every number immediately. Treat $+$ and $-$ as signed terms on a stack, and fold $*$ and $/$ into the top.
>
> $\textit{sign}$ remembers the previous operator; after a number is complete we push or update the top, then sum the stack.

We traverse the string $s$, and use a variable $\textit{sign}$ to record the operator before each number. For the first number, its previous operator is considered as a plus sign. Each time we traverse to the end of a number, we decide the calculation method based on $\textit{sign}$:

- Plus sign: push the number into the stack;
- Minus sign: push the opposite number into the stack;
- Multiplication and division signs: calculate the number with the top element of the stack, and replace the top element of the stack with the calculation result.

After the traversal ends, the sum of the elements in the stack is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无括号表达式 s"]) --> A["初始化栈 stack, num = 0, 上一符号 op = '+'"]
    A --> B["扫描字符, 数字则累计到 num"]
    B --> C{"遇到运算符或末尾?"}
    C -->|"加或减"| D["将 +num 或 -num 压入栈"]
    C -->|"乘或除"| E["弹出栈顶与 num 运算后结果压回栈"]
    D --> F["重置 num = 0 并更新 op 为当前符号"]
    E --> F
    F --> B
    B --> Z(["遍历结束, 对栈内元素求和返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[227 Basic Calculator II.js](./227%20Basic%20Calculator%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/basic-calculator-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var calculate = function (s) {
  const stack = [];
  let num = 0, op = '+';
  for (let i = 0; i <= s.length; i++) {
    const ch = s[i];
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + Number(ch);
      continue;
    }
    if (ch === ' ') continue;
    if (op === '+') stack.push(num);
    else if (op === '-') stack.push(-num);
    else if (op === '*') stack.push(stack.pop() * num);
    else stack.push(Math.trunc(stack.pop() / num));
    op = ch;
    num = 0;
  }
  return stack.reduce((a, b) => a + b, 0);
};
```

### Go

> 源码：[227 Basic Calculator II.go](./227%20Basic%20Calculator%20II.go)

```go
// @desc see:https://leetcode.com/problems/basic-calculator-ii/description/

func calculate(s string) int {
	sign := '+'
	stk := []int{}
	v := 0
	for i, c := range s {
		digit := '0' <= c && c <= '9'
		if digit {
			v = v*10 + int(c-'0')
		}
		if i == len(s)-1 || !digit && c != ' ' {
			switch sign {
			case '+':
				stk = append(stk, v)
			case '-':
				stk = append(stk, -v)
			case '*':
				stk[len(stk)-1] *= v
			case '/':
				stk[len(stk)-1] /= v
			}
			sign = c
			v = 0
		}
	}
	ans := 0
	for _, v := range stk {
		ans += v
	}
	return ans
}
```

### Rust

> 源码：[227 Basic Calculator II.rs](./227%20Basic%20Calculator%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/basic-calculator-ii/description/

use std::iter::Peekable;
use std::mem;

impl Solution {
    fn whitespaces(iter: &mut Peekable<impl Iterator<Item = u8>>) {
        while iter.peek().copied() == Some(b' ') {
            iter.next();
        }
    }

    fn op(iter: &mut Peekable<impl Iterator<Item = u8>>) -> Option<u8> {
        Self::whitespaces(iter);

        iter.next()
    }

    fn number(iter: &mut Peekable<impl Iterator<Item = u8>>) -> i32 {
        Self::whitespaces(iter);

        let mut num = i32::from(iter.next().unwrap() - b'0');

        while let Some(&c @ b'0'..=b'9') = iter.peek() {
            num *= 10;
            num += i32::from(c - b'0');

            iter.next();
        }

        num
    }

    pub fn calculate(s: String) -> i32 {
        let mut iter = s.bytes().peekable();
        let mut first = Self::number(&mut iter);

        let (mut op, mut second) = loop {
            match Self::op(&mut iter) {
                Some(op @ (b'+' | b'-')) => break (op, Self::number(&mut iter)),
                Some(b'*') => first *= Self::number(&mut iter),
                Some(b'/') => first /= Self::number(&mut iter),
                _ => return first,
            }
        };

        loop {
            match Self::op(&mut iter) {
                Some(op_2 @ (b'+' | b'-')) => {
                    if mem::replace(&mut op, op_2) == b'+' {
                        first += mem::replace(&mut second, Self::number(&mut iter));
                    } else {
                        first -= mem::replace(&mut second, Self::number(&mut iter));
                    }
                }
                Some(b'*') => second *= Self::number(&mut iter),
                Some(b'/') => second /= Self::number(&mut iter),
                _ => break,
            }
        }

        if op == b'+' { first + second } else { first - second }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #227](https://leetcode.cn/problems/basic-calculator-ii/description/) · [LeetCode #227](https://leetcode.com/problems/basic-calculator-ii/description/)。
