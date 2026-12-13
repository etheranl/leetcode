# [439. 三元表达式解析器 (Ternary Expression Parser) 🔒](https://leetcode.cn/problems/ternary-expression-parser/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/ternary-expression-parser/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ternary-expression-parser/description/) | 源码：[JavaScript](./439%20Ternary%20Expression%20Parser.js) · [Go](./439%20Ternary%20Expression%20Parser.go) · [Rust](./439%20Ternary%20Expression%20Parser.rs)

## 题目描述

<p>给定一个表示任意嵌套三元表达式的字符串&nbsp;<code>expression</code>&nbsp;，求值并返回其结果。</p>

<p>你可以总是假设给定的表达式是有效的，并且只包含数字，&nbsp;<code>'?'</code>&nbsp;，&nbsp;&nbsp;<code>':'</code>&nbsp;，&nbsp;&nbsp;<code>'T'</code>&nbsp;和 <code>'F'</code> ，其中 <code>'T'</code> 为真， <code>'F'</code> 为假。表达式中的所有数字都是 <strong>一位</strong> 数(即在 <strong>[0,9] </strong>范围内)。</p>

<p>条件表达式从右到左分组(大多数语言中都是这样)，表达式的结果总是为数字，<code>'T'</code> 或 <code>'F'</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> expression = "T?2:3"
<strong>输出：</strong> "2"
<strong>解释：</strong> 如果条件为真，结果为 2；否则，结果为 3。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong> expression = "F?1:T?4:5"
<strong>输出：</strong> "4"
<strong>解释：</strong> 条件表达式自右向左结合。使用括号的话，相当于：
 "(F ? 1 : (T ? 4 : 5))" --&gt; "(F ? 1 : 4)" --&gt; "4"
or "(F ? 1 : (T ? 4 : 5))" --&gt; "(T ? 4 : 5)" --&gt; "4"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong> expression = "T?T?F:5:3"
<strong>输出：</strong> "F"
<strong>解释：</strong> 条件表达式自右向左结合。使用括号的话，相当于：
"(T ? (T ? F : 5) : 3)" --&gt; "(T ? F : 3)" --&gt; "F"
"(T ? (T ? F : 5) : 3)" --&gt; "(T ? F : 5)" --&gt; "F"</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>5 &lt;= expression.length &lt;= 10<sup>4</sup></code></li>
	<li><code>expression</code>&nbsp;由数字,&nbsp;<code>'T'</code>,&nbsp;<code>'F'</code>,&nbsp;<code>'?'</code>&nbsp;和&nbsp;<code>':'</code>&nbsp;组成</li>
	<li><strong>保证&nbsp;</strong>了表达式是一个有效的三元表达式，并且每个数字都是 <strong>一位数</strong>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 三元式右结合： $T?T?1:2:3$ 应先算内层。从左扫描需要预读整段真假分支，括号匹配式的递归较重。
>
> 从右向左：普通字符入栈，跳过冒号；遇到问号则下一字符是条件，按 $T/F$ 保留栈顶两个结果中的一个。
>
> 右到左使内层先求值，栈顶始终是已经化简的叶子，最后只剩一个字符。

我们从右到左遍历字符串 `expression`，对于当前遍历到的字符 $c$：

- 如果 $c$ 是字符 `':'`，则跳过；
- 如果 $c$ 是字符 `'?'`，那么意味着下一个即将遍历到的字符是条件表达式的条件，我们用一个布尔变量 `cond` 标记；
- 如果 $c$ 的上一个遍历到的字符是 `'?'`，也即布尔变量 `cond` 为 `true`，那么我们判断当前字符 $c$ 是否为字符 `'T'`，如果是，那么我们要保留栈顶第一个元素，弹出栈顶第二个元素；否则，我们要保留栈顶第二个元素，弹出栈顶第一个元素。最后，将 `cond` 置为 `false`；
- 否则，我们将当前字符 $c$ 入栈。

最后，栈中只剩下一个元素，即为表达式的结果。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{expression}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A ternary expression is right-associative: $T?T?1:2:3$ evaluates the inner choice first. A left-to-right scan must read both branches ahead; a recursive descent is heavier than needed.
>
> Walk right to left: push ordinary characters, skip colons, and when a question mark appears the next character is the condition—keep one of the two stacked results according to $T/F$.
>
> Right-to-left evaluates inner expressions first, so the stack always holds already-reduced leaves and finishes with one character.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三元表达式字符串 expression"]) --> A["初始化字符栈 stack 并从右向左遍历"]
    A --> B{"当前字符是冒号 ':'?"}
    B -->|"是"| A
    B -->|"否"| C{"当前字符是问号 '?'?"}
    C -->|"否"| D["将字符压入 stack 后继续左移"]
    C -->|"是"| E["读取左侧条件字符并弹出栈顶两个分支值"]
    E --> F["按条件为 T 或 F 将保留分支重新压栈并跳过条件位"]
    D --> A
    F --> A
    A -->|"遍历结束"| Z(["返回栈顶唯一结果字符"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[439 Ternary Expression Parser.js](./439%20Ternary%20Expression%20Parser.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ternary-expression-parser/description/
 */

/**
 * @param {string} expression
 * @return {string}
 */
var parseTernary = function(expression) {
  const stack = [];

  for (let i = expression.length - 1; i >= 0; i--) {
    const char = expression[i];
    if (char !== ':' && char !== '?') {
      stack.push(char);
    } else if (char === '?') {
      const condition = expression[i - 1];
      const trueValue = stack.pop();
      const falseValue = stack.pop();
      stack.push(condition === 'T' ? trueValue : falseValue);
      i--;
    }
  }

  return stack[0];
};
```

### Go

> 源码：[439 Ternary Expression Parser.go](./439%20Ternary%20Expression%20Parser.go)

```go
// @desc see:https://leetcode.com/problems/ternary-expression-parser/description/

func parseTernary(expression string) string {
	stk := []byte{}
	cond := false
	for i := len(expression) - 1; i >= 0; i-- {
		c := expression[i]
		if c == ':' {
			continue
		}
		if c == '?' {
			cond = true
		} else {
			if cond {
				if c == 'T' {
					x := stk[len(stk)-1]
					stk = stk[:len(stk)-2]
					stk = append(stk, x)
				} else {
					stk = stk[:len(stk)-1]
				}
				cond = false
			} else {
				stk = append(stk, c)
			}
		}
	}
	return string(stk[0])
}
```

### Rust

> 源码：[439 Ternary Expression Parser.rs](./439%20Ternary%20Expression%20Parser.rs)

```rust
// @desc see:https://leetcode.com/problems/ternary-expression-parser/description/

impl Solution {
    pub fn parse_ternary(expression: String) -> String {
        let expression: Vec<char> = expression.chars().collect();
        Self::parse(&expression).iter().copied().collect()
    }

    fn parse(expression: &[char]) -> &[char] {
        let n = expression.len();
        if n == 1 {
            expression
        } else {
            let mut count = 1;
            for i in 2..n {
                if expression[i] == '?' {
                    count += 1;
                    continue;
                }
                if expression[i] == ':' {
                    count -= 1;
                    if count == 0 {
                        return if expression[0] == 'T' {
                            Self::parse(&expression[2..i])
                        } else {
                            Self::parse(&expression[i + 1..])
                        };
                    }
                }
            }
            &[]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #439](https://leetcode.cn/problems/ternary-expression-parser/description/) · [LeetCode #439](https://leetcode.com/problems/ternary-expression-parser/description/)。
