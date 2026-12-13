# [878. 第 N 个神奇数字 (Nth Magical Number)](https://leetcode.cn/problems/nth-magical-number/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`、`容斥原理`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/nth-magical-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nth-magical-number/description/) · [源码文件](./878%20Nth%20Magical%20Number.js)

## 题目描述

<p>一个正整数如果能被 <code>a</code> 或 <code>b</code> 整除，那么它是神奇的。</p>

<p>给定三个整数 <code>n</code> ,&nbsp;<code>a</code> , <code>b</code> ，返回第 <code>n</code> 个神奇的数字。因为答案可能很大，所以返回答案&nbsp;<strong>对&nbsp;</strong><code>10<sup>9</sup>&nbsp;+ 7</code> <strong>取模&nbsp;</strong>后的值。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1, a = 2, b = 3
<strong>输出：</strong>2
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, a = 2, b = 3
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>2 &lt;= a, b &lt;= 4 * 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：数学 + 二分查找

> **思考**
>
> 第 $n$ 个能被 $a$ 或 $b$ 整除的正整数， $n$ 达 $10^9$。直接按倍数枚举过慢。不超过 $x$ 的神奇数个数为 $x/a+x/b-x/\textit{lcm}(a,b)$，该函数对 $x$ 单调。
>
> 在足够大的上界上二分最小的 $x$ 使计数达到 $n$，再取模。上界取 $(a+b)\cdot n$ 已覆盖。

根据题目描述，神奇数字是能被 $a$ 或 $b$ 整除的正整数。

而我们知道，对于任意正整数 $x$，在 $[1,..x]$ 范围内，能被 $a$ 整除的数有 $\lfloor \frac{x}{a} \rfloor$ 个，能被 $b$ 整除的数有 $\lfloor \frac{x}{b} \rfloor$ 个，能被 $a$ 和 $b$ 同时整除的数有 $\lfloor \frac{x}{c} \rfloor$ 个，其中 $c$ 是 $a$ 和 $b$ 的最小公倍数。最小公倍数的计算公式为 $c = \textit{lcm}(a, b) = \frac{a \times b}{\gcd(a, b)}$。

因此，对于任意正整数 $x$，在 $[1,..x]$ 范围内，神奇数字的个数为：

$$
\lfloor \frac{x}{a} \rfloor + \lfloor \frac{x}{b} \rfloor - \lfloor \frac{x}{c} \rfloor
$$

为什么要减去 $\lfloor \frac{x}{c} \rfloor$ 呢？可以这样理解，在 $[1,..x]$ 范围内，能被 $a$ 和 $b$ 同时整除的数，它们既能被 $a$ 整除，也能被 $b$ 整除，因此它们被计算了两次，需要减去一次。

题目要我们找到第 $n$ 个神奇数字，也即是说，要找到一个最小的正整数 $x$，使得以下式子成立：

$$
\lfloor \frac{x}{a} \rfloor + \lfloor \frac{x}{b} \rfloor - \lfloor \frac{x}{c} \rfloor \geq n
$$

随着 $x$ 的增大，神奇数字的个数也会增大，因此我们可以使用二分查找的方法，找到最小的正整数 $x$，使得上述式子成立。

注意答案的取模操作。

时间复杂度 $O(\log M)$，空间复杂度 $O(1)$。其中 $M$ 是二分查找的上界，本题可以取 $M=(a+b) \times n$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $n$-th positive integer divisible by $a$ or $b$, with $n$ up to $10^9$. Listing multiples is too slow. The count of magical numbers $\le x$ is $x/a+x/b-x/\textit{lcm}(a,b)$, monotone in $x$.
>
> Binary-search the least $x$ whose count is $n$, then reduce modulo $10^9+7$. The bound $(a+b)\cdot n$ is sufficient.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, a, b"]) --> A["计算最小公倍数 lcm = a × b / gcd(a, b)"]
    A --> B["设二分区间 l = 1, r = min(a, b) × n"]
    B --> C{"l 小于 r?"}
    C -->|"是"| D["容斥算个数 cnt = mid/a + mid/b - mid/lcm"]
    D --> E{"cnt ≥ n?"}
    E -->|"是"| F["收缩右界 r = mid"]
    E -->|"否"| G["收缩左界 l = mid + 1"]
    F --> C
    G --> C
    C -->|"否"| Z(["返回 l % (10^9 + 7)"])
```

## 代码实现 / Implementation

> 源码：[878 Nth Magical Number.js](./878%20Nth%20Magical%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nth-magical-number/description/
 */

/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 */
var nthMagicalNumber = function(n, a, b) {
  const MOD = 1e9 + 7;
  const lcm = (a * b) / gcd(a, b);
  const cycleNumbers = lcm / a + lcm / b - 1;
  const cycles = Math.floor(n / cycleNumbers);
  const remainder = n % cycleNumbers;

  const result = (cycles * lcm) % MOD;
  if (remainder === 0) return result;

  let left = 1;
  let right = lcm;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    const count = Math.floor(mid / a) + Math.floor(mid / b) - Math.floor(mid / lcm);
    if (count < remainder) left = mid + 1;
    else right = mid;
  }

  return (result + left) % MOD;

  function gcd(x, y) {
    return y === 0 ? x : gcd(y, x % y);
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #878](https://leetcode.cn/problems/nth-magical-number/description/) · [LeetCode #878](https://leetcode.com/problems/nth-magical-number/description/)。
