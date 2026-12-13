# [154. 寻找旋转排序数组中的最小值 II (Find Minimum in Rotated Sorted Array II)](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/description/) | 源码：[JavaScript](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.js) · [Go](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.go) · [Rust](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.rs)

## 题目描述

已知一个长度为 <code>n</code> 的数组，预先按照升序排列，经由 <code>1</code> 到 <code>n</code> 次 <strong>旋转</strong> 后，得到输入数组。例如，原数组 <code>nums = [0, 1, 4, 4, 5, 6, 7]</code> 在变化后可能得到：
<ul>
	<li>若旋转 <code>4</code> 次，则可以得到 <code>[4, 5, 6, 7, 0, 1, 4]</code></li>
	<li>若旋转 <code>7</code> 次，则可以得到 <code>[0, 1, 4, 4, 5, 6, 7]</code></li>
</ul>

<p>注意，数组 <code>[a[0], a[1], a[2], ..., a[n-1]]</code> <strong>旋转一次</strong> 的结果为数组 <code>[a[n-1], a[0], a[1], a[2], ..., a[n-2]]</code> 。</p>

<p>给你一个可能存在 <strong>重复</strong> 元素值的数组 <code>nums</code> ，它原来是一个升序排列的数组，并按上述情形进行了多次旋转。请你找出并返回数组中的 <strong>最小元素</strong> 。</p>

<p>你必须尽可能减少整个过程的操作步骤。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,5]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,0,1]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
	<li><code>-5000 &lt;= nums[i] &lt;= 5000</code></li>
	<li><code>nums</code> 原来是一个升序排序的数组，并进行了 <code>1</code> 至 <code>n</code> 次旋转</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>这道题与 <a href="https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/description/">寻找旋转排序数组中的最小值</a> 类似，但 <code>nums</code> 可能包含重复元素。允许重复会影响算法的时间复杂度吗？会如何影响，为什么？</p>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 与上一题相比允许重复。 $\textit{nums}[\textit{mid}]=\textit{nums}[r]$ 时无法判断最小值在哪一侧，只能把 $r$ 减一缩小范围。最坏全相等时退化为 $O(n)$，这是重复元素带来的代价。其余分支仍按旋转数组的二分收缩。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n - 1$。每次计算中间位置 $\textit{mid} = (l + r) \gg 1$，比较 $\textit{nums}[\textit{mid}]$ 和 $\textit{nums}[r]$ 的大小关系：

- 如果 $\textit{nums}[\textit{mid}] > \textit{nums}[r]$，说明最小值在 $\textit{mid}$ 的右侧，因此将 $l$ 更新为 $\textit{mid} + 1$。
- 如果 $\textit{nums}[\textit{mid}] = \textit{nums}[r]$，无法确定最小值的位置，但可以将 $r$ 向左移动一位，即 $r = r - 1$，以缩小搜索范围。
- 如果 $\textit{nums}[\textit{mid}] < \textit{nums}[r]$，说明最小值在 $\textit{mid}$ 的左侧或 $\textit{mid}$ 本身，因此将 $r$ 更新为 $\textit{mid}$。

当 $l$ 与 $r$ 相遇时，指针 $l$ 就指向了最小值的位置，返回 $\textit{nums}[l]$ 即可。

时间复杂度 $O(n)$，最坏情况下数组中所有元素都相同，需要遍历整个数组。空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Duplicates are allowed, unlike the previous problem. When $\textit{nums}[\textit{mid}]=\textit{nums}[r]$ we cannot tell which side holds the min, so we decrement $r$. All-equal input degenerates to $O(n)$; that is the cost of ties. Other branches still shrink as in rotated-array binary search.

We define the left boundary $l = 0$ and right boundary $r = n - 1$ for binary search. Each iteration, we calculate the middle position $\textit{mid} = (l + r) \gg 1$ and compare the relationship between $\textit{nums}[\textit{mid}]$ and $\textit{nums}[r]$:

- If $\textit{nums}[\textit{mid}] > \textit{nums}[r]$, the minimum value is to the right of $\textit{mid}$, so we update $l$ to $\textit{mid} + 1$.
- If $\textit{nums}[\textit{mid}] = \textit{nums}[r]$, we cannot determine the position of the minimum value, but we can move $r$ to the left by one position, i.e., $r = r - 1$, to narrow down the search range.
- If $\textit{nums}[\textit{mid}] < \textit{nums}[r]$, the minimum value is to the left of $\textit{mid}$ or at $\textit{mid}$ itself, so we update $r$ to $\textit{mid}$.

When $l$ and $r$ meet, the pointer $l$ points to the position of the minimum value, and we return $\textit{nums}[l]$.

The time complexity is $O(n)$, as in the worst case where all elements in the array are the same, we need to traverse the entire array. The space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含重复旋转数组 nums"]) --> A["初始化 lo = 0, hi = n - 1"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回最小值 nums[lo]"])
    B -->|"是"| C["取 mid, 比较 nums[mid] 与 nums[hi]"]
    C -->|"大于"| D["收缩左界 lo = mid + 1"]
    C -->|"小于"| E["收缩右界 hi = mid"]
    C -->|"相等"| F["无法判侧, 右界减一 hi--"]
    D --> B
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[154 Find Minimum in Rotated Sorted Array II.js](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else if (nums[mid] < nums[hi]) hi = mid;
    else hi--;
  }
  return nums[lo];
};
```

### Go

> 源码：[154 Find Minimum in Rotated Sorted Array II.go](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/description/

func findMin(nums []int) int {
	l, r := 0, len(nums)-1
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] > nums[r] {
			l = mid + 1
		} else if nums[mid] == nums[r] {
			r--
		} else {
			r = mid
		}
	}
	return nums[l]
}
```

### Rust

> 源码：[154 Find Minimum in Rotated Sorted Array II.rs](./154%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/description/

impl Solution {
    pub fn find_min(nums: Vec<i32>) -> i32 {
        let (mut l, mut r) = (0, nums.len() - 1);
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] > nums[r] {
                l = mid + 1;
            } else if nums[mid] == nums[r] {
                r -= 1;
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
- 题目来源：[力扣中文 #154](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array-ii/description/) · [LeetCode #154](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/description/)。
