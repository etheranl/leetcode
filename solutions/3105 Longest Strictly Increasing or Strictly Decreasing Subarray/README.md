# [3105. 最长的严格递增或递减子数组 (Longest Strictly Increasing or Strictly Decreasing Subarray)](https://leetcode.cn/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/) | 源码：[JavaScript](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.js) · [Go](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.go) · [Rust](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。</p>

<p>返回数组 <code>nums</code> 中 <strong><span data-keyword="strictly-increasing-array">严格递增</span></strong> 或 <strong><span data-keyword="strictly-decreasing-array">严格递减</span> </strong>的最长非空子数组的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,4,3,3,2]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中严格递增的子数组有<code>[1]</code>、<code>[2]</code>、<code>[3]</code>、<code>[3]</code>、<code>[4]</code> 以及 <code>[1,4]</code> 。</p>

<p><code>nums</code> 中严格递减的子数组有<code>[1]</code>、<code>[2]</code>、<code>[3]</code>、<code>[3]</code>、<code>[4]</code>、<code>[3,2]</code> 以及 <code>[4,3]</code> 。</p>

<p>因此，返回 <code>2</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,3,3,3]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中严格递增的子数组有 <code>[3]</code>、<code>[3]</code>、<code>[3]</code> 以及 <code>[3]</code> 。</p>

<p><code>nums</code> 中严格递减的子数组有 <code>[3]</code>、<code>[3]</code>、<code>[3]</code> 以及 <code>[3]</code> 。</p>

<p>因此，返回 <code>1</code> 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,2,1]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中严格递增的子数组有 <code>[3]</code>、<code>[2]</code> 以及 <code>[1]</code> 。</p>

<p><code>nums</code> 中严格递减的子数组有 <code>[3]</code>、<code>[2]</code>、<code>[1]</code>、<code>[3,2]</code>、<code>[2,1]</code> 以及 <code>[3,2,1]</code> 。</p>

<p>因此，返回 <code>3</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 所求为严格递增或严格递减的最长连续段。一次扫描中同时维护两种方向，需要在转折处仔细重置，实现容易混淆。
>
> $n$ 的规模允许两次线性遍历。递增段与递减段彼此独立，分开统计后再取较大值即可。
>
> 因此先扫一遍累计严格上升长度，再扫一遍累计严格下降长度，各自在破坏单调处重置为 $1$。两次遍历的较大值即为答案。

我们先进行一次遍历，找出严格递增的最长子数组长度，更新答案。然后再进行一次遍历，找出严格递减的最长子数组长度，再次更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Passes

> **Thinking**
>
> The answer is the longest contiguous strictly increasing or strictly decreasing run. Tracking both directions in one pass requires careful resets at turning points and is easy to get wrong.
>
> The array is short enough for two linear scans. Increasing and decreasing runs are independent, so they can be measured separately and compared.
>
> Scan once for strictly rising length and once for strictly falling length, resetting to $1$ when monotonicity breaks. The larger of the two maxima is the answer.

We first perform a pass to find the length of the longest strictly increasing subarray, and update the answer. Then we perform another pass to find the length of the longest strictly decreasing subarray, and update the answer again.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans=1, 递增长 t1=1, 递减长 t2=1"]
    A --> B["从 i = 1 遍历数组"]
    B --> C{"nums[i] 与 nums[i-1] 大小?"}
    C -->|"严格大于"| D["t1 加 1, t2 重置为 1"]
    C -->|"严格小于"| E["t2 加 1, t1 重置为 1"]
    C -->|"相等"| F["t1 与 t2 均重置为 1"]
    D --> G["用 max(t1, t2) 更新 ans"]
    E --> G
    F --> G
    G --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3105 Longest Strictly Increasing or Strictly Decreasing Subarray.js](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestMonotonicSubarray(nums) {
    const n = nums.length;
    let ans = 1;

    for (let i = 1, t1 = 1, t2 = 1; i < n; i++) {
        t1 = nums[i] > nums[i - 1] ? t1 + 1 : 1;
        t2 = nums[i] < nums[i - 1] ? t2 + 1 : 1;
        ans = Math.max(ans, t1, t2);
    }

    return ans;
}
```

### Go

> 源码：[3105 Longest Strictly Increasing or Strictly Decreasing Subarray.go](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/

func longestMonotonicSubarray(nums []int) int {
	ans := 1
	t := 1
	for i, x := range nums[1:] {
		if nums[i] < x {
			t++
			ans = max(ans, t)
		} else {
			t = 1
		}
	}
	t = 1
	for i, x := range nums[1:] {
		if nums[i] > x {
			t++
			ans = max(ans, t)
		} else {
			t = 1
		}
	}
	return ans
}
```

### Rust

> 源码：[3105 Longest Strictly Increasing or Strictly Decreasing Subarray.rs](./3105%20Longest%20Strictly%20Increasing%20or%20Strictly%20Decreasing%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/

impl Solution {
    pub fn longest_monotonic_subarray(nums: Vec<i32>) -> i32 {
        let mut result = 0_u32;
        let mut prev = 0;
        let mut decreasing_length = 0;
        let mut increasing_length = 0;

        for num in nums {
            let num = num as u8;

            if num < prev {
                decreasing_length += 1;
            } else {
                decreasing_length = 1;
            }

            if num > prev {
                increasing_length += 1;
            } else {
                increasing_length = 1;
            }

            result = result.max(decreasing_length).max(increasing_length);
            prev = num;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3105](https://leetcode.cn/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/) · [LeetCode #3105](https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/)。
