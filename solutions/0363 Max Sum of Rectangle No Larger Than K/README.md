# [363. 矩形区域不超过 K 的最大数值和 (Max Sum of Rectangle No Larger Than K)](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`、`有序集合`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/) · [源码文件](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.js)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>matrix</code> 和一个整数 <code>k</code> ，找出并返回矩阵内部矩形区域的不超过 <code>k</code> 的最大数值和。</p>

<p>题目数据保证总会存在一个数值和不超过 <code>k</code> 的矩形区域。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/sum-grid.jpg" style="width: 255px; height: 176px;" />
<pre>
<strong>输入：</strong>matrix = [[1,0,1],[0,-2,3]], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>蓝色边框圈出来的矩形区域 <code>[[0, 1], [-2, 3]]</code> 的数值和是 2，且 2 是不超过 k 的最大数字（k = 2）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[2,2,-1]], k = 3
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 100</code></li>
	<li><code>-100 <= matrix[i][j] <= 100</code></li>
	<li><code>-10<sup>5</sup> <= k <= 10<sup>5</sup></code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>如果行数远大于列数，该如何设计解决方案？</p>

## 解题思路（中文）

### 方法一：枚举边界 + 有序集合

> **思考**
>
> 子矩形和不超过 $k$ 的最大值。枚举四边界为 $O(m^2n^2)$。固定上下边界后，每列压缩成一维，问题化为和 $\le k$ 的最大子段和。
>
> 有序集合维护前缀：对当前和 $s$ 查找最小的 $t\ge s-k$，则 $s-t$ 不超过 $k$ 且尽量大。上下边界枚举 $O(m^2)$，一维 $O(n \log n)$。

我们可以枚举矩形的上下边界 $i$ 和 $j$，然后计算出该边界内每列的元素和，记录在数组 $\textit{nums}$ 中，问题转化为如何在数组 $\textit{nums}$ 中寻找不超过 $k$ 的最大子数组和。

我们可以使用有序集合来快速寻找小于等于 $x$ 的最大值，从而得到最大子数组和不超过 $k$ 的子数组。

时间复杂度 $O(m^2n \log n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Enumerate Boundaries + Ordered Set

> **Thinking**
>
> Maximum sub-rectangle sum no larger than $k$. Four nested loops are $O(m^2n^2)$. Fix the top and bottom, compress columns, and the problem is a 1D max subarray sum $\le k$.
>
> An ordered set of prefixes: for sum $s$ find the least $t\ge s-k$, so $s-t$ is $\le k$ and as large as possible. $O(m^2)$ row pairs and $O(n \log n)$ per pair.

We can enumerate the upper and lower boundaries $i$ and $j$ of the rectangle, then calculate the sum of the elements in each column within this boundary, and record it in the array $\textit{nums}$. The problem is transformed into how to find the maximum subarray sum not exceeding $k$ in the array $\textit{nums}$.

We can use an ordered set to quickly find the maximum value less than or equal to $x$, thereby obtaining a subarray with the maximum subarray sum not exceeding $k$.

The time complexity is $O(m^2n \log n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix 与上限 k"]) --> A["枚举矩形上下边界 row1 与 row2"]
    A --> B["压缩边界内每列元素和至一维数组 nums"]
    B --> C["初始化有序前缀集合 {0} 与当前和 s = 0"]
    C --> D["遍历列和更新 s 并二分找最小 t ≥ s - k"]
    D --> E{"找到合法 t?"}
    E -->|"是"| F["用 s - t 更新最优和 best，并将 s 插入有序集合"]
    E -->|"否"| F
    F --> Z(["所有边界枚举完毕返回 best"])
```

## 代码实现 / Implementation

> 源码：[363 Max Sum of Rectangle No Larger Than K.js](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var maxSumSubmatrix = function (matrix, k) {
  const m = matrix.length, n = matrix[0].length;
  let best = -Infinity;
  const lowerBound = (list, value) => {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < value) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  for (let left = 0; left < n; left++) {
    const sums = new Array(m).fill(0);
    for (let right = left; right < n; right++) {
      for (let r = 0; r < m; r++) sums[r] += matrix[r][right];
      const prefixes = [0];
      let prefix = 0;
      for (const sum of sums) {
        prefix += sum;
        const at = lowerBound(prefixes, prefix - k);
        if (at < prefixes.length) best = Math.max(best, prefix - prefixes[at]);
        prefixes.splice(lowerBound(prefixes, prefix), 0, prefix);
      }
      if (best === k) return k;
    }
  }
  return best;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #363](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/) · [LeetCode #363](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/)。
