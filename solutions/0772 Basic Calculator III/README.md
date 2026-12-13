# [772. 基本计算器 III (Basic Calculator III) 🔒](https://leetcode.cn/problems/basic-calculator-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/basic-calculator-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/basic-calculator-iii/description/) | 源码：[JavaScript](./772%20Basic%20Calculator%20III.js) · [Go](./772%20Basic%20Calculator%20III.go) · [Rust](./772%20Basic%20Calculator%20III.rs)

## 题目描述

<p>实现一个基本的计算器来计算简单的表达式字符串。</p>

<p>表达式字符串只包含非负整数，算符 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> ，左括号 <code>(</code> 和右括号 <code>)</code> 。整数除法需要 <strong>向下截断</strong> 。</p>

<p>你可以假定给定的表达式总是有效的。所有的中间结果的范围均满足 <code>[-2<sup>31</sup>, 2<sup>31</sup> - 1]</code> 。</p>

<p><strong>注意：</strong>你不能使用任何将字符串作为表达式求值的内置函数，比如 <code>eval()</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1+1"
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "6-4/2"
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "2*(5+5*2)/3+(6/2+8)"
<strong>输出：</strong>21
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 由整数、<code>'+'</code>、<code>'-'</code>、<code>'*'</code>、<code>'/'</code>、<code>'('</code> 和 <code>')'</code> 组成</li>
	<li><code>s</code> 是一个 <strong>有效的</strong> 表达式</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 表达式含加减乘除与括号，长度 $10^4$，需要按优先级求值。乘除应立即与栈顶结合，加减只把带符号的数入栈，最后求和。
