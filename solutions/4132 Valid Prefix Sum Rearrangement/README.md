# [4132. 重新排列有效前缀和 (Valid Prefix Sum Rearrangement)](https://leetcode.cn/problems/valid-prefix-sum-rearrangement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-prefix-sum-rearrangement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/) | 源码：[JavaScript](./4132%20Valid%20Prefix%20Sum%20Rearrangement.js) · [Go](./4132%20Valid%20Prefix%20Sum%20Rearrangement.go) · [Rust](./4132%20Valid%20Prefix%20Sum%20Rearrangement.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果 <code>nums</code> 的某个&nbsp;<strong>重新排列&nbsp;</strong>中，没有任何一个&nbsp;<strong>前缀&nbsp;</strong>和&nbsp;<strong>等于</strong> <code>k</code>，则称该重新排列是&nbsp;<strong>有效&nbsp;</strong>的。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>任意&nbsp;</strong>一个有效重新排列。如果不存在有效的重新排列，则返回一个&nbsp;<strong>空&nbsp;</strong>数组。</p>

<p>数组的&nbsp;<strong>前缀&nbsp;</strong>是指从数组开头开始并延伸到数组中任意位置的子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,1,4,2], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的有效重新排列之一是 <code>[1, 2, 3, 4]</code>。</li>
	<li>该排列的前缀和分别为 1、3、6 和 10，其中没有一个等于 <code><span class="example-io">k = 5</span></code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], k = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的所有元素之和为 6，因此无论如何重新排列，整个数组的前缀和始终为 6。</li>
	<li>因此，不存在有效的重新排列，答案为空数组。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n$ 达到 $10^5$，枚举全部排列无法通过。元素都是正数，前缀和严格递增，要找的是一个每个前缀和都避开 $k$ 的顺序。
>
> 先升序排序，再从左累加。前缀和小于 $k$ 时，后面仍可能撞上；一旦某个前缀和超过 $k$，后面只会更大，这个顺序已经有效。
>
> 前缀和在下标 $i$ 处等于 $k$ 时，若 $i$ 是最后一个位置，总和就是 $k$，任何排列的最后一个前缀都等于 $k$。若所有元素相等，任何排列的前缀和都相同。这两种情形没有答案。
>
> 其余情况下，把 $\textit{nums}[i]$ 换成末尾的最大值，该前缀和就大于 $k$。 $i$ 处已经是最大值时，先与 $\textit{nums}[0]$ 交换，再与末尾交换，否则最大值会和自己交换。只与末尾交换时， $i$ 之前的前缀不变。先与开头交换时， $i$ 之前的前缀增加的量严格小于从后一个元素加到 $i$ 的和，因为这些数都是正数，且最后一个等于最大值，所以更早的前缀仍然不等于 $k$。元素为正，下一次累加就超过 $k$。

将 $\textit{nums}$ 升序排序，用 $64$ 位整数维护前缀和 $s$。 $k$ 最大为 $10^{14}$。

$s<k$ 时继续累加。 $s>k$ 时，每个元素都为正，之后的前缀和都大于 $k$，当前数组已经有效，结束扫描并返回。

$s=k$ 时，若已经加到最后一个元素，或者 $\textit{nums}[0]=\textit{nums}[n-1]$，返回空数组。否则当 $\textit{nums}[i]$ 等于最大值时，先将它与 $\textit{nums}[0]$ 交换，再将下标 $i$ 与数组末尾交换；当它小于最大值时，只与末尾交换。排序后的末尾就是最大值，因此下标 $i$ 上的前缀和变为大于 $k$。下一个元素为正，继续累加后 $s>k$，扫描结束。

