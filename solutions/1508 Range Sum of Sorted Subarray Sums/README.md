# [1508. 子数组和排序后的区间和 (Range Sum of Sorted Subarray Sums)](https://leetcode.cn/problems/range-sum-of-sorted-subarray-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/range-sum-of-sorted-subarray-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/description/) · [源码文件](./1508%20Range%20Sum%20of%20Sorted%20Subarray%20Sums.js)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;，它包含&nbsp;<code>n</code>&nbsp;个正整数。你需要计算所有非空连续子数组的和，并将它们按升序排序，得到一个新的包含&nbsp;<code>n * (n + 1) / 2</code>&nbsp;个数字的数组。</p>

<p>请你返回在新数组中下标为<em>&nbsp;</em><code>left</code>&nbsp;到&nbsp;<code>right</code> <strong>（下标从 1 开始）</strong>的所有数字和（包括左右端点）。由于答案可能很大，请你将它对 10^9 + 7 取模后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], n = 4, left = 1, right = 5
<strong>输出：</strong>13 
<strong>解释：</strong>所有的子数组和为 1, 3, 6, 10, 2, 5, 9, 3, 7, 4 。将它们升序排序后，我们得到新的数组 [1, 2, 3, 3, 4, 5, 6, 7, 9, 10] 。下标从 le = 1 到 ri = 5 的和为 1 + 2 + 3 + 3 + 4 = 13 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], n = 4, left = 3, right = 4
<strong>输出：</strong>6
<strong>解释：</strong>给定数组与示例 1 一样，所以新数组为 [1, 2, 3, 3, 4, 5, 6, 7, 9, 10] 。下标从 le = 3 到 ri = 4 的和为 3 + 3 = 6 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], n = 4, left = 1, right = 10
<strong>输出：</strong>50
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10^3</code></li>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= left &lt;= right&nbsp;&lt;= n * (n + 1) / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 需要把所有子数组和排序后，求第 $\textit{left}$ 到第 $\textit{right}$ 项之和。子数组有 $O(n^2)$ 个， $n\le 10^3$，若再对每个询问区间重新求和会重复劳动，但本题只询问一次。
>
> 枚举左端点并维护向右延伸的前缀和，即可在 $O(n^2)$ 内列出全部子数组和；排序后对指定闭区间求和并对 $10^9+7$ 取模。 $n^2\log n$ 的量级可以接受。

我们可以按照题目的要求，生成数组 $\textit{arr}$，然后对数组进行排序，最后求出 $[\textit{left}-1, \textit{right}-1]$ 范围的所有元素的和，得到结果。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n^2)$。其中 $n$ 为题目给定的数组长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We must sort every subarray sum and add the entries from index $\textit{left}$ to $\textit{right}$. There are $O(n^2)$ subarrays and $n\le 10^3$. Recomputing that list per query would waste work, but here there is a single query.
>
> Enumerate the left endpoint and accumulate a running sum to the right to list all subarray sums in $O(n^2)$. After sorting, sum the requested closed range and reduce modulo $10^9+7$. An $n^2\log n$ sort fits the limits.

We can generate the array $\textit{arr}$ according to the problem's requirements, then sort the array, and finally calculate the sum of all elements in the range $[\textit{left}-1, \textit{right}-1]$ to get the result.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, n, left, right"]) --> A["二重循环枚举左端点累加前缀和得所有子数组和"]
    A --> B["升序排序子数组和数组 arr"]
    B --> C["累加闭区间 [left - 1, right - 1] 元素并对 10^9 + 7 取模"]
    C --> Z(["返回区间和"])
```

## 代码实现 / Implementation

> 源码：[1508 Range Sum of Sorted Subarray Sums.js](./1508%20Range%20Sum%20of%20Sorted%20Subarray%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/description/
 */

/**
 * @param {number[]} nums
 * @param {number} n
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
function rangeSum(nums, n, left, right) {
    let arr = Array((n * (n + 1)) / 2).fill(0);
    const mod = 10 ** 9 + 7;

    for (let i = 0, s = 0, k = 0; i < n; i++, s = 0) {
        for (let j = i; j < n; j++, k++) {
            s += nums[j];
            arr[k] = s;
        }
    }

    arr = arr.sort((a, b) => a - b).slice(left - 1, right);
    return arr.reduce((acc, cur) => acc + cur, 0) % mod;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1508](https://leetcode.cn/problems/range-sum-of-sorted-subarray-sums/description/) · [LeetCode #1508](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/description/)。
