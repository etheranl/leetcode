# [164. 最大间距 (Maximum Gap)](https://leetcode.cn/problems/maximum-gap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`桶排序`、`基数排序`、`排序`、`抽屉原理`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-gap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-gap/description/) · [源码文件](./164%20Maximum%20Gap.js)

## 题目描述

<p>给定一个无序的数组&nbsp;<code>nums</code>，返回 <em>数组在排序之后，相邻元素之间最大的差值</em> 。如果数组元素个数小于 2，则返回 <code>0</code> 。</p>

<p>您必须编写一个在「线性时间」内运行并使用「线性额外空间」的算法。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> nums = [3,6,9,1]
<strong>输出:</strong> 3
<strong>解释:</strong> 排序后的数组是 [1,3,6,9]<strong><em>, </em></strong>其中相邻元素 (3,6) 和 (6,9) 之间都存在最大差值 3。</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [10]
<strong>输出:</strong> 0
<strong>解释:</strong> 数组元素个数小于 2，因此返回 0。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：桶排序

> **思考**
>
> 求排序后相邻元素的最大差，要求线性时间。比较排序是 $O(n \log n)$， $n\le 10^5$。相邻差的最大值至少是 $(\textit{max}-\textit{min})/(n-1)$，以该值为桶宽做桶排序：同一桶内的差小于这个下界，答案只可能出现在相邻非空桶的「后桶最小减前桶最大」。每个桶只记最小与最大。

假设数组 $\textit{nums}$ 有 $n$ 个元素，所有元素从小到大依次是 $\textit{nums}_0$ 到 $\textit{nums}_{n - 1}$，最大间距是 $\textit{maxGap}$。考虑数组中的最大元素和最小元素之差。

$$
\textit{nums}_{n - 1} - \textit{nums}_0 = \sum_{i = 1}^{n - 1} (\textit{nums}_i - \textit{nums}_{i - 1}) \le{\textit{maxGap}} \times (n - 1)
$$

因此 $\textit{maxGap} \ge \dfrac{\textit{nums}_{n - 1} - \textit{nums}_0}{n - 1}$，即最大间距至少为 $\dfrac{\textit{nums}_{n - 1} - \textit{nums}_0}{n - 1}$。

可以利用桶排序的思想，设定桶的大小（即每个桶最多包含的不同元素个数）为 $\dfrac{\textit{nums}_{n - 1} - \textit{nums}_0}{n - 1}$，将元素按照元素值均匀分布到各个桶内，则同一个桶内的任意两个元素之差小于 ${\textit{maxGap}}$，差为 ${\textit{maxGap}}$ 的两个元素一定在两个不同的桶内。对于每个桶，维护桶内的最小值和最大值，初始时每个桶内的最小值和最大值分别是正无穷和负无穷，表示桶内没有元素。

遍历数组 ${\textit{nums}}$ 中的所有元素。对于每个元素，根据该元素与最小元素之差以及桶的大小计算该元素应该分到的桶的编号，可以确保编号小的桶内的元素都小于编号大的桶内的元素，使用元素值更新元素所在的桶内的最小值和最大值。

遍历数组结束之后，每个非空的桶内的最小值和最大值都可以确定。按照桶的编号从小到大的顺序依次遍历每个桶，当前的桶的最小值和上一个非空的桶的最大值是排序后的相邻元素，计算两个相邻元素之差，并更新最大间距。遍历桶结束之后即可得到最大间距。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bucket Sort

> **Thinking**
>
> Maximum gap after sorting, in linear time. Comparison sorts are $O(n \log n)$; $n\le 10^5$. The max adjacent gap is at least $(\textit{max}-\textit{min})/(n-1)$. Bucket by that width: gaps inside a bucket are smaller than this lower bound, so the answer is between consecutive non-empty buckets (next min minus previous max). Each bucket stores only min and max.

Suppose $\textit{nums}$ has $n$ elements. After sorting them into $\textit{nums}_0 \le \cdots \le \textit{nums}_{n-1}$, the maximum adjacent gap $\textit{maxGap}$ satisfies

$$
\textit{nums}_{n-1} - \textit{nums}_0 = \sum_{i=1}^{n-1}(\textit{nums}_i - \textit{nums}_{i-1}) \le \textit{maxGap} \times (n-1).
$$

Hence $\textit{maxGap} \ge \dfrac{\textit{nums}_{n-1} - \textit{nums}_0}{n-1}$.

Use that lower bound as the bucket width, and at least $1$ when every value is equal. Values that fall in the same bucket differ by less than $\textit{maxGap}$, so a gap of size $\textit{maxGap}$ always crosses two buckets. Each bucket keeps only its minimum and its maximum, initialized to $+\infty$ and $-\infty$ to mark an empty bucket.

Place every value $v$ into bucket $\lfloor(v - \min) / \textit{bucketSize}\rfloor$. Smaller indices then hold smaller values. Scan the buckets from left to right. The minimum of the current non-empty bucket and the maximum of the previous non-empty bucket are adjacent in sorted order; their difference updates the answer. There is no gap before the first non-empty bucket.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无序数组 nums"]) --> A{"n 小于 2 或 max 等于 min?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["设桶宽 size = max(1, floor((max-min)/(n-1)))"]
    C --> D["将元素分桶, 每桶只维护最小与最大值"]
    D --> E["扫描相邻非空桶计算 后桶min - 前桶max"]
    E --> Z(["返回最大桶间差值"])
```

## 代码实现 / Implementation

> 源码：[164 Maximum Gap.js](./164%20Maximum%20Gap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-gap/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function (nums) {
  const n = nums.length;
  if (n < 2) return 0;
  let min = Infinity, max = -Infinity;
  for (const num of nums) {
    if (num < min) min = num;
    if (num > max) max = num;
  }
  if (min === max) return 0;
  const size = Math.max(1, Math.floor((max - min) / (n - 1)));
  const count = Math.floor((max - min) / size) + 1;
  const lows = new Array(count).fill(Infinity), highs = new Array(count).fill(-Infinity);
  for (const num of nums) {
    const idx = Math.floor((num - min) / size);
    if (num < lows[idx]) lows[idx] = num;
    if (num > highs[idx]) highs[idx] = num;
  }
  let best = 0, prev = highs[0];
  for (let i = 1; i < count; i++) {
    if (lows[i] === Infinity) continue;
    best = Math.max(best, lows[i] - prev);
    prev = highs[i];
  }
  return best;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #164](https://leetcode.cn/problems/maximum-gap/description/) · [LeetCode #164](https://leetcode.com/problems/maximum-gap/description/)。
