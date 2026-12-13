# [33. 搜索旋转排序数组 (Search in Rotated Sorted Array)](https://leetcode.cn/problems/search-in-rotated-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/search-in-rotated-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-in-rotated-sorted-array/description/) | 源码：[JavaScript](./33%20Search%20in%20Rotated%20Sorted%20Array.js) · [Go](./33%20Search%20in%20Rotated%20Sorted%20Array.go) · [Rust](./33%20Search%20in%20Rotated%20Sorted%20Array.rs)

## 题目描述

<p>整数数组 <code>nums</code> 按升序排列，数组中的值 <strong>互不相同</strong> 。</p>

<p>在传递给函数之前，<code>nums</code> 在预先未知的某个下标 <code>k</code>（<code>0 &lt;= k &lt; nums.length</code>）上进行了 <strong>向左旋转</strong>，使数组变为 <code>[nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]</code>（下标 <strong>从 0 开始</strong> 计数）。例如， <code>[0,1,2,4,5,6,7]</code> 下标&nbsp;<code>3</code>&nbsp;上向左旋转后可能变为&nbsp;<code>[4,5,6,7,0,1,2]</code> 。</p>

<p>给你 <strong>旋转后</strong> 的数组 <code>nums</code> 和一个整数 <code>target</code> ，如果 <code>nums</code> 中存在这个目标值 <code>target</code> ，则返回它的下标，否则返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>你必须设计一个时间复杂度为 <code>O(log n)</code> 的算法解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,6,7,0,1,2], target = 0
<strong>输出：</strong>4
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,6,7,0,1,2], target = 3
<strong>输出：</strong>-1</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], target = 0
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 中的每个值都 <strong>独一无二</strong></li>
	<li>题目数据保证 <code>nums</code> 在预先未知的某个下标上进行了旋转</li>
	<li><code>-10<sup>4</sup> &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 线性扫描的时间复杂度为 $O(n)$。题目要求 $O(\log n)$，因此不能逐个比较。
>
> 数组被旋转后整体不再有序，普通二分无法直接判断 $\textit{target}$ 落在哪一半。
>
> 注意到，任取中点将区间一分为二，其中至少有一半保持单调。比较 $\textit{nums}[0]$ 与 $\textit{nums}[\textit{mid}]$ 即可判断左半是否有序；若 $\textit{target}$ 落在该有序区间内，则丢弃另一半，否则在无序半段中继续查找。因此仍可二分：有序半段用来判定去留，无序半段留给下一轮继续分割。

我们使用二分，将数组分割成 $[left,.. mid]$, $[mid + 1,.. right]$ 两部分，这时候可以发现，其中有一部分一定是有序的。

因此，我们可以根据有序的那一部分，判断 $\textit{target}$ 是否在这一部分中：

- 若 $[0,.. mid]$ 范围内的元素构成有序数组：
    - 若满足 $\textit{nums}[0] \leq \textit{target} \leq \textit{nums}[\textit{mid}]$，那么我们搜索范围可以缩小为 $[left,.. mid]$；
    - 否则，在 $[mid + 1,.. right]$ 中查找；
- 若 $[\textit{mid} + 1, n - 1]$ 范围内的元素构成有序数组：
    - 若满足 $\textit{nums}[\textit{mid}] \lt \textit{target} \leq \textit{nums}[n - 1]$，那么我们搜索范围可以缩小为 $[mid + 1,.. right]$；
    - 否则，在 $[left,.. mid]$ 中查找。

二分查找终止条件是 $\textit{left} \geq \textit{right}$，若结束后发现 $\textit{nums}[\textit{left}]$ 与 $\textit{target}$ 不等，说明数组中不存在值为 $\textit{target}$ 的元素，返回 $-1$，否则返回下标 $\textit{left}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The first idea is a left-to-right scan. Correct, but $n \le 5000$ and the problem requires $O(\log n)$.
>
> After the rotation the array is no longer fully sorted, so ordinary binary search cannot tell which half holds $\textit{target}$.
>
> The key is that any cut leaves at least one half monotonic. Comparing $\textit{nums}[0]$ with $\textit{nums}[\textit{mid}]$ tells us whether the left half is sorted; then we check whether $\textit{target}$ lies in that sorted range and discard the other half.
>
> So we can still binary-search: the sorted half decides keep-or-drop, and the unsorted half is cut again in the next round.

We use binary search to divide the array into two parts, $[left,.. mid]$ and $[mid + 1,.. right]$. At this point, we can find that one part must be sorted.

Therefore, we can determine whether $\textit{target}$ is in this part based on the sorted part:

- If the elements in the range $[0,.. mid]$ form a sorted array:
    - If $\textit{nums}[0] \leq \textit{target} \leq \textit{nums}[\textit{mid}]$, then our search range can be narrowed down to $[left,.. mid]$;
    - Otherwise, search in $[mid + 1,.. right]$;
- If the elements in the range $[\textit{mid} + 1, n - 1]$ form a sorted array:
    - If $\textit{nums}[\textit{mid}] \lt \textit{target} \leq \textit{nums}[n - 1]$, then our search range can be narrowed down to $[mid + 1,.. right]$;
    - Otherwise, search in $[left,.. mid]$.

The termination condition for binary search is $\textit{left} \geq \textit{right}$. If at the end we find that $\textit{nums}[\textit{left}]$ is not equal to $\textit{target}$, it means that there is no element with a value of $\textit{target}$ in the array, and we return $-1$. Otherwise, we return the index $\textit{left}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入旋转数组 nums 与 target"]) --> A["初始化二分边界 lo = 0, hi = n - 1"]
    A --> B{"lo ≤ hi?"}
    B -->|"否"| Z(["返回 -1"])
    B -->|"是"| C["取中点 mid, 若 nums[mid] = target 则返回 mid"]
    C --> D{"左半段 nums[lo] ≤ nums[mid] 有序?"}
    D -->|"是"| E["target 在左半则收 hi, 否则收 lo"]
    D -->|"否"| F["target 在右半则收 lo, 否则收 hi"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[33 Search in Rotated Sorted Array.js](./33%20Search%20in%20Rotated%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
    } else if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
};
```

### Go

> 源码：[33 Search in Rotated Sorted Array.go](./33%20Search%20in%20Rotated%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array/description/

func search(nums []int, target int) int {
	n := len(nums)
	left, right := 0, n-1
	for left < right {
		mid := (left + right) >> 1
		if nums[0] <= nums[mid] {
			if nums[0] <= target && target <= nums[mid] {
				right = mid
			} else {
				left = mid + 1
			}
		} else {
			if nums[mid] < target && target <= nums[n-1] {
				left = mid + 1
			} else {
				right = mid
			}
		}
	}
	if nums[left] == target {
		return left
	}
	return -1
}
```

### Rust

> 源码：[33 Search in Rotated Sorted Array.rs](./33%20Search%20in%20Rotated%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array/description/

impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> i32 {
        let mut l = 0;
        let mut r = nums.len() - 1;
        while l <= r {
            let mid = (l + r) >> 1;
            if nums[mid] == target {
                return mid as i32;
            }

            if nums[l] <= nums[mid] {
                if target < nums[mid] && target >= nums[l] {
                    r = mid - 1;
                } else {
                    l = mid + 1;
                }
            } else {
                if target > nums[mid] && target <= nums[r] {
                    l = mid + 1;
                } else {
                    r = mid - 1;
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #33](https://leetcode.cn/problems/search-in-rotated-sorted-array/description/) · [LeetCode #33](https://leetcode.com/problems/search-in-rotated-sorted-array/description/)。