时间复杂度 $O(n\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> $n$ reaches $10^5$, so trying every permutation does not fit. Every element is positive and prefix sums strictly increase, so the task is to find an order whose prefix sums all avoid $k$.
>
> Sort in nondecreasing order and scan from the left. While a prefix sum stays below $k$, a later one may still land on it. Once a prefix sum exceeds $k$, every later prefix is larger, and this order is already valid.
>
> If the prefix sum at index $i$ equals $k$ and $i$ is the last position, the total sum is $k$, so every arrangement ends on $k$. If all elements are equal, every arrangement has the same prefix sums. Neither case has an answer.
>
> Otherwise replace $\textit{nums}[i]$ with the maximum at the end, and that prefix sum becomes larger than $k$. When index $i$ already holds the maximum, swap it with $\textit{nums}[0]$ before swapping it with the end; a direct swap would exchange the maximum with itself. Swapping only with the end leaves the prefixes before $i$ unchanged. Swapping with the front first increases those prefixes by less than the sum from the next element through $i$, because those values are positive and the last of them equals the maximum, so the earlier prefixes still miss $k$. The next element is positive, and the following addition exceeds $k$.

Sort $\textit{nums}$ in nondecreasing order and keep the prefix sum $s$ in a $64$-bit integer. The maximum value of $k$ is $10^{14}$.

Continue while $s<k$. When $s>k$, every element is positive, so every later prefix sum is greater than $k$. The current array is valid, and the scan stops.

When $s=k$, return an empty array if the scan has reached the last element or $\textit{nums}[0]=\textit{nums}[n-1]$. Otherwise, if $\textit{nums}[i]$ is the maximum, swap it with $\textit{nums}[0]$ and then swap index $i$ with the end. If it is smaller than the maximum, swap it only with the end. After sorting, the end is the maximum, so the prefix sum at index $i$ becomes greater than $k$. The next element is positive, the following addition makes $s>k$, and the scan ends.

The time complexity is $O(n\log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums 与目标值 k"]) --> A["将 nums 升序排序并从左累加前缀和 s"]
    A --> B{"遇到首个 s ≥ k 的位置 i?"}
    B -->|"全部小于或跳过 k"| C(["直接返回当前有序 nums"])
    B -->|"s == k"| D{"i == n - 1 或全部元素相等?"}
    D -->|"是"| E(["返回空数组 []"])
    D -->|"否"| F["将 nums[i] 与后方首个更大元素交换避开 k"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4132 Valid Prefix Sum Rearrangement.js](./4132%20Valid%20Prefix%20Sum%20Rearrangement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function rearrangeArray(nums, k) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let s = 0;
    for(let i = 0; i < n; i++){
        s += nums[i];
        if (s < k) {
            continue;
        }
        if (s > k) {
            break;
        }
        if (i === n - 1 || nums[0] === nums[n - 1]) {
            return [];
        }
        if (nums[i] === nums[n - 1]) {
            [nums[i], nums[0]] = [
                nums[0],
                nums[i]
            ];
        }
        [nums[i], nums[n - 1]] = [
            nums[n - 1],
            nums[i]
        ];
    }
    return nums;
}
```

### Go

> 源码：[4132 Valid Prefix Sum Rearrangement.go](./4132%20Valid%20Prefix%20Sum%20Rearrangement.go)

```go
// @desc see:https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/

func rearrangeArray(nums []int, k int64) []int {
	sort.Ints(nums)
	n := len(nums)
	var s int64
	for i, x := range nums {
		s += int64(x)
		if s < k {
			continue
		}
		if s > k {
			break
		}
		if i == n-1 || nums[0] == nums[n-1] {
			return []int{}
		}
		if nums[i] == nums[n-1] {
			nums[i], nums[0] = nums[0], nums[i]
		}
		nums[i], nums[n-1] = nums[n-1], nums[i]
	}
	return nums
}
```

### Rust

> 源码：[4132 Valid Prefix Sum Rearrangement.rs](./4132%20Valid%20Prefix%20Sum%20Rearrangement.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/

impl Solution {
    pub fn rearrange_array(mut nums: Vec<i32>, k: i64) -> Vec<i32> {
        nums.sort_unstable();
        let n = nums.len();
        let mut s = 0i64;
        for i in 0..n {
            s += nums[i] as i64;
            if s < k {
                continue;
            }
            if s > k {
                break;
            }
            if i == n - 1 || nums[0] == nums[n - 1] {
                return Vec::new();
            }
            if nums[i] == nums[n - 1] {
                nums.swap(i, 0);
            }
            nums.swap(i, n - 1);
        }
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4132](https://leetcode.cn/problems/valid-prefix-sum-rearrangement/description/) · [LeetCode #4132](https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/)。
