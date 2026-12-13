# [1896. 反转表达式值的最少操作次数 (Minimum Cost to Change the Final Value of Expression)](https://leetcode.cn/problems/minimum-cost-to-change-the-final-value-of-expression/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-change-the-final-value-of-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/) | 源码：[JavaScript](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.js) · [Go](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.go) · [Rust](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.rs)

## 题目描述

<p>给你一个 <strong>有效的</strong> 布尔表达式，用字符串 <code>expression</code> 表示。这个字符串包含字符 <code>'1'</code>，<code>'0'</code>，<code>'&amp;'</code>（按位 <strong>与</strong> 运算），<code>'|'</code>（按位 <strong>或</strong> 运算），<code>'('</code> 和 <code>')'</code> 。</p>

<ul>
	<li>比方说，<code>"()1|1"</code> 和 <code>"(1)&amp;()"</code> <strong>不是有效</strong> 布尔表达式。而 <code>"1"</code>， <code>"(((1))|(0))"</code> 和 <code>"1|(0&amp;(1))"</code> 是 <strong>有效</strong> 布尔表达式。</li>
</ul>

<p>你的目标是将布尔表达式的 <strong>值</strong> <strong>反转 </strong>（也就是将 <code>0</code> 变为 <code>1</code> ，或者将 <code>1</code> 变为 <code>0</code>），请你返回达成目标需要的 <strong>最少操作</strong> 次数。</p>

<ul>
	<li>比方说，如果表达式 <code>expression = "1|1|(0&amp;0)&amp;1"</code> ，它的 <strong>值</strong> 为 <code>1|1|(0&amp;0)&amp;1 = 1|1|0&amp;1 = 1|0&amp;1 = 1&amp;1 = 1</code> 。我们想要执行操作将 <strong>新的</strong> 表达式的值变成 <code>0</code> 。</li>
</ul>

<p>可执行的 <strong>操作</strong> 如下：</p>

<ul>
	<li>将一个 <code>'1'</code> 变成一个 <code>'0'</code> 。</li>
	<li>将一个 <code>'0'</code> 变成一个 <code>'1'</code> 。</li>
	<li>将一个 <code>'&amp;'</code> 变成一个 <code>'|'</code> 。</li>
	<li>将一个 <code>'|'</code> 变成一个 <code>'&amp;'</code> 。</li>
</ul>

<p><strong>注意：</strong><code>'&amp;'</code> 的 <strong>运算优先级</strong> 与 <code>'|'</code> <strong>相同</strong> 。计算表达式时，括号优先级 <strong>最高</strong> ，然后按照 <strong>从左到右</strong> 的顺序运算。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>expression = "1&amp;(0|1)"
<b>输出：</b>1
<b>解释：</b>我们可以将 "1&amp;(0<strong>|</strong>1)" 变成 "1&amp;(0<strong>&amp;</strong>1)" ，执行的操作为将一个 '|' 变成一个 '&amp;' ，执行了 1 次操作。
新表达式的值为 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>expression = "(0&amp;0)&amp;(0&amp;0&amp;0)"
<b>输出：</b>3
<b>解释：</b>我们可以将 "(0<strong>&amp;0</strong>)<strong>&amp;</strong>(0&amp;0&amp;0)" 变成 "(0<strong>|1</strong>)<strong>|</strong>(0&amp;0&amp;0)" ，执行了 3 次操作。
新表达式的值为 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>expression = "(0|(1|0&amp;1))"
<b>输出：</b>1
<b>解释：</b>我们可以将 "(0|(<strong>1</strong>|0&amp;1))" 变成 "(0|(<strong>0</strong>|0&amp;1))" ，执行了 1 次操作。
新表达式的值为 0 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 10<sup>5</sup></code></li>
	<li><code>expression</code> 只包含 <code>'1'</code>，<code>'0'</code>，<code>'&amp;'</code>，<code>'|'</code>，<code>'('</code> 和 <code>')'</code></li>
	<li>所有括号都有与之匹配的对应括号。</li>
	<li>不会有空的括号（也就是说 <code>"()"</code> 不是 <code>expression</code> 的子字符串）。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 合法布尔表达式由 $0/1$、 $\&$、 $|$ 与括号组成，一次操作可把数字或运算符改成另一种，求改变整个表达式值的最少次数。表达式长度达 $10^5$，不能对每种改法重新求值。
>
> 每个子表达式只需知道当前值，以及把它变成相反值的代价。叶子 $0/1$ 翻转为 $1$；两个子式用 $\&$ 或 $|$ 连接时，可根据左右值与运算符分类讨论：改运算符、只改一侧或两侧。用栈按括号与优先级解析，自底向上合并即可。