>
> 括号相当于子表达式：遇到 `(` 递归算完到 `)`，返回值当作当前数字。队列顺序消费字符，避免反复切片。
>
> $\textit{sign}$ 记下上一个运算符，在运算符或结束时把 $\textit{num}$ 按该运算压栈。整数除法向零取整。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Evaluate $+,-,*,/$ and parentheses. $n\le 10^4$. Multiplication and division bind immediately to the stack top; addition pushes a signed term and we sum at the end.
>
> A `(` starts a recursive evaluation until `)`; the result is the current number. A deque consumes the string once.
>
> $\textit{sign}$ is the previous operator; at each new operator we apply it to $\textit{num}$. Division truncates toward zero.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入算式字符串 s"]) --> A["维护栈 stk 与前序运算符 sign"]
    A --> B["读取连续数字，遇左括号则递归求子式到右括号"]
    B --> C{"前序符号为乘或除?"}
    C -->|"是"| D["与栈顶元素立即运算并更新栈顶"]
    C -->|"否"| E["按正负号将数值压入栈 stk"]
    D --> F{"到达右括号或算式结尾?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["累加栈内元素并返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[772 Basic Calculator III.js](./772%20Basic%20Calculator%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/basic-calculator-iii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var calculate = function(s) {
  let index = 0;
  return parseExpression();

  function parseExpression() {
    let result = parseTerm();

    while (index < s.length && (s[index] === '+' || s[index] === '-')) {
      const operator = s[index++];
      const term = parseTerm();
      result = operator === '+' ? result + term : result - term;
    }

    return result;
  }

  function parseTerm() {
    let result = parseFactor();

    while (index < s.length && (s[index] === '*' || s[index] === '/')) {
      const operator = s[index++];
      const factor = parseFactor();
      if (operator === '*') {
        result *= factor;
      } else {
        result = Math.trunc(result / factor);
      }
    }

    return result;
  }

  function parseFactor() {
    skipSpaces();

    if (s[index] === '(') {
      index++;
      const result = parseExpression();
      index++;
      return result;
    }

    let result = 0;
    while (index < s.length && s[index] >= '0' && s[index] <= '9') {
      result = result * 10 + parseInt(s[index++]);
    }

    return result;
  }

  function skipSpaces() {
    while (index < s.length && s[index] === ' ') {
      index++;
    }
  }
};
```

### Go

> 源码：[772 Basic Calculator III.go](./772%20Basic%20Calculator%20III.go)

```go
// @desc see:https://leetcode.com/problems/basic-calculator-iii/description/

func calculate(s string) int {
	q := []byte(s)
	var dfs func() int
	dfs = func() int {
		num, sign := 0, byte('+')
		var stk []int
		for len(q) > 0 {
			c := q[0]
			q = q[1:]
			if c >= '0' && c <= '9' {
				num = num*10 + int(c-'0')
			}
			if c == '(' {
				num = dfs()
			}
			if c == '+' || c == '-' || c == '*' || c == '/' || c == ')' || len(q) == 0 {
				switch sign {
				case '+':
					stk = append(stk, num)
				case '-':
					stk = append(stk, -num)
				case '*':
					stk[len(stk)-1] *= num
				default:
					stk[len(stk)-1] /= num
				}
				num, sign = 0, c
			}
			if c == ')' {
				break
			}
		}
		ans := 0
		for _, x := range stk {
			ans += x
		}
		return ans
	}
	return dfs()
}
```

### Rust

> 源码：[772 Basic Calculator III.rs](./772%20Basic%20Calculator%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/basic-calculator-iii/description/

use std::iter::Peekable;
use std::slice::Iter;

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
enum Tok {
    Num(i32),
    Op(char),
}
use Tok::*;

impl Tok {
    fn eval(self, lhs: i32, rhs: i32) -> Option<i32> {
        match self {
            Op('+') => Some(lhs + rhs),
            Op('-') => Some(lhs - rhs),
            Op('*') => Some(lhs * rhs),
            Op('/') => {
                if rhs != 0 {
                    Some(lhs / rhs)
                } else {
                    None
                }
            }
            _ => None,
        }
    }
}

impl Solution {
    pub fn calculate(s: String) -> i32 {
        let tokens = Self::tokens(&s);
        let mut it = tokens.iter().peekable();
        if let Some(val) = Self::parse_expr(&mut it) {
            val
        } else {
            0
        }
    }

    fn parse_expr(it: &mut Peekable<Iter<Tok>>) -> Option<i32> {
        let mut lhs = Self::parse_factor(it)?;
        while let Some(&tok) = it.peek() {
            if let Op('+') | Op('-') = tok {
                let op = *it.next().unwrap();
                let rhs = Self::parse_factor(it)?;
                lhs = op.eval(lhs, rhs)?;
            } else {
                break;
            }
        }
        Some(lhs)
    }

    fn parse_factor(it: &mut Peekable<Iter<Tok>>) -> Option<i32> {
        let mut lhs = Self::parse_terminal(it)?;
        while let Some(&tok) = it.peek() {
            if let Op('*') | Op('/') = tok {
                let op = *it.next().unwrap();
                let rhs = Self::parse_terminal(it)?;
                lhs = op.eval(lhs, rhs)?;
            } else {
                break;
            }
        }
        Some(lhs)
    }

    fn parse_terminal(it: &mut Peekable<Iter<Tok>>) -> Option<i32> {
        if let Some(Op('(')) = it.peek() {
            it.next();
            let expr = Self::parse_expr(it);
            it.next();
            expr
        } else {
            Self::parse_num(it)
        }
    }

    fn parse_num(it: &mut Peekable<Iter<Tok>>) -> Option<i32> {
        match it.next() {
            Some(Tok::Num(x)) => Some(*x),
            _ => None,
        }
    }

    fn tokens(s: &str) -> Vec<Tok> {
        let mut v: Vec<Tok> = vec![];
        let mut it = s.chars().peekable();
        while let Some(c) = it.next() {
            match c {
                '0'..='9' => {
                    let mut x: i32 = (c as u8 - b'0') as i32;
                    while let Some(c) = it.peek() {
                        if c.is_numeric() {
                            x *= 10;
                            x += (it.next().unwrap() as u8 - b'0') as i32;
                        } else {
                            break;
                        }
                    }
                    v.push(Tok::Num(x));
                }
                '+' | '-' | '*' | '/' | '(' | ')' => {
                    v.push(Tok::Op(c));
                }
                _ => {}
            }
        }
        v
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #772](https://leetcode.cn/problems/basic-calculator-iii/description/) · [LeetCode #772](https://leetcode.com/problems/basic-calculator-iii/description/)。
