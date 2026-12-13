# [2523. 范围内最接近的两个质数 (Closest Prime Numbers in Range)](https://leetcode.cn/problems/closest-prime-numbers-in-range/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`素性测试`、`筛法`、`素数筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-prime-numbers-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-prime-numbers-in-range/description/) · [源码文件](./2523%20Closest%20Prime%20Numbers%20in%20Range.js)

## 题目描述

<p>给你两个正整数&nbsp;<code>left</code> 和&nbsp;<code>right</code>&nbsp;，请你找到两个整数&nbsp;<code>num1</code> 和&nbsp;<code>num2</code>&nbsp;，它们满足：</p>

<ul>
	<li><code>left &lt;= nums1 &lt; nums2 &lt;= right&nbsp;</code>&nbsp;。</li>
	<li><code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;都是 <strong><span data-keyword="prime-number">质数</span></strong>&nbsp;。</li>
	<li><code>nums2 - nums1</code>&nbsp;是满足上述条件的质数对中的 <strong>最小值</strong>&nbsp;。</li>
</ul>

<p>请你返回正整数数组&nbsp;<code>ans = [nums1, nums2]</code>&nbsp;。如果有多个整数对满足上述条件，请你返回&nbsp;<code>nums1</code>&nbsp;最小的质数对。如果不存在符合题意的质数对，请你返回&nbsp;<code>[-1, -1]</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>left = 10, right = 19
<b>输出：</b>[11,13]
<b>解释：</b>10 到 19 之间的质数为 11 ，13 ，17 和 19 。
质数对的最小差值是 2 ，[11,13] 和 [17,19] 都可以得到最小差值。
由于 11 比 17 小，我们返回第一个质数对。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>left = 4, right = 6
<b>输出：</b>[-1,-1]
<b>解释：</b>给定范围内只有一个质数，所以题目条件无法被满足。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线性筛

> **思考**
>
> 在 $[\textit{left},\textit{right}]$ 中找差最小的相邻质数对。 $\textit{right}\le 10^6$，对区间内每个数单独判素会重复做试除。
>
> 线性筛一次求出 $[2,\textit{right}]$ 的全部质数，再过滤落在区间内的部分，扫描相邻差并记录最小者。区间内质数不足两个则返回 $[-1,-1]$。

对于给定的范围 $[\textit{left}, \textit{right}]$，我们可以使用线性筛求出所有质数，然后从小到大遍历质数，找到相邻的两个质数，其差值最小的质数对即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n = \textit{right}$。

## Solution Explanation (English)

### Solution 1: Linear Sieve

> **Thinking**
>
> Find the adjacent prime pair in $[\textit{left},\textit{right}]$ with the smallest gap. $\textit{right}\le 10^6$, so trial-dividing every integer in the range repeats a great deal of work.
>
> A linear sieve produces every prime up to $\textit{right}$. Keep those inside the interval and scan consecutive gaps. Fewer than two primes yields $[-1,-1]$.

For the given range $[\textit{left}, \textit{right}]$, we can use the linear sieve method to find all prime numbers. Then, we traverse the prime numbers in ascending order to find the pair of adjacent prime numbers with the smallest difference, which will be the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n = \textit{right}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间范围 left 与 right"]) --> A["线性筛标记 [2, right] 内全部质数"]
    A --> B["收集落在 [left, right] 内的质数序列"]
    B --> C{"区间内质数个数 ≥ 2?"}
    C -->|"否"| Z1(["不足一对，返回 [-1, -1]"])
    C -->|"是"| D["扫描相邻质数对 (p1, p2)"]
    D --> E["更新差值 p2 - p1 最小的一对"]
    E --> Z2(["返回最接近质数对"])
```

## 代码实现 / Implementation

> 源码：[2523 Closest Prime Numbers in Range.js](./2523%20Closest%20Prime%20Numbers%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-prime-numbers-in-range/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var closestPrimes = function(left, right) {
  const group = new Uint8Array(right + 1).fill(1);
  let result = [-1, -1];

  group[0] = group[1] = 0;
  for (let i = 2; i * i <= right; i++) {
    if (group[i]) {
      for (let j = i * i; j <= right; j += i) {
        group[j] = 0;
      }
    }
  }
  for (let i = Math.max(2, left), prev = -1, min = Infinity; i <= right; i++) {
    if (group[i]) {
      if (prev !== -1 && i - prev < min) {
        min = i - prev;
        result = [prev, i];
      }
      prev = i;
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2523](https://leetcode.cn/problems/closest-prime-numbers-in-range/description/) · [LeetCode #2523](https://leetcode.com/problems/closest-prime-numbers-in-range/description/)。
