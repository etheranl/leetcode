# [2161. 根据给定数字划分数组 (Partition Array According to Given Pivot)](https://leetcode.cn/problems/partition-array-according-to-given-pivot/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-according-to-given-pivot/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-according-to-given-pivot/description/) | 源码：[JavaScript](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.js) · [Go](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.go) · [Rust](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>pivot</code>&nbsp;。请你将&nbsp;<code>nums</code>&nbsp;重新排列，使得以下条件均成立：</p>

<ul>
	<li>所有小于&nbsp;<code>pivot</code>&nbsp;的元素都出现在所有大于&nbsp;<code>pivot</code>&nbsp;的元素&nbsp;<strong>之前</strong>&nbsp;。</li>
	<li>所有等于&nbsp;<code>pivot</code>&nbsp;的元素都出现在小于和大于 <code>pivot</code>&nbsp;的元素 <strong>中间</strong>&nbsp;。</li>
	<li>小于 <code>pivot</code>&nbsp;的元素之间和大于 <code>pivot</code>&nbsp;的元素之间的 <strong>相对顺序</strong>&nbsp;不发生改变。
	<ul>
		<li>更正式的，考虑每一对&nbsp;<code>p<sub>i</sub></code>，<code>p<sub>j</sub></code>&nbsp;，<code>p<sub>i</sub></code>&nbsp;是初始时位置 <code>i</code>&nbsp;元素的新位置，<code>p<sub>j</sub></code>&nbsp;是初始时位置&nbsp;<code>j</code>&nbsp;元素的新位置。如果&nbsp;<code>i &lt; j</code> 且两个元素&nbsp;<strong>都</strong>&nbsp;小于（或大于）<code>pivot</code>，那么&nbsp;<code>p<sub>i</sub> &lt; p<sub>j</sub></code>&nbsp;。</li>
	</ul>
	</li>
</ul>

<p>请你返回重新排列 <code>nums</code>&nbsp;数组后的结果数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [9,12,5,10,14,3,10], pivot = 10
<b>输出：</b>[9,5,3,10,10,12,14]
<b>解释：</b>
元素 9 ，5 和 3 小于 pivot ，所以它们在数组的最左边。
元素 12 和 14 大于 pivot ，所以它们在数组的最右边。
小于 pivot 的元素的相对位置和大于 pivot 的元素的相对位置分别为 [9, 5, 3] 和 [12, 14] ，它们在结果数组中的相对顺序需要保留。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [-3,4,3,2], pivot = 2
<b>输出：</b>[-3,2,4,3]
<b>解释：</b>
元素 -3 小于 pivot ，所以在数组的最左边。
元素 4 和 3 大于 pivot ，所以它们在数组的最右边。
小于 pivot 的元素的相对位置和大于 pivot 的元素的相对位置分别为 [-3] 和 [4, 3] ，它们在结果数组中的相对顺序需要保留。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>pivot</code>&nbsp;等于&nbsp;<code>nums</code>&nbsp;中的一个元素。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 相对 $\textit{pivot}$ 分成小于、等于、大于三段，且各段保持原相对顺序。稳定划分一次扫描即可。
>
> 三个列表按出现顺序收集，再拼接。
>
> 额外空间与 $n$ 同阶。

我们可以遍历数组 $\textit{nums}$，按顺序找出所有小于 $\textit{pivot}$ 的元素，所有等于 $\textit{pivot}$ 的元素，以及所有大于 $\textit{pivot}$ 的元素，然后将它们按照题目要求的顺序拼接起来。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Partition relative to $\textit{pivot}$ into less, equal, and greater parts, preserving order inside each part. A stable one-pass split suffices.
>
> Collect three lists in encounter order and concatenate them.
>
> Extra memory is linear.

We can traverse the array $\textit{nums}$, sequentially finding all elements less than $\textit{pivot}$, all elements equal to $\textit{pivot}$, and all elements greater than $\textit{pivot}$, then concatenate them in the order required by the problem.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与基准 pivot, 初始化填充 pivot 的结果 res"]) --> A["设左写指针 l=0 与右写指针 r=n-1"]
    A --> B["同时正向扫 i、反向扫 j 遍历 nums"]
    B --> C["若 nums[i] 小于 pivot 则顺序填入 res[l++]"]
    B --> D["若 nums[j] 大于 pivot 则逆序填入 res[r--]"]
    C --> Z(["余下中间段已全为 pivot, 返回 res"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2161 Partition Array According to Given Pivot.js](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-according-to-given-pivot/description/
 */

/**
 * @param {number[]} nums
 * @param {number} pivot
 * @return {number[]}
 */
function pivotArray(nums, pivot) {
    const n = nums.length;
    const res = Array(n).fill(pivot);

    for (let i = 0, l = 0, j = n - 1, r = n - 1; i < n; i++, j--) {
        if (nums[i] < pivot) res[l++] = nums[i];
        if (nums[j] > pivot) res[r--] = nums[j];
    }

    return res;
}
```

### Go

> 源码：[2161 Partition Array According to Given Pivot.go](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-according-to-given-pivot/description/

func pivotArray(nums []int, pivot int) []int {
	var ans []int
	for _, x := range nums {
		if x < pivot {
			ans = append(ans, x)
		}
	}
	for _, x := range nums {
		if x == pivot {
			ans = append(ans, x)
		}
	}
	for _, x := range nums {
		if x > pivot {
			ans = append(ans, x)
		}
	}
	return ans
}
```

### Rust

> 源码：[2161 Partition Array According to Given Pivot.rs](./2161%20Partition%20Array%20According%20to%20Given%20Pivot.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-according-to-given-pivot/description/

use std::cmp::Ordering;

impl Solution {
    pub fn pivot_array(nums: Vec<i32>, pivot: i32) -> Vec<i32> {
        let mut less_count = 0;
        let mut equal_count = 0;

        for &num in &nums {
            less_count += usize::from(num < pivot);
            equal_count += usize::from(num == pivot);
        }

        let mut result = vec![0; nums.len()];
        let (left, rest) = result.split_at_mut(less_count);
        let (middle, right) = rest.split_at_mut(equal_count);
        let mut left_iter = left.iter_mut();
        let mut right_iter = right.iter_mut();

        for num in nums {
            let iter = match num.cmp(&pivot) {
                Ordering::Less => left_iter.by_ref(),
                Ordering::Equal => continue,
                Ordering::Greater => right_iter.by_ref(),
            };

            *iter.next().unwrap() = num;
        }

        middle.fill(pivot);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2161](https://leetcode.cn/problems/partition-array-according-to-given-pivot/description/) · [LeetCode #2161](https://leetcode.com/problems/partition-array-according-to-given-pivot/description/)。
