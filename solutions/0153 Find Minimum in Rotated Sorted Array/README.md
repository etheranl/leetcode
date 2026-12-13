# [153. 寻找旋转排序数组中的最小值 (Find Minimum in Rotated Sorted Array)](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/) | 源码：[JavaScript](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.js) · [Go](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.go) · [Rust](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.rs)

## 题目描述

已知一个长度为 <code>n</code> 的数组，预先按照升序排列，经由 <code>1</code> 到 <code>n</code> 次 <strong>旋转</strong> 后，得到输入数组。例如，原数组 <code>nums = [0,1,2,4,5,6,7]</code> 在变化后可能得到：
<ul>
	<li>若旋转 <code>4</code> 次，则可以得到 <code>[4,5,6,7,0,1,2]</code></li>
	<li>若旋转 <code>7</code> 次，则可以得到 <code>[0,1,2,4,5,6,7]</code></li>
</ul>

<p>注意，数组 <code>[a[0], a[1], a[2], ..., a[n-1]]</code> <strong>旋转一次</strong> 的结果为数组 <code>[a[n-1], a[0], a[1], a[2], ..., a[n-2]]</code> 。</p>

<p>给你一个元素值 <strong>互不相同</strong> 的数组 <code>nums</code> ，它原来是一个升序排列的数组，并按上述情形进行了多次旋转。请你找出并返回数组中的 <strong>最小元素</strong> 。</p>

<p>你必须设计一个时间复杂度为&nbsp;<code>O(log n)</code> 的算法解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,1,2]
<strong>输出：</strong>1
<strong>解释：</strong>原数组为 [1,2,3,4,5] ，旋转 3 次得到输入数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,6,7,0,1,2]
<strong>输出：</strong>0
<strong>解释：</strong>原数组为 [0,1,2,4,5,6,7] ，旋转 4 次得到输入数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [11,13,15,17]
<strong>输出：</strong>11
<strong>解释：</strong>原数组为 [11,13,15,17] ，旋转 4 次得到输入数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
	<li><code>-5000 &lt;= nums[i] &lt;= 5000</code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong></li>
	<li><code>nums</code> 原来是一个升序排序的数组，并进行了 <code>1</code> 至 <code>n</code> 次旋转</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 旋转后的有序数组没有重复，线性扫最小值是 $O(n)$， $n\le 5000$ 可以，但有序性允许对数。最小值把数组分成两段递增。与末元素比较：中点更大说明最小值在右半，否则在左半（含中点）。收缩到一点即答案。

我们可以使用二分查找来解决这个问题。

首先，我们定义两个指针 $l$ 和 $r$，分别指向数组的起始位置和结束位置。然后，我们进入一个循环，直到 $l$ 小于 $r$。

在每次循环中，我们计算中间位置 $\textit{mid}$，并比较 $\textit{nums}[\textit{mid}]$ 和 $\textit{nums}[n-1]$ 的值。如果 $\textit{nums}[\textit{mid}]$ 大于 $\textit{nums}[n-1]$，说明最小值在 $\textit{mid}$ 的右侧，因此我们将 $l$ 更新为 $\textit{mid} + 1$。否则，最小值在 $\textit{mid}$ 的左侧或 $\textit{mid}$ 本身，因此我们将 $r$ 更新为 $\textit{mid}$。当循环结束时，指针 $l$ 将指向最小值的位置，我们返回 $\textit{nums}[l]$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A rotated sorted array with distinct values; a linear scan is $O(n)$ and $n\le 5000$ is fine, but order allows $\log n$. The minimum splits the array into two increasing runs. Compare the mid to the last value: larger means the min is on the right, otherwise on the left (including mid). Shrink to one index.

We can use binary search to solve this problem.

First, we define two pointers $l$ and $r$ pointing to the start and end of the array respectively. Then we enter a loop until $l$ is no longer less than $r$.

In each iteration, we calculate the middle position $\textit{mid}$ and compare $\textit{nums}[\textit{mid}]$ with $\textit{nums}[n-1]$. If $\textit{nums}[\textit{mid}]$ is greater than $\textit{nums}[n-1]$, the minimum value is to the right of $\textit{mid}$, so we update $l$ to $\textit{mid} + 1$. Otherwise, the minimum value is at $\textit{mid}$ or to its left, so we update $r$ to $\textit{mid}$. When the loop ends, pointer $l$ will point to the minimum value, and we return $\textit{nums}[l]$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无重复旋转数组 nums"]) --> A["初始化 lo = 0, hi = n - 1"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回最小值 nums[lo]"])
    B -->|"是"| C["取中点 mid = floor((lo + hi) / 2)"]
    C --> D{"nums[mid] 大于 nums[hi]?"}
    D -->|"是"| E["最小值在右半, lo = mid + 1"]
    D -->|"否"| F["最小值在左半含中点, hi = mid"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[153 Find Minimum in Rotated Sorted Array.js](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1; else hi = mid;
  }
  return nums[lo];
};
```

### Go

> 源码：[153 Find Minimum in Rotated Sorted Array.go](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/

func findMin(nums []int) int {
	l, r := 0, len(nums)-1
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] > nums[len(nums)-1] {
			l = mid + 1
		} else {
			r = mid
		}
	}
	return nums[l]
}
```

### Rust

> 源码：[153 Find Minimum in Rotated Sorted Array.rs](./153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/

impl Solution {
    pub fn find_min(nums: Vec<i32>) -> i32 {
        let (mut l, mut r) = (0, nums.len() - 1);
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] > nums[nums.len() - 1] {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        nums[l]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #153](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/description/) · [LeetCode #153](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/)。
