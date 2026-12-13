# [770. 基本计算器 IV (Basic Calculator IV)](https://leetcode.cn/problems/basic-calculator-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`哈希表`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/basic-calculator-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/basic-calculator-iv/description/) | 源码：[JavaScript](./770%20Basic%20Calculator%20IV.js) · [Go](./770%20Basic%20Calculator%20IV.go) · [Rust](./770%20Basic%20Calculator%20IV.rs)

## 题目描述

<p>给定一个表达式如&nbsp;<code>expression = "e + 8 - a + 5"</code>&nbsp;和一个求值映射，如&nbsp;<code>{"e": 1}</code>（给定的形式为&nbsp;<code>evalvars = ["e"]</code> 和&nbsp;<code>evalints = [1]</code>），返回表示简化表达式的标记列表，例如 <code>["-1*a","14"]</code></p>

<ul>
	<li>表达式交替使用块和符号，每个块和符号之间有一个空格。</li>
	<li>块要么是括号中的表达式，要么是变量，要么是非负整数。</li>
	<li>变量是一个由小写字母组成的字符串（不包括数字）。请注意，变量可以是多个字母，并注意变量从不具有像&nbsp;<code>"2x"</code>&nbsp;或&nbsp;<code>"-x"</code>&nbsp;这样的前导系数或一元运算符&nbsp;。</li>
</ul>

<p>表达式按通常顺序进行求值：先是括号，然后求乘法，再计算加法和减法。</p>

<ul>
	<li>例如，<code>expression = "1 + 2 * 3"</code>&nbsp;的答案是 <code>["7"]</code>。</li>
</ul>

<p>输出格式如下：</p>

<ul>
	<li>对于系数非零的每个自变量项，我们按字典排序的顺序将自变量写在一个项中。
	<ul>
		<li>例如，我们永远不会写像 <code>“b*a*c”</code> 这样的项，只写 <code>“a*b*c”</code>。</li>
	</ul>
	</li>
	<li>项的次数等于被乘的自变量的数目，并计算重复项。我们先写出答案的最大次数项，用字典顺序打破关系，此时忽略词的前导系数。
	<ul>
		<li>例如，<code>"a*a*b*c"</code> 的次数为 4。</li>
	</ul>
	</li>
	<li>项的前导系数直接放在左边，用星号将它与变量分隔开(如果存在的话)。前导系数 1 仍然要打印出来。</li>
	<li>格式良好的一个示例答案是&nbsp;<code>["-2*a*a*a", "3*a*a*b", "3*b*b", "4*a", "5*c", "-6"]</code>&nbsp;。</li>
	<li>系数为 <code>0</code> 的项（包括常数项）不包括在内。
	<ul>
		<li>例如，<code>“0”</code> 的表达式输出为&nbsp;<code>[]</code>&nbsp;。</li>
	</ul>
	</li>
</ul>

