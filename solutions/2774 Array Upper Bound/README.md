# [2774. 数组的上界 (Array Upper Bound) 🔒](https://leetcode.cn/problems/array-upper-bound/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/array-upper-bound/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-upper-bound/description/) | 源码：[JavaScript](./2774%20Array%20Upper%20Bound.js)

## 题目描述

<p>请你编写代码实现一个数组方法，任何数组都可以调用&nbsp;<code>upperBound()</code>&nbsp;方法，并返回给定目标数字的最后一个索引。<code>nums</code>&nbsp;是一个可能包含重复数字的按升序排序的数组。如果在数组中找不到目标数字，则返回-1。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>nums = [3,4,5], target = 5
<b>输出：</b>2
<b>解释：</b>目标值的最后一个索引是 2
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,5], target = 2
<b>输出：</b>-1
<b>解释：</b>因为数组中没有数字 2，所以返回 -1。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,4,6,6,6,6,7], target = 6
<b>输出：</b>5
<b>解释：</b>目标值的最后一个索引是 5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code><font face="monospace">-10<sup>4</sup>&nbsp;&lt;= nums[i], target &lt;= 10<sup>4</sup></font></code></li>
	<li><code>nums</code>&nbsp;按升序排序。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能编写一个时间复杂度为 O(log n) 的算法吗？</p>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序数组上求 $\textit{target}$ 最后一次出现的下标。从右线性扫描可以得到答案，题目同时允许对数时间。
>
> 二分出第一个大于 $\textit{target}$ 的位置，其前一位若等于 $\textit{target}$ 即为右边界，否则不存在。

数组已升序，用二分找到第一个大于 $\textit{target}$ 的位置，再判断其前一个元素是否等于 $\textit{target}$。若相等则该下标即为最后一次出现的位置，否则返回 $-1$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Find the last index of $\textit{target}$ in a sorted array. A right-to-left scan is correct, but a logarithmic bound is available.
>
> Binary-search the first index greater than $\textit{target}$; the previous index is the rightmost hit if it equals $\textit{target}$, otherwise the value is absent.

The array is sorted in non-decreasing order. Binary search for the first index greater than $\textit{target}$, then check whether the previous element equals $\textit{target}$. If it does, that index is the last occurrence; otherwise return $-1$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组与目标值 target"]) --> A["初始化二分边界 left = 0, right = n"]
    A --> B{"left 小于 right?"}
    B -->|"是"| C["计算 mid = (left + right) 整除 2"]
    C --> D{"this[mid] 大于 target?"}
    D -->|"是"| E["收缩右边界 right = mid"]
    D -->|"否"| F["收缩左边界 left = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["若 left 大于 0 且 this[left-1] == target 返回 left-1，否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2774 Array Upper Bound.js](./2774%20Array%20Upper%20Bound.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-upper-bound/description/
 */

Array.prototype.upperBound = function(target) {
    let left = 0;
    let right = this.length;
    while(left < right){
        const mid = left + right >> 1;
        if (this[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left > 0 && this[left - 1] == target ? left - 1 : -1;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2774](https://leetcode.cn/problems/array-upper-bound/description/) · [LeetCode #2774](https://leetcode.com/problems/array-upper-bound/description/)。
