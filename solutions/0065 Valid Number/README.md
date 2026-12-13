# [65. 有效数字 (Valid Number)](https://leetcode.cn/problems/valid-number/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-number/description/) · [源码文件](./65%20Valid%20Number.js)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>&nbsp;，返回&nbsp;<code>s</code>&nbsp;是否是一个 <strong>有效数字</strong>。</p>

<p>例如，下面的都是有效数字：<code>"2", "0089", "-0.1", "+3.14", "4.", "-.9", "2e10", "-90E3", "3e+7", "+6e-1", "53.5e93", "-123.456e789"</code>，而接下来的不是：<code>"abc", "1a", "1e", "e3", "99e2.5", "--6", "-+3", "95a54e53"</code>。</p>

<p>一般的，一个 <strong>有效数字</strong>&nbsp;可以用以下的规则之一定义：</p>

<ol>
	<li>一个 <strong>整数</strong> 后面跟着一个 <strong>可选指数</strong>。</li>
	<li>一个 <strong>小数</strong> 后面跟着一个&nbsp;<strong>可选指数</strong>。</li>
</ol>

<p>一个 <strong>整数</strong> 定义为一个&nbsp;<strong>可选符号</strong>&nbsp;<code>'-'</code>&nbsp;或&nbsp;<code>'+'</code>&nbsp;后面跟着 <strong>数字</strong>。</p>

<p>一个 <strong>小数</strong>&nbsp;定义为一个&nbsp;<strong>可选符号&nbsp;</strong><code>'-'</code>&nbsp;或&nbsp;<code>'+'</code>&nbsp;后面跟着下述规则：</p>

<ol>
	<li><strong>数字&nbsp;</strong>后跟着一个 <strong>小数点&nbsp;<code>.</code></strong>。</li>
	<li><strong>数字&nbsp;</strong>后跟着一个 <strong>小数点&nbsp;<code>.</code>&nbsp;</strong>再跟着<strong> 数位</strong>。</li>
	<li>一个 <strong>小数点&nbsp;<code>.</code>&nbsp;</strong>后跟着<strong> 数位</strong>。</li>
</ol>

<p><strong>指数</strong> 定义为指数符号 <code>'e'</code> 或 <code>'E'</code>，后面跟着一个 <b>整数</b>。</p>

<p><strong>数字</strong>&nbsp;定义为一个或多个数位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "0"</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "e"</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "."</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 20</code></li>
	<li><code>s</code> 仅含英文字母（大写和小写），数字（<code>0-9</code>），加号 <code>'+'</code> ，减号 <code>'-'</code> ，或者点 <code>'.'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 有效数字由可选符号、整数或小数，以及可选指数组成，形态较多。字符串长度 $n \le 20$，用正则或语言自带的解析函数即可判定，但题目要求自行实现。
>
> 规则彼此约束：小数点不能出现在指数部分，`e` 或 `E` 前后均须有数字，指数仍可带符号，单独的 `.` 或 `+` 均不合法。因此从左至右扫描一遍即可：先处理开头的符号，再用 $\textit{dot}$ 与 $e$ 分别限制小数点与指数至多出现一次，遇非法字符或位置立即返回。额外空间为常数。

首先，我们判断字符串是否以正负号开头，如果是，将指针 $i$ 向后移动一位。如果此时指针 $i$ 已经到达字符串末尾，说明字符串只有一个正负号，返回 `false`。

如果当前指针 $i$ 指向的字符是小数点，并且小数点后面没有数字，或者小数点后是一个 `e` 或 `E`，返回 `false`。

接着，我们用两个变量 $\textit{dot}$ 和 $e$ 分别记录小数点和 `e` 或 `E` 的个数。

用指针 $j$ 指向当前字符：

- 如果当前字符是小数点，并且此前出现过小数点或者 `e` 或 `E`，返回 `false`。否则，我们将 $\textit{dot}$ 加一；
- 如果当前字符是 `e` 或 `E`，并且此前出现过 `e` 或 `E`，或者当前字符是开头或结尾，返回 `false`。否则，我们将 $e$ 加一；然后判断下一个字符是否是正负号，如果是，将指针 $j$ 向后移动一位。如果此时指针 $j$ 已经到达字符串末尾，返回 `false`；
- 如果当前字符不是数字，返回 `false`。

遍历完字符串后，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> A valid number has many shapes: an optional sign, an integer or decimal, then an optional exponent. $n \le 20$, so a regex or a language parser would pass, but we must decide ourselves.
>
> The bottleneck is how the rules cross: a decimal point cannot appear in the exponent, `e` needs digits on both sides, the exponent may have its own sign, and a lone `.` or `+` is illegal.
>
> One left-to-right scan is enough: eat a leading sign, then count $\textit{dot}$ and $e$ so each appears at most once, and reject as soon as a character or position is illegal. Linear time, constant extra space.

First, we check if the string starts with a positive or negative sign. If it does, we move the pointer $i$ one step forward. If the pointer $i$ has reached the end of the string at this point, it means the string only contains a positive or negative sign, so we return `false`.

If the character pointed to by the current pointer $i$ is a decimal point, and there is no number after the decimal point, or if there is an `e` or `E` after the decimal point, we return `false`.

Next, we use two variables $\textit{dot}$ and $e$ to record the number of decimal points and `e` or `E` respectively.

We use pointer $j$ to point to the current character:

- If the current character is a decimal point, and a decimal point or `e` or `E` has appeared before, return `false`. Otherwise, we increment $\textit{dot}$ by one;
- If the current character is `e` or `E`, and `e` or `E` has appeared before, or if the current character is at the beginning or end of the string, return `false`. Otherwise, we increment $e$ by one; then check if the next character is a positive or negative sign, if it is, move the pointer $j$ one step forward. If the pointer $j$ has reached the end of the string at this point, return `false`;
- If the current character is not a number, return `false`.

After traversing the string, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 seenDigit, seenDot, seenExp 为 false"]
    A --> B["从左至右遍历字符 ch"]
    B --> C{"判断字符 ch 类型"}
    C -->|"数字"| D["置 seenDigit = true"]
    C -->|"小数点或指数"| E["若重复出现或位置非法返回 false, 否则标记"]
    C -->|"符号或非法字符"| F["非开头且非紧跟指数的符号或非法字符返回 false"]
    D --> B
    E --> B
    B -->|"扫描完成"| Z(["返回 seenDigit 确保至少含数字"])
```

## 代码实现 / Implementation

> 源码：[65 Valid Number.js](./65%20Valid%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-number/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isNumber = function (s) {
  let seenDigit = false, seenDot = false, seenExp = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch >= '0' && ch <= '9') seenDigit = true;
    else if (ch === '+' || ch === '-') {
      if (i > 0 && s[i - 1] !== 'e' && s[i - 1] !== 'E') return false;
    } else if (ch === '.') {
      if (seenDot || seenExp) return false;
      seenDot = true;
    } else if (ch === 'e' || ch === 'E') {
      if (seenExp || !seenDigit) return false;
      seenExp = true;
      seenDigit = false;
    } else return false;
  }
  return seenDigit;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #65](https://leetcode.cn/problems/valid-number/description/) · [LeetCode #65](https://leetcode.com/problems/valid-number/description/)。
