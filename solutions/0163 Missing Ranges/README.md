# [163. 缺失的区间 (Missing Ranges) 🔒](https://leetcode.cn/problems/missing-ranges/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/missing-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/missing-ranges/description/) · [源码文件](./163%20Missing%20Ranges.js)

## 题目描述

<p>给你一个闭区间&nbsp;<code>[lower, upper]</code> 和一个 <strong>按从小到大排序</strong> 的整数数组 <code>nums</code><em><strong>&nbsp;</strong></em>，其中元素的范围在闭区间&nbsp;<code>[lower, upper]</code>&nbsp;当中。</p>

<p>如果一个数字 <code>x</code> 在 <code>[lower, upper]</code>&nbsp;区间内，并且 <code>x</code> 不在 <code>nums</code> 中，则认为 <code>x</code> <strong>缺失</strong>。</p>

<p>返回&nbsp;<strong>准确涵盖所有缺失数字&nbsp;</strong>的 <strong>最小排序</strong> 区间列表。也就是说，<code>nums</code> 的任何元素都不在任何区间内，并且每个缺失的数字都在其中一个区间内。</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入: </strong>nums = <code>[0, 1, 3, 50, 75]</code>, lower = 0 , upper = 99
<strong>输出: </strong>[[2,2],[4,49],[51,74],[76,99]]
<strong>解释：</strong>返回的区间是：
[2,2]
[4,49]
[51,74]
[76,99]</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong> nums = [-1], lower = -1, upper = -1
<strong>输出：</strong> []
<b>解释：</b>&nbsp;没有缺失的区间，因为没有缺失的数字。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>9</sup> &lt;= lower &lt;= upper &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= nums.length &lt;= 100</code></li>
	<li><code>lower &lt;= nums[i] &lt;= upper</code></li>
	<li><code>nums</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 在 $[\textit{lower},\textit{upper}]$ 中找出 $\textit{nums}$ 没覆盖的区间。数组有序、互不相同且长度不超过 $100$，按相邻元素的空隙模拟即可：开头、中间、结尾三段分别处理，相邻差大于 $1$ 就记下一截缺失。

我们直接按照题意模拟即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Report the ranges in $[\textit{lower},\textit{upper}]$ that $\textit{nums}$ does not cover. The array is sorted, distinct, and of length at most $100$, so we simulate the gaps: before the first value, between neighbors, and after the last. A difference greater than $1$ is a missing range.

We can simulate the problem directly according to the requirements.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序 nums 与范围 [lower, upper]"]) --> A{"nums 是否为空?"}
    A -->|"是"| B(["返回 [[lower, upper]]"])
    A -->|"否"| C["若 nums[0] 大于 lower 则记录左端缺失"]
    C --> D["遍历相邻项, 差大于 1 则记录中间空隙"]
    D --> E["若 nums[n-1] 小于 upper 则记录右端缺失"]
    E --> Z(["返回所有缺失区间列表"])
```

## 代码实现 / Implementation

> 源码：[163 Missing Ranges.js](./163%20Missing%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/missing-ranges/description/
 */

function findMissingRanges(nums, lower, upper) {
    const n = nums.length;
    if (n === 0) {
        return [
            [
                lower,
                upper
            ]
        ];
    }
    const ans = [];
    if (nums[0] > lower) {
        ans.push([
            lower,
            nums[0] - 1
        ]);
    }
    for(let i = 1; i < n; ++i){
        if (nums[i] - nums[i - 1] > 1) {
            ans.push([
                nums[i - 1] + 1,
                nums[i] - 1
            ]);
        }
    }
    if (nums[n - 1] < upper) {
        ans.push([
            nums[n - 1] + 1,
            upper
        ]);
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #163](https://leetcode.cn/problems/missing-ranges/description/) · [LeetCode #163](https://leetcode.com/problems/missing-ranges/description/)。
