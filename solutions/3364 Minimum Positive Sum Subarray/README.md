# [3364. 最小正和子数组 (Minimum Positive Sum Subarray )](https://leetcode.cn/problems/minimum-positive-sum-subarray/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-positive-sum-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-positive-sum-subarray/description/) | 源码：[JavaScript](./3364%20Minimum%20Positive%20Sum%20Subarray.js) · [Go](./3364%20Minimum%20Positive%20Sum%20Subarray.go) · [Rust](./3364%20Minimum%20Positive%20Sum%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和 <strong>两个</strong> 整数 <code>l</code> 和 <code>r</code>。你的任务是找到一个长度在 <code>l</code> 和 <code>r</code> 之间（包含）且和大于 0 的 <strong>子数组</strong> 的 <strong>最小</strong> 和。</p>

<p>返回满足条件的子数组的 <strong>最小</strong> 和。如果不存在这样的子数组，则返回 -1。</p>

<p><strong>子数组</strong> 是数组中的一个连续 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3, -2, 1, 4], l = 2, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>长度在 <code>l = 2</code> 和 <code>r = 3</code> 之间且和大于 0 的子数组有：</p>

<ul>
	<li><code>[3, -2]</code> 和为 1</li>
	<li><code>[1, 4]</code> 和为 5</li>
	<li><code>[3, -2, 1]</code> 和为 2</li>
	<li><code>[-2, 1, 4]</code> 和为 3</li>
</ul>

<p>其中，子数组 <code>[3, -2]</code> 的和为 1，是所有正和中最小的。因此，答案为 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-2, 2, -3, 1], l = 2, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在长度在 <code>l</code> 和 <code>r</code> 之间且和大于 0 的子数组。因此，答案为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1, 2, 3, 4], l = 2, r = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[1, 2]</code> 的长度为 2，和为&nbsp;3，是所有正和中最小的。因此，答案为 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= l &lt;= r &lt;= nums.length</code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 求长度在 $[l,r]$ 且和为正的子数组中，和的最小值。 $n \le 100$，枚举左右端点即可。
>
> 固定左端后向右累加 $s$，长度落入区间且 $s>0$ 时更新答案。
>
> 若始终没有正和，返回 $-1$。

我们可以枚举子数组的左端点 $i$，然后在 $[i, n)$ 的区间内从左往右枚举右端点 $j$，计算区间 $[i, j]$ 的和 $s$，如果 $s$ 大于 0 且区间长度在 $[l, r]$ 之间，我们就更新答案。

最后，如果答案仍然是初始值，说明没有找到符合条件的子数组，返回 $-1$，否则返回答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We want the minimum positive sum among subarrays whose length lies in $[l,r]$. With $n \le 100$ we may enumerate both ends.
>
> Fix the left end and accumulate $s$ to the right; update the answer when the length is allowed and $s>0$.
>
> If no positive sum appears, return $-1$.

We can enumerate the left endpoint $i$ of the subarray, then enumerate the right endpoint $j$ from $i$ to $n$ within the interval $[i, n)$. We calculate the sum $s$ of the interval $[i, j]$. If $s$ is greater than $0$ and the interval length is between $[l, r]$, we update the answer.

Finally, if the answer is still the initial value, it means no subarray meets the conditions, so we return $-1$. Otherwise, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, l, r"]) --> A["初始化 ans 为无穷大，枚举左端 i"]
    A --> B["重置 s = 0，向右枚举右端 j"]
    B --> C["累加 s += nums[j]，计算长度 k"]
    C --> D{"k 在 [l, r] 且 s 大于 0?"}
    D -->|"是"| E["更新 ans = min(ans, s)"]
    D -->|"否"| B
    E --> B
    B --> Z(["若 ans 未更新返回 -1，否则返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3364 Minimum Positive Sum Subarray.js](./3364%20Minimum%20Positive%20Sum%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-positive-sum-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function minimumSumSubarray(nums, l, r) {
    const n = nums.length;
    let ans = Infinity;
    for(let i = 0; i < n; ++i){
        let s = 0;
        for(let j = i; j < n; ++j){
            s += nums[j];
            const k = j - i + 1;
            if (k >= l && k <= r && s > 0) {
                ans = Math.min(ans, s);
            }
        }
    }
    return ans == Infinity ? -1 : ans;
}
```

### Go

> 源码：[3364 Minimum Positive Sum Subarray.go](./3364%20Minimum%20Positive%20Sum%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/minimum-positive-sum-subarray/description/

func minimumSumSubarray(nums []int, l int, r int) int {
	const inf int = 1 << 30
	ans := inf
	for i := range nums {
		s := 0
		for j := i; j < len(nums); j++ {
			s += nums[j]
			k := j - i + 1
			if k >= l && k <= r && s > 0 {
				ans = min(ans, s)
			}
		}
	}
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3364 Minimum Positive Sum Subarray.rs](./3364%20Minimum%20Positive%20Sum%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-positive-sum-subarray/description/

impl Solution {
    pub fn minimum_sum_subarray(nums: Vec<i32>, l: i32, r: i32) -> i32 {
        let mut nums = nums;
        let mut sum = 0;

        for num in &mut nums {
            sum += *num;
            *num = sum;
        }

        let mut result = u32::MAX;

        for window_size in l.cast_unsigned() as usize..=r.cast_unsigned() as usize {
            let mut left = 0;

            nums.iter()
                .zip(&nums[window_size - 1..])
                .for_each(|(&new_left, right)| {
                    let sum = right - left;

                    if sum > 0 {
                        result = result.min(sum.cast_unsigned());
                    }

                    left = new_left;
                });
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3364](https://leetcode.cn/problems/minimum-positive-sum-subarray/description/) · [LeetCode #3364](https://leetcode.com/problems/minimum-positive-sum-subarray/description/)。
