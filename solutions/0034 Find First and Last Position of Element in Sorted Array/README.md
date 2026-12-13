# [34. 在排序数组中查找元素的第一个和最后一个位置 (Find First and Last Position of Element in Sorted Array)](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/) | 源码：[JavaScript](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.js) · [Go](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.go) · [Rust](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.rs)

## 题目描述

<p>给你一个按照非递减顺序排列的整数数组 <code>nums</code>，和一个目标值 <code>target</code>。请你找出给定目标值在数组中的开始位置和结束位置。</p>

<p>如果数组中不存在目标值 <code>target</code>，返回&nbsp;<code>[-1, -1]</code>。</p>

<p>你必须设计并实现时间复杂度为&nbsp;<code>O(log n)</code>&nbsp;的算法解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [<code>5,7,7,8,8,10]</code>, target = 8
<strong>输出：</strong>[3,4]</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = [<code>5,7,7,8,8,10]</code>, target = 6
<strong>输出：</strong>[-1,-1]</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [], target = 0
<strong>输出：</strong>[-1,-1]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= nums[i]&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;是一个非递减数组</li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= target&nbsp;&lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 扫描一遍记下 $\textit{target}$ 的首次与末次出现，时间复杂度为 $O(n)$。 $n \le 10^5$ 且题目要求 $O(\log n)$；即便先找到一个命中再向两侧扩展，最坏仍是线性。
>
> 数组非递减，左右边界各自是一个二分问题，不必在同一轮里同时寻找两端。左边界即第一个不小于 $\textit{target}$ 的位置，右边界即第一个不小于 $\textit{target}+1$ 的位置减一。两次下界查找即可；若两次结果相同，说明 $\textit{target}$ 不存在。

我们可以进行两次二分查找，分别查找出左边界和右边界。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The first idea is a linear scan that records the first and last hits. Correct, but $n \le 10^5$ and the problem requires $O(\log n)$. Expanding outward from one match is still $O(n)$ in the worst case.
>
> The array is non-decreasing, so the two endpoints are separate binary-search questions; we need not find both in one pass.
>
> The left endpoint is the first index $\ge \textit{target}$; the right endpoint is the first index $\ge \textit{target}+1$, minus one. Two lower-bound queries suffice; if they land on the same index, $\textit{target}$ is absent.

We can perform two binary searches to find the left boundary and the right boundary.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums 与 target"]) --> A["二分下界查找首个 ≥ target 的位置 first"]
    A --> B["二分下界查找首个 ≥ target+1 的位置减 1 得 last"]
    B --> C{"first ≤ last 且 nums[first] = target?"}
    C -->|"是"| D(["返回区间 [first, last]"])
    C -->|"否"| E(["返回 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[34 Find First and Last Position of Element in Sorted Array.js](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
  const lowerBound = (value) => {
    let lo = 0, hi = nums.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] < value) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) return [-1, -1];
  return [first, lowerBound(target + 1) - 1];
};
```

### Go

> 源码：[34 Find First and Last Position of Element in Sorted Array.go](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/

func searchRange(nums []int, target int) []int {
	l := sort.SearchInts(nums, target)
	r := sort.SearchInts(nums, target+1)
	if l == r {
		return []int{-1, -1}
	}
	return []int{l, r - 1}
}
```

### Rust

> 源码：[34 Find First and Last Position of Element in Sorted Array.rs](./34%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/

impl Solution {
    pub fn search_range(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let n = nums.len();
        let search = |x| {
            let mut left = 0;
            let mut right = n;
            while left < right {
                let mid = left + (right - left) / 2;
                if nums[mid] < x {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            left
        };
        let l = search(target);
        let r = search(target + 1);
        if l == r {
            return vec![-1, -1];
        }
        vec![l as i32, (r - 1) as i32]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #34](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/) · [LeetCode #34](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/)。
