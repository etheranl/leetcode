# [1106. 解析布尔表达式 (Parsing A Boolean Expression)](https://leetcode.cn/problems/parsing-a-boolean-expression/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/parsing-a-boolean-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/parsing-a-boolean-expression/description/) | 源码：[JavaScript](./1106%20Parsing%20A%20Boolean%20Expression.js) · [Go](./1106%20Parsing%20A%20Boolean%20Expression.go) · [Rust](./1106%20Parsing%20A%20Boolean%20Expression.rs)

## 题目描述

<p><strong>布尔表达式</strong> 是计算结果不是 <code>true</code> 就是 <code>false</code> 的表达式。有效的表达式需遵循以下约定：</p>

<ul>
	<li><code>'t'</code>，运算结果为 <code>true</code></li>
	<li><code>'f'</code>，运算结果为 <code>false</code></li>
	<li><code>'!(subExpr)'</code>，运算过程为对内部表达式 <code>subExpr</code> 进行 <strong>逻辑非</strong>（NOT）运算</li>
	<li><code>'&amp;(subExpr<sub>1</sub>, subExpr<sub>2</sub>, ..., subExpr<sub>n</sub>)'</code>，运算过程为对 2 个或以上内部表达式 <code>subExpr<sub>1</sub>, subExpr<sub>2</sub>, ..., subExpr<sub>n</sub></code> 进行 <strong>逻辑与</strong>（AND）运算</li>
	<li><code>'|(subExpr<sub>1</sub>, subExpr<sub>2</sub>, ..., subExpr<sub>n</sub>)'</code>，运算过程为对 2 个或以上内部表达式 <code>subExpr<sub>1</sub>, subExpr<sub>2</sub>, ..., subExpr<sub>n</sub></code> 进行 <strong>逻辑或</strong>（OR）运算</li>
</ul>

<p>给你一个以字符串形式表述的&nbsp;<a href="https://baike.baidu.com/item/%E5%B8%83%E5%B0%94%E8%A1%A8%E8%BE%BE%E5%BC%8F/1574380?fr=aladdin" target="_blank">布尔表达式</a> <code>expression</code>，返回该式的运算结果。</p>

<p>题目测试用例所给出的表达式均为有效的布尔表达式，遵循上述约定。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>expression = "&amp;(|(f))"
<strong>输出：</strong>false
<strong>解释：</strong>
首先，计算 |(f) --&gt; f ，表达式变为 "&amp;(f)" 。
接着，计算 &amp;(f) --&gt; f ，表达式变为 "f" 。
最后，返回 false 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>expression = "|(f,f,f,t)"
<strong>输出：</strong>true
<strong>解释：</strong>计算 (false OR false OR false OR true) ，结果为 true 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>expression = "!(&amp;(f,t))"
<strong>输出：</strong>true
<strong>解释：</strong>
首先，计算 &amp;(f,t) --&gt; (false AND true) --&gt; false --&gt; f ，表达式变为 "!(f)" 。
接着，计算 !(f) --&gt; NOT false --&gt; true ，返回 true 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>expression[i]</code> 为 <code>'('</code>、<code>')'</code>、<code>'&amp;'</code>、<code>'|'</code>、<code>'!'</code>、<code>'t'</code>、<code>'f'</code> 和 <code>','</code> 之一</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 表达式含嵌套的 `!`、`&`、`|`，递归下降需要处理括号配对与逗号。从左到右扫描时，把 `t`、`f` 与算子压栈，遇 `)` 则弹出到算子，并按弹出的真假个数归约出新的 `t` 或 `f` 再入栈，相当于按括号层次求值。
>
> 逗号只作分隔，不必入栈。扫完后栈中只剩一个字符，即为整个表达式的值。

对于这种表达式解析问题，我们可以使用栈来辅助解决。

从左到右遍历表达式 `expression`，对于遍历到的每个字符 $c$：

- 如果 $c$ 是 `"tf!&|"` 中的一个，我们直接将其入栈；
- 如果 $c$ 是右括号 `')'`，我们将栈中元素依次出栈，直到遇到操作符 `'!'` 或 `'&'` 或 `'|'`。过程中我们用变量 $t$ 和 $f$ 记录出栈字符中 `'t'` 和 `'f'` 的个数。最后根据出栈字符的个数和操作符计算得到新的字符 `'t'` 或 `'f'`，并将其入栈。

