# [224. 基本计算器 (Basic Calculator)](https://leetcode.cn/problems/basic-calculator/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/basic-calculator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/basic-calculator/description/) | 源码：[JavaScript](./224%20Basic%20Calculator.js) · [Go](./224%20Basic%20Calculator.go) · [Rust](./224%20Basic%20Calculator.rs)

## 题目描述

<p>给你一个字符串表达式 <code>s</code> ，请你实现一个基本计算器来计算并返回它的值。</p>

<p>注意:不允许使用任何将字符串作为数学表达式计算的内置函数，比如 <code>eval()</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1 + 1"
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = " 2-1 + 2 "
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "(1+(4+5+2)-3)+(6+8)"
<strong>输出：</strong>23
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3&nbsp;* 10<sup>5</sup></code></li>
	<li><code>s</code> 由数字、<code>'+'</code>、<code>'-'</code>、<code>'('</code>、<code>')'</code>、和 <code>' '</code> 组成</li>
	<li><code>s</code> 表示一个有效的表达式</li>
	<li><code>'+'</code>&nbsp;不能用作一元运算(例如， <code>"+1"</code>&nbsp;和 <code>"+(2 + 3)"</code>&nbsp;无效)</li>
	<li><code>'-'</code>&nbsp;可以用作一元运算(即 <code>"-1"</code>&nbsp;和 <code>"-(2 + 3)"</code>&nbsp;是有效的)</li>
	<li>输入中不存在两个连续的操作符</li>
	<li>每个数字和运行的计算将适合于一个有符号的 32位 整数</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 表达式含括号与正负号，不能从左到右直接累加。括号内是一段独立求和，需要在进入时保存外层结果与符号。
>
> 用栈在遇到 $($ 时压入当前 $\textit{ans}$ 与 $\textit{sign}$，括号内重新累计；遇到 $)$ 再弹出，把内层结果乘上外层符号后加回。数字按当前符号并入 $\textit{ans}$。

我们用一个栈 $\textit{stk}$ 来保存当前的计算结果和操作符，用一个变量 $\textit{sign}$ 保存当前的符号，变量 $\textit{ans}$ 保存最终的计算结果。

接下来，我们遍历字符串 $s$ 的每一个字符：

- 如果当前字符是数字，那么我们用一个循环将后面的连续数字都读进来，然后用当前的符号将其加或者减到 $\textit{ans}$ 中。
- 如果当前字符是 `'+'`，我们修改变量 $\textit{sign}$ 为正号。
- 如果当前字符是 `'-'`，我们修改变量 $\textit{sign}$ 为负号。
- 如果当前字符是 `'('`，我们把当前的 $\textit{ans}$ 和 $\textit{sign}$ 入栈，并分别置空置 1，重新开始计算新的 $\textit{ans}$ 和 $\textit{sign}$。
- 如果当前字符是 `')'`，我们弹出栈顶的两个元素，一个是操作符，一个是括号前计算好的数字，我们将当前的数字乘上操作符，再加上之前的数字，作为新的 $\textit{ans}$。

遍历完字符串 $s$ 之后，我们返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Plus, minus, and parentheses prevent a single left-to-right sum. A parenthesized fragment is its own accumulation, so the outer total and sign must be saved on entry.
>
> A stack stores $\textit{ans}$ and $\textit{sign}$ at $($ and resets them; at $)$ we pop and add the inner result times the outer sign. Digits join $\textit{ans}$ with the current sign.

We use a stack $\textit{stk}$ to save the current calculation result and operator, a variable $\textit{sign}$ to save the current sign, and a variable $\textit{ans}$ to save the final calculation result.

Next, we traverse each character of the string $s$:

- If the current character is a number, we use a loop to read the following consecutive numbers, and then add or subtract it to $\textit{ans}$ according to the current sign.
- If the current character is `'+'`, we change the variable $\textit{sign}$ to positive.
- If the current character is `'-'`, we change the variable $\textit{sign}$ to negative.
- If the current character is `'('`, we push the current $\textit{ans}$ and $\textit{sign}$ into the stack, and reset them to empty and 1, and start to calculate the new $\textit{ans}$ and $\textit{sign}$.
- If the current character is `')'`, we pop the top two elements of the stack, one is the operator, and the other is the number calculated before the bracket. We multiply the current number by the operator, and add the previous number to get the new $\textit{ans}$.

