# [493. 翻转对 (Reverse Pairs)](https://leetcode.cn/problems/reverse-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`树堆`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-pairs/description/) · [源码文件](./493%20Reverse%20Pairs.js)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>&nbsp;，如果&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>nums[i] &gt; 2*nums[j]</code>&nbsp;我们就将&nbsp;<code>(i, j)</code>&nbsp;称作一个<strong><em>重要翻转对</em></strong>。</p>

<p>你需要返回给定数组中的重要翻转对的数量。</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入</strong>: [1,3,2,3,1]
<strong>输出</strong>: 2
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入</strong>: [2,4,3,5,1]
<strong>输出</strong>: 3
</pre>

<p><strong>注意:</strong></p>

<ol>
	<li>给定数组的长度不会超过<code>50000</code>。</li>
	<li>输入数组中的所有数字都在32位整数的表示范围内。</li>
</ol>

## 解题思路（中文）

### 方法一：归并排序

> **思考**
>
> 重要翻转对满足 $i<j$ 且 $\textit{nums}[i]>2\,\textit{nums}[j]$。双重循环是 $O(n^2)$。归并时左右两半已有序，可以在合并前数跨半对。
>
> 先递归左右，再对右半每个 $\textit{nums}[j]$ 推进左指针直到 $\textit{nums}[i]>2\,\textit{nums}[j]$，剩下的左半都构成翻转对。然后再按值归并。
>
> 计数与归并分开：计数用 $2\,\textit{nums}[j]$ 比较，归并用原值，两者条件不同。

归并排序的过程中，如果左边的数大于右边的数，则右边的数与左边的数之后的数都构成逆序对。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A reverse pair is $i<j$ and $\textit{nums}[i]>2\,\textit{nums}[j]$. A double loop is $O(n^2)$. During mergesort both halves are sorted, so cross pairs can be counted before merging.
>
> Recurse on both halves, then for each right value advance a left pointer until $\textit{nums}[i]>2\,\textit{nums}[j]$; the leftover left side all form pairs. Merge by raw value afterwards.
>
> Counting and merging stay separate: the count compares against $2\,\textit{nums}[j]$, the merge compares the original values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["分治递归左右区间 [lo, mid) 与 [mid, hi)"]
    A --> B{"区间长度 ≤ 1?"}
    B -->|"是"| Z(["返回 0"])
    B -->|"否"| C["双指针遍历左半 i 与右半 j 统计 nums[i] 大于 2*nums[j]"]
    C --> D["累加跨半翻转对数量至 count"]
    D --> E["使用临时缓冲 buffer 按升序归并左右两半"]
    E --> F(["返回累计翻转对 count"])
```

## 代码实现 / Implementation

> 源码：[493 Reverse Pairs.js](./493%20Reverse%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function (nums) {
  const buffer = new Array(nums.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    for (let i = lo, j = mid; i < mid; i++) {
      while (j < hi && nums[i] > 2 * nums[j]) j++;
      count += j - mid;
    }
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) buffer[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    while (i < mid) buffer[k++] = nums[i++];
    while (j < hi) buffer[k++] = nums[j++];
    for (let t = lo; t < hi; t++) nums[t] = buffer[t];
    return count;
  };
  return sort(0, nums.length);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #493](https://leetcode.cn/problems/reverse-pairs/description/) · [LeetCode #493](https://leetcode.com/problems/reverse-pairs/description/)。