每个子表达式记为二元组 $(\textit{val},\textit{cost})$：当前布尔值，以及把它改成相反值的最少操作次数。数字 $0/1$ 的翻转代价是 $1$。

$\&$ 与 $|$ 优先级相同，按从左到右计算，括号优先。两个栈分别保存子表达式和运算符。读到运算符时，先把栈里已有的同级运算归约；读到右括号时，归约到对应的左括号。

设左右子式为 $(v_1,c_1)$、 $(v_2,c_2)$。

- 运算符是 $\&$，两端都是 $1$：结果为 $1$，把其中一端改成 $0$，代价 $\min(c_1,c_2)$。
- 两端都是 $0$：结果为 $0$。两端都改成 $1$ 的代价是 $c_1+c_2$；把 $\&$ 改成 $|$ 并至少改一端的代价是 $1+\min(c_1,c_2)$。
- 只有一端是 $0$：结果为 $0$。把这个 $0$ 改成 $1$，或把 $\&$ 改成 $|$，取较小代价。
- 运算符是 $|$ 时，三种情况与上面对偶。

归约结束后，栈顶的 $\textit{cost}$ 就是答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是表达式的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A valid boolean expression uses $0/1$, $\&$, $|$, and parentheses. One edit flips a digit or an operator. The expression can have length $10^5$, so reevaluating every edit is impossible.
>
> Each subexpression only needs its current value and the cost of flipping it. A leaf costs $1$ to flip. When two sides are joined by $\&$ or $|$, the flip cost follows from changing the operator, one child, or both. A stack parses parentheses and operators and merges these pairs from the bottom up.

Represent each subexpression by $(\textit{val},\textit{cost})$: its current boolean value and the minimum edits that flip it. A digit costs $1$ to flip.

$\&$ and $|$ have the same precedence and associate left to right; parentheses bind tighter. Two stacks store subexpressions and operators. An operator reduces any pending operator of the same precedence, and a closing parenthesis reduces until the matching opening parenthesis.

Let the two sides be $(v_1,c_1)$ and $(v_2,c_2)$.

- For $\&$ with both sides $1$, the value is $1$ and the flip cost is $\min(c_1,c_2)$.
- With both sides $0$, the value is $0$. Flipping both operands costs $c_1+c_2$; changing $\&$ to $|$ and flipping one operand costs $1+\min(c_1,c_2)$.
- With exactly one $0$, the value is $0$. Flip that $0$, or change $\&$ to $|$, and take the cheaper cost.
- The three cases for $|$ are dual to the cases above.

