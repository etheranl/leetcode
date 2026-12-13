# [2148. 元素计数 (Count Elements With Strictly Smaller and Greater Elements )](https://leetcode.cn/problems/count-elements-with-strictly-smaller-and-greater-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-elements-with-strictly-smaller-and-greater-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/description/) · [源码文件](./2148%20Count%20Elements%20With%20Strictly%20Smaller%20and%20Greater%20Elements.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，统计并返回在 <code>nums</code> 中同时至少具有一个严格较小元素和一个严格较大元素的元素数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [11,7,2,15]
<strong>输出：</strong>2
<strong>解释：</strong>元素 7 ：严格较小元素是元素 2 ，严格较大元素是元素 11 。
元素 11 ：严格较小元素是元素 7 ，严格较大元素是元素 15 。
总计有 2 个元素都满足在 nums 中同时存在一个严格较小元素和一个严格较大元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-3,3,3,90]
<strong>输出：</strong>2
<strong>解释：</strong>元素 3 ：严格较小元素是元素 -3 ，严格较大元素是元素 90 。
由于有两个元素的值为 3 ，总计有 2 个元素都满足在 nums 中同时存在一个严格较小元素和一个严格较大元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：求最小值和最大值

> **思考**
>
> 一个元素要同时存在严格更小与严格更大者，当且仅当它不是全局最小或最大。统计不等于两端极值的个数即可。
>
> 先求 $mi$、 $mx$，再数满足 $mi<x<mx$ 的元素。
>
> 两遍线性扫描，常数空间。

根据题目描述，我们可以先求出数组 $\textit{nums}$ 的最小值 $mi$ 和最大值 $mx$，然后遍历数组 $\textit{nums}$，统计满足 $mi < x < mx$ 的元素个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Find Minimum and Maximum Values

> **Thinking**
>
> An element has both a strictly smaller and a strictly greater partner iff it is not a global extremum. Count values strictly between the minimum and the maximum.
>
> Compute $mi$ and $mx$, then count $x$ with $mi<x<mx$.
>
> Two linear passes and constant extra memory.

According to the problem description, we can first find the minimum value $mi$ and the maximum value $mx$ of the array $\textit{nums}$. Then, traverse the array $\textit{nums}$ and count the number of elements that satisfy $mi < x < mx$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["扫描数组求出全局最小值 mi 与最大值 mx"]
    A --> B["再次遍历数组中每个元素 x"]
    B --> C{"mi 小于 x 且 x 小于 mx?"}
    C -->|"是"| D["计数器 ans 加 1"]
    C -->|"否"| E["跳过极值元素"]
    D --> Z(["遍历结束, 返回严格居中的元素个数 ans"])
    E --> Z
```

## 代码实现 / Implementation

> 源码：[2148 Count Elements With Strictly Smaller and Greater Elements.js](./2148%20Count%20Elements%20With%20Strictly%20Smaller%20and%20Greater%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countElements(nums) {
    const mi = Math.min(...nums);
    const mx = Math.max(...nums);
    return nums.filter((x)=>mi < x && x < mx).length;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2148](https://leetcode.cn/problems/count-elements-with-strictly-smaller-and-greater-elements/description/) · [LeetCode #2148](https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/description/)。
