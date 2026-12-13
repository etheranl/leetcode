# [736. Lisp 语法解析 (Parse Lisp Expression)](https://leetcode.cn/problems/parse-lisp-expression/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/parse-lisp-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/parse-lisp-expression/description/) | 源码：[JavaScript](./736%20Parse%20Lisp%20Expression.js) · [Go](./736%20Parse%20Lisp%20Expression.go) · [Rust](./736%20Parse%20Lisp%20Expression.rs)

## 题目描述

<p>给你一个类似 Lisp 语句的字符串表达式 <code>expression</code>，求出其计算结果。</p>

<p>表达式语法如下所示:</p>

<ul>
	<li>表达式可以为整数，<strong>let</strong> 表达式，<strong>add</strong> 表达式，<strong>mult</strong> 表达式，或赋值的变量。表达式的结果总是一个整数。</li>
	<li>(整数可以是正整数、负整数、0)</li>
	<li><strong>let</strong> 表达式采用&nbsp;<code>"(let v<sub>1</sub> e<sub>1</sub> v<sub>2</sub> e<sub>2</sub> ... v<sub>n</sub> e<sub>n</sub> expr)"</code> 的形式，其中&nbsp;<code>let</code> 总是以字符串&nbsp;<code>"let"</code>来表示，接下来会跟随一对或多对交替的变量和表达式，也就是说，第一个变量&nbsp;<code>v<sub>1</sub></code>被分配为表达式&nbsp;<code>e<sub>1</sub></code>&nbsp;的值，第二个变量&nbsp;<code>v<sub>2</sub></code>&nbsp;被分配为表达式&nbsp;<code>e<sub>2</sub></code>&nbsp;的值，<strong>依次类推</strong>；最终 <code>let</code> 表达式的值为&nbsp;<code>expr</code>表达式的值。</li>
	<li><strong>add </strong>表达式表示为&nbsp;<code>"(add e<sub>1</sub> e<sub>2</sub>)"</code> ，其中&nbsp;<code>add</code> 总是以字符串&nbsp;<code>"add"</code> 来表示，该表达式总是包含两个表达式 <code>e<sub>1</sub></code>、<code>e<sub>2</sub></code> ，最终结果是&nbsp;<code>e<sub>1</sub></code> 表达式的值与&nbsp;<code>e<sub>2</sub></code>&nbsp;表达式的值之 <strong>和 </strong>。</li>
	<li><strong>mult</strong> 表达式表示为&nbsp;<code>"(mult e<sub>1</sub> e<sub>2</sub>)"</code>&nbsp;，其中&nbsp;<code>mult</code> 总是以字符串 <code>"mult"</code> 表示，该表达式总是包含两个表达式 <code>e<sub>1</sub></code>、<code>e<sub>2</sub></code>，最终结果是&nbsp;<code>e<sub>1</sub></code> 表达式的值与&nbsp;<code>e<sub>2</sub></code>&nbsp;表达式的值之<strong> 积 </strong>。</li>
	<li>在该题目中，变量名以小写字符开始，之后跟随 0 个或多个小写字符或数字。为了方便，<code>"add"</code> ，<code>"let"</code> ，<code>"mult"</code> 会被定义为 "关键字" ，不会用作变量名。</li>
	<li>最后，要说一下作用域的概念。计算变量名所对应的表达式时，在计算上下文中，首先检查最内层作用域（按括号计），然后按顺序依次检查外部作用域。测试用例中每一个表达式都是合法的。有关作用域的更多详细信息，请参阅示例。</li>
