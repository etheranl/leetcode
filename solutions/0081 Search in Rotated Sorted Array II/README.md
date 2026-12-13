# [81. 搜索旋转排序数组 II (Search in Rotated Sorted Array II)](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/) | 源码：[JavaScript](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.js) · [Go](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.go) · [Rust](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.rs)

## 题目描述

<p>已知存在一个按非降序排列的整数数组 <code>nums</code> ，数组中的值不必互不相同。</p>

<p>在传递给函数之前，<code>nums</code> 在预先未知的某个下标 <code>k</code>（<code>0 &lt;= k &lt; nums.length</code>）上进行了 <strong>旋转 </strong>，使数组变为 <code>[nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]</code>（下标 <strong>从 0 开始</strong> 计数）。例如， <code>[0,1,2,4,4,4,5,6,6,7]</code> 在下标 <code>5</code> 处经旋转后可能变为 <code>[4,5,6,6,7,0,1,2,4,4]</code> 。</p>

<p>给你 <strong>旋转后</strong> 的数组 <code>nums</code> 和一个整数 <code>target</code> ，请你编写一个函数来判断给定的目标值是否存在于数组中。如果 <code>nums</code> 中存在这个目标值 <code>target</code> ，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>你必须尽可能减少整个操作步骤。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = <code>[2,5,6,0,0,1,2]</code>, target = 0
<strong>输出：</strong>true
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = <code>[2,5,6,0,0,1,2]</code>, target = 3
<strong>输出：</strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li>题目数据保证 <code>nums</code> 在预先未知的某个下标上进行了旋转</li>
	<li><code>-10<sup>4</sup> &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>此题与&nbsp;<a href="https://leetcode.cn/problems/search-in-rotated-sorted-array/description/">搜索旋转排序数组</a>&nbsp;相似，但本题中的&nbsp;<code>nums</code>&nbsp; 可能包含 <strong>重复</strong> 元素。这会影响到程序的时间复杂度吗？会有怎样的影响，为什么？</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 线性扫描每个元素并与 $\textit{target}$ 比较， $n \le 5000$ 可以接受，但题目希望尽量减少操作，且旋转后的数组两段各自有序。
>
> 普通二分依赖全程有序；本题用 $\textit{nums}[\textit{mid}]$ 与 $\textit{nums}[r]$ 比较，即可判断哪一侧有序，再看 $\textit{target}$ 是否落在有序段内。与「搜索旋转排序数组」的差别在于允许重复：当 $\textit{nums}[\textit{mid}] = \textit{nums}[r]$ 时无法判断哪边有序，只能将 $r$ 减一。最坏情况下整段相等，时间退化为 $O(n)$，这是重复元素带来的代价。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n - 1$，其中 $n$ 为数组的长度。

每次在二分查找的过程中，我们会得到当前的中点 $\textit{mid} = (l + r) / 2$。

- 如果 $\textit{nums}[\textit{mid}] > \textit{nums}[r]$，说明 $[l, \textit{mid}]$ 是有序的，此时如果 $\textit{nums}[l] \le \textit{target} \le \textit{nums}[\textit{mid}]$，说明 $\textit{target}$ 位于 $[l, \textit{mid}]$，否则 $\textit{target}$ 位于 $[\textit{mid} + 1, r]$。
- 如果 $\textit{nums}[\textit{mid}] < \textit{nums}[r]$，说明 $[\textit{mid} + 1, r]$ 是有序的，此时如果 $\textit{nums}[\textit{mid}] < \textit{target} \le \textit{nums}[r]$，说明 $\textit{target}$ 位于 $[\textit{mid} + 1, r]$，否则 $\textit{target}$ 位于 $[l, \textit{mid}]$。
- 如果 $\textit{nums}[\textit{mid}] = \textit{nums}[r]$，说明元素 $\textit{nums}[\textit{mid}]$ 和 $\textit{nums}[r]$ 相等，此时无法判断 $\textit{target}$ 位于哪个区间，我们只能将 $r$ 减少 $1$。

二分查找结束后，如果 $\textit{nums}[l] = \textit{target}$，则说明数组中存在目标值 $\textit{target}$，否则说明不存在。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

