# [3749. 计算有效表达式 (Evaluate Valid Expressions) 🔒](https://leetcode.cn/problems/evaluate-valid-expressions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`哈希表`、`数学`、`字符串`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/evaluate-valid-expressions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/evaluate-valid-expressions/description/) | 源码：[JavaScript](./3749%20Evaluate%20Valid%20Expressions.js) · [Go](./3749%20Evaluate%20Valid%20Expressions.go) · [Rust](./3749%20Evaluate%20Valid%20Expressions.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>expression</code> 表示以简化形式嵌套的数学表达式。</p>

<p><strong>有效</strong> 表达式要么是一个整数&nbsp;<strong>字面量</strong>，要么符合&nbsp;<code>op(a,b)</code>&nbsp;格式，其中：</p>

<ul>
	<li><code>op</code>&nbsp;是&nbsp;<code>"add"</code>，<code>"sub"</code>，<code>"mul"</code>，<code>"div"</code>&nbsp;中的一个。</li>
	<li><code>a</code> 和&nbsp;<code>b</code>&nbsp;都是有效表达式。</li>
</ul>

<p><strong>运算符</strong> 定义如下：</p>

<ul>
	<li><code>add(a,b) = a + b</code></li>
	<li><code>sub(a,b) = a - b</code></li>
	<li><code>mul(a,b) = a * b</code></li>
	<li><code>div(a,b) = a / b</code></li>
</ul>

<p>返回一个整数，表示在完全计算表达式后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">expression = "add(2,3)"</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>运算&nbsp;<code>add(2,3)</code> 表示&nbsp;<code>2 + 3 = 5</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>expression = "-42"</span></p>

<p><strong>输出：</strong><span class="example-io">-42</span></p>

<p><strong>解释：</strong></p>

<p>这个表达式是单个整数字面量，所以结果是 -42。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>expression = "div(mul(4,sub(9,5)),add(1,1))"</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>首先，计算内部表达式：<code>sub(9,5) = 9 - 5 = 4</code></li>
	<li>接下来，将结果相乘：<code>mul(4,4) = 4 * 4 = 16</code></li>
	<li>然后，计算右边的加法：<code>add(1,1) = 1 + 1 = 2</code></li>
	<li>最后，将两个主要结果相除：<code>div(16,2) = 16 / 2 = 8</code></li>
</ul>

<p>因此，整个表达式的结果是 8。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 10<sup>5</sup></code></li>
	<li>有效表达式 <code>expression</code>&nbsp;由数字、逗号、括号、减号 <code>'-'</code> 和小写字符串&nbsp;<code>"add"</code>，<code>"sub"</code>，<code>"mul"</code>，<code>"div"</code>&nbsp;组成。</li>
	<li>所有中间结果都位于长整型的范围内。</li>
	<li>所有除法运算结果都是整数值。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 表达式是嵌套的 $op(a,b)$，结构由括号决定，适合递归下降。从当前位置若见到数字则解析字面量，否则读出操作符，再递归解析两个子表达式并按 $\textit{add}/\textit{sub}/\textit{mul}/\textit{div}$ 计算。

我们定义一个递归函数 $\textit{parse}(i)$，用于解析从索引 $i$ 开始的子表达式并返回计算结果以及下一个未处理的索引位置。那么答案为 $\textit{parse}(0)[0]$。

函数 $\textit{parse}(i)$ 的实现如下：

1. 如果当前位置 $i$ 处是一个数字或负号 `-`，则继续向后扫描直到遇到非数字字符，解析出一个整数并返回该整数以及下一个未处理的索引位置。
2. 否则，当前位置 $i$ 处是一个操作符 `op` 的起始位置，我们继续向后扫描直到遇到左括号 `(`，解析出操作符字符串 `op`。然后跳过左括号，递归调用 $\textit{parse}$ 解析第一个参数 $a$，再跳过逗号，递归调用 $\textit{parse}$ 解析第二个参数 $b$，最后跳过右括号 `)`。
3. 根据操作符 `op`，计算 $a$ 和 $b$ 的结果，并返回该结果以及下一个未处理的索引位置。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是表达式字符串的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The expression is a nested $op(a,b)$ whose shape is given by parentheses, so recursive descent fits. At the current index we either parse a literal, or read an operator, recurse on the two operands, and apply $\textit{add}/\textit{sub}/\textit{mul}/\textit{div}$.

We define a recursive function $\textit{parse}(i)$ to parse the subexpression starting from index $i$ and return the computed result along with the next unprocessed index position. The answer is $\textit{parse}(0)[0]$.

The implementation of the function $\textit{parse}(i)$ is as follows:

