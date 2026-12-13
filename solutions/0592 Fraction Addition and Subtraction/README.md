# [592. 分数加减运算 (Fraction Addition and Subtraction)](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`最大公约数`、`模拟`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fraction-addition-and-subtraction/description/) · [源码文件](./592%20Fraction%20Addition%20and%20Subtraction.js)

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

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #592](https://leetcode.cn/problems/fraction-addition-and-subtraction/description/) · [LeetCode #592](https://leetcode.com/problems/fraction-addition-and-subtraction/description/)。
