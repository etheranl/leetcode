# [35. 搜索插入位置 (Search Insert Position)](https://leetcode.cn/problems/search-insert-position/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/search-insert-position/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-insert-position/description/) | 源码：[JavaScript](./35%20Search%20Insert%20Position.js) · [Go](./35%20Search%20Insert%20Position.go) · [Rust](./35%20Search%20Insert%20Position.rs)

## 题目描述

<p>给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。</p>

<p>请必须使用时间复杂度为 <code>O(log n)</code> 的算法。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,3,5,6], target = 5
<strong>输出:</strong> 2
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,3,5,6], target = 2
<strong>输出:</strong> 1
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,3,5,6], target = 7
<strong>输出:</strong> 4
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 为&nbsp;<strong>无重复元素&nbsp;</strong>的&nbsp;<strong>升序&nbsp;</strong>排列数组</li>
	<li><code>-10<sup>4</sup> &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 从左扫描到第一个不小于 $\textit{target}$ 的位置，时间复杂度为 $O(n)$。在 $n \le 10^4$ 的数据范围下可以接受，但数组已升序且无重复，线性遍历没有利用有序性。
>
> 插入位置恰好是第一个不小于 $\textit{target}$ 的下标，即有序数组上的下界。为此维护半开区间 $[l, r)$：若 $\textit{nums}[\textit{mid}] \ge \textit{target}$，则答案位于左半（含 $\textit{mid}$）；否则位于 $\textit{mid}$ 右侧。收缩至 $l = r$ 时， $l$ 即为插入点。

由于 $\textit{nums}$ 数组已经有序，因此我们可以使用二分查找的方法找到目标值 $\textit{target}$ 的插入位置。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The first idea is to scan left to right until the first index $\ge \textit{target}$. Correct, and $n \le 10^4$ would pass, but the array is strictly increasing, so a linear scan wastes the order.
>
> The insertion point is exactly the first index not smaller than $\textit{target}$ — a standard lower bound.
>
> Keep a half-open interval $[l,r)$: if $\textit{nums}[\textit{mid}] \ge \textit{target}$ the answer lies in the left half (including $\textit{mid}$), otherwise it lies to the right of $\textit{mid}$. When $l=r$, $l$ is the insertion index.

Since the array $\textit{nums}$ is already sorted, we can use the binary search method to find the insertion position of the target value $\textit{target}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 nums 与 target"]) --> A["初始化半开区间 lo = 0, hi = n"]
    A --> B{"lo 小于 hi?"}
    B -->|"是"| C["取中点 mid = (lo + hi) / 2 取整"]
    C --> D{"nums[mid] 小于 target?"}
    D -->|"是"| E["收缩左界 lo = mid + 1"]
    D -->|"否"| F["收缩右界 hi = mid"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回插入位置 lo"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[35 Search Insert Position.js](./35%20Search%20Insert%20Position.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-insert-position/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function (nums, target) {
  let lo = 0, hi = nums.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < target) lo = mid + 1; else hi = mid;
  }
  return lo;
};
```

### Go

> 源码：[35 Search Insert Position.go](./35%20Search%20Insert%20Position.go)

```go
// @desc see:https://leetcode.com/problems/search-insert-position/description/

func searchInsert(nums []int, target int) int {
	l, r := 0, len(nums)
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] >= target {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}
```

### Rust

> 源码：[35 Search Insert Position.rs](./35%20Search%20Insert%20Position.rs)

```rust
// @desc see:https://leetcode.com/problems/search-insert-position/description/

impl Solution {
    pub fn search_insert(nums: Vec<i32>, target: i32) -> i32 {
        let mut l: usize = 0;
        let mut r: usize = nums.len();
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] >= target {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #35](https://leetcode.cn/problems/search-insert-position/description/) · [LeetCode #35](https://leetcode.com/problems/search-insert-position/description/)。
