# [3487. 删除后的最大子数组元素和 (Maximum Unique Subarray Sum After Deletion)](https://leetcode.cn/problems/maximum-unique-subarray-sum-after-deletion/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-unique-subarray-sum-after-deletion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/) | 源码：[JavaScript](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.js) · [Go](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.go) · [Rust](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以从数组 <code>nums</code> 中删除任意数量的元素，但不能将其变为 <strong>空</strong> 数组。执行删除操作后，选出&nbsp;<code>nums</code>&nbsp;中满足下述条件的一个子数组：</p>

<ol>
	<li>子数组中的所有元素 <strong>互不相同</strong> 。</li>
	<li><strong>最大化</strong> 子数组的元素和。</li>
</ol>

<p>返回子数组的 <strong>最大元素和</strong> 。</p>
<strong>子数组</strong> 是数组的一个连续、<strong>非空</strong> 的元素序列。

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5]</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><b>解释：</b></p>

<p>不删除任何元素，选中整个数组得到最大元素和。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [1,1,0,1,1]</span></p>

<p><span class="example-io"><b>输出：</b></span>1</p>

<p><b>解释：</b></p>

<p>删除元素&nbsp;<code>nums[0] == 1</code>、<code>nums[1] == 1</code>、<code>nums[2] == 0</code>&nbsp;和&nbsp;<code>nums[3] == 1</code>&nbsp;。选中整个数组&nbsp;<code>[1]</code>&nbsp;得到最大元素和。</p>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [1,2,-1,-2,1,0,-1]</span></p>

<p><span class="example-io"><b>输出：</b></span>3</p>

<p><b>解释：</b></p>

<p>删除元素&nbsp;<code>nums[2] == -1</code>&nbsp;和&nbsp;<code>nums[3] == -2</code>&nbsp;，从&nbsp;<code>[1, 2, 1, 0, -1]</code>&nbsp;中选中子数组&nbsp;<code>[2, 1]</code>&nbsp;以获得最大元素和。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 哈希表

> **思考**
>
> 可删除任意元素，剩下的子序列（题面按子数组但删除后要唯一）须元素互不相同且和最大。负数列里最优是留下最大的那个负数。
>
> 若存在正数，负数与重复正数都不会进入最优：负数减小总和，重复则不合法。
>
> 先看全局最大，非正则直接返回。否则用集合收集出现过的正数并累加。

我们先找出数组中的最大值 $mx$，如果 $mx \leq 0$，那么数组中所有元素都小于等于 $0$，由于需要选出一个元素和最大的非空子数组，那么最大元素和就是 $mx$。

如果 $mx > 0$，那么我们需要找出数组中所有不同的正整数，并且这些正整数的和最大。我们可以使用一个哈希表 $s$ 来记录所有不同的正整数，然后遍历数组，将所有不同的正整数加起来即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Hash Table

> **Thinking**
>
> We may delete any elements; the remainder must have distinct values and maximum sum. If everything is non-positive, the best is the single largest value.
>
> Once a positive exists, negatives and duplicate positives never help: negatives shrink the sum, duplicates are illegal.
>
> If the global max is non-positive, return it. Otherwise sum the distinct positives with a set.

We first find the maximum value $mx$ in the array. If $mx \leq 0$, then all elements in the array are less than or equal to 0. Since we need to select a non-empty subarray with the maximum element sum, the maximum element sum would be $mx$.

If $mx > 0$, then we need to find all distinct positive integers in the array such that their sum is maximized. We can use a hash table $s$ to record all distinct positive integers, and then iterate through the array, adding up all distinct positive integers.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["求数组全局最大值 mx"]
    A --> B{"mx ≤ 0?"}
    B -->|"是"| C(["无法选正数，直接返回 mx"])
    B -->|"否"| D["用集合 Set 收集所有不重复正数并求和"]
    D --> Z(["返回正数去重总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3487 Maximum Unique Subarray Sum After Deletion.js](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSum(nums) {
    const mx = Math.max(...nums);
    if (mx <= 0) {
        return mx;
    }
    const s = new Set();
    let ans = 0;
    for (const x of nums){
        if (x < 0 || s.has(x)) {
            continue;
        }
        ans += x;
        s.add(x);
    }
    return ans;
}
```

### Go

> 源码：[3487 Maximum Unique Subarray Sum After Deletion.go](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.go)

```go
// @desc see:https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/

func maxSum(nums []int) (ans int) {
	mx := slices.Max(nums)
	if mx <= 0 {
		return mx
	}
	s := make(map[int]bool)
	for _, x := range nums {
		if x < 0 || s[x] {
			continue
		}
		ans += x
		s[x] = true
	}
	return
}
```

### Rust

> 源码：[3487 Maximum Unique Subarray Sum After Deletion.rs](./3487%20Maximum%20Unique%20Subarray%20Sum%20After%20Deletion.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_sum(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap_or(&0);
        if mx <= 0 {
            return mx;
        }

        let mut s = HashSet::new();
        let mut ans = 0;

        for &x in &nums {
            if x < 0 || s.contains(&x) {
                continue;
            }
            ans += x;
            s.insert(x);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3487](https://leetcode.cn/problems/maximum-unique-subarray-sum-after-deletion/description/) · [LeetCode #3487](https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/)。
