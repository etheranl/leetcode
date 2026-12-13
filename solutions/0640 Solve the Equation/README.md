# [640. 求解方程 (Solve the Equation)](https://leetcode.cn/problems/solve-the-equation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`线性代数`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/solve-the-equation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/solve-the-equation/description/) | 源码：[JavaScript](./640%20Solve%20the%20Equation.js) · [Go](./640%20Solve%20the%20Equation.go) · [Rust](./640%20Solve%20the%20Equation.rs)

## 题目描述

<p>求解一个给定的方程，将<code>x</code>以字符串 <code>"x=#value"</code>&nbsp;的形式返回。该方程仅包含 <code>'+'</code> ， <code>'-'</code> 操作，变量&nbsp;<code>x</code>&nbsp;和其对应系数。</p>

<p>如果方程没有解或存在的解不为整数，请返回&nbsp;<code>"No solution"</code>&nbsp;。如果方程有无限解，则返回 <code>“Infinite solutions”</code> 。</p>

<p>题目保证，如果方程中只有一个解，则 <font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'x'</span></span></font></font> 的值是一个整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> equation = "x+5-3+x=6+x-2"
<strong>输出:</strong> "x=2"
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> equation = "x=x"
<strong>输出:</strong> "Infinite solutions"
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> equation = "2x=x"
<strong>输出:</strong> "x=0"
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= equation.length &lt;= 1000</code></li>
	<li><code>equation</code>&nbsp;只有一个&nbsp;<code>'='</code>.&nbsp;</li>
	<li>方程由绝对值在&nbsp;<code>[0, 100]</code>&nbsp; 范围内且无任何前导零的整数和变量 <code>'x'</code>&nbsp;组成。<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​</span></span></span></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 一元一次方程要化成 $ax+b=0$ 再讨论解的个数。字符串里系数可省、符号相连，按字符手写状态机容易漏。
>
> 以 `=` 切开左右，各自扫描带符号项：以 `x` 结尾计入系数，否则计入常数。比较两侧系数与常数即可判定无穷解、无解或唯一整数解。

将方程 $\textit{equation}$ 按照等号 “=” 切分为左右两个式子，分别算出左右两个式子中 "x" 的系数 $x_i$，以及常数的值 $y_i$。

那么方程转换为等式 $x_1 \times x + y_1 = x_2 \times x + y_2$。

- 当 $x_1 = x_2$：若 $y_1 \neq y_2$，方程无解；若 $y_1=y_2$，方程有无限解。
- 当 $x_1 \neq x_2$：方程有唯一解 $x=\frac{y_2-y_1}{x_1-x_2}$。

相似题目：

- [592. 分数加减运算](https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0592.Fraction%20Addition%20and%20Subtraction/README.md)

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A linear equation must be reduced to $ax+b=0$. Coefficients may be omitted and signs abut, so an ad-hoc scan is error-prone.
>
> Split on `=`. On each side, scan signed terms: a trailing `x` updates the coefficient, otherwise the constant. Compare both sides to report infinite, none, or the unique integer root.

We split the $\textit{equation}$ by the equal sign `"="` into left and right expressions, and compute the coefficient of `"x"` (denoted $x_i$) and the constant value (denoted $y_i$) for each side.

The equation is then transformed into: $x_1 \times x + y_1 = x_2 \times x + y_2$.

- When $x_1 = x_2$: if $y_1 \neq y_2$, there is no solution; if $y_1 = y_2$, there are infinite solutions.
- When $x_1 \neq x_2$: there is a unique solution $x = \frac{y_2 - y_1}{x_1 - x_2}$.

Similar problems:

- [592. Fraction Addition and Subtraction](https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0592.Fraction%20Addition%20and%20Subtraction/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方程字符串 equation"]) --> A["按 = 拆分为左式与右式"]
    A --> B["分别解析两侧累加 x 系数与常数项"]
    B --> C["移项合并为 k×x = b"]
    C --> D{"系数 k == 0?"}
    D -->|"是且 b == 0"| E(["返回 Infinite solutions"])
    D -->|"是且 b ≠ 0"| F(["返回 No solution"])
    D -->|"否"| G(["返回 x= 与 b/k 的拼接"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[640 Solve the Equation.js](./640%20Solve%20the%20Equation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/solve-the-equation/description/
 */

/**
 * @param {string} equation
 * @return {string}
 */
function solveEquation(equation) {
    const [left, right] = equation.split('=');
    const createExpr = (s)=>{
        let x = 0;
        let n = 0;
        let i = 0;
        let sym = 1;
        let cur = 0;
        let isX = false;
        for (const c of s){
            if (c === '+' || c === '-') {
                if (isX) {
                    if (i === 0 && cur === 0) {
                        cur = 1;
                    }
                    x += cur * sym;
                } else {
                    n += cur * sym;
                }
                isX = false;
                cur = 0;
                i = 0;
                if (c === '+') {
                    sym = 1;
                } else {
                    sym = -1;
                }
            } else if (c === 'x') {
                isX = true;
            } else {
                i++;
                cur *= 10;
                cur += Number(c);
            }
        }
        if (isX) {
            if (i === 0 && cur === 0) {
                cur = 1;
            }
            x += cur * sym;
        } else {
            n += cur * sym;
        }
        return [
            x,
            n
        ];
    };
    const lExpr = createExpr(left);
    const rExpr = createExpr(right);
    if (lExpr[0] === rExpr[0]) {
        if (lExpr[1] !== rExpr[1]) {
            return 'No solution';
        }
        return 'Infinite solutions';
    }
    return `x=${(lExpr[1] - rExpr[1]) / (rExpr[0] - lExpr[0])}`;
}
```

### Go

> 源码：[640 Solve the Equation.go](./640%20Solve%20the%20Equation.go)

```go
// @desc see:https://leetcode.com/problems/solve-the-equation/description/

func solveEquation(equation string) string {
	f := func(s string) []int {
		x, y := 0, 0
		if s[0] != '-' {
			s = "+" + s
		}
		i, n := 0, len(s)
		for i < n {
			sign := 1
			if s[i] == '-' {
				sign = -1
			}
			i++
			j := i
			for j < n && s[j] != '+' && s[j] != '-' {
				j++
			}
			v := s[i:j]
			if s[j-1] == 'x' {
				a := 1
				if len(v) > 1 {
					a, _ = strconv.Atoi(v[:len(v)-1])
				}
				x += sign * a
			} else {
				a, _ := strconv.Atoi(v)
				y += sign * a
			}
			i = j
		}
		return []int{x, y}
	}

	es := strings.Split(equation, "=")
	a, b := f(es[0]), f(es[1])
	x1, y1 := a[0], a[1]
	x2, y2 := b[0], b[1]
	if x1 == x2 {
		if y1 == y2 {
			return "Infinite solutions"
		} else {
			return "No solution"
		}
	}
	return fmt.Sprintf("x=%d", (y2-y1)/(x1-x2))
}
```

### Rust

> 源码：[640 Solve the Equation.rs](./640%20Solve%20the%20Equation.rs)

```rust
// @desc see:https://leetcode.com/problems/solve-the-equation/description/

impl Solution {
    fn parse_number(input: &[u8]) -> Option<(i32, &[u8])> {
        let (first, mut rest) = input.split_first().unwrap();

        first.is_ascii_digit().then(|| {
            let mut result = i32::from(first - b'0');

            while let Some((c @ b'0'..=b'9', next_rest)) = rest.split_first() {
                result = result * 10 + i32::from(c - b'0');
                rest = next_rest;
            }

            (result, rest)
        })
    }

    fn parse_term(input: &[u8]) -> ((i32, i32), &[u8]) {
        if let Some((number, rest)) = Self::parse_number(input) {
            if let Some((b'x', rest)) = rest.split_first() {
                ((number, 0), rest)
            } else {
                ((0, number), rest)
            }
        } else {
            ((1, 0), &input[1..])
        }
    }

    fn parse_one_side(input: &[u8]) -> ((i32, i32), &[u8]) {
        let ((mut x_factor, mut constant), mut input) = if let Some((b'-', rest)) = input.split_first() {
            let ((x, n), rest) = Self::parse_term(rest);

            ((-x, -n), rest)
        } else {
            Self::parse_term(input)
        };

        while let Some((&op, rest)) = input.split_first().filter(|&(&op, _)| op == b'+' || op == b'-') {
            let ((x, n), rest) = Self::parse_term(rest);

            if op == b'+' {
                x_factor += x;
                constant += n;
            } else {
                x_factor -= x;
                constant -= n;
            }

            input = rest;
        }

        ((x_factor, constant), input)
    }

    pub fn solve_equation(equation: String) -> String {
        use std::fmt::Write;

        let mut equation = equation;
        let ((lhs_x, lhs_n), input) = Self::parse_one_side(equation.as_bytes());
        let ((rhs_x, rhs_n), _) = Self::parse_one_side(&input[1..]);
        let total_x = lhs_x - rhs_x;
        let total_n = rhs_n - lhs_n;

        equation.clear();

        if total_x == 0 {
            equation.push_str(if total_n == 0 {
                "Infinite solutions"
            } else {
                "No solution"
            });
        } else {
            write!(equation, "x={}", total_n / total_x).unwrap();
        }

        equation
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #640](https://leetcode.cn/problems/solve-the-equation/description/) · [LeetCode #640](https://leetcode.com/problems/solve-the-equation/description/)。