遍历完表达式 `expression` 后，栈中只剩下一个字符，如果是 `'t'`，返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是表达式 $\textit{expression}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> The expression nests `!`, `&`, and `|`; a recursive descent must match parentheses and commas. A left-to-right scan pushes `t`, `f`, and operators; on `)` it pops until the operator and reduces by the popped true/false counts, which evaluates one parenthesized layer.
>
> Commas are separators and need not be stacked. A single character remains, the value of the whole expression.

For this type of expression parsing problem, we can use a stack to assist.

We traverse the expression `expression` from left to right. For each character $c$ we encounter:

- If $c$ is one of `"tf!&|"`, we push it directly onto the stack;
- If $c$ is a right parenthesis `')'`, we pop elements from the stack until we encounter an operator `'!'`, `'&'`, or `'|'`. During this process, we use variables $t$ and $f$ to record the number of `'t'` and `'f'` characters popped from the stack. Finally, based on the number of characters popped and the operator, we calculate a new character `'t'` or `'f'` and push it onto the stack.

After traversing the expression `expression`, there is only one character left in the stack. If it is `'t'`, return `true`, otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the expression $\textit{expression}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入布尔表达式 expression"]) --> A["从左到右扫描字符 c"]
    A --> B{"c 的类型?"}
    B -->|"t, f 或算子"| C["将字符 c 压入栈中（忽略逗号与左括号）"]
    B -->|")"| D["不断出栈收集真假值直至弹出操作符 op"]
    D --> E["按 op（非、与、或）归约结果重新入栈"]
    C --> A
    E -->|"继续扫描"| A
    A -->|"扫描完毕"| Z(["弹出栈顶唯一布尔结果返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1106 Parsing A Boolean Expression.js](./1106%20Parsing%20A%20Boolean%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/parsing-a-boolean-expression/description/
 */

/**
 * @param {string} expression
 * @return {boolean}
 */
function parseBoolExpr(expression) {
    const expr = expression;
    const n = expr.length;
    let i = 0;
    const dfs = ()=>{
        let res = [];
        while(i < n){
            const c = expr[i++];
            if (c === ')') {
                break;
            }
            if (c === '!') {
                res.push(!dfs()[0]);
            } else if (c === '|') {
                res.push(dfs().some((v)=>v));
            } else if (c === '&') {
                res.push(dfs().every((v)=>v));
            } else if (c === 't') {
                res.push(true);
            } else if (c === 'f') {
                res.push(false);
            }
        }
        return res;
    };
    return dfs()[0];
}
```

### Go

> 源码：[1106 Parsing A Boolean Expression.go](./1106%20Parsing%20A%20Boolean%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/parsing-a-boolean-expression/description/

func parseBoolExpr(expression string) bool {
	stk := []rune{}
	for _, c := range expression {
		if c != '(' && c != ')' && c != ',' {
			stk = append(stk, c)
		} else if c == ')' {
			var t, f int
			for stk[len(stk)-1] == 't' || stk[len(stk)-1] == 'f' {
				if stk[len(stk)-1] == 't' {
					t++
				} else {
					f++
				}
				stk = stk[:len(stk)-1]
			}
			op := stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			c = 'f'
			if (op == '!' && f > 0) || (op == '&' && f == 0) || (op == '|' && t > 0) {
				c = 't'
			}
			stk = append(stk, c)
		}
	}
	return stk[0] == 't'
}
```

### Rust

> 源码：[1106 Parsing A Boolean Expression.rs](./1106%20Parsing%20A%20Boolean%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/parsing-a-boolean-expression/description/

impl Solution {
    fn dfs(i: &mut usize, expr: &[u8]) -> Vec<bool> {
        let n = expr.len();
        let mut res = Vec::new();
        while *i < n {
            let c = expr[*i];
            *i += 1;
            match c {
                b')' => {
                    break;
                }
                b't' => {
                    res.push(true);
                }
                b'f' => {
                    res.push(false);
                }
                b'!' => {
                    res.push(!Self::dfs(i, expr)[0]);
                }
                b'&' => {
                    res.push(Self::dfs(i, expr).iter().all(|v| *v));
                }
                b'|' => {
                    res.push(Self::dfs(i, expr).iter().any(|v| *v));
                }
                _ => {}
            }
        }
        res
    }

    pub fn parse_bool_expr(expression: String) -> bool {
        let expr = expression.as_bytes();
        let mut i = 0;
        Self::dfs(&mut i, expr)[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1106](https://leetcode.cn/problems/parsing-a-boolean-expression/description/) · [LeetCode #1106](https://leetcode.com/problems/parsing-a-boolean-expression/description/)。
