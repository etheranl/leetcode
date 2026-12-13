# [400. 第 N 位数字 (Nth Digit)](https://leetcode.cn/problems/nth-digit/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/nth-digit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nth-digit/description/) · [源码文件](./400%20Nth%20Digit.js)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你在无限的整数序列&nbsp;<code>[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, ...]</code> 中找出并返回第&nbsp;<code>n</code><em> </em>位上的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 11
<strong>输出：</strong>0
<strong>解释：</strong>第 11 位数字在序列 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, ... 里是 <strong>0 </strong>，它是 10 的一部分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 若将整数逐个拼接成字符串再取第 $n$ 位， $n$ 可达 $2^{31}-1$，整段序列无法物化。
>
> 同一位数的整数所贡献的位数可以闭式求出： $k$ 位数共 $9\times 10^{k-1}$ 个，合计 $k\times 9\times 10^{k-1}$ 位。因此先按 $k$ 从 $1$ 递增，用减法判断 $n$ 落在哪一段，再由剩余偏移算出具体整数及其内部下标。
>
> 必须先扣完整段再定位，才能把「全局第 $n$ 位」化成「某个数的第 $\textit{idx}$ 位」。

位数为 $k$ 的最小整数和最大整数分别为 $10^{k-1}$ 和 $10^k-1$，因此 $k$ 位数的总位数为 $k \times 9 \times 10^{k-1}$。

我们用 $k$ 表示当前数字的位数，用 $\textit{cnt}$ 表示当前位数的数字的总数，初始时 $k=1$, $\textit{cnt}=9$。

每次将 $n$ 减去 $\textit{cnt} \times k$，当 $n$ 小于等于 $\textit{cnt} \times k$ 时，说明 $n$ 对应的数字在当前位数的数字范围内，此时可以计算出对应的数字。

具体做法是，首先计算出 $n$ 对应的是当前位数的哪一个数字，然后计算出是该数字的第几位，从而得到该位上的数字。

时间复杂度 $O(\log_{10} n)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Building the infinite concatenation and indexing the $n$-th character is impossible: $n$ can reach $2^{31}-1$.
>
> Numbers with $k$ digits contribute a closed-form count: $9\times 10^{k-1}$ of them, hence $k\times 9\times 10^{k-1}$ digits. Subtract those blocks while increasing $k$ until $n$ lands inside the current length, then recover the integer and the offset inside it.
>
> The subtraction must finish before locating a concrete number; otherwise a global rank cannot become an index inside one integer.

The smallest and largest integers with $k$ digits are $10^{k-1}$ and $10^k-1$ respectively, so the total number of digits for $k$-digit numbers is $k \times 9 \times 10^{k-1}$.

We use $k$ to represent the number of digits of the current number, and $\textit{cnt}$ to represent the total number of numbers with the current number of digits. Initially, $k=1$, $\textit{cnt}=9$.

Each time we subtract $\textit{cnt} \times k$ from $n$, when $n$ is less than or equal to $\textit{cnt} \times k$, it means that the number corresponding to $n$ is within the range of numbers with the current number of digits. At this time, we can calculate the corresponding number.

The specific method is to first calculate which number of the current number of digits corresponds to $n$, and then calculate which digit of this number it is, so as to get the number on this digit.

The time complexity is $O(\log_{10} n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位序 n"]) --> A["初始化位数 digits = 1, 个数 count = 9, 起始值 start = 1"]
    A --> B{"n 大于 digits * count?"}
    B -->|"是"| C["扣除整段 n -= digits * count，digits 加 1，count 与 start 乘 10"]
    C --> B
    B -->|"否"| D["定位目标整数 number = start + (n - 1) / digits"]
    D --> E["取 number 第 (n - 1) % digits 位数字"]
    E --> Z(["返回该位数字"])
```

## 代码实现 / Implementation

> 源码：[400 Nth Digit.js](./400%20Nth%20Digit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nth-digit/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findNthDigit = function (n) {
  let digits = 1, count = 9, start = 1;
  while (n > digits * count) {
    n -= digits * count;
    digits++;
    count *= 10;
    start *= 10;
  }
  const number = start + Math.floor((n - 1) / digits);
  return Number(String(number)[(n - 1) % digits]);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #400](https://leetcode.cn/problems/nth-digit/description/) · [LeetCode #400](https://leetcode.com/problems/nth-digit/description/)。
