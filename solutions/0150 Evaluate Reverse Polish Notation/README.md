# [150. 逆波兰表达式求值 (Evaluate Reverse Polish Notation)](https://leetcode.cn/problems/evaluate-reverse-polish-notation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/evaluate-reverse-polish-notation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/evaluate-reverse-polish-notation/description/) | 源码：[JavaScript](./150%20Evaluate%20Reverse%20Polish%20Notation.js) · [Go](./150%20Evaluate%20Reverse%20Polish%20Notation.go) · [Rust](./150%20Evaluate%20Reverse%20Polish%20Notation.rs)

## 题目描述

<p>给你一个字符串数组 <code>tokens</code> ，表示一个根据&nbsp;<a href="https://baike.baidu.com/item/%E9%80%86%E6%B3%A2%E5%85%B0%E5%BC%8F/128437" target="_blank">逆波兰表示法</a> 表示的算术表达式。</p>

<p>请你计算该表达式。返回一个表示表达式值的整数。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>有效的算符为 <code>'+'</code>、<code>'-'</code>、<code>'*'</code> 和 <code>'/'</code> 。</li>
	<li>每个操作数（运算对象）都可以是一个整数或者另一个表达式。</li>
	<li>两个整数之间的除法总是 <strong>向零截断</strong> 。</li>
	<li>表达式中不含除零运算。</li>
	<li>输入是一个根据逆波兰表示法表示的算术表达式。</li>
	<li>答案及所有中间计算结果可以用 <strong>32 位</strong> 整数表示。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>tokens = ["2","1","+","3","*"]
<strong>输出：</strong>9
<strong>解释：</strong>该算式转化为常见的中缀算术表达式为：((2 + 1) * 3) = 9
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>tokens = ["4","13","5","/","+"]
<strong>输出：</strong>6
<strong>解释：</strong>该算式转化为常见的中缀算术表达式为：(4 + (13 / 5)) = 6
</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre>
<strong>输入：</strong>tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
<strong>输出：</strong>22
<strong>解释：</strong>该算式转化为常见的中缀算术表达式为：
  ((10 * (6 / ((9 + 3) * -11))) + 17) + 5
= ((10 * (6 / (12 * -11))) + 17) + 5
= ((10 * (6 / -132)) + 17) + 5
= ((10 * 0) + 17) + 5
= (0 + 17) + 5
= 17 + 5
= 22</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tokens.length &lt;= 10<sup>4</sup></code></li>
	<li><code>tokens[i]</code>&nbsp;是一个算符（<code>"+"</code>、<code>"-"</code>、<code>"*"</code> 或 <code>"/"</code>），或是在范围 <code>[-200, 200]</code> 内的一个整数</li>
</ul>

<p>&nbsp;</p>

<p><strong>逆波兰表达式：</strong></p>

<p>逆波兰表达式是一种后缀表达式，所谓后缀就是指算符写在后面。</p>

<ul>
	<li>平常使用的算式则是一种中缀表达式，如 <code>( 1 + 2 ) * ( 3 + 4 )</code> 。</li>
	<li>该算式的逆波兰表达式写法为 <code>( ( 1 2 + ) ( 3 4 + ) * )</code> 。</li>
</ul>

<p>逆波兰表达式主要有以下两个优点：</p>

<ul>
	<li>去掉括号后表达式无歧义，上式即便写成 <code>1 2 + 3 4 + * </code>也可以依据次序计算出正确结果。</li>
	<li>适合用栈操作运算：遇到数字则入栈；遇到算符则取出栈顶两个数字进行计算，并将结果压入栈中</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 逆波兰式把运算符写在操作数后面，求值顺序已经确定，不必处理括号与优先级。 $n\le 10^4$。遇到数字入栈，遇到运算符弹出两个操作数计算再压回，栈中始终是尚未消费的中间结果，最后只剩答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reverse Polish notation puts the operator after its operands, so evaluation order is already fixed and we need no parentheses or precedence. $n\le 10^4$. Push numbers; on an operator pop two values, compute, and push back. The stack holds pending intermediates; one value remains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入逆波兰序列 tokens"]) --> A["初始化操作数栈 stack, 遍历 token"]
    A --> B{"token 是否为四则运算符?"}
    B -->|"否"| C["转为整数压入 stack"]
    B -->|"是"| D["弹出栈顶 b 与次顶 a 计算 a op b"]
    D --> E["将运算结果重新压入 stack"]
    C --> F{"是否遍历完 tokens?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回栈顶唯一结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[150 Evaluate Reverse Polish Notation.js](./150%20Evaluate%20Reverse%20Polish%20Notation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/evaluate-reverse-polish-notation/description/
 */

/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function (tokens) {
  const stack = [];
  for (const token of tokens) {
    if (token === '+' || token === '-' || token === '*' || token === '/') {
      const b = stack.pop(), a = stack.pop();
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    } else stack.push(Number(token));
  }
  return stack[0];
};
```

### Go

> 源码：[150 Evaluate Reverse Polish Notation.go](./150%20Evaluate%20Reverse%20Polish%20Notation.go)

```go
// @desc see:https://leetcode.com/problems/evaluate-reverse-polish-notation/description/

import "strconv"

func evalRPN(tokens []string) int {
	stack := make([]int, 0, len(tokens))
	for _, token := range tokens {
		switch token {
		case "+", "-", "*", "/":
			b := stack[len(stack)-1]
			a := stack[len(stack)-2]
			stack = stack[:len(stack)-2]
			switch token {
			case "+":
				stack = append(stack, a+b)
			case "-":
				stack = append(stack, a-b)
			case "*":
				stack = append(stack, a*b)
			case "/":
				stack = append(stack, a/b)
			}
		default:
			v, _ := strconv.Atoi(token)
			stack = append(stack, v)
		}
	}
	return stack[0]
}
```

### Rust

> 源码：[150 Evaluate Reverse Polish Notation.rs](./150%20Evaluate%20Reverse%20Polish%20Notation.rs)

```rust
// @desc see:https://leetcode.com/problems/evaluate-reverse-polish-notation/description/

impl Solution {
    pub fn eval_rpn(tokens: Vec<String>) -> i32 {
        let mut stack = vec![];
        for token in tokens {
            match token.parse() {
                Ok(num) => stack.push(num),
                Err(_) => {
                    let a = stack.pop().unwrap();
                    let b = stack.pop().unwrap();
                    stack.push(match token.as_str() {
                        "+" => b + a,
                        "-" => b - a,
                        "*" => b * a,
                        "/" => b / a,
                        _ => 0,
                    });
                }
            }
        }
        stack[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #150](https://leetcode.cn/problems/evaluate-reverse-polish-notation/description/) · [LeetCode #150](https://leetcode.com/problems/evaluate-reverse-polish-notation/description/)。