</ul>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>expression = "(let x 2 (mult x (let x 3 y 4 (add x y))))"
<strong>输出：</strong>14
<strong>解释：</strong>
计算表达式 (add x y), 在检查变量 x 值时，
在变量的上下文中由最内层作用域依次向外检查。
首先找到 x = 3, 所以此处的 x 值是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>expression = "(let x 3 x 2 x)"
<strong>输出：</strong>2
<strong>解释：</strong>let 语句中的赋值运算按顺序处理即可。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>expression = "(let x 1 y 2 x (add x y) (add x y))"
<strong>输出：</strong>5
<strong>解释：</strong>
第一个 (add x y) 计算结果是 3，并且将此值赋给了 x 。 
第二个 (add x y) 计算结果是 3 + 2 = 5 。
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 2000</code></li>
	<li><code>exprssion</code> 中不含前导和尾随空格</li>
	<li><code>expressoin</code> 中的不同部分（token）之间用单个空格进行分隔</li>
	<li>答案和所有中间计算结果都符合 <strong>32-bit</strong> 整数范围</li>
	<li>测试用例中的表达式均为合法的且最终结果为整数</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 表达式含整数、 $\textit{let}$、 $\textit{add}$、 $\textit{mult}$ 与嵌套作用域，长度 $2000$，需要按语法求值。把整串拆成令牌后再处理也可以，直接在原串上递进下标同样线性。
>
> $\textit{let}$ 会引入绑定且内层覆盖外层，求值结束后必须撤销，因此每个变量用栈保存历史值。 $\textit{add}$/$\textit{mult}$ 则是对两个子表达式求值后运算。
>
> 递归函数 $\textit{eval}$ 看当前记号：非括号则解析变量或整数；否则按 $\textit{let}$/$\textit{add}$/$\textit{mult}$ 分派，解析变量名与嵌套 $\textit{eval}$，在 $\textit{let}$ 的绑定表 $\textit{scope}$ 上入栈出栈。一次扫描完成。