我们定义二分查找的左边界 $l=0$，右边界 $r=n-1$，其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The first idea is a linear scan: compare each element with $\textit{target}$. Correct, but the problem asks to minimize operations, and the array is two sorted halves after rotation. $n \le 5000$ would pass a scan, yet that ignores the order.
>
> The bottleneck is not using “at least one half is sorted.” Ordinary binary search needs a fully sorted range; comparing $\textit{nums}[\textit{mid}]$ with $\textit{nums}[r]$ tells us which side is ordered, then whether $\textit{target}$ lies in that half.
>
> Unlike Search in Rotated Sorted Array, duplicates are allowed. When $\textit{nums}[\textit{mid}] = \textit{nums}[r]$ we cannot tell which side is ordered, so we only decrement $r$. If the whole range is equal this degrades to $O(n)$ — the unavoidable cost of duplicates.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = n - 1$, where $n$ is the length of the array.

Each time during the binary search, we get the current midpoint $\textit{mid} = (l + r) / 2$.

- If $\textit{nums}[\textit{mid}] > \textit{nums}[r]$, it means $[l, \textit{mid}]$ is ordered. If $\textit{nums}[l] \le \textit{target} \le \textit{nums}[\textit{mid}]$, it means $\textit{target}$ is in $[l, \textit{mid}]$. Otherwise, $\textit{target}$ is in $[\textit{mid} + 1, r]$.
- If $\textit{nums}[\textit{mid}] < \textit{nums}[r]$, it means $[\textit{mid} + 1, r]$ is ordered. If $\textit{nums}[\textit{mid}] < \textit{target} \le \textit{nums}[r]$, it means $\textit{target}$ is in $[\textit{mid} + 1, r]$. Otherwise, $\textit{target}$ is in $[l, \textit{mid}]$.
- If $\textit{nums}[\textit{mid}] = \textit{nums}[r]$, it means the elements $\textit{nums}[\textit{mid}]$ and $\textit{nums}[r]$ are equal. In this case, we cannot determine which interval $\textit{target}$ is in, so we can only decrease $r$ by $1$.

After the binary search, if $\textit{nums}[l] = \textit{target}$, it means the target value $\textit{target}$ exists in the array. Otherwise, it does not exist.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入旋转数组 nums 与 target"]) --> A["初始化 lo = 0, hi = n - 1"]
    A --> B{"lo ≤ hi 且 nums[mid] ≠ target?"}
    B -->|"命中"| Z(["返回 true"])
    B -->|"区间空"| F(["返回 false"])
    B -->|"未命中"| C{"两端与中点三值相等?"}
    C -->|"是"| D["收缩两端 lo++, hi--"]
    C -->|"否"| E["判断有序半区并依 target 缩界"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[81 Search in Rotated Sorted Array II.js](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
var search = function (nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return true;
    if (nums[lo] === nums[mid] && nums[mid] === nums[hi]) {
      lo++;
      hi--;
    } else if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
    } else if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
};
```

### Go

> 源码：[81 Search in Rotated Sorted Array II.go](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/

func search(nums []int, target int) bool {
	l, r := 0, len(nums)-1
	for l < r {
		mid := (l + r) >> 1
		if nums[mid] > nums[r] {
			if nums[l] <= target && target <= nums[mid] {
				r = mid
			} else {
				l = mid + 1
			}
		} else if nums[mid] < nums[r] {
			if nums[mid] < target && target <= nums[r] {
				l = mid + 1
			} else {
				r = mid
			}
		} else {
			r--
		}
	}
	return nums[l] == target
}
```

### Rust

> 源码：[81 Search in Rotated Sorted Array II.rs](./81%20Search%20in%20Rotated%20Sorted%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/

impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> bool {
        let (mut l, mut r) = (0, nums.len() - 1);
        while l < r {
            let mid = (l + r) >> 1;
            if nums[mid] > nums[r] {
                if nums[l] <= target && target <= nums[mid] {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            } else if nums[mid] < nums[r] {
                if nums[mid] < target && target <= nums[r] {
                    l = mid + 1;
                } else {
                    r = mid;
                }
            } else {
                r -= 1;
            }
        }
        nums[l] == target
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #81](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/description/) · [LeetCode #81](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/)。