After the expression is reduced, the top $\textit{cost}$ is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the expression.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入布尔表达式 expression"]) --> A["初始化操作栈存储 (当前值 val, 翻转代价 cost)"]
    A --> B["遍历字符: 数字入栈 (d, 1)，左括号直接入栈"]
    B --> C{"遇到右括号或可合并二元运算?"}
    C -->|"是"| D["弹出两子式与运算符 & 或 |，分类计算新 val 与最小翻转 cost"]
    C -->|"否"| E{"表达式遍历结束?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回栈顶最终翻转代价 cost"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1896 Minimum Cost to Change the Final Value of Expression.js](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/
 */

/**
 * @param {string} expression
 * @return {number}
 */
var minOperationsToFlip = function(expression) {
  const stack = [];
  for (const char of expression) {
    if (char === ')') {
      const values = [];
      while (stack.length && stack[stack.length - 1][0] !== '(') {
        values.push(stack.pop());
      }
      stack.pop();
      let [val1, cost1] = values.pop();
      while (values.length) {
        const [op] = values.pop();
        const [val2, cost2] = values.pop();
        if (op === '&') {
          if (val1 === 1 && val2 === 1) {
            val1 = 1;
            cost1 = Math.min(cost1, cost2);
          } else if (val1 === 0 && val2 === 0) {
            val1 = 0;
            cost1 = Math.min(cost1 + 1, cost2 + 1);
          } else {
            val1 = 0;
            cost1 = Math.min(cost1 + cost2, 1);
          }
        } else {
          if (val1 === 1 && val2 === 1) {
            val1 = 1;
            cost1 = Math.min(cost1 + 1, cost2 + 1);
          } else if (val1 === 0 && val2 === 0) {
            val1 = 0;
            cost1 = Math.min(cost1, cost2);
          } else {
            val1 = 1;
            cost1 = Math.min(cost1 + cost2, 1);
          }
        }
      }
      stack.push([val1, cost1]);
    } else if (char === '1') {
      stack.push([1, 1]);
    } else if (char === '0') {
      stack.push([0, 1]);
    } else {
      stack.push([char]);
    }
  }

  const values = [];
  while (stack.length) {
    values.push(stack.pop());
  }

  let [val1, cost1] = values.pop();
  while (values.length) {
    const [op] = values.pop();
    const [val2, cost2] = values.pop();
    if (op === '&') {
      if (val1 === 1 && val2 === 1) {
        val1 = 1;
        cost1 = Math.min(cost1, cost2);
      } else if (val1 === 0 && val2 === 0) {
        val1 = 0;
        cost1 = Math.min(cost1 + 1, cost2 + 1);
      } else {
        val1 = 0;
        cost1 = Math.min(cost1 + cost2, 1);
      }
    } else {
      if (val1 === 1 && val2 === 1) {
        val1 = 1;
        cost1 = Math.min(cost1 + 1, cost2 + 1);
      } else if (val1 === 0 && val2 === 0) {
        val1 = 0;
        cost1 = Math.min(cost1, cost2);
      } else {
        val1 = 1;
        cost1 = Math.min(cost1 + cost2, 1);
      }
    }
  }

  return cost1;
};
```

### Go

> 源码：[1896 Minimum Cost to Change the Final Value of Expression.go](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/

func minOperationsToFlip(expression string) int {
	type pair struct{ val, cost int }
	nums := make([]pair, 0)
	ops := make([]byte, 0)
	merge := func(op byte) {
		b := nums[len(nums)-1]
		a := nums[len(nums)-2]
		nums = nums[:len(nums)-2]
		v1, c1, v2, c2 := a.val, a.cost, b.val, b.cost
		val, cost := 0, 0
		if op == '&' {
			val = v1 & v2
			if v1 == 1 && v2 == 1 {
				cost = min(c1, c2)
			} else if v1 == 0 && v2 == 0 {
				cost = min(c1+c2, 1+min(c1, c2))
			} else if v1 == 0 {
				cost = min(c1, 1)
			} else {
				cost = min(c2, 1)
			}
		} else {
			val = v1 | v2
			if v1 == 0 && v2 == 0 {
				cost = min(c1, c2)
			} else if v1 == 1 && v2 == 1 {
				cost = min(c1+c2, 1+min(c1, c2))
			} else if v1 == 1 {
				cost = min(c1, 1)
			} else {
				cost = min(c2, 1)
			}
		}
		nums = append(nums, pair{val, cost})
	}
	for i := 0; i < len(expression); i++ {
		c := expression[i]
		if c == '(' {
			ops = append(ops, c)
		} else if c == '0' || c == '1' {
			nums = append(nums, pair{int(c - '0'), 1})
		} else if c == '&' || c == '|' {
			for len(ops) > 0 && (ops[len(ops)-1] == '&' || ops[len(ops)-1] == '|') {
				merge(ops[len(ops)-1])
				ops = ops[:len(ops)-1]
			}
			ops = append(ops, c)
		} else {
			for ops[len(ops)-1] != '(' {
				merge(ops[len(ops)-1])
				ops = ops[:len(ops)-1]
			}
			ops = ops[:len(ops)-1]
		}
	}
	for len(ops) > 0 {
		merge(ops[len(ops)-1])
		ops = ops[:len(ops)-1]
	}
	return nums[0].cost
}
```

### Rust

> 源码：[1896 Minimum Cost to Change the Final Value of Expression.rs](./1896%20Minimum%20Cost%20to%20Change%20the%20Final%20Value%20of%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/

use std::str::Bytes;

impl Solution {
    fn parse_term(iter: &mut Bytes) -> (bool, u32) {
        match iter.next().unwrap() {
            b'(' => Self::parse_expression(iter),
            c => (c != b'0', 1),
        }
    }

    fn parse_expression(iter: &mut Bytes) -> (bool, u32) {
        let mut lhs = Self::parse_term(iter);

        while let Some(operator) = iter.next() {
            if operator == b')' {
                break;
            }

            let rhs = Self::parse_term(iter);
            let is_or = operator == b'|';

            lhs = match (lhs.0 == is_or, rhs.0 == is_or) {
                (false, false) => (!is_or, lhs.1.min(rhs.1)),
                (true, false) | (false, true) => (is_or, 1),
                (true, true) => (is_or, lhs.1.min(rhs.1) + 1),
            };
        }

        lhs
    }

    pub fn min_operations_to_flip(expression: String) -> i32 {
        Self::parse_expression(&mut expression.bytes()).1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1896](https://leetcode.cn/problems/minimum-cost-to-change-the-final-value-of-expression/description/) · [LeetCode #1896](https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/)。
