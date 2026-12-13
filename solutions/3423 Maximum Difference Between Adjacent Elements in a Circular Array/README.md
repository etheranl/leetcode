# [3423. 循环数组中相邻元素的最大差值 (Maximum Difference Between Adjacent Elements in a Circular Array)](https://leetcode.cn/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/) · [源码文件](./3423%20Maximum%20Difference%20Between%20Adjacent%20Elements%20in%20a%20Circular%20Array.js)

## 题目描述

<p>给你一个 <strong>循环</strong>&nbsp;数组&nbsp;<code>nums</code>&nbsp;，请你找出相邻元素之间的&nbsp;<strong>最大</strong>&nbsp;绝对差值。</p>

<p><b>注意：</b>一个循环数组中，第一个元素和最后一个元素是相邻的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,4]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>由于&nbsp;<code>nums</code>&nbsp;是循环的，<code>nums[0]</code> 和&nbsp;<code>nums[2]</code>&nbsp;是相邻的，它们之间的绝对差值是最大值&nbsp;<code>|4 - 1| = 3</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-5,-10,-5]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<p>相邻元素&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[1]</code>&nbsp;之间的绝对差值为最大值&nbsp;<code>|-5 - (-10)| = 5</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 环形数组的相邻差还包含首尾一对。 $n\le 100$，扫一遍即可。
>
> 把 $\textit{nums}[0]$ 接到末尾后，所有相邻对都落在线性序列里，无需特判最后一对。
>
> 因此对 $\textit{nums}+[\textit{nums}[0]]$ 做 $\textit{pairwise}$，取绝对差的最大值。

我们遍历数组 $\textit{nums}$，计算相邻元素之间的绝对差值，并维护最大的绝对差值，最后与首尾元素之间的绝对差值比较，取最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A circular array also compares the first and last elements. $n\le 100$, so one scan is enough.
>
> Appending $\textit{nums}[0]$ turns the wrap-around pair into an ordinary adjacent pair.
>
> We take the maximum absolute difference over $\textit{pairwise}(\textit{nums}+[\textit{nums}[0]])$.

We traverse the array $\textit{nums}$, calculate the absolute difference between adjacent elements, and maintain the maximum absolute difference. Finally, we compare it with the absolute difference between the first and last elements and take the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums"]) --> A["初始化 ans = abs(nums[0] - nums[n-1])"]
    A --> B["遍历下标 i ∈ [1, n-1]"]
    B --> C["计算相邻绝对差 abs(nums[i] - nums[i-1])"]
    C --> D["取较大值更新 ans"]
    D --> B
    B --> Z(["返回环形最大相邻差 ans"])
```

## 代码实现 / Implementation

> 源码：[3423 Maximum Difference Between Adjacent Elements in a Circular Array.js](./3423%20Maximum%20Difference%20Between%20Adjacent%20Elements%20in%20a%20Circular%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAdjacentDistance(nums) {
    const n = nums.length;
    let ans = Math.abs(nums[0] - nums[n - 1]);
    for(let i = 1; i < n; ++i){
        ans = Math.max(ans, Math.abs(nums[i] - nums[i - 1]));
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3423](https://leetcode.cn/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/) · [LeetCode #3423](https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/)。
