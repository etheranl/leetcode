# [3462. 提取至多 K 个元素的最大总和 (Maximum Sum With at Most K Elements)](https://leetcode.cn/problems/maximum-sum-with-at-most-k-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-with-at-most-k-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/description/) · [源码文件](./3462%20Maximum%20Sum%20With%20at%20Most%20K%20Elements.js)

## 题目描述

<p data-pm-slice="1 3 []">给你一个大小为 <code>n x m</code>&nbsp;的二维矩阵&nbsp;<code>grid</code>&nbsp;，以及一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>limits</code>&nbsp;，和一个整数&nbsp;<code>k</code>&nbsp;。你的目标是从矩阵 <code>grid</code> 中提取出&nbsp;<strong>至多</strong> <code>k</code>&nbsp;个元素，并计算这些元素的最大总和，提取时需满足以下限制<b>：</b></p>

<ul data-spread="false">
	<li>
	<p>从 <code>grid</code>&nbsp;的第 <code>i</code> 行提取的元素数量不超过 <code>limits[i]</code> 。</p>
	</li>
</ul>

<p data-pm-slice="1 1 []">返回最大总和。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,2],[3,4]], limits = [1,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><b>解释：</b></p>

<ul>
	<li>从第 2 行提取至多 2 个元素，取出 4 和 3 。</li>
	<li>至多提取 2 个元素时的最大总和&nbsp;<code>4 + 3 = 7</code>&nbsp;。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">grid = [[5,3,7],[8,2,6]], limits = [2,2], k = 3</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">21</span></p>

<p><b>解释：</b></p>

<ul>
	<li>从第 1&nbsp;行提取至多 2 个元素，取出 7 。</li>
	<li>从第 2 行提取至多 2 个元素，取出&nbsp;8 和 6 。</li>
	<li>至多提取 3&nbsp;个元素时的最大总和 <code>7 + 8 + 6 = 21</code>&nbsp;。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>n == grid.length == limits.length</code></li>
	<li><code>m == grid[i].length</code></li>
	<li><code>1 &lt;= n, m &lt;= 500</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= limits[i] &lt;= m</code></li>
	<li><code>0 &lt;= k &lt;= min(n * m, sum(limits))</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 每行至多取 $\textit{limits}[i]$ 个，总共至多 $k$ 个，求和最大。应优先取全局最大的合法格子。
>
> 先在行内排序，只保留该行最大的 $\textit{limit}$ 个，再在这些候选里选 $k$ 个最大。
>
> 小根堆维持当前选中的 $k$ 个数：行内从大到小入堆，堆超过 $k$ 就弹出最小值。堆内之和即答案。

我们可以用一个优先队列（小根堆） $pq$ 来维护最大的 $k$ 个元素。

遍历每一行，对每一行的元素进行排序，然后取出每一行最大的 $\textit{limit}$ 个元素，将这些元素加入 $pq$ 中。如果 $pq$ 的大小超过了 $k$，就将堆顶元素弹出。

最后，将 $pq$ 中的元素相加即可。

时间复杂度 $O(nm(\log m + \log k))$，空间复杂度 $O(k)$。其中 $n$ 和 $m$ 分别为矩阵 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min-Heap)

> **Thinking**
>
> Each row may contribute at most $\textit{limits}[i]$ entries, and we take at most $k$ in total. The largest admissible cells should be chosen.
>
> Sort each row, keep its $\textit{limit}$ largest values, then pick the $k$ largest among those candidates.
>
> A min-heap of size $k$ receives the row candidates from large to small and evicts the smallest when it overflows. The heap sum is the answer.

We can use a priority queue (min-heap) $pq$ to maintain the largest $k$ elements.

Traverse each row, sort the elements in each row, and then take the largest $\textit{limit}$ elements from each row and add them to $pq$. If the size of $pq$ exceeds $k$, pop the top element of the heap.

Finally, sum the elements in $pq$.

The time complexity is $O(nm(\log m + \log k))$, and the space complexity is $O(k)$, where $n$ and $m$ are the number of rows and columns of the matrix $\textit{grid}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid、limits 与 k"]) --> A["遍历矩阵第 i 行并降序排序"]
    A --> B["每行最多截取前 limits[i] 个元素放入候选池"]
    B --> C["将全部候选元素降序排序"]
    C --> D["取前 k 个最大元素求和"]
    D --> Z(["返回最大总和"])
```

## 代码实现 / Implementation

> 源码：[3462 Maximum Sum With at Most K Elements.js](./3462%20Maximum%20Sum%20With%20at%20Most%20K%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/description/
 */

/**
 * @param {number[][]} grid
 * @param {number[]} limits
 * @param {number} k
 * @return {number}
 */
var maxSum = function(grid, limits, k) {
  const result = [];
  grid.forEach((row, i) => {
    result.push(...row.slice().sort((a, b) => b - a).slice(0, limits[i]));
  });
  return result.sort((a, b) => b - a).slice(0, k).reduce((sum, num) => sum + num, 0);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3462](https://leetcode.cn/problems/maximum-sum-with-at-most-k-elements/description/) · [LeetCode #3462](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/description/)。
