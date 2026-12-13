# [166. 分数到小数 (Fraction to Recurring Decimal)](https://leetcode.cn/problems/fraction-to-recurring-decimal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/fraction-to-recurring-decimal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fraction-to-recurring-decimal/description/) | 源码：[JavaScript](./166%20Fraction%20to%20Recurring%20Decimal.js) · [Go](./166%20Fraction%20to%20Recurring%20Decimal.go) · [Rust](./166%20Fraction%20to%20Recurring%20Decimal.rs)

## 题目描述

<p>给定两个整数，分别表示分数的分子&nbsp;<code>numerator</code> 和分母 <code>denominator</code>，以 <strong>字符串形式返回小数</strong> 。</p>

<p>如果小数部分为循环小数，则将循环的部分括在括号内。</p>

<p>如果存在多个答案，只需返回 <strong>任意一个</strong> 。</p>

<p>对于所有给定的输入，<strong>保证</strong> 答案字符串的长度小于 <code>10<sup>4</sup></code> 。</p>

<p><strong>注意</strong>，如果分数可以表示为有限长度的字符串，则 <strong>必须</strong> 返回它。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>numerator = 1, denominator = 2
<strong>输出：</strong>"0.5"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>numerator = 2, denominator = 1
<strong>输出：</strong>"2"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>numerator = 4, denominator = 333
<strong>输出：</strong>"0.(012)"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;=&nbsp;numerator, denominator &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>denominator != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 哈希表

> **思考**
>
> 把分数转成小数，循环节要加括号。长除法产生循环，当且仅当余数重复。先处理符号与整数部分；小数阶段用哈希表记下每个余数第一次出现的位置，余数再现则在该位置插入括号。余数为 $0$ 则是有限小数。

我们首先判断 $\textit{numerator}$ 是否为 $0$，如果是，则直接返回 `"0"`。

接着我们判断 $\textit{numerator}$ 和 $\textit{denominator}$ 是否异号，如果是，则结果为负数，我们将结果的第一个字符设为 `"-"`。

然后我们将 $\textit{numerator}$ 和 $\textit{denominator}$ 取绝对值，分别记为 $a$ 和 $b$。由于分子和分母的范围为 $[-2^{31}, 2^{31} - 1]$，直接取绝对值可能会溢出，因此我们将 $a$ 和 $b$ 都转换为长整型。

接着我们计算整数部分，即 $a$ 除以 $b$ 的整数部分，将其转换为字符串并添加到结果中。然后我们将 $a$ 取余 $b$，记为 $a$。

如果 $a$ 为 $0$，说明结果为整数，直接返回结果。

接着我们计算小数部分，我们使用哈希表 $d$ 记录每个余数对应的结果的长度。我们不断将 $a$ 乘以 $10$，然后将 $a$ 除以 $b$ 的整数部分添加到结果中，然后将 $a$ 取余 $b$，记为 $a$。如果 $a$ 为 $0$，说明结果为有限小数，直接返回结果。如果 $a$ 在哈希表中出现过，说明结果为循环小数，我们找到循环的起始位置，将结果插入括号中，然后返回结果。

时间复杂度 $O(l)$，空间复杂度 $O(l)$。其中 $l$ 为结果的长度，本题中 $l < 10^4$。

## Solution Explanation (English)

### Solution 1: Mathematics + Hash Table

> **Thinking**
>
> Write a fraction as a decimal and wrap the repeating part. Long division repeats iff a remainder repeats. Handle the sign and the integer part first. During the fraction, map each remainder to the first index it appeared; a repeat inserts parentheses there. Remainder $0$ is a terminating decimal.

First, we check if the $\textit{numerator}$ is $0$. If it is, we return `"0"` directly.

Next, we check if the $\textit{numerator}$ and $\textit{denominator}$ have different signs. If they do, the result is negative, and we set the first character of the result to `"-"`.

Then we take the absolute values of the $\textit{numerator}$ and $\textit{denominator}$, denoted as $a$ and $b$. Since the range of the numerator and denominator is $[-2^{31}, 2^{31} - 1]$, taking the absolute value directly may cause overflow, so we convert both $a$ and $b$ to long integers.

Next, we calculate the integer part, which is the integer part of $a$ divided by $b$, convert it to a string, and add it to the result. Then we take the remainder of $a$ divided by $b$, denoted as $a$.

If $a$ is $0$, it means the result is an integer, and we return the result directly.

