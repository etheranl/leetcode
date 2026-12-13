# [1755. 最接近目标值的子序列和 (Closest Subsequence Sum)](https://leetcode.cn/problems/closest-subsequence-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`动态规划`、`位掩码`、`排序`、`中途相遇`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-subsequence-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-subsequence-sum/description/) · [源码文件](./1755%20Closest%20Subsequence%20Sum.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个目标值 <code>goal</code> 。</p>

<p>你需要从 <code>nums</code> 中选出一个子序列，使子序列元素总和最接近 <code>goal</code> 。也就是说，如果子序列元素和为 <code>sum</code> ，你需要 <strong>最小化绝对差</strong> <code>abs(sum - goal)</code> 。</p>

<p>返回 <code>abs(sum - goal)</code> 可能的 <strong>最小值</strong> 。</p>

<p>注意，数组的子序列是通过移除原始数组中的某些元素（可能全部或无）而形成的数组。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [5,-7,3,5], goal = 6
<strong>输出：</strong>0
<strong>解释：</strong>选择整个数组作为选出的子序列，元素和为 6 。
子序列和与目标值相等，所以绝对差为 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [7,-9,15,-2], goal = -5
<strong>输出：</strong>1
<strong>解释：</strong>选出子序列 [7,-9,-2] ，元素和为 -4 。
绝对差为 abs(-4 - (-5)) = abs(1) = 1 ，是可能的最小值。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3], goal = -7
<strong>输出：</strong>7
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 40</code></li>
	<li><code>-10<sup>7</sup> &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= goal &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 二分查找

> **思考**
>
> 子序列和最接近 $\textit{goal}$。 $n\le 40$，全集枚举 $2^n$ 不可行，但 $2^{n/2}$ 可以。
>
> 将数组对半，DFS 得到左右所有子序列和。对每个左和在有序的右和中二分 $\textit{goal}-l$，取最接近的两个候选。

每个数选或不选两种可能，所以 $n$ 个数就有 $2^n$ 种组合，由于 $n$ 最大为 $40$，枚举 $2^{40}$ 种组合显然会超时。

我们可以把数组分成左右两部分，分别求出两部分所有子序列和，记为 $\textit{left}$ 和 $\textit{right}$。最后，只需找到最接近 $\textit{goal}$ 的 $\textit{left}[i] + \textit{right}[j]$。

时间复杂度 $O(n 2^{n/2})$。

相似题目：

- [1774. 最接近目标价格的甜点成本](https://github.com/doocs/leetcode/blob/main/solution/1700-1799/1774.Closest%20Dessert%20Cost/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find a subsequence sum closest to $\textit{goal}$. $n\le 40$ makes $2^n$ too large, but $2^{n/2}$ is acceptable.
>
> Split the array, DFS all subset sums on each half, and for every left sum binary-search $\textit{goal}-l$ in the sorted right sums, keeping the two nearest candidates.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 goal"]) --> A["将 nums 对半分为左右两段"]
    A --> B["DFS 分别生成左半和集与右半和集"]
    B --> C["将右半和集去重并升序排序为 R"]
    C --> D["遍历左半每个和 l，在 R 中二分查找 goal - l"]
    D --> E["检查相邻候选位置，更新最小绝对差"]
    E --> Z(["返回最小绝对差"])
```

## 代码实现 / Implementation

> 源码：[1755 Closest Subsequence Sum.js](./1755%20Closest%20Subsequence%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-subsequence-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
var minAbsDifference = function(nums, goal) {
  const n = nums.length;
  const half = Math.floor(n / 2);
  const leftSums = new Set();
  const rightSums = new Set();

  generateSums(0, half, leftSums);
  generateSums(half, n, rightSums);

  const rightArray = [...rightSums].sort((a, b) => a - b);
  let minDiff = Infinity;

  for (const leftSum of leftSums) {
    const target = goal - leftSum;
    let left = 0;
    let right = rightArray.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const sum = leftSum + rightArray[mid];
      minDiff = Math.min(minDiff, Math.abs(sum - goal));

      if (sum < goal) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return minDiff;

  function generateSums(start, end, sums, current = 0) {
    if (start === end) {
      sums.add(current);
      return;
    }
    generateSums(start + 1, end, sums, current);
    generateSums(start + 1, end, sums, current + nums[start]);
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1755](https://leetcode.cn/problems/closest-subsequence-sum/description/) · [LeetCode #1755](https://leetcode.com/problems/closest-subsequence-sum/description/)。
