# [537. 复数乘法 (Complex Number Multiplication)](https://leetcode.cn/problems/complex-number-multiplication/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/complex-number-multiplication/description/) · [LeetCode 英文题面](https://leetcode.com/problems/complex-number-multiplication/description/) · [源码文件](./537%20Complex%20Number%20Multiplication.js)

## 题目描述

<p><a href="https://baike.baidu.com/item/%E5%A4%8D%E6%95%B0/254365?fr=aladdin" target="_blank">复数</a> 可以用字符串表示，遵循 <code>"<strong>实部</strong>+<strong>虚部</strong>i"</code> 的形式，并满足下述条件：</p>

<ul>
	<li><code>实部</code> 是一个整数，取值范围是 <code>[-100, 100]</code></li>
	<li><code>虚部</code> 也是一个整数，取值范围是 <code>[-100, 100]</code></li>
	<li><code>i<sup>2</sup> == -1</code></li>
</ul>

<p>给你两个字符串表示的复数 <code>num1</code> 和 <code>num2</code> ，请你遵循复数表示形式，返回表示它们乘积的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = "1+1i", num2 = "1+1i"
<strong>输出：</strong>"0+2i"
<strong>解释：</strong>(1 + i) * (1 + i) = 1 + i2 + 2 * i = 2i ，你需要将它转换为 0+2i 的形式。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = "1+-1i", num2 = "1+-1i"
<strong>输出：</strong>"0+-2i"
<strong>解释：</strong>(1 - i) * (1 - i) = 1 + i2 - 2 * i = -2i ，你需要将它转换为 0+-2i 的形式。 
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>num1</code> 和 <code>num2</code> 都是有效的复数表示。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 复数乘法有闭式 $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$。输入已是 `a+bi` 形式，拆出四个整数即可套公式。
>
> 去掉末尾 `i` 再按 `+` 分割，得到实部虚部；按公式计算后格式化回去。无需模拟多项式展开。

我们可以将复数字符串转换成对应的实部 $a$ 和虚部 $b$，然后根据复数乘法的公式 $(a_1 + b_1i) \times (a_2 + b_2i) = (a_1a_2 - b_1b_2) + (a_1b_2 + a_2b_1)i$ 计算出结果。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Complex multiplication is $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$. The input is already `a+bi`, so four integers suffice.
>
> Strip the trailing `i`, split on `+`, apply the formula, and format. No polynomial expansion is required.

We can convert the complex number string into its real part $a$ and imaginary part $b$, and then use the formula for complex number multiplication $(a_1 + b_1i) \times (a_2 + b_2i) = (a_1a_2 - b_1b_2) + (a_1b_2 + a_2b_1)i$ to calculate the result.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入复数字符串 num1 与 num2"]) --> A["去掉末尾 i 并按 + 分割解析实部与虚部"]
    A --> B["得到 (a, b) 与 (c, d)"]
    B --> C["套用复数乘法公式实部 ac - bd, 虚部 ad + bc"]
    C --> Z(["格式化拼接为 实部+虚部i 返回"])
```

## 代码实现 / Implementation

> 源码：[537 Complex Number Multiplication.js](./537%20Complex%20Number%20Multiplication.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/complex-number-multiplication/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function (num1, num2) {
  const parse = (s) => s.slice(0, -1).split('+').map(Number);
  const [a, b] = parse(num1), [c, d] = parse(num2);
  return (a * c - b * d) + '+' + (a * d + b * c) + 'i';
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #537](https://leetcode.cn/problems/complex-number-multiplication/description/) · [LeetCode #537](https://leetcode.com/problems/complex-number-multiplication/description/)。