Next, we calculate the decimal part. We use a hash table $d$ to record the length of the result corresponding to each remainder. We continuously multiply $a$ by $10$, then add the integer part of $a$ divided by $b$ to the result, then take the remainder of $a$ divided by $b$, denoted as $a$. If $a$ is $0$, it means the result is a finite decimal, and we return the result directly. If $a$ has appeared in the hash table, it means the result is a recurring decimal. We find the starting position of the cycle, insert the result into parentheses, and then return the result.

The time complexity is $O(l)$, and the space complexity is $O(l)$, where $l$ is the length of the result. In this problem, $l < 10^4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入分子 numerator 与分母 denominator"]) --> A["判零并确定异号负号, 拼接整数商部分"]
    A --> B["取余数 r, 初始化余数位置映射表 map"]
    B --> C{"r 等于 0?"}
    C -->|"是"| Z(["返回有限小数结果"])
    C -->|"否"| D{"map 中是否已记录 r?"}
    D -->|"是"| E(["在首次出现下标插左括号, 末尾加右括号返回"])
    D -->|"否"| F["记录 r 位置, r *= 10 算商位并更新余数"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[166 Fraction to Recurring Decimal.js](./166%20Fraction%20to%20Recurring%20Decimal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fraction-to-recurring-decimal/description/
 */

/**
 * @param {number} numerator
 * @param {number} denominator
 * @return {string}
 */
var fractionToDecimal = function (numerator, denominator) {
  if (numerator === 0) return '0';
  let result = (numerator < 0) !== (denominator < 0) ? '-' : '';
  let n = Math.abs(numerator);
  const d = Math.abs(denominator);
  result += Math.floor(n / d);
  n %= d;
  if (n === 0) return result;
  result += '.';
  const seen = new Map();
  while (n !== 0) {
    if (seen.has(n)) {
      const idx = seen.get(n);
      return result.slice(0, idx) + '(' + result.slice(idx) + ')';
    }
    seen.set(n, result.length);
    n *= 10;
    result += Math.floor(n / d);
    n %= d;
  }
  return result;
};
```

### Go

> 源码：[166 Fraction to Recurring Decimal.go](./166%20Fraction%20to%20Recurring%20Decimal.go)

```go
// @desc see:https://leetcode.com/problems/fraction-to-recurring-decimal/description/

func fractionToDecimal(numerator int, denominator int) string {
	if numerator == 0 {
		return "0"
	}
	ans := ""
	if (numerator > 0) != (denominator > 0) {
		ans += "-"
	}
	a := int64(numerator)
	b := int64(denominator)
	a = abs(a)
	b = abs(b)
	ans += strconv.FormatInt(a/b, 10)
	a %= b
	if a == 0 {
		return ans
	}
	ans += "."
	d := make(map[int64]int)
	for a != 0 {
		if pos, ok := d[a]; ok {
			ans = ans[:pos] + "(" + ans[pos:] + ")"
			break
		}
		d[a] = len(ans)
		a *= 10
		ans += strconv.FormatInt(a/b, 10)
		a %= b
	}
	return ans
}

func abs(x int64) int64 {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[166 Fraction to Recurring Decimal.rs](./166%20Fraction%20to%20Recurring%20Decimal.rs)

```rust
// @desc see:https://leetcode.com/problems/fraction-to-recurring-decimal/description/

use std::collections::HashMap;

impl Solution {
    pub fn fraction_to_decimal(numerator: i32, denominator: i32) -> String {
        if numerator == 0 {
            return "0".to_string();
        }
        let mut ans = String::new();

        let neg = (numerator > 0) ^ (denominator > 0);
        if neg {
            ans.push('-');
        }

        let mut a = (numerator as i64).abs();
        let b = (denominator as i64).abs();

        ans.push_str(&(a / b).to_string());
        a %= b;

        if a == 0 {
            return ans;
        }

        ans.push('.');

        let mut d: HashMap<i64, usize> = HashMap::new();
        while a != 0 {
            if let Some(&pos) = d.get(&a) {
                ans.insert(pos, '(');
                ans.push(')');
                break;
            }
            d.insert(a, ans.len());
            a *= 10;
            ans.push_str(&(a / b).to_string());
            a %= b;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #166](https://leetcode.cn/problems/fraction-to-recurring-decimal/description/) · [LeetCode #166](https://leetcode.com/problems/fraction-to-recurring-decimal/description/)。
