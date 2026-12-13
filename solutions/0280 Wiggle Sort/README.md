# [280. 摆动排序 (Wiggle Sort) 🔒](https://leetcode.cn/problems/wiggle-sort/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/wiggle-sort/description/) · [LeetCode 英文题面](https://leetcode.com/problems/wiggle-sort/description/) · [源码文件](./280%20Wiggle%20Sort.js)

## 题目描述

<p>给你一个的整数数组&nbsp;<code>nums</code>, 将该数组重新排序后使&nbsp;<code>nums[0] &lt;= nums[1] &gt;= nums[2] &lt;= nums[3]...</code>&nbsp;</p>

<p>输入数组总是有一个有效的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong><code>nums = [3,5,2,1,6,4]</code>
<strong>输出：</strong>[3,5,1,6,2,4]
<strong>解释：</strong>[1,6,2,5,3,4]也是有效的答案</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>nums = [6,6,5,6,3,8]
<b>输出：</b>[6,6,5,6,3,8]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li>
	<p>输入的&nbsp;<code>nums</code> 保证至少有一个答案。</p>
	</li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b>你能在&nbsp;<code>O(n)</code>&nbsp;时间复杂度下解决这个问题吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 摆动只需相邻满足 $a_0\le a_1\ge a_2\le a_3\cdots$，不必全局排序。从左扫到每个位置，若与前一项关系不符则交换。
>
> 奇数位应不小于前一项，偶数位应不大于前一项；局部交换不会破坏更早已经摆好的相邻对。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A wiggle only needs $a_0\le a_1\ge a_2\le a_3\cdots$, not a full sort. Scan left to right and swap a pair that violates the local inequality.
>
> Odd indices should be $\ge$ the previous value and even indices $\le$; a local swap does not break earlier pairs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无序数组 nums"]) --> A["从 i = 0 到 n - 2 顺序扫描"]
    A --> B{"当前位置违背摆动大小关系?"}
    B -->|"偶位大于后项或奇位小于后项"| C["原地交换 nums[i] 与 nums[i+1]"]
    B -->|"已满足关系"| D["保持不动前进到下一位"]
    C --> D
    D --> A
    A --> Z(["扫描结束原地完成摆动排序"])
```

## 代码实现 / Implementation

> 源码：[280 Wiggle Sort.js](./280%20Wiggle%20Sort.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/wiggle-sort/description/
 */

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var wiggleSort = function(nums) {
  const n = nums.length;

  for (let i = 0; i < n - 1; i++) {
    if (i % 2 === 0 && nums[i] > nums[i + 1]) {
      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
    } else if (i % 2 === 1 && nums[i] < nums[i + 1]) {
      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #280](https://leetcode.cn/problems/wiggle-sort/description/) · [LeetCode #280](https://leetcode.com/problems/wiggle-sort/description/)。
