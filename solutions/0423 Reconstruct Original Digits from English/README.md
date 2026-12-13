# [423. 从英文中重建数字 (Reconstruct Original Digits from English)](https://leetcode.cn/problems/reconstruct-original-digits-from-english/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reconstruct-original-digits-from-english/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reconstruct-original-digits-from-english/description/) · [源码文件](./423%20Reconstruct%20Original%20Digits%20from%20English.js)

## 题目描述

<p>给你一个字符串 <code>s</code> ，其中包含字母顺序打乱的用英文单词表示的若干数字（<code>0-9</code>）。按 <strong>升序</strong> 返回原始的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "owoztneoer"
<strong>输出：</strong>"012"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "fviefuro"
<strong>输出：</strong>"45"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>["e","g","f","i","h","o","n","s","r","u","t","w","v","x","z"]</code> 这些字符之一</li>
	<li><code>s</code> 保证是一个符合题目要求的字符串</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 英文数字的字母互相重叠，不能按单词顺序贪心匹配。若干字母却只属于一个数字。
>
> $\texttt{z}$ 只在 zero， $\texttt{w}$ 只在 two， $\texttt{u}$ 只在 four， $\texttt{x}$ 只在 six， $\texttt{g}$ 只在 eight。扣掉这些之后， $\texttt{h}$、 $\texttt{f}$、 $\texttt{s}$ 分别确定 three、five、seven，最后用 $\texttt{o}$、 $i$ 确定 one、nine。
>
> 按「唯一字母」的偏序计数，每个数字的个数被线性方程组唯一确定，再按 $0$ 到 $9$ 拼回字符串。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> English digit words overlap, so matching words in order is unsafe. A few letters belong to only one digit.
>
> $\texttt{z}$ is unique to zero, $\texttt{w}$ to two, $\texttt{u}$ to four, $\texttt{x}$ to six, $\texttt{g}$ to eight. After subtracting those, $\texttt{h}$, $\texttt{f}$, $\texttt{s}$ give three, five, seven, and finally $\texttt{o}$ and $i$ give one and nine.
>
> Counting along that unique-letter order solves a triangular system; concatenate digits from $0$ to $9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入打乱英文数字字符串 s"]) --> A["统计字符串中每个字母的出现次数"]
    A --> B["按独有字母 z w u x g 确定 0 2 4 6 8 数量"]
    B --> C["用 h f s 扣除已知数字后确定 3 5 7 数量"]
    C --> D["用 o 和 i 扣除已知数字后确定 1 与 9 数量"]
    D --> E["按数字 0 到 9 升序重复拼接结果字符串"]
    E --> Z(["返回重建后的数字串"])
```

## 代码实现 / Implementation

> 源码：[423 Reconstruct Original Digits from English.js](./423%20Reconstruct%20Original%20Digits%20from%20English.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reconstruct-original-digits-from-english/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var originalDigits = function (s) {
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  const c = (ch) => count[ch] || 0;
  const digits = new Array(10).fill(0);
  digits[0] = c('z');
  digits[2] = c('w');
  digits[4] = c('u');
  digits[6] = c('x');
  digits[8] = c('g');
  digits[3] = c('h') - digits[8];
  digits[5] = c('f') - digits[4];
  digits[7] = c('s') - digits[6];
  digits[1] = c('o') - digits[0] - digits[2] - digits[4];
  digits[9] = c('i') - digits[5] - digits[6] - digits[8];
  return digits.map((n, d) => String(d).repeat(n)).join('');
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #423](https://leetcode.cn/problems/reconstruct-original-digits-from-english/description/) · [LeetCode #423](https://leetcode.com/problems/reconstruct-original-digits-from-english/description/)。