1. If the current position $i$ is a digit or a negative sign `-`, continue scanning forward until a non-digit character is encountered, parse an integer, and return that integer along with the next unprocessed index position.
2. Otherwise, the current position $i$ is the starting position of an operator `op`. We continue scanning forward until we encounter a left parenthesis `(`, parsing the operator string `op`. Then we skip the left parenthesis, recursively call $\textit{parse}$ to parse the first parameter $a$, skip the comma, recursively call $\textit{parse}$ to parse the second parameter $b$, and finally skip the right parenthesis `)`.
3. Based on the operator `op`, calculate the result of $a$ and $b$, and return that result along with the next unprocessed index position.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the expression string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表达式字符串 expression"]) --> A["从下标 0 调用递归函数 parse(i)"]
    A --> B{"当前位置是数字或负号?"}
    B -->|"是"| C(["扫描完整整数并返回 [num, nextIdx]"])
    B -->|"否"| D["读取操作符 add/sub/mul/div 并跳过左括号"]
    D --> E["递归 parse 解析左操作数并跳过逗号"]
    E --> F["递归 parse 解析右操作数并跳过右括号"]
    F --> Z(["按操作符计算并返回结果与下一位置"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3749 Evaluate Valid Expressions.js](./3749%20Evaluate%20Valid%20Expressions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/evaluate-valid-expressions/description/
 */

function evaluateExpression(expression) {
    function parse(i) {
        if (/\d/.test(expression[i]) || expression[i] === '-') {
            let j = i;
            if (expression[j] === '-') {
                j++;
            }
            while(j < expression.length && /\d/.test(expression[j])){
                j++;
            }
            const num = +expression.slice(i, j);
            return [
                num,
                j
            ];
        }
        let j = i;
        while(expression[j] !== '('){
            j++;
        }
        const op = expression.slice(i, j);
        j++;
        const [val1, nextJ1] = parse(j);
        j = nextJ1 + 1;
        const [val2, nextJ2] = parse(j);
        j = nextJ2 + 1;
        let res;
        switch(op){
            case 'add':
                res = val1 + val2;
                break;
            case 'sub':
                res = val1 - val2;
                break;
            case 'mul':
                res = val1 * val2;
                break;
            case 'div':
                res = Math.floor(val1 / val2);
                break;
            default:
                res = 0;
        }
        return [
            res,
            j
        ];
    }
    return parse(0)[0];
}
```

### Go

> 源码：[3749 Evaluate Valid Expressions.go](./3749%20Evaluate%20Valid%20Expressions.go)

```go
// @desc see:https://leetcode.com/problems/evaluate-valid-expressions/description/

func evaluateExpression(expression string) int64 {
	var parse func(int) (int64, int)
	parse = func(i int) (int64, int) {
		if expression[i] >= '0' && expression[i] <= '9' || expression[i] == '-' {
			j := i
			if expression[j] == '-' {
				j++
			}
			for j < len(expression) && expression[j] >= '0' && expression[j] <= '9' {
				j++
			}
			num, _ := strconv.ParseInt(expression[i:j], 10, 64)
			return num, j
		}

		j := i
		for expression[j] != '(' {
			j++
		}
		op := expression[i:j]
		j++

		val1, nextJ1 := parse(j)
		j = nextJ1 + 1

		val2, nextJ2 := parse(j)
		j = nextJ2 + 1

		var res int64
		switch op {
		case "add":
			res = val1 + val2
		case "sub":
			res = val1 - val2
		case "mul":
			res = val1 * val2
		case "div":
			res = val1 / val2
		}

		return res, j
	}

	result, _ := parse(0)
	return result
}
```

### Rust

> 源码：[3749 Evaluate Valid Expressions.rs](./3749%20Evaluate%20Valid%20Expressions.rs)

```rust
// @desc see:https://leetcode.com/problems/evaluate-valid-expressions/description/

impl Solution {
    pub fn evaluate_expression(expression: String) -> i64 {
        fn parse(s: &[u8], i: usize) -> (i64, usize) {
            if s[i].is_ascii_digit() || s[i] == b'-' {
                let mut j = i;
                if s[j] == b'-' {
                    j += 1;
                }
                while j < s.len() && s[j].is_ascii_digit() {
                    j += 1;
                }
                let num = std::str::from_utf8(&s[i..j])
                    .unwrap()
                    .parse::<i64>()
                    .unwrap();
                return (num, j);
            }
            let mut j = i;
            while s[j] != b'(' {
                j += 1;
            }
            let op = &s[i..j];
            j += 1;
            let (val1, next_j1) = parse(s, j);
            j = next_j1 + 1;
            let (val2, next_j2) = parse(s, j);
            j = next_j2 + 1;
            let res = match op {
                b"add" => val1 + val2,
                b"sub" => val1 - val2,
                b"mul" => val1 * val2,
                b"div" => val1 / val2,
                _ => unreachable!(),
            };
            (res, j)
        }

        parse(expression.as_bytes(), 0).0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3749](https://leetcode.cn/problems/evaluate-valid-expressions/description/) · [LeetCode #3749](https://leetcode.com/problems/evaluate-valid-expressions/description/)。
