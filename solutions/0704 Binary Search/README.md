# [704. 二分查找 (Binary Search)](https://leetcode.cn/problems/binary-search/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-search/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-search/description/) | 源码：[JavaScript](./704%20Binary%20Search.js) · [Go](./704%20Binary%20Search.go) · [Rust](./704%20Binary%20Search.rs)

## 题目描述

<p>给定一个&nbsp;<code>n</code>&nbsp;个元素有序的（升序）整型数组&nbsp;<code>nums</code> 和一个目标值&nbsp;<code>target</code> &nbsp;，写一个函数搜索&nbsp;<code>nums</code>&nbsp;中的 <code>target</code>，如果&nbsp;<code>target</code> 存在返回下标，否则返回 <code>-1</code>。</p>

<p>你必须编写一个具有 <code>O(log n)</code> 时间复杂度的算法。</p>

<p><br />
<strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> <code>nums</code> = [-1,0,3,5,9,12], <code>target</code> = 9
<strong>输出:</strong> 4
<strong>解释:</strong> 9 出现在 <code>nums</code> 中并且下标为 4
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> <code>nums</code> = [-1,0,3,5,9,12], <code>target</code> = 2
<strong>输出:</strong> -1
<strong>解释:</strong> 2 不存在 <code>nums</code> 中因此返回 -1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li>你可以假设 <code>nums</code>&nbsp;中的所有元素是不重复的。</li>
	<li><code>n</code>&nbsp;将在&nbsp;<code>[1, 10000]</code>之间。</li>
	<li><code>nums</code>&nbsp;的每个元素都将在&nbsp;<code>[-9999, 9999]</code>之间。</li>
</ol>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 在升序且无重复的数组中查找 $\textit{target}$。 $n \le 10^4$，线性扫描可以通过，但有序数组上每次比较都能丢掉一半候选。
>
> 取中点后，若 $\textit{nums}[\textit{mid}] \ge \textit{target}$，答案不会在右侧，将右端收拢到 $\textit{mid}$；否则答案只可能在 $\textit{mid}$ 右侧，左端移到 $\textit{mid}+1$。
>
> 循环至 $l=r$ 时落在第一个不小于目标的位置，再与目标比较即可区分命中与缺失。时间 $O(\log n)$，额外空间 $O(1)$。

我们定义二分查找的左边界 $l=0$，右边界 $r=n-1$。

每一次循环，我们计算中间位置 $\textit{mid}=(l+r)/2$，然后比较 $\textit{nums}[\textit{mid}]$ 和 $\textit{target}$ 的大小。

- 如果 $\textit{nums}[\textit{mid}] \geq \textit{target}$，说明 $\textit{target}$ 在左半部分，我们将右边界 $r$ 移动到 $\textit{mid}$；
- 否则，说明 $\textit{target}$ 在右半部分，我们将左边界 $l$ 移动到 $\textit{mid}+1$。

循环结束的条件是 $l<r$，此时 $\textit{nums}[l]$ 就是我们要找的目标值，如果 $\textit{nums}[l]=\textit{target}$，返回 $l$，否则返回 $-1$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Search $\textit{target}$ in a strictly increasing array. $n \le 10^4$ would allow a scan, but each comparison can discard half of a sorted range.
>
> If $\textit{nums}[\textit{mid}] \ge \textit{target}$, the answer is not to the right, so $r$ moves to $\textit{mid}$; otherwise it lies past $\textit{mid}$, so $l$ becomes $\textit{mid}+1$.
>
> When $l=r$ we sit on the first value that is not smaller than the target, then compare once. Time $O(\log n)$, extra space $O(1)$.

We define the left boundary $l=0$ and the right boundary $r=n-1$ for binary search.

In each iteration, we calculate the middle position $\textit{mid}=(l+r)/2$, then compare the size of $\textit{nums}[\textit{mid}]$ and $\textit{target}$.

- If $\textit{nums}[\textit{mid}] \geq \textit{target}$, it means $\textit{target}$ is in the left half, so we move the right boundary $r$ to $\textit{mid}$;
- Otherwise, it means $\textit{target}$ is in the right half, so we move the left boundary $l$ to $\textit{mid}+1$.

The loop ends when $l<r$, at this point $\textit{nums}[l]$ is the target value we are looking for. If $\textit{nums}[l]=\textit{target}$, return $l$; otherwise, return $-1$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序 nums 与 target"]) --> A["初始化 l = 0, r = n - 1"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["计算 mid = (l + r) / 2"]
    C --> D{"nums[mid] ≥ target?"}
    D -->|"是"| E["令 r = mid"]
    D -->|"否"| F["令 l = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["若 nums[l] 等于 target 返回 l 否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[704 Binary Search.js](./704%20Binary%20Search.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-search/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
    let [l, r] = [0, nums.length - 1];
    while (l < r) {
        const mid = (l + r) >> 1;
        if (nums[mid] >= target) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return nums[l] === target ? l : -1;
};
```

### Go

> 源码：[704 Binary Search.go](./704%20Binary%20Search.go)

```go
// @desc see:https://leetcode.com/problems/binary-search/description/

func search(nums []int, target int) int {
	l, r := 0, len(nums)-1
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] >= target {
			r = mid
		} else {
			l = mid + 1
		}
	}
	if nums[l] == target {
		return l
	}
	return -1
}
```

### Rust

> 源码：[704 Binary Search.rs](./704%20Binary%20Search.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-search/description/

impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> i32 {
        let mut l: usize = 0;
        let mut r: usize = nums.len() - 1;
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] >= target {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if nums[l] == target {
            l as i32
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #704](https://leetcode.cn/problems/binary-search/description/) · [LeetCode #704](https://leetcode.com/problems/binary-search/description/)。
