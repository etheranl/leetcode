# [162. 寻找峰值 (Find Peak Element)](https://leetcode.cn/problems/find-peak-element/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-peak-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-peak-element/description/) | 源码：[JavaScript](./162%20Find%20Peak%20Element.js) · [Go](./162%20Find%20Peak%20Element.go) · [Rust](./162%20Find%20Peak%20Element.rs)

## 题目描述

<p>峰值元素是指其值严格大于左右相邻值的元素。</p>

<p>给你一个整数数组&nbsp;<code>nums</code>，找到峰值元素并返回其索引。数组可能包含多个峰值，在这种情况下，返回 <strong>任何一个峰值</strong> 所在位置即可。</p>

<p>你可以假设&nbsp;<code>nums[-1] = nums[n] = -∞</code> 。</p>

<p>你必须实现时间复杂度为 <code>O(log n)</code><em> </em>的算法来解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = <code>[1,2,3,1]</code>
<strong>输出：</strong>2
<strong>解释：</strong>3 是峰值元素，你的函数应该返回其索引 2。</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = <code>[</code>1,2,1,3,5,6,4]
<strong>输出：</strong>1 或 5 
<strong>解释：</strong>你的函数可以返回索引 1，其峰值元素为 2；
&nbsp;    或者返回索引 5， 其峰值元素为 6。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li>对于所有有效的 <code>i</code> 都有 <code>nums[i] != nums[i + 1]</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 相邻元素不同，两端外侧视为负无穷，峰值一定存在。线性扫描 $n\le 1000$ 可以，题目希望 $O(\log n)$。比较中点与右侧：右侧更小则左半（含中点）存在峰值，否则右半存在。不断缩小，相遇即峰值下标。

我们定义二分查找的左边界 $\textit{left}=0$，右边界 $\textit{right}=n-1$，其中 $n$ 是数组的长度。在每一步二分查找中，我们找到当前区间的中间元素 $\textit{mid}$，然后比较 $\textit{mid}$ 与其右边元素 $\textit{mid}+1$ 的值：

- 如果 $\textit{mid}$ 的值大于 $\textit{mid}+1$ 的值，则左侧存在峰值元素，我们将右边界 $\textit{right}$ 更新为 $\textit{mid}$；
- 否则，右侧存在峰值元素，我们将左边界 $\textit{left}$ 更新为 $\textit{mid}+1$。
- 最后，当左边界 $\textit{left}$ 与右边界 $\textit{right}$ 相等时，我们就找到了数组的峰值元素。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。每一步二分查找可以将搜索区间减少一半，因此时间复杂度为 $O(\log n)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Neighbors differ and the sentinels are $-\infty$, so a peak exists. A linear scan works for $n\le 1000$; the problem wants $O(\log n)$. Compare mid to its right neighbor: a smaller right side means a peak in the left half (including mid), otherwise in the right half. Shrink until the two ends meet.

We define the left boundary of binary search as $\textit{left}=0$ and the right boundary as $\textit{right}=n-1$, where $n$ is the length of the array. In each step of binary search, we find the middle element $\textit{mid}$ of the current interval, and compare the values of $\textit{mid}$ and its right neighbor $\textit{mid}+1$:

- If the value of $\textit{mid}$ is greater than the value of $\textit{mid}+1$, there exists a peak element on the left side, and we update the right boundary $\textit{right}$ to $\textit{mid}$.
- Otherwise, there exists a peak element on the right side, and we update the left boundary $\textit{left}$ to $\textit{mid}+1$.
- Finally, when the left boundary $\textit{left}$ is equal to the right boundary $\textit{right}$, we have found the peak element of the array.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$. Each step of binary search can reduce the search interval by half, so the time complexity is $O(\log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 lo = 0, hi = n - 1"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回峰值下标 lo"])
    B -->|"是"| C["取 mid, 比较 nums[mid] 与 nums[mid + 1]"]
    C -->|"小于"| D["右侧存在爬坡峰值, lo = mid + 1"]
    C -->|"大于"| E["左侧含中点存在峰值, hi = mid"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[162 Find Peak Element.js](./162%20Find%20Peak%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-peak-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1; else hi = mid;
  }
  return lo;
};
```

### Go

> 源码：[162 Find Peak Element.go](./162%20Find%20Peak%20Element.go)

```go
// @desc see:https://leetcode.com/problems/find-peak-element/description/

func findPeakElement(nums []int) int {
	left, right := 0, len(nums)-1
	for left < right {
		mid := (left + right) >> 1
		if nums[mid] > nums[mid+1] {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[162 Find Peak Element.rs](./162%20Find%20Peak%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/find-peak-element/description/

impl Solution {
    pub fn find_peak_element(nums: Vec<i32>) -> i32 {
        let mut start = 0;
        let mut length = nums.len();

        while length > 1 {
            let half = length / 2;
            let middle = start + half;

            if nums[middle - 1] < nums[middle] {
                start = middle;
                length -= half;
            } else {
                length = half;
            }
        }

        start as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #162](https://leetcode.cn/problems/find-peak-element/description/) · [LeetCode #162](https://leetcode.com/problems/find-peak-element/description/)。
