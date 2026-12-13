# [540. 有序数组中的单一元素 (Single Element in a Sorted Array)](https://leetcode.cn/problems/single-element-in-a-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/single-element-in-a-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/single-element-in-a-sorted-array/description/) | 源码：[JavaScript](./540%20Single%20Element%20in%20a%20Sorted%20Array.js) · [Go](./540%20Single%20Element%20in%20a%20Sorted%20Array.go) · [Rust](./540%20Single%20Element%20in%20a%20Sorted%20Array.rs)

## 题目描述

<p>给你一个仅由整数组成的有序数组，其中每个元素都会出现两次，唯有一个数只会出现一次。</p>

<p>请你找出并返回只出现一次的那个数。</p>

<p>你设计的解决方案必须满足 <code>O(log n)</code> 时间复杂度和 <code>O(1)</code> 空间复杂度。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,1,2,3,3,4,4,8,8]
<strong>输出:</strong> 2
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums =  [3,3,7,7,10,11,11]
<strong>输出:</strong> 10
</pre>

<p>&nbsp;</p>

<p><meta charset="UTF-8" /></p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i]&nbsp;&lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序数组中只有一个元素出现一次，其余成对相邻。要求 $O(\log n)$，不能整表扫描。
>
> 成对元素占据偶数-奇数下标。若 $\textit{mid}$ 与 $\textit{mid} \oplus 1$ 仍是一对，则单独元素在右半，否则在左半（含 $\textit{mid}$）。二分缩小到单独元素。按位异或避免讨论 $\textit{mid}$ 奇偶分支。

题目给定的数组 $\textit{nums}$ 是有序的，且要求在 $O(\log n)$ 时间找到只出现一次的元素，因此我们考虑使用二分查找解决。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n - 1$，其中 $n$ 是数组的长度。

在每一步中，我们取中间位置 $\textit{mid} = (l + r) / 2$，如果下标 $\textit{mid}$ 为偶数，那么我们应该将 $\textit{nums}[\textit{mid}]$ 与 $\textit{nums}[\textit{mid} + 1]$ 进行比较；如果下标 $\textit{mid}$ 为奇数，那么我们应该将 $\textit{nums}[\textit{mid}]$ 与 $\textit{nums}[\textit{mid} - 1]$ 进行比较。因此，我们可以统一将 $\textit{nums}[\textit{mid}]$ 与 $\textit{nums}[\textit{mid} \oplus 1]$ 进行比较，其中 $\oplus$ 表示异或运算。

如果 $\textit{nums}[\textit{mid}] \neq \textit{nums}[\textit{mid} \oplus 1]$，那么答案在 $[l, \textit{mid}]$ 中，我们令 $r = \textit{mid}$；如果 $\textit{nums}[\textit{mid}] = \textit{nums}[\textit{mid} \oplus 1]$，那么答案在 $[\textit{mid} + 1, r]$ 中，我们令 $l = \textit{mid} + 1$。继续二分查找，直到 $l = r$，此时 $\textit{nums}[l]$ 即为只出现一次的元素。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> All elements appear in adjacent pairs except one singleton, and we must find it in $O(\log n)$.
>
> Pairs occupy even-odd indices. If $\textit{mid}$ still matches `mid ⊕ 1`, the singleton is to the right; otherwise it lies on the left (including $\textit{mid}$). XOR avoids separate even/odd cases.

The given array $\textit{nums}$ is sorted, and we need to find the element that appears only once in $O(\log n)$ time. Therefore, we consider using binary search to solve this problem.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = n - 1$, where $n$ is the length of the array.

In each step, we take the middle position $\textit{mid} = (l + r) / 2$. If the index $\textit{mid}$ is even, we should compare $\textit{nums}[\textit{mid}]$ with $\textit{nums}[\textit{mid} + 1]$. If the index $\textit{mid}$ is odd, we should compare $\textit{nums}[\textit{mid}]$ with $\textit{nums}[\textit{mid} - 1]$. Therefore, we can uniformly compare $\textit{nums}[\textit{mid}]$ with $\textit{nums}[\textit{mid} \oplus 1]$, where $\oplus$ denotes the XOR operation.

If $\textit{nums}[\textit{mid}] \neq \textit{nums}[\textit{mid} \oplus 1]$, then the answer is in $[l, \textit{mid}]$, so we set $r = \textit{mid}$. If $\textit{nums}[\textit{mid}] = \textit{nums}[\textit{mid} \oplus 1]$, then the answer is in $[\textit{mid} + 1, r]$, so we set $l = \textit{mid} + 1$. We continue the binary search until $l = r$, at which point $\textit{nums}[l]$ is the element that appears only once.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums"]) --> A["初始化二分边界 lo = 0, hi = n - 1"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回单一元素 nums[lo]"])
    B -->|"是"| C["取中点 mid = (lo + hi) / 2, 利用 mid ^ 1 找配对"]
    C --> D{"nums[mid] == nums[mid ^ 1]?"}
    D -->|"是"| E["单元素在右侧, 令 lo = mid + 1"]
    D -->|"否"| F["单元素在左侧含中点, 令 hi = mid"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[540 Single Element in a Sorted Array.js](./540%20Single%20Element%20in%20a%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/single-element-in-a-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function (nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === nums[mid ^ 1]) lo = mid + 1; else hi = mid;
  }
  return nums[lo];
};
```

### Go

> 源码：[540 Single Element in a Sorted Array.go](./540%20Single%20Element%20in%20a%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/single-element-in-a-sorted-array/description/

func singleNonDuplicate(nums []int) int {
	l, r := 0, len(nums)-1
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] != nums[mid^1] {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return nums[l]
}
```

### Rust

> 源码：[540 Single Element in a Sorted Array.rs](./540%20Single%20Element%20in%20a%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/single-element-in-a-sorted-array/description/

impl Solution {
    pub fn single_non_duplicate(nums: Vec<i32>) -> i32 {
        let mut l = 0;
        let mut r = nums.len() - 1;
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] != nums[mid ^ 1] {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        nums[l]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #540](https://leetcode.cn/problems/single-element-in-a-sorted-array/description/) · [LeetCode #540](https://leetcode.com/problems/single-element-in-a-sorted-array/description/)。