<p><strong>注意：</strong>你可以假设给定的表达式均有效。所有中间结果都在区间 <code>[-2<sup>31</sup>, 2<sup>31</sup> - 1]</code> 内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>expression = "e + 8 - a + 5", evalvars = ["e"], evalints = [1]
<strong>输出：</strong>["-1*a","14"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>expression = "e - 8 + temperature - pressure",
evalvars = ["e", "temperature"], evalints = [1, 12]
<strong>输出：</strong>["-1*pressure","5"]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>expression = "(e + 8) * (e - 8)", evalvars = [], evalints = []
<strong>输出：</strong>["1*e*e","-64"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 250</code></li>
	<li><code>expression</code>&nbsp;由小写英文字母，数字&nbsp;<code>'+'</code>,&nbsp;<code>'-'</code>,&nbsp;<code>'*'</code>,&nbsp;<code>'('</code>,&nbsp;<code>')'</code>,&nbsp;<code>' '</code>&nbsp;组成</li>
	<li><code>expression</code>&nbsp;不包含任何前空格或后空格</li>
	<li><code>expression</code>&nbsp;中的所有符号都用一个空格隔开</li>
	<li><code>0 &lt;= evalvars.length &lt;= 100</code></li>
	<li><code>1 &lt;= evalvars[i].length &lt;= 20</code></li>
	<li><code>evalvars[i]</code>&nbsp;由小写英文字母组成</li>
	<li><code>evalints.length == evalvars.length</code></li>
	<li><code>-100 &lt;= evalints[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要把含变量、括号与加减乘的表达式展开成多项式，同类项合并后按次数与字典序输出。仓库中各语言题解为空，按多项式运算的常规写法说明。
>
> 数字与变量是单项式，加减即合并系数，乘法则对两项的变量多重集合做并。括号改变运算顺序，应用栈或递归下降按优先级求值，遇赋值表则把变量换成常数。
>
> 最终把系数非零的项按次数降序、同次按变量字典序输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Expand an expression with variables, $+/-/*$, and parentheses into a polynomial, combining like terms. The language tabs here are empty; the usual model is polynomial arithmetic.
>
> Numbers and variables are monomials; addition merges coefficients; multiplication concatenates variable multisets. A stack or recursive descent respects precedence, substituting known variables.
>
> Emit nonzero terms by descending degree, then lexicographic variable lists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表达式与变量赋值表"]) --> A["将已知变量替换为常系数多项式"]
    A --> B["解析括号与运算符，按优先级构建多项式"]
    B --> C["加减合并同类项，乘法合并变量多重集"]
    C --> D["过滤系数为 0 的项后按次数降序、字典序排列"]
    D --> Z(["格式化输出多项式字符串列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[770 Basic Calculator IV.js](./770%20Basic%20Calculator%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/basic-calculator-iv/description/
 */

/**
 * @param {string} expression
 * @param {string[]} evalvars
 * @param {number[]} evalints
 * @return {string[]}
 */
var basicCalculatorIV = function(expression, evalvars, evalints) {
  const map = new Map();
  for (let i = 0; i < evalvars.length; i++) {
    map.set(evalvars[i], evalints[i]);
  }

  const result = parse(expression, map);
  return result.toStringArray();

  function parse(expr, map) {
    const tokens = tokenize(expr);
    return parseExpr(tokens, 0, map)[0];
  }

  function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
      if (expr[i] === ' ') {
        i++; continue;
      }

      if ('+-*()'.includes(expr[i])) {
        tokens.push(expr[i++]);
        continue;
      }

      if (/[a-z]/.test(expr[i])) {
        let variable = '';
        while (i < expr.length && /[a-z]/.test(expr[i])) {
          variable += expr[i++];
        }
        tokens.push(variable);
        continue;
      }

      if (/\d/.test(expr[i])) {
        let num = '';
        while (i < expr.length && /\d/.test(expr[i])) {
          num += expr[i++];
        }
        tokens.push(parseInt(num));
        continue;
      }

      i++;
    }

    return tokens;
  }

  function parseExpr(tokens, start, map) {
    let [left, pos] = parseTerm(tokens, start, map);

    while (pos < tokens.length && (tokens[pos] === '+' || tokens[pos] === '-')) {
      const op = tokens[pos];
      const [right, nextPos] = parseTerm(tokens, pos + 1, map);

      left = op === '+' ? left.add(right) : left.subtract(right);
      pos = nextPos;
    }

    return [left, pos];
  }

  function parseTerm(tokens, start, map) {
    let [left, pos] = parseFactor(tokens, start, map);

    while (pos < tokens.length && tokens[pos] === '*') {
      const [right, nextPos] = parseFactor(tokens, pos + 1, map);
      left = left.multiply(right);
      pos = nextPos;
    }

    return [left, pos];
  }

  function parseFactor(tokens, start, map) {
    const token = tokens[start];

    if (token === '(') {
      const [expr, pos] = parseExpr(tokens, start + 1, map);
      return [expr, pos + 1];
    }

    if (typeof token === 'string' && /[a-z]/.test(token)) {
      return map.has(token)
        ? [new Expression([new Term(map.get(token))]), start + 1]
        : [new Expression([new Term(1, [token])]), start + 1];
    }

    if (typeof token === 'number') {
      return [new Expression([new Term(token)]), start + 1];
    }

    throw new Error(`Unexpected token: ${token}`);
  }
};

class Term {
  constructor(coefficient = 0, variables = []) {
    this.coefficient = coefficient;
    this.variables = [...variables].sort();
  }

  multiply(other) {
    return new Term(
      this.coefficient * other.coefficient,
      [...this.variables, ...other.variables].sort()
    );
  }

  toString() {
    if (this.coefficient === 0) return '';
    if (this.variables.length === 0) return `${this.coefficient}`;
    return `${this.coefficient}*${this.variables.join('*')}`;
  }

  get degree() {
    return this.variables.length;
  }

  compare(other) {
    if (this.degree !== other.degree) return other.degree - this.degree;

    for (let i = 0; i < this.degree; i++) {
      if (this.variables[i] !== other.variables[i]) {
        return this.variables[i].localeCompare(other.variables[i]);
      }
    }
    return 0;
  }
}

class Expression {
  constructor(terms = []) {
    this.terms = terms;
  }

  add(other, multiplier = 1) {
    const termMap = new Map();

    for (const term of this.terms) {
      const key = term.variables.join('*');
      termMap.set(key, term);
    }

    for (const term of other.terms) {
      const key = term.variables.join('*');
      if (termMap.has(key)) {
        termMap.get(key).coefficient += term.coefficient * multiplier;
      } else {
        const newTerm = new Term(term.coefficient * multiplier, term.variables);
        this.terms.push(newTerm);
        termMap.set(key, newTerm);
      }
    }

    this.terms = this.terms.filter(term => term.coefficient !== 0);
    return this;
  }

  subtract(other) {
    return this.add(other, -1);
  }

  multiply(other) {
    const result = new Expression();

    for (const term1 of this.terms) {
      for (const term2 of other.terms) {
        const product = term1.multiply(term2);
        if (product.coefficient !== 0) {
          result.add(new Expression([product]));
        }
      }
    }

    return result;
  }

  toStringArray() {
    this.terms.sort((a, b) => a.compare(b));
    return this.terms.map(term => term.toString()).filter(Boolean);
  }
}
```

### Go

> 源码：[770 Basic Calculator IV.go](./770%20Basic%20Calculator%20IV.go)

```go
// @desc see:https://leetcode.com/problems/basic-calculator-iv/description/

import (
	"sort"
	"strconv"
	"strings"
)

type calcTerm struct {
	coeff int
	vars  []string
}

func newCalcTerm(coeff int, vars []string) *calcTerm {
	v := append([]string(nil), vars...)
	sort.Strings(v)
	return &calcTerm{coeff: coeff, vars: v}
}

func (t *calcTerm) multiply(other *calcTerm) *calcTerm {
	vars := make([]string, 0, len(t.vars)+len(other.vars))
	vars = append(vars, t.vars...)
	vars = append(vars, other.vars...)
	sort.Strings(vars)
	return &calcTerm{coeff: t.coeff * other.coeff, vars: vars}
}

func (t *calcTerm) String() string {
	if t.coeff == 0 {
		return ""
	}
	if len(t.vars) == 0 {
		return strconv.Itoa(t.coeff)
	}
	return strconv.Itoa(t.coeff) + "*" + strings.Join(t.vars, "*")
}

type calcExpr struct {
	terms []*calcTerm
}

func (e *calcExpr) add(other *calcExpr, mult int) *calcExpr {
	termMap := make(map[string]*calcTerm, len(e.terms))
	for _, t := range e.terms {
		termMap[strings.Join(t.vars, "*")] = t
	}
	for _, t := range other.terms {
		key := strings.Join(t.vars, "*")
		if existing, ok := termMap[key]; ok {
			existing.coeff += t.coeff * mult
		} else {
			nt := newCalcTerm(t.coeff*mult, t.vars)
			e.terms = append(e.terms, nt)
			termMap[key] = nt
		}
	}
	filtered := e.terms[:0]
	for _, t := range e.terms {
		if t.coeff != 0 {
			filtered = append(filtered, t)
		}
	}
	e.terms = filtered
	return e
}

func (e *calcExpr) subtract(other *calcExpr) *calcExpr {
	return e.add(other, -1)
}

func (e *calcExpr) multiply(other *calcExpr) *calcExpr {
	res := &calcExpr{}
	for _, t1 := range e.terms {
		for _, t2 := range other.terms {
			prod := t1.multiply(t2)
			if prod.coeff != 0 {
				res.add(&calcExpr{terms: []*calcTerm{prod}}, 1)
			}
		}
	}
	return res
}

func (e *calcExpr) toStringArray() []string {
	sort.Slice(e.terms, func(i, j int) bool {
		a, b := e.terms[i], e.terms[j]
		if len(a.vars) != len(b.vars) {
			return len(a.vars) > len(b.vars)
		}
		for k := 0; k < len(a.vars); k++ {
			if a.vars[k] != b.vars[k] {
				return a.vars[k] < b.vars[k]
			}
		}
		return false
	})
	res := make([]string, 0, len(e.terms))
	for _, t := range e.terms {
		if s := t.String(); s != "" {
			res = append(res, s)
		}
	}
	return res
}

func basicCalculatorIV(expression string, evalvars []string, evalints []int) []string {
	evalMap := make(map[string]int, len(evalvars))
	for i, v := range evalvars {
		evalMap[v] = evalints[i]
	}

	type token struct {
		kind byte // '+', '-', '*', '(', ')', 'v', 'n'
		str  string
		num  int
	}

	var tokens []token
	for i := 0; i < len(expression); {
		c := expression[i]
		if c == ' ' {
			i++
			continue
		}
		if c == '+' || c == '-' || c == '*' || c == '(' || c == ')' {
			tokens = append(tokens, token{kind: c})
			i++
			continue
		}
		if c >= 'a' && c <= 'z' {
			start := i
			for i < len(expression) && expression[i] >= 'a' && expression[i] <= 'z' {
				i++
			}
			tokens = append(tokens, token{kind: 'v', str: expression[start:i]})
			continue
		}
		if c >= '0' && c <= '9' {
			val := 0
			for i < len(expression) && expression[i] >= '0' && expression[i] <= '9' {
				val = val*10 + int(expression[i]-'0')
				i++
			}
			tokens = append(tokens, token{kind: 'n', num: val})
			continue
		}
		i++
	}

	var parseExpr func(pos int) (*calcExpr, int)
	var parseTerm func(pos int) (*calcExpr, int)
	var parseFactor func(pos int) (*calcExpr, int)

	parseExpr = func(pos int) (*calcExpr, int) {
		left, pos := parseTerm(pos)
		for pos < len(tokens) && (tokens[pos].kind == '+' || tokens[pos].kind == '-') {
			op := tokens[pos].kind
			right, nextPos := parseTerm(pos + 1)
			if op == '+' {
				left = left.add(right, 1)
			} else {
				left = left.subtract(right)
			}
			pos = nextPos
		}
		return left, pos
	}

	parseTerm = func(pos int) (*calcExpr, int) {
		left, pos := parseFactor(pos)
		for pos < len(tokens) && tokens[pos].kind == '*' {
			right, nextPos := parseFactor(pos + 1)
			left = left.multiply(right)
			pos = nextPos
		}
		return left, pos
	}

	parseFactor = func(pos int) (*calcExpr, int) {
		tok := tokens[pos]
		if tok.kind == '(' {
			expr, nextPos := parseExpr(pos + 1)
			return expr, nextPos + 1
		}
		if tok.kind == 'v' {
			if val, ok := evalMap[tok.str]; ok {
				return &calcExpr{terms: []*calcTerm{newCalcTerm(val, nil)}}, pos + 1
			}
			return &calcExpr{terms: []*calcTerm{newCalcTerm(1, []string{tok.str})}}, pos + 1
		}
		return &calcExpr{terms: []*calcTerm{newCalcTerm(tok.num, nil)}}, pos + 1
	}

	res, _ := parseExpr(0)
	return res.toStringArray()
}
```

### Rust

> 源码：[770 Basic Calculator IV.rs](./770%20Basic%20Calculator%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/basic-calculator-iv/description/

use std::cmp::{Ordering, Reverse};
use std::collections::HashMap;
use std::{iter, mem};

#[derive(Default)]
struct SymbolMap<'a> {
    index_map: HashMap<&'a str, u8>,
    values: Vec<&'a str>,
}

impl<'a> SymbolMap<'a> {
    fn get_index(&mut self, symbol: &'a str) -> u8 {
        if let Some(&index) = self.index_map.get(symbol) {
            index
        } else {
            let index = self.index_map.len() as _;

            self.index_map.insert(symbol, index);
            self.values.push(symbol);

            index
        }
    }

    fn get_value(&self, index: u8) -> &'a str {
        self.values[usize::from(index)]
    }
}

type Item = Vec<(u8, u8)>;

impl Solution {
    fn atom<'a>(symbol_map: &mut SymbolMap<'a>, input: &'a str, values: &[i32]) -> Option<(Result<i32, u8>, &'a str)> {
        let end = input
            .bytes()
            .position(|c| !matches!(c, b'-' | b'0'..=b'9'| b'a'..=b'z'))
            .unwrap_or(input.len());

        if end == 0 {
            None
        } else {
            let (left, right) = input.split_at(end);

            Some((
                left.parse().map_or_else(
                    |_| {
                        let index = symbol_map.get_index(left);

                        values.get(usize::from(index)).copied().ok_or(index)
                    },
                    Ok,
                ),
                right,
            ))
        }
    }

    fn factor<'a>(symbol_map: &mut SymbolMap<'a>, input: &'a str, values: &[i32]) -> (HashMap<Item, i32>, &'a str) {
        if let Some((atom, input)) = Self::atom(symbol_map, input, values) {
            let factor = match atom {
                Ok(value) => (Vec::new(), value),
                Err(symbol) => (vec![(symbol, 1)], 1),
            };

            (iter::once(factor).collect(), input)
        } else {
            let (result, input) = Self::expression(symbol_map, &input[1..], values);

            (result, &input[1..])
        }
    }

    fn merge_item(left_item: &[(u8, u8)], right_item: &[(u8, u8)], buffer: &mut Vec<(u8, u8)>) {
        let mut left_iterator = left_item.iter().copied();
        let mut right_iterator = right_item.iter().copied();

        'outer: loop {
            if let Some(mut left) = left_iterator.next() {
                loop {
                    if let Some(right) = right_iterator.next() {
                        loop {
                            match left.0.cmp(&right.0) {
                                Ordering::Less => {
                                    buffer.push(left);

                                    if let Some(next_left) = left_iterator.next() {
                                        left = next_left;
                                    } else {
                                        buffer.push(right);
                                        buffer.extend(right_iterator);

                                        break 'outer;
                                    }
                                }
                                Ordering::Equal => {
                                    buffer.push((left.0, left.1 + right.1));

                                    continue 'outer;
                                }
                                Ordering::Greater => {
                                    buffer.push(right);

                                    break;
                                }
                            }
                        }
                    } else {
                        buffer.push(left);
                        buffer.extend(left_iterator);

                        break 'outer;
                    }
                }
            }

            buffer.extend(right_iterator);

            break;
        }
    }

    fn term<'a>(symbol_map: &mut SymbolMap<'a>, input: &'a str, values: &[i32]) -> (HashMap<Item, i32>, &'a str) {
        let (mut result, mut input) = Self::factor(symbol_map, input, values);
        let mut item_buffer = Vec::new();
        let mut result_buffer = HashMap::new();

        while let Some(next_input) = input.strip_prefix(" * ") {
            let (factor, next_input) = Self::factor(symbol_map, next_input, values);

            for (left_item, left_count) in &result {
                for (right_item, right_count) in &factor {
                    Self::merge_item(left_item, right_item, &mut item_buffer);

                    let new_count = left_count * right_count;

                    result_buffer
                        .entry(mem::take(&mut item_buffer))
                        .and_modify(|count| *count += new_count)
                        .or_insert(new_count);
                }
            }

            input = next_input;
            mem::swap(&mut result, &mut result_buffer);
            result_buffer.clear();
        }

        (result, input)
    }

    fn expression<'a>(symbol_map: &mut SymbolMap<'a>, input: &'a str, values: &[i32]) -> (HashMap<Item, i32>, &'a str) {
        let (mut result, mut input) = Self::term(symbol_map, input, values);

        loop {
            if let Some(next_input) = input.strip_prefix(" + ") {
                let (term, next_input) = Self::term(symbol_map, next_input, values);

                for (item, new_count) in term {
                    result
                        .entry(item)
                        .and_modify(|count| *count += new_count)
                        .or_insert(new_count);
                }

                input = next_input;
            } else if let Some(next_input) = input.strip_prefix(" - ") {
                let (term, next_input) = Self::term(symbol_map, next_input, values);

                for (item, new_count) in term {
                    result
                        .entry(item)
                        .and_modify(|count| *count -= new_count)
                        .or_insert(-new_count);
                }

                input = next_input;
            } else {
                break;
            }
        }

        (result, input)
    }

    pub fn basic_calculator_iv(expression: String, evalvars: Vec<String>, evalints: Vec<i32>) -> Vec<String> {
        let mut symbol_map = SymbolMap::default();

        for symbol in &evalvars {
            symbol_map.get_index(symbol);
        }

        let mut result = Self::expression(&mut symbol_map, &expression, &evalints)
            .0
            .into_iter()
            .filter_map(|(item, count)| {
                if count == 0 {
                    None
                } else {
                    let mut result = item
                        .into_iter()
                        .map(|(index, count)| (symbol_map.get_value(index), count))
                        .collect::<Vec<_>>();

                    result.sort_unstable_by_key(|&(symbol, _)| symbol);

                    let degrees = result.iter().map(|&(_, count)| count).sum::<u8>();

                    Some((result, count, degrees))
                }
            })
            .collect::<Vec<_>>();

        result.sort_unstable_by(|(lhs_item, _, lhs_degrees), (rhs_item, _, rhs_degrees)| {
            rhs_degrees.cmp(lhs_degrees).then_with(|| {
                let key_fn = |&(symbol, count)| (symbol, Reverse(count));
                let lhs_it = lhs_item.iter().map(key_fn);
                let rhs_it = rhs_item.iter().map(key_fn);

                lhs_it.cmp(rhs_it)
            })
        });

        result
            .into_iter()
            .map(|(item, count, _)| {
                let mut result = count.to_string();

                for (symbol, count) in item {
                    for _ in 0..count {
                        result.push('*');
                        result.push_str(symbol);
                    }
                }

                result
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #770](https://leetcode.cn/problems/basic-calculator-iv/description/) · [LeetCode #770](https://leetcode.com/problems/basic-calculator-iv/description/)。
