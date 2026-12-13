# [972. 相等的有理数 (Equal Rational Numbers)](https://leetcode.cn/problems/equal-rational-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-rational-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-rational-numbers/description/) | 源码：[JavaScript](./972%20Equal%20Rational%20Numbers.js) · [Go](./972%20Equal%20Rational%20Numbers.go) · [Rust](./972%20Equal%20Rational%20Numbers.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;，每个字符串代表一个非负有理数，只有当它们表示相同的数字时才返回 <code>true</code>&nbsp;。字符串中可以使用括号来表示有理数的重复部分。</p>

<p><strong>有理数</strong>&nbsp;最多可以用三个部分来表示：<em>整数部分</em>&nbsp;<code>&lt;IntegerPart&gt;</code>、<em>小数非重复部分</em>&nbsp;<code>&lt;NonRepeatingPart&gt;</code>&nbsp;和<em>小数重复部分</em>&nbsp;<code>&lt;(&gt;&lt;RepeatingPart&gt;&lt;)&gt;</code>。数字可以用以下三种方法之一来表示：</p>

<ul>
	<li><code>&lt;IntegerPart&gt;</code>&nbsp;
    <ul>
    	<li>例：&nbsp;<code>0</code>&nbsp;,<code>12</code>&nbsp;和&nbsp;<code>123</code>&nbsp;</li>
    </ul>
    </li>
    <li><code>&lt;IntegerPart&gt;&lt;.&gt;&lt;NonRepeatingPart&gt;</code>
    <ul>
    	<li>例： <code>0.5<font color="#333333"><font face="Helvetica Neue, Helvetica, Arial, sans-serif"><span style="font-size:14px"><span style="background-color:#ffffff">&nbsp;, </span></span></font></font></code><font color="#333333"><font face="Helvetica Neue, Helvetica, Arial, sans-serif"><span style="font-size:14px"><span style="background-color:#ffffff"><code>1.</code>&nbsp;,&nbsp;</span></span></font></font><code>2.12</code>&nbsp;和&nbsp;<code>123.0001</code></li>
    </ul>
    </li>
    <li><code>&lt;IntegerPart&gt;&lt;.&gt;&lt;NonRepeatingPart&gt;&lt;(&gt;&lt;RepeatingPart&gt;&lt;)&gt;</code>&nbsp;
    <ul>
    	<li>例： <code>0.1(6)</code> ， <code>1.(9)</code>， <code>123.00(1212)</code></li>
    </ul>
    </li>
</ul>

<p>十进制展开的重复部分通常在一对圆括号内表示。例如：</p>

<ul>
	<li><code>1 / 6 = 0.16666666... = 0.1(6) = 0.1666(6) = 0.166(66)</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "0.(52)", t = "0.5(25)"