After traversing the string $s$, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表达式字符串 s"]) --> A["初始化栈 stack, ans = 0, sign = 1, num = 0"]
    A --> B{"扫描字符, 判断当前类别?"}
    B -->|"数字"| C["累计多位数 num = num × 10 + d"]
    B -->|"加减号"| D["结算 ans += sign × num, 重置 num 并改 sign"]
    B -->|"左括号"| E["将外层 ans 与 sign 压栈并重置为 0 与 1"]
    B -->|"右括号"| F["结算内层和并弹出外层 sign 与 ans 合并"]
    C --> B
    D --> B
    E --> B
    F --> B
    B -->|"扫描结束"| Z(["结算末尾 num 并返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[224 Basic Calculator.js](./224%20Basic%20Calculator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/basic-calculator/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var calculate = function (s) {
  const stack = [];
  let result = 0, sign = 1, num = 0;
  for (const ch of s) {
    if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);
    else if (ch === '+' || ch === '-') {
      result += sign * num;
      num = 0;
      sign = ch === '+' ? 1 : -1;
    } else if (ch === '(') {
      stack.push(result, sign);
      result = 0;
      sign = 1;
    } else if (ch === ')') {
      result += sign * num;
      num = 0;
      result = stack.pop() * result + stack.pop();
    }
  }
  return result + sign * num;
};
```

### Go

> 源码：[224 Basic Calculator.go](./224%20Basic%20Calculator.go)

```go
// @desc see:https://leetcode.com/problems/basic-calculator/description/

func calculate(s string) (ans int) {
	stk := []int{}
	sign := 1
	n := len(s)
	for i := 0; i < n; i++ {
		switch s[i] {
		case ' ':
		case '+':
			sign = 1
		case '-':
			sign = -1
		case '(':
			stk = append(stk, ans)
			stk = append(stk, sign)
			ans, sign = 0, 1
		case ')':
			ans *= stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			ans += stk[len(stk)-1]
			stk = stk[:len(stk)-1]
		default:
			x := 0
			j := i
			for ; j < n && '0' <= s[j] && s[j] <= '9'; j++ {
				x = x*10 + int(s[j]-'0')
			}
			ans += sign * x
			i = j - 1
		}
	}
	return
}
```

### Rust

> 源码：[224 Basic Calculator.rs](./224%20Basic%20Calculator.rs)

```rust
// @desc see:https://leetcode.com/problems/basic-calculator/description/

use std::iter::Peekable;

impl Solution {
    fn whitespaces(iter: &mut Peekable<impl Iterator<Item = u8>>) {
        while iter.peek().copied() == Some(b' ') {
            iter.next();
        }
    }

    fn term(iter: &mut Peekable<impl Iterator<Item = u8>>) -> i32 {
        Self::whitespaces(iter);

        match iter.next().unwrap() {
            b'(' => {
                let result = Self::expression(iter);

                Self::whitespaces(iter);

                iter.next();

                result
            }
            b'+' => Self::term(iter),
            b'-' => -Self::term(iter),
            c => {
                let mut num = i32::from(c - b'0');

                while let Some(&c @ b'0'..=b'9') = iter.peek() {
                    num *= 10;
                    num += i32::from(c - b'0');

                    iter.next();
                }

                num
            }
        }
    }

    fn expression(iter: &mut Peekable<impl Iterator<Item = u8>>) -> i32 {
        let mut result = Self::term(iter);

        loop {
            Self::whitespaces(iter);

            match iter.peek() {
                Some(b'+') => {
                    iter.next();

                    result += Self::term(iter);
                }
                Some(b'-') => {
                    iter.next();

                    result -= Self::term(iter);
                }
                _ => break,
            }
        }

        result
    }

    pub fn calculate(s: String) -> i32 {
        Self::expression(&mut s.bytes().peekable())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #224](https://leetcode.cn/problems/basic-calculator/description/) · [LeetCode #224](https://leetcode.com/problems/basic-calculator/description/)。
