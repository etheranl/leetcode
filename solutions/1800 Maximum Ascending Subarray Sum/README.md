# [1800. 最大升序子数组和 (Maximum Ascending Subarray Sum)](https://leetcode.cn/problems/maximum-ascending-subarray-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-ascending-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-ascending-subarray-sum/description/) | 源码：[JavaScript](./1800%20Maximum%20Ascending%20Subarray%20Sum.js) · [Go](./1800%20Maximum%20Ascending%20Subarray%20Sum.go) · [Rust](./1800%20Maximum%20Ascending%20Subarray%20Sum.rs)

## 题目描述

<p>给你一个正整数组成的数组 <code>nums</code> ，返回 <code>nums</code> 中一个 <span data-keyword="strictly-increasing-array">严格递增子数组</span> 的最大可能元素和。</p>

<p>子数组是数组中的一个连续数字序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,20,30,5,10,50]
<strong>输出：</strong>65
<strong>解释：</strong>[5,10,50] 是元素和最大的升序子数组，最大元素和为 65 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,20,30,40,50]
<strong>输出：</strong>150
<strong>解释：</strong>[10,20,30,40,50] 是元素和最大的升序子数组，最大元素和为 150 。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [12,17,15,13,10,11,12]
<strong>输出：</strong>33
<strong>解释：</strong>[10,11,12] 是元素和最大的升序子数组，最大元素和为 33 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接模拟

> **思考**
>
> 题目要求的是连续且严格递增的子数组之和的最大值。若枚举全部子数组再检验是否升序，时间复杂度为 $O(n^2)$。 $n \le 100$，该做法可以通过，但会把大量不满足升序的区间一并检查。
>
> 升序一旦在某对相邻元素处断开，则跨越该处的任何区间都不再合法。因此只需从左到右维护当前这一段升序的和 $t$：能接上则累加并更新答案，否则从当前元素重新起段。一次遍历即可得到全局最大值。

我们用变量 $t$ 记录当前升序子数组的和，用变量 $\textit{ans}$ 记录最大的升序子数组和。

遍历数组 $\textit{nums}$：

如果当前元素是数组的第一个元素，或者当前元素大于前一个元素，那么将当前元素加入到当前升序子数组的和，即 $t = t + \textit{nums}[i]$，并且更新最大升序子数组和 $\textit{ans} = \max(\textit{ans}, t)$；否则，当前元素不满足升序子数组的条件，那么将当前升序子数组的和 $t$ 重置为当前元素，即 $t = \textit{nums}[i]$。

遍历结束，返回最大升序子数组和 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Direct Simulation

> **Thinking**
>
> We need the maximum sum of a contiguous, strictly increasing subarray. Enumerating every subarray and checking the increasing condition costs $O(n^2)$. With $n \le 100$ this would pass, yet most intervals are discarded as soon as a descent appears.
>
> Once two adjacent values break the order, no interval that crosses that pair can be valid. It is enough to scan from left to right and keep the sum $t$ of the current ascending run: extend and update the answer when the next value is larger, otherwise restart from the current element. A single pass yields the global maximum.

We use a variable $t$ to record the current sum of the ascending subarray, and a variable $\textit{ans}$ to record the maximum sum of the ascending subarray.

Traverse the array $\textit{nums}$:

If the current element is the first element of the array, or the current element is greater than the previous one, then add the current element to the sum of the current ascending subarray, i.e., $t = t + \textit{nums}[i]$, and update the maximum sum of the ascending subarray $\textit{ans} = \max(\textit{ans}, t)$. Otherwise, the current element does not satisfy the condition of the ascending subarray, so reset the sum $t$ of the current ascending subarray to the current element, i.e., $t = \textit{nums}[i]$.

After the traversal, return the maximum sum of the ascending subarray $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化当前段和 sum = nums[0]，最优 res = nums[0]"]
    A --> B["从 i = 1 向右遍历数组"]
    B --> C{"nums[i] ≤ nums[i-1]?"}
    C -->|"是"| D["升序断开: 更新 res = max(res, sum)，重置 sum = 0"]
    C -->|"否"| E["延续当前升序段"]
    D --> F["sum += nums[i]"]
    E --> F
    F --> Z(["遍历结束返回 max(res, sum)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1800 Maximum Ascending Subarray Sum.js](./1800%20Maximum%20Ascending%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-ascending-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAscendingSum(nums) {
    const n = nums.length;
    let res = nums[0];
    let sum = nums[0];
    for(let i = 1; i < n; i++){
        if (nums[i] <= nums[i - 1]) {
            res = Math.max(res, sum);
            sum = 0;
        }
        sum += nums[i];
    }
    return Math.max(res, sum);
}
```

### Go

> 源码：[1800 Maximum Ascending Subarray Sum.go](./1800%20Maximum%20Ascending%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-ascending-subarray-sum/description/

func maxAscendingSum(nums []int) int {
	ans, t := 0, 0
	for i, v := range nums {
		if i == 0 || v > nums[i-1] {
			t += v
			if ans < t {
				ans = t
			}
		} else {
			t = v
		}
	}
	return ans
}
```

### Rust

> 源码：[1800 Maximum Ascending Subarray Sum.rs](./1800%20Maximum%20Ascending%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-ascending-subarray-sum/description/

impl Solution {
    pub fn max_ascending_sum(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut res = nums[0];
        let mut sum = nums[0];
        for i in 1..n {
            if nums[i - 1] >= nums[i] {
                res = res.max(sum);
                sum = 0;
            }
            sum += nums[i];
        }
        res.max(sum)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1800](https://leetcode.cn/problems/maximum-ascending-subarray-sum/description/) · [LeetCode #1800](https://leetcode.com/problems/maximum-ascending-subarray-sum/description/)。
