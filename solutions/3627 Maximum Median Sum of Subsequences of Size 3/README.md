# [3627. 中位数之和的最大值 (Maximum Median Sum of Subsequences of Size 3)](https://leetcode.cn/problems/maximum-median-sum-of-subsequences-of-size-3/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-median-sum-of-subsequences-of-size-3/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/) | 源码：[JavaScript](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.js) · [Go](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.go) · [Rust](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，其长度可以被 3 整除。</p>

<p>你需要通过多次操作将数组清空。在每一步操作中，你可以从数组中选择任意三个元素，计算它们的&nbsp;<strong>中位数&nbsp;</strong>，并将这三个元素从数组中移除。</p>

<p>奇数长度数组的&nbsp;<strong>中位数&nbsp;</strong>定义为数组按非递减顺序排序后位于中间的元素。</p>

<p>返回通过所有操作得到的&nbsp;<strong>中位数之和的最大值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,3,2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一步，选择下标为 2、4 和 5 的元素，它们的中位数是 3。移除这些元素后，<code>nums</code> 变为 <code>[2, 1, 2]</code>。</li>
	<li>第二步，选择下标为 0、1 和 2 的元素，它们的中位数是 2。移除这些元素后，<code>nums</code> 变为空数组。</li>
</ul>

<p>因此，中位数之和为 <code>3 + 2 = 5</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,10,10,10,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一步，选择下标为 0、2 和 3 的元素，它们的中位数是 10。移除这些元素后，<code>nums</code> 变为 <code>[1, 10, 10]</code>。</li>
	<li>第二步，选择下标为 0、1 和 2 的元素，它们的中位数是 10。移除这些元素后，<code>nums</code> 变为空数组。</li>
</ul>

<p>因此，中位数之和为 <code>10 + 10 = 20</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>nums.length % 3 == 0</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每次取三个数，贡献其中位数。要使中位数之和最大，应让尽可能大的数成为中位数，同时用更小的数去「陪衬」。 $n\le 5\times 10^5$，不能搜索划分。
>
> 排序后，最小的 $n/3$ 个数注定只能充当较小的陪衬。剩余 $2n/3$ 个数中，每隔一个取较小者作为中位数，等价于从下标 $n/3$ 起步长 $2$ 求和。
>
> 该选取保证每个三元组都能配到一个更小的数，且中位数取到剩余序列中尽可能大的那一半。

为了使得中位数之和最大，我们需要尽可能选择较大的元素作为中位数。由于每次操作只能选择三个元素，因此我们可以将数组排序后，从下标 $n / 3$ 元素开始，每两个元素选择一个小的，直到数组末尾。这样可以确保我们选择的中位数是最大的。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each triple contributes its median. Maximizing the sum of medians means making large values medians and pairing them with smaller fillers. $n\le 5\times 10^5$ forbids searching partitions.
>
> After sorting, the smallest $n/3$ values can only be fillers. From the remaining $2n/3$ values, take every other smaller one as a median: the sum from index $n/3$ with step $2$.
>
> Each triple then has a strictly smaller partner, and the medians are the largest half of what remains.

To maximize the sum of medians, we need to select larger elements as medians whenever possible. Since each operation can only select three elements, we can sort the array and then start from index $n / 3$, selecting every other element (skipping one) until the end of the array. This ensures that we select the largest possible medians.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将数组 nums 按升序排序"]
    A --> B["跳过最小的 n / 3 个陪衬元素"]
    B --> C["从下标 i = n / 3 开始步长为 2 向后扫描"]
    C --> D["将 nums[i] 累加到中位数和 ans"]
    D --> E{"i 是否到达末尾?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3627 Maximum Median Sum of Subsequences of Size 3.js](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumMedianSum(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = 0;
    for(let i = n / 3; i < n; i += 2){
        ans += nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3627 Maximum Median Sum of Subsequences of Size 3.go](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.go)

```go
// @desc see:https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/

func maximumMedianSum(nums []int) (ans int64) {
	sort.Ints(nums)
	n := len(nums)
	for i := n / 3; i < n; i += 2 {
		ans += int64(nums[i])
	}
	return
}
```

### Rust

> 源码：[3627 Maximum Median Sum of Subsequences of Size 3.rs](./3627%20Maximum%20Median%20Sum%20of%20Subsequences%20of%20Size%203.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/

impl Solution {
    pub fn maximum_median_sum(nums: Vec<i32>) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let split = nums.len() / 3;

        nums.select_nth_unstable(split);

        let right = &mut nums[split..];

        right.sort_unstable();

        right
            .iter()
            .step_by(2)
            .copied()
            .map(u64::from)
            .sum::<u64>()
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3627](https://leetcode.cn/problems/maximum-median-sum-of-subsequences-of-size-3/description/) · [LeetCode #3627](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/)。