<strong>输出：</strong>true
<strong>解释：</strong>因为 "0.(52)" 代表 0.52525252...，而 "0.5(25)" 代表 0.52525252525.....，则这两个字符串表示相同的数字。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "0.1666(6)", t = "0.166(66)"
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "0.9(9)", t = "1."
<strong>输出：</strong>true
<strong>解释：</strong>"0.9(9)" 代表 0.999999999... 永远重复，等于 1 。[<a href="https://baike.baidu.com/item/0.999…/5615429?fr=aladdin" target="_blank">有关说明，请参阅此链接</a>]
"1." 表示数字 1，其格式正确：(IntegerPart) = "1" 且 (NonRepeatingPart) = "" 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每个部分仅由数字组成。</li>
	<li>整数部分&nbsp;<code>&lt;IntegerPart&gt;</code>&nbsp;不会以零开头。（零本身除外）</li>
	<li><code>1 &lt;= &lt;IntegerPart&gt;.length &lt;= 4 </code></li>
	<li><code>0 &lt;= &lt;NonRepeatingPart&gt;.length &lt;= 4 </code></li>
	<li><code>1 &lt;= &lt;RepeatingPart&gt;.length &lt;= 4 </code></li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​​​</span></span></span>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两个带循环节的十进制串可能写法不同却表示同一有理数，例如 $0.9(9)=1$。各段长度至多 $4$，化为分数后比较最稳妥：整数、非循环与循环部分分别写成分子分母，通分后判断相等，并处理循环 $9$ 进位成整数的情形。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two decimals with repeating parts may look different yet denote the same rational, e.g. $0.9(9)=1$. Each part has length at most $4$, so converting to fractions is reliable: write the integer, non-repeating, and repeating pieces as numerators and denominators, reduce, and compare, including the case where a repeating $9$ carries into the integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有理数串 s 与 t"]) --> A["分别拆分整数、非循环小数与括号循环节"]
    A --> B["将三部分通分转换为精确有理分数 (分子, 分母)"]
    B --> C["交叉相乘或约分比较两数分数是否相等"]
    C --> D{"两分数等价?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[972 Equal Rational Numbers.js](./972%20Equal%20Rational%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-rational-numbers/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isRationalEqual = function(s, t) {
  const valueS = parseRational(s);
  const valueT = parseRational(t);
  return Math.abs(valueS - valueT) < 1e-10;

  function parseRational(str) {
    const [integer, decimal] = str.split('.');
    if (!decimal) return parseInt(integer, 10);

    const openParen = decimal.indexOf('(');
    if (openParen === -1) return parseInt(integer, 10) + parseFloat(`0.${decimal}`);

    const nonRepeating = decimal.slice(0, openParen);
    const repeating = decimal.slice(openParen + 1, -1);
    const nonRepeatValue = nonRepeating ? parseFloat(`0.${nonRepeating}`) : 0;
    const repeatValue = parseInt(repeating, 10) / (10 ** repeating.length - 1)
      / (10 ** nonRepeating.length);

    return parseInt(integer, 10) + nonRepeatValue + repeatValue;
  }
};
```

### Go

> 源码：[972 Equal Rational Numbers.go](./972%20Equal%20Rational%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/equal-rational-numbers/description/

import (
	"math"
	"strconv"
	"strings"
)

func isRationalEqual(s string, t string) bool {
	parseRational := func(str string) float64 {
		dotIdx := strings.IndexByte(str, '.')
		if dotIdx == -1 {
			v, _ := strconv.Atoi(str)
			return float64(v)
		}
		intStr := str[:dotIdx]
		decStr := str[dotIdx+1:]
		if decStr == "" {
			v, _ := strconv.Atoi(intStr)
			return float64(v)
		}
		openParen := strings.IndexByte(decStr, '(')
		if openParen == -1 {
			intVal, _ := strconv.Atoi(intStr)
			fracVal, _ := strconv.ParseFloat("0."+decStr, 64)
			return float64(intVal) + fracVal
		}
		nonRepeating := decStr[:openParen]
		repeating := decStr[openParen+1 : len(decStr)-1]

		intVal, _ := strconv.Atoi(intStr)
		nonRepeatVal := 0.0
		if nonRepeating != "" {
			nonRepeatVal, _ = strconv.ParseFloat("0."+nonRepeating, 64)
		}
		repInt, _ := strconv.Atoi(repeating)
		repeatVal := float64(repInt) / (math.Pow10(len(repeating)) - 1) / math.Pow10(len(nonRepeating))
		return float64(intVal) + nonRepeatVal + repeatVal
	}

	return math.Abs(parseRational(s)-parseRational(t)) < 1e-10
}
```

### Rust

> 源码：[972 Equal Rational Numbers.rs](./972%20Equal%20Rational%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-rational-numbers/description/

impl Solution {
    fn parse(s: &str) -> (u32, u32) {
        let mut non_repeating = 0_u32;
        let mut iter = s.bytes();

        loop {
            match iter.next() {
                Some(c @ b'0'..=b'9') => non_repeating = non_repeating * 10 + u32::from(c - b'0'),
                Some(b'.') => break,
                _ => return (non_repeating, 1),
            }
        }

        let mut non_repeating_base = 1;

        loop {
            match iter.next() {
                Some(c @ b'0'..=b'9') => {
                    non_repeating = non_repeating * 10 + u32::from(c - b'0');
                    non_repeating_base *= 10;
                }
                Some(b'(') => break,
                _ => return (non_repeating, non_repeating_base),
            }
        }

        let mut repeating = 0;
        let mut repeating_base = 1;

        while let Some(c @ b'0'..=b'9') = iter.next() {
            repeating = repeating * 10 + u32::from(c - b'0');
            repeating_base *= 10;
        }

        repeating_base -= 1;

        (
            non_repeating * repeating_base + repeating,
            non_repeating_base * repeating_base,
        )
    }

    pub fn is_rational_equal(s: String, t: String) -> bool {
        let lhs = Self::parse(&s);
        let rhs = Self::parse(&t);

        lhs.0 * rhs.1 == lhs.1 * rhs.0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #972](https://leetcode.cn/problems/equal-rational-numbers/description/) · [LeetCode #972](https://leetcode.com/problems/equal-rational-numbers/description/)。
