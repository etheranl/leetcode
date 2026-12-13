# [592. 分数加减运算 (Fraction Addition and Subtraction)](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`最大公约数`、`模拟`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fraction-addition-and-subtraction/description/) | 源码：[JavaScript](./592%20Fraction%20Addition%20and%20Subtraction.js) · [Go](./592%20Fraction%20Addition%20and%20Subtraction.go) · [Rust](./592%20Fraction%20Addition%20and%20Subtraction.rs)

## 题目描述

<p>给定一个表示分数加减运算的字符串&nbsp;<code>expression</code>&nbsp;，你需要返回一个字符串形式的计算结果。&nbsp;</p>

<p>这个结果应该是不可约分的分数，即&nbsp;<a href="https://baike.baidu.com/item/%E6%9C%80%E7%AE%80%E5%88%86%E6%95%B0" target="_blank">最简分数</a>。&nbsp;如果最终结果是一个整数，例如&nbsp;<code>2</code>，你需要将它转换成分数形式，其分母为&nbsp;<code>1</code>。所以在上述例子中, <code>2</code>&nbsp;应该被转换为&nbsp;<code>2/1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong>&nbsp;<code>expression</code>&nbsp;= "-1/2+1/2"
<strong>输出:</strong> "0/1"
</pre>

<p><strong>&nbsp;示例 2:</strong></p>

<pre>
<strong>输入:</strong>&nbsp;<code>expression</code>&nbsp;= "-1/2+1/2+1/3"
<strong>输出:</strong> "1/3"
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong>&nbsp;<code>expression</code>&nbsp;= "1/3-1/2"
<strong>输出:</strong> "-1/6"
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>输入和输出字符串只包含&nbsp;<code>'0'</code> 到&nbsp;<code>'9'</code>&nbsp;的数字，以及&nbsp;<code>'/'</code>, <code>'+'</code> 和&nbsp;<code>'-'</code>。&nbsp;</li>
	<li>输入和输出分数格式均为&nbsp;<code>±分子/分母</code>。如果输入的第一个分数或者输出的分数是正数，则&nbsp;<code>'+'</code>&nbsp;会被省略掉。</li>
	<li>输入只包含合法的&nbsp;<strong>最简分数</strong>，每个分数的<strong>分子</strong>与<strong>分母</strong>的范围是&nbsp;<code>[1,10]</code>。&nbsp;如果分母是 1，意味着这个分数实际上是一个整数。</li>
	<li>输入的分数个数范围是 [1,10]。</li>
	<li><strong>最终结果&nbsp;</strong>的分子与分母保证是 32 位整数范围内的有效整数。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 若干分数相加减，分母在 $2$ 到 $10$。通分后再约分即可，不必用分数类。
>
> 取 $2$ 到 $10$ 的最小公倍数 $y$ 作公共分母，扫描带符号的 $a/b$ 累加到分子 $x$。最后与 $y$ 求 gcd 约分。表达式若不以符号开头则先补 `+`，便于统一解析。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Add and subtract fractions with denominators from $2$ to $10$. A common denominator plus a gcd is enough; a fraction type is unnecessary.
>
> Use $y = \textit{lcm}(2,\ldots,10)$ as the denominator and scan signed $a/b$ terms into the numerator $x$. Reduce by $\gcd(x,y)$. Prefix a `+` when the expression starts with a digit so parsing is uniform.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入分数表达式 expression"]) --> A["初始化分子 num = 0, 分母 den = 1"]
    A --> B["正则逐项提取带符号分子 n 与分母 d"]
    B --> C["通分累加 num = num × d + n × den, den ×= d"]
    C --> D["求 gcd(|num|, den) 约分分子分母"]
    D --> B
    B --> Z(["全部处理后返回格式化字符串 num/den"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[592 Fraction Addition and Subtraction.js](./592%20Fraction%20Addition%20and%20Subtraction.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fraction-addition-and-subtraction/description/
 */

/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function (expression) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let num = 0, den = 1;
  for (const [, n, d] of expression.matchAll(/([+-]?\d+)\/(\d+)/g)) {
    num = num * Number(d) + Number(n) * den;
    den *= Number(d);
    const g = gcd(Math.abs(num), den);
    num /= g;
    den /= g;
  }
  return num + '/' + den;
};
```

### Go

> 源码：[592 Fraction Addition and Subtraction.go](./592%20Fraction%20Addition%20and%20Subtraction.go)

```go
// @desc see:https://leetcode.com/problems/fraction-addition-and-subtraction/description/

func fractionAddition(expression string) string {
	x, y := 0, 6*7*8*9*10
	if unicode.IsDigit(rune(expression[0])) {
		expression = "+" + expression
	}
	i, n := 0, len(expression)
	for i < n {
		sign := 1
		if expression[i] == '-' {
			sign = -1
		}
		i++
		j := i
		for j < n && expression[j] != '+' && expression[j] != '-' {
			j++
		}
		s := expression[i:j]
		t := strings.Split(s, "/")
		a, _ := strconv.Atoi(t[0])
		b, _ := strconv.Atoi(t[1])
		x += sign * a * y / b
		i = j
	}
	z := gcd(abs(x), y)
	x /= z
	y /= z
	return fmt.Sprintf("%d/%d", x, y)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[592 Fraction Addition and Subtraction.rs](./592%20Fraction%20Addition%20and%20Subtraction.rs)

```rust
// @desc see:https://leetcode.com/problems/fraction-addition-and-subtraction/description/

impl Solution {
    fn parse_sign(input: &[u8]) -> (bool, &[u8]) {
        match input.split_first() {
            Some((b'+', rest)) => (true, rest),
            Some((b'-', rest)) => (false, rest),
            _ => (true, input),
        }
    }

    fn parse_number(input: &[u8]) -> Option<(u8, &[u8])> {
        let (first, rest_1) = input.split_first()?;
        let first_digit = first - b'0';

        Some(rest_1.split_first().map_or((first_digit, rest_1), |(&second, rest_2)| {
            if second == b'0' {
                (first_digit * 10, rest_2)
            } else {
                (first_digit, rest_1)
            }
        }))
    }

    fn parse_fraction(input: &[u8]) -> Option<(i16, &[u8])> {
        let (is_positive, input) = Self::parse_sign(input);
        let (numerator, input) = Self::parse_number(input)?;
        let (denominator, input) = Self::parse_number(&input[1..]).unwrap();

        let numerator = if is_positive {
            i16::from(numerator)
        } else {
            -i16::from(numerator)
        };

        Some((numerator * (2520 / i16::from(denominator)), input))
    }

    fn gcd(mut x: i32, mut y: i32) -> i32 {
        while y != 0 {
            let z = x % y;

            x = y;
            y = z;
        }

        x
    }

    fn parse_expression(mut input: &[u8]) -> (i32, i32) {
        let mut sum = 0;

        while let Some((num, suffix)) = Self::parse_fraction(input) {
            sum += i32::from(num);
            input = suffix;
        }

        let gcd = Self::gcd(sum.abs(), 2520);

        (sum / gcd, 2520 / gcd)
    }

    pub fn fraction_addition(expression: String) -> String {
        use std::fmt::Write;

        let mut expression = expression;
        let (numerator, denominator) = Self::parse_expression(expression.as_bytes());

        expression.clear();

        write!(expression, "{numerator}/{denominator}").unwrap();

        expression
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #592](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/) · [LeetCode #592](https://leetcode.com/problems/fraction-addition-and-subtraction/description/)。
