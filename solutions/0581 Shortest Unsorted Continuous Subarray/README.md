# [581. 最短无序连续子数组 (Shortest Unsorted Continuous Subarray)](https://leetcode.cn/problems/shortest-unsorted-continuous-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`双指针`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-unsorted-continuous-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/) | 源码：[JavaScript](./581%20Shortest%20Unsorted%20Continuous%20Subarray.js) · [Go](./581%20Shortest%20Unsorted%20Continuous%20Subarray.go) · [Rust](./581%20Shortest%20Unsorted%20Continuous%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，你需要找出一个 <strong>连续子数组</strong> ，如果对这个子数组进行升序排序，那么整个数组都会变为升序排序。</p>

<p>请你找出符合题意的 <strong>最短</strong> 子数组，并输出它的长度。</p>

<p> </p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,6,4,8,10,9,15]
<strong>输出：</strong>5
<strong>解释：</strong>你只需要对 [6, 4, 8, 10, 9] 进行升序排序，那么整个表都会变为升序排序。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup> <= nums[i] <= 10<sup>5</sup></code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你可以设计一个时间复杂度为 <code>O(n)</code> 的解决方案吗？</p>
</div>
</div>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 最短无序子数组排序后应使整个数组有序。把数组排序再与原数组比较，两端第一个不同的位置就是要排序的区间。
>
> $n \le 10^4$，排序可以接受。若两端从未错位则数组已有序，长度为 $0$。

我们可以先对数组进行排序，然后比较排序后的数组和原数组，找到最左边和最右边不相等的位置，它们之间的长度就是我们要找的最短无序连续子数组的长度。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The shortest unsorted subarray is the one that, once sorted, makes the whole array sorted. Sort a copy and compare: the first and last mismatches bound that interval.
>
> $n \le 10^4$ allows a sort. If nothing mismatches, the array is already sorted and the length is $0$.

We can first sort the array, and then compare the sorted array with the original array to find the leftmost and rightmost positions where they differ. The length between them is the length of the shortest unsorted continuous subarray.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 end = -1, start = 0, max = -∞, min = +∞"]
    A --> B["同步正反双向遍历索引 i 与 j = n-1-i"]
    B --> C["若 nums[i] 小于 max 更新 end, 否则更新 max"]
    C --> D["若 nums[j] 大于 min 更新 start, 否则更新 min"]
    D --> E{"end 等于 -1?"}
    E -->|"是"| F(["已有序返回 0"])
    E -->|"否"| Z(["返回 end - start + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[581 Shortest Unsorted Continuous Subarray.js](./581%20Shortest%20Unsorted%20Continuous%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findUnsortedSubarray = function (nums) {
  const n = nums.length;
  let end = -1, start = 0, max = -Infinity, min = Infinity;
  for (let i = 0; i < n; i++) {
    if (nums[i] < max) end = i; else max = nums[i];
    const j = n - 1 - i;
    if (nums[j] > min) start = j; else min = nums[j];
  }
  return end === -1 ? 0 : end - start + 1;
};
```

### Go

> 源码：[581 Shortest Unsorted Continuous Subarray.go](./581%20Shortest%20Unsorted%20Continuous%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/

func findUnsortedSubarray(nums []int) int {
	arr := make([]int, len(nums))
	copy(arr, nums)
	sort.Ints(arr)
	l, r := 0, len(arr)-1
	for l <= r && nums[l] == arr[l] {
		l++
	}
	for l <= r && nums[r] == arr[r] {
		r--
	}
	return r - l + 1
}
```

### Rust

> 源码：[581 Shortest Unsorted Continuous Subarray.rs](./581%20Shortest%20Unsorted%20Continuous%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/

impl Solution {
    pub fn find_unsorted_subarray(nums: Vec<i32>) -> i32 {
        let mut arr = nums.clone();
        arr.sort();
        let mut l = 0usize;
        while l < nums.len() && nums[l] == arr[l] {
            l += 1;
        }
        if l == nums.len() {
            return 0;
        }
        let mut r = nums.len() - 1;
        while r > l && nums[r] == arr[r] {
            r -= 1;
        }
        (r - l + 1) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #581](https://leetcode.cn/problems/shortest-unsorted-continuous-subarray/description/) · [LeetCode #581](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/)。
