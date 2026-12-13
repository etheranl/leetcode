# [866. 回文质数 (Prime Palindrome)](https://leetcode.cn/problems/prime-palindrome/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`素性测试`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-palindrome/description/) · [源码文件](./866%20Prime%20Palindrome.js)

## 题目描述

<p>给你一个整数 <code>n</code> ，返回大于或等于 <code>n</code> 的最小&nbsp;<stron><strong>回文质数</strong></stron>。</p>
<!-- 一个整数是素数的定义，以及1不是素数的说明 -->

<p>一个整数如果恰好有两个除数：<code>1</code> 和它本身，那么它是 <strong>质数</strong> 。注意，<code>1</code> 不是质数。</p>

<ul>
	<li>例如，<code>2</code>、<code>3</code>、<code>5</code>、<code>7</code>、<code>11</code> 和 <code>13</code> 都是质数。</li>
</ul>

<p>一个整数如果从左向右读和从右向左读是相同的，那么它是<strong> 回文数 </strong>。</p>

<ul>
	<li>例如，<code>101</code> 和 <code>12321</code> 都是回文数。</li>
</ul>

<p>测试用例保证答案总是存在，并且在 <code>[2, 2 * 10<sup>8</sup>]</code> 范围内。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 6
<strong>输出：</strong>7
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 8
<strong>输出：</strong>11
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 13
<strong>输出：</strong>101
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 求不小于 $n$ 的最小回文素数。 $n$ 达 $10^8$，从 $n$ 起逐个判断素数在最坏情况下偏慢，但偶数位数回文必被 $11$ 整除。
>
> 因此在 $(10^7,10^8)$ 直接跳到 $10^8$。其余情况递增并同时检测回文与素性，保证找到的第一个即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the smallest palindromic prime $\ge n$. $n$ can be $10^8$; testing every integer is wasteful because even-length palindromes are divisible by $11$.
>
> Skip the range $(10^7,10^8)$ straight to $10^8$. Elsewhere increment, testing palindrome and primality, and return the first hit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起始整数 n"]) --> A{"位数为偶数且大于 11?"}
    A -->|"是"| B["必被 11 整除，直接跳至下一奇数位起点"]
    B --> A
    A -->|"否"| C{"当前数为回文数且为素数?"}
    C -->|"是"| Z(["返回首个满足条件的回文素数"])
    C -->|"否"| D["候选数加 1 继续检验"]
    D --> A
```

## 代码实现 / Implementation

> 源码：[866 Prime Palindrome.js](./866%20Prime%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-palindrome/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var primePalindrome = function(start) {
  while (true) {
    const numStr = start.toString();
    if (numStr.length % 2 === 0 && start > 11) {
      start = 10 ** Math.ceil(Math.log10(start + 1));
      continue;
    }
    if (!isPalindrome(numStr)) {
      start++;
      continue;
    }
    if (isPrime(start)) return start;
    start++;
  }
};

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num) + 1; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left++] !== str[right--]) return false;
  }
  return true;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #866](https://leetcode.cn/problems/prime-palindrome/description/) · [LeetCode #866](https://leetcode.com/problems/prime-palindrome/description/)。