时间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The language has integers, $\textit{let}$, $\textit{add}$, $\textit{mult}$, and nested scopes. Length $2000$. Tokenizing first works; so does advancing an index on the raw string.
>
> $\textit{let}$ binds names and inner scopes shadow outer ones, so each variable keeps a stack of values that must be popped after the form. $\textit{add}$/$\textit{mult}$ just evaluate two subexpressions.
>
> $\textit{eval}$ branches on the current token: a bare name or integer, or a parenthesized $\textit{let}$/$\textit{add}$/$\textit{mult}$. Bindings go through $\textit{scope}$ as push/pop. One scan evaluates the expression.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Lisp 表达式"]) --> A["递归求值 eval(expr, scope)"]
    A --> B{"表达式首记号类型?"}
    B -->|"数字或变量"| C(["解析整数或从作用域栈取最新值"])
    B -->|"add / mult"| D["递归求值两个子表达式并相加或相乘"]
    B -->|"let"| E["依次绑定变量压入内层作用域再求末尾表达式"]
    D --> Z(["回退作用域并返回结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[736 Parse Lisp Expression.js](./736%20Parse%20Lisp%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/parse-lisp-expression/description/
 */

/**
 * @param {string} expression
 * @return {number}
 */
var evaluate = function(expression) {
  return parse(expression, new Map());

  function parse(exp, scope) {
    if (!isNaN(exp)) return parseInt(exp);
    if (!exp.startsWith('(')) return scope.get(exp) || 0;

    const tokens = tokenize(exp.slice(1, -1));
    if (tokens[0] === 'add') return parse(tokens[1], scope) + parse(tokens[2], scope);
    if (tokens[0] === 'mult') return parse(tokens[1], scope) * parse(tokens[2], scope);

    const newScope = new Map(scope);
    for (let i = 1; i < tokens.length - 1; i += 2) {
      newScope.set(tokens[i], parse(tokens[i + 1], newScope));
    }
    return parse(tokens[tokens.length - 1], newScope);
  }

  function tokenize(exp) {
    const result = [];
    let current = '';
    let depth = 0;

    for (const char of exp) {
      if (char === ' ' && depth === 0) {
        result.push(current);
        current = '';
      } else {
        current += char;
        if (char === '(') depth++;
        if (char === ')') depth--;
      }
    }
    result.push(current);
    return result;
  }
};
```

### Go

> 源码：[736 Parse Lisp Expression.go](./736%20Parse%20Lisp%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/parse-lisp-expression/description/

func evaluate(expression string) int {
	i, n := 0, len(expression)
	scope := map[string][]int{}

	parseVar := func() string {
		j := i
		for ; i < n && expression[i] != ' ' && expression[i] != ')'; i++ {
		}
		return expression[j:i]
	}

	parseInt := func() int {
		sign, v := 1, 0
		if expression[i] == '-' {
			sign = -1
			i++
		}
		for ; i < n && expression[i] >= '0' && expression[i] <= '9'; i++ {
			v = (v * 10) + int(expression[i]-'0')
		}
		return sign * v
	}

	var eval func() int
	eval = func() int {
		if expression[i] != '(' {
			if unicode.IsLower(rune(expression[i])) {
				t := scope[parseVar()]
				return t[len(t)-1]
			}
			return parseInt()
		}
		i++
		ans := 0
		if expression[i] == 'l' {
			i += 4
			vars := []string{}
			for {
				v := parseVar()
				if expression[i] == ')' {
					t := scope[v]
					ans = t[len(t)-1]
					break
				}
				i++
				vars = append(vars, v)
				scope[v] = append(scope[v], eval())
				i++
				if !unicode.IsLower(rune(expression[i])) {
					ans = eval()
					break
				}
			}
			for _, v := range vars {
				scope[v] = scope[v][:len(scope[v])-1]
			}
		} else {
			add := expression[i] == 'a'
			if add {
				i += 4
			} else {
				i += 5
			}
			a := eval()
			i++
			b := eval()
			if add {
				ans = a + b
			} else {
				ans = a * b
			}
		}
		i++
		return ans
	}
	return eval()
}
```

### Rust

> 源码：[736 Parse Lisp Expression.rs](./736%20Parse%20Lisp%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/parse-lisp-expression/description/

use std::collections::HashMap;

impl Solution {
    fn symbol(input: &str) -> Option<(&str, &str)> {
        let end = input.find(['(', ')', ' ']).unwrap_or(input.len());

        if end == 0 { None } else { Some(input.split_at(end)) }
    }

    fn application<'a>(
        input: &'a str,
        context: &mut HashMap<&'a str, i32>,
        bindings_buffer: &mut Vec<(&'a str, Option<i32>)>,
    ) -> Option<(i32, &'a str)> {
        let input = input.strip_prefix('(')?;
        let (key, mut input) = Self::symbol(input).unwrap();

        if matches!(key, "add" | "mult") {
            let (lhs, input) = Self::expression(&input[1..], context, bindings_buffer).unwrap();
            let (rhs, input) = Self::expression(&input[1..], context, bindings_buffer).unwrap();

            Some((if key == "add" { lhs + rhs } else { lhs * rhs }, &input[1..]))
        } else {
            let buffer_base = bindings_buffer.len();

            let result = loop {
                let next_input = &input[1..];

                if let Some((symbol, next_input)) = Self::symbol(next_input) {
                    if let Some((value, next_input)) = Self::expression(&next_input[1..], context, bindings_buffer) {
                        bindings_buffer.push((symbol, context.insert(symbol, value)));
                        input = next_input;
                    } else {
                        input = next_input;

                        break symbol.parse().unwrap_or_else(|_| context[symbol]);
                    }
                } else {
                    let (value, next_input) = Self::application(next_input, context, bindings_buffer).unwrap();

                    input = next_input;

                    break value;
                }
            };

            for (key, value) in bindings_buffer.drain(buffer_base..) {
                if let Some(value) = value {
                    context.insert(key, value);
                } else {
                    context.remove(key);
                }
            }

            Some((result, &input[1..]))
        }
    }

    fn expression<'a>(
        input: &'a str,
        context: &mut HashMap<&'a str, i32>,
        bindings_buffer: &mut Vec<(&'a str, Option<i32>)>,
    ) -> Option<(i32, &'a str)> {
        if let Some((symbol, input)) = Self::symbol(input) {
            Some((symbol.parse().unwrap_or_else(|_| context[symbol]), input))
        } else {
            Self::application(input, context, bindings_buffer)
        }
    }

    pub fn evaluate(expression: String) -> i32 {
        Self::expression(&expression, &mut HashMap::new(), &mut Vec::new())
            .unwrap()
            .0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #736](https://leetcode.cn/problems/parse-lisp-expression/description/) · [LeetCode #736](https://leetcode.com/problems/parse-lisp-expression/description/)。
