# [2426. 满足不等式的数对数目 (Number of Pairs Satisfying Inequality)](https://leetcode.cn/problems/number-of-pairs-satisfying-inequality/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-pairs-satisfying-inequality/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/description/) · [源码文件](./2426%20Number%20of%20Pairs%20Satisfying%20Inequality.js)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，两个数组的大小都为&nbsp;<code>n</code>&nbsp;，同时给你一个整数&nbsp;<code>diff</code>&nbsp;，统计满足以下条件的&nbsp;<strong>数对&nbsp;</strong><code>(i, j)</code>&nbsp;：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;= n - 1</code>&nbsp;<b>且</b></li>
	<li><code>nums1[i] - nums1[j] &lt;= nums2[i] - nums2[j] + diff</code>.</li>
</ul>

<p>请你返回满足条件的 <strong>数对数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [3,2,5], nums2 = [2,2,1], diff = 1
<b>输出：</b>3
<strong>解释：</strong>
总共有 3 个满足条件的数对：
1. i = 0, j = 1：3 - 2 &lt;= 2 - 2 + 1 。因为 i &lt; j 且 1 &lt;= 1 ，这个数对满足条件。
2. i = 0, j = 2：3 - 5 &lt;= 2 - 1 + 1 。因为 i &lt; j 且 -2 &lt;= 2 ，这个数对满足条件。
3. i = 1, j = 2：2 - 5 &lt;= 2 - 1 + 1 。因为 i &lt; j 且 -3 &lt;= 2 ，这个数对满足条件。
所以，我们返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [3,-1], nums2 = [-2,2], diff = -1
<b>输出：</b>0
<strong>解释：</strong>
没有满足条件的任何数对，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= diff &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 不等式 $\textit{nums1}[i]-\textit{nums2}[i] \le \textit{nums1}[j]-\textit{nums2}[j]+\textit{diff}$（ $i<j$）在 $n \le 10^5$ 下不能双重循环。令 $v=a-b$，即统计左侧有多少 $v_i \le v_j+\textit{diff}$。
>
> 值域经平移后可用树状数组维护已出现的 $v$。按 $j$ 从左到右：先查询不超过 $v_j+\textit{diff}$ 的个数，再把 $v_j$ 插入。

我们将题目的不等式转换一下，得到 $\textit{nums1}[i] - \textit{nums2}[i] \leq \textit{nums1}[j] - \textit{nums2}[j] + \textit{diff}$，因此，如果我们对两个数组对应位置的元素求差值，得到另一个数组 $\textit{nums}$，那么题目就转换为求 $\textit{nums}$ 中满足 $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$ 的数对数目。

我们可以从小到大枚举 $j$，找出前面有多少个数满足 $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$，这样就可以求出数对数目。我们可以使用树状数组来维护前缀和，这样就可以在 $O(\log n)$ 的时间内求出前面有多少个数满足 $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> The inequality $\textit{nums1}[i]-\textit{nums2}[i]\le \textit{nums1}[j]-\textit{nums2}[j]+\textit{diff}$ for $i<j$ cannot be double-looped at $n\le 10^5$. With $v=a-b$ we count prior $v_i\le v_j+\textit{diff}$.
>
> After a shift, a Fenwick tree stores seen $v$. For each $j$ from left to right, query the prefix up to $v_j+\textit{diff}$, then insert $v_j$.

We can transform the inequality in the problem to $\textit{nums1}[i] - \textit{nums2}[i] \leq \textit{nums1}[j] - \textit{nums2}[j] + \textit{diff}$. Therefore, if we calculate the difference between the corresponding elements of the two arrays and get another array $\textit{nums}$, the problem is transformed into finding the number of pairs in $\textit{nums}$ that satisfy $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$.

We can enumerate $j$ from small to large, find out how many numbers before it satisfy $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$, and thus calculate the number of pairs. We can use a binary indexed tree to maintain the prefix sum, so we can find out how many numbers before it satisfy $\textit{nums}[i] \leq \textit{nums}[j] + \textit{diff}$ in $O(\log n)$ time.

The time complexity is $O(n \log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1、nums2 与 diff"]) --> A["构造差值数组 d[i] = nums1[i] - nums2[i]"]
    A --> B["不等式移项为：找 i 小于 j 且 d[i] ≤ d[j] + diff"]
    B --> C["归并分治左右半段（或树状数组从左到右扫描）"]
    C --> D["统计左半段满足 ≤ d[j] + diff 的元素个数并累加"]
    D --> E["完成有序归并或插入当前 d[j]"]
    E --> Z(["返回满足不等式的总数对数量"])
```

## 代码实现 / Implementation

> 源码：[2426 Number of Pairs Satisfying Inequality.js](./2426%20Number%20of%20Pairs%20Satisfying%20Inequality.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-pairs-satisfying-inequality/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} diff
 * @return {number}
 */
var numberOfPairs = function(nums1, nums2, diff) {
  const n = nums1.length;
  const differences = new Array(n);
  for (let i = 0; i < n; i++) {
    differences[i] = nums1[i] - nums2[i];
  }
  let result = 0;
  mergeSort(0, n);
  return result;

  function mergeSort(left, right) {
    if (right - left <= 1) return;

    const mid = Math.floor((left + right) / 2);
    mergeSort(left, mid);
    mergeSort(mid, right);

    let i = left;
    let j = mid;
    while (i < mid && j < right) {
      if (differences[i] <= differences[j] + diff) {
        result += right - j;
        i++;
      } else {
        j++;
      }
    }

    const sorted = new Array(right - left);
    let k = 0;
    i = left;
    j = mid;
    while (i < mid && j < right) {
      if (differences[i] <= differences[j]) {
        sorted[k++] = differences[i++];
      } else {
        sorted[k++] = differences[j++];
      }
    }
    while (i < mid) sorted[k++] = differences[i++];
    while (j < right) sorted[k++] = differences[j++];

    for (let p = 0; p < sorted.length; p++) {
      differences[left + p] = sorted[p];
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2426](https://leetcode.cn/problems/number-of-pairs-satisfying-inequality/description/) · [LeetCode #2426](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/description/)。
