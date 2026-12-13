# [273. 整数转换英文表示 (Integer to English Words)](https://leetcode.cn/problems/integer-to-english-words/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/integer-to-english-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integer-to-english-words/description/) · [源码文件](./273%20Integer%20to%20English%20Words.js)

## 题目描述

<p>将非负整数 <code>num</code> 转换为其对应的英文表示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 123
<strong>输出：</strong>"One Hundred Twenty Three"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 12345
<strong>输出：</strong>"Twelve Thousand Three Hundred Forty Five"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = 1234567
<strong>输出：</strong>"One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 英文读法按千分位分组：Billion、Million、Thousand。每组至多三位数，可用二十以内、整十与 Hundred 拼出。
>
> $0$ 单独返回 Zero；从高到低取每组非零块，调用 $\textit{transfer}$ 后再接单位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> English names group by thousands: Billion, Million, Thousand. Each block has at most three digits and is built from the teens table, the tens table, and Hundred.
>
> $0$ is Zero. From high to low, convert each nonempty block with $\textit{transfer}$ and append the scale word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A{"num 等于 0 ?"}
    A -->|"是"| B(["直接返回 'Zero'"])
    A -->|"否"| C["按十亿、百万、千、个四组每三位拆分 num"]
    C --> D["对每个非零三位块调用三位转换函数"]
    D --> E["组合百位、整十与二十以内词汇并附量级单位"]
    E --> Z(["拼接非空段落并清理首尾空格返回"])
```

## 代码实现 / Implementation

> 源码：[273 Integer to English Words.js](./273%20Integer%20to%20English%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integer-to-english-words/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function (num) {
  if (num === 0) return 'Zero';
  const below20 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const units = ['', 'Thousand', 'Million', 'Billion'];
  const chunk = (n) => {
    const words = [];
    if (n >= 100) {
      words.push(below20[Math.floor(n / 100)], 'Hundred');
      n %= 100;
    }
    if (n >= 20) {
      words.push(tens[Math.floor(n / 10)]);
      n %= 10;
    }
    if (n > 0) words.push(below20[n]);
    return words;
  };
  const parts = [];
  for (let i = 0; num > 0; i++, num = Math.floor(num / 1000)) {
    const rest = num % 1000;
    if (rest === 0) continue;
    parts.unshift(...chunk(rest), ...(units[i] ? [units[i]] : []));
  }
  return parts.join(' ');
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #273](https://leetcode.cn/problems/integer-to-english-words/description/) · [LeetCode #273](https://leetcode.com/problems/integer-to-english-words/description/)。
