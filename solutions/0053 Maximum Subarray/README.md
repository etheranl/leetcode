# [53. 最大子数组和 (Maximum Subarray)](https://leetcode.cn/problems/maximum-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`分治`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray/description/) | 源码：[JavaScript](./53%20Maximum%20Subarray.js) · [Go](./53%20Maximum%20Subarray.go) · [Rust](./53%20Maximum%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。</p>

<p><strong><span data-keyword="subarray-nonempty">子数组 </span></strong>是数组中的一个连续部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-2,1,-3,4,-1,2,1,-5,4]
<strong>输出：</strong>6
<strong>解释：</strong>连续子数组&nbsp;[4,-1,2,1] 的和最大，为&nbsp;6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,4,-1,7,8]
<strong>输出：</strong>23
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果你已经实现复杂度为 <code>O(n)</code> 的解法，尝试使用更为精妙的 <strong>分治法</strong> 求解。</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 连续子数组的个数为 $O(n^2)$。若枚举左右端点再求和，时间复杂度为 $O(n^2)$ 乃至 $O(n^3)$。 $n \le 10^5$，无法通过。
>
> 子数组彼此重叠，每次重新求和会重复计算。固定右端点 $i$ 时，以 $i$ 结尾的最优段只有两种选择：若「以 $i-1$ 结尾的最大和」为正，则接在其后；否则从 $i$ 单独开始。
>
> 因此以右端点为状态即可线性递推，且每一项只依赖前一项，用一个变量滚动维护，再取全程最大值即可。

我们定义 $f[i]$ 表示以元素 $\textit{nums}[i]$ 为结尾的连续子数组的最大和，初始时 $f[0] = \textit{nums}[0]$，那么最终我们要求的答案即为 $\max_{0 \leq i < n} f[i]$。

考虑 $f[i]$，其中 $i \geq 1$，它的状态转移方程为：

$$
f[i] = \max(f[i - 1] + \textit{nums}[i], \textit{nums}[i])
$$

也即：

$$
f[i] = \max(f[i - 1], 0) + \textit{nums}[i]
$$

由于 $f[i]$ 只与 $f[i - 1]$ 有关系，因此我们可以只用一个变量 $f$ 来维护对于当前 $f[i]$ 的值是多少，然后进行状态转移即可。答案为 $\max_{0 \leq i < n} f$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is to enumerate every pair of endpoints and sum, in $O(n^2)$ or $O(n^3)$. $n \le 10^5$ will time out.
>
> The waste is recomputing overlapping subarrays. With the right endpoint fixed at $i$, the best left end either continues the previous segment (if its sum is positive) or starts over at $i$.
>
> So let $f[i]$ be the best sum ending at $i$. It depends only on $f[i-1]$, so one rolling variable suffices; the answer is the max along the way.

We define $f[i]$ to represent the maximum sum of a contiguous subarray ending at element $\textit{nums}[i]$. Initially, $f[0] = \textit{nums}[0]$. The final answer we seek is $\max_{0 \leq i < n} f[i]$.

Consider $f[i]$ for $i \geq 1$. Its state transition equation is:

$$
f[i] = \max(f[i - 1] + \textit{nums}[i], \textit{nums}[i])
$$

That is:

$$
f[i] = \max(f[i - 1], 0) + \textit{nums}[i]
$$

Since $f[i]$ is only related to $f[i - 1]$, we can use a single variable $f$ to maintain the current value of $f[i]$ and perform the state transition. The answer is $\max_{0 \leq i < n} f$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化 local = nums[0], best = nums[0]"]
    A --> B["遍历下标 i = 1..n-1"]
    B --> C["状态转移 local = max(nums[i], local + nums[i])"]
    C --> D["更新全局最优 best = max(best, local)"]
    D --> E{"是否到达数组末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大子数组和 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[53 Maximum Subarray.js](./53%20Maximum%20Subarray.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/maximum-subarray/description/
*/


/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function (nums) {
  if (!nums.length) return null
  let local = nums[0]
  let result = nums[0]
  for (let i = 1; i < nums.length; i++) {
    local = Math.max(nums[i], local + nums[i])
    result = Math.max(local, result)
  }
  return result
}

console.log(maxSubArray([-3, 1, 3, -2, 3]));
```

### Go

> 源码：[53 Maximum Subarray.go](./53%20Maximum%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray/description/

func maxSubArray(nums []int) int {
	ans, f := nums[0], nums[0]
	for _, x := range nums[1:] {
		f = max(f, 0) + x
		ans = max(ans, f)
	}
	return ans
}
```

### Rust

> 源码：[53 Maximum Subarray.rs](./53%20Maximum%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray/description/

impl Solution {
    pub fn max_sub_array(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = nums[0];
        let mut f = nums[0];
        for i in 1..n {
            f = f.max(0) + nums[i];
            ans = ans.max(f);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #53](https://leetcode.cn/problems/maximum-subarray/description/) · [LeetCode #53](https://leetcode.com/problems/maximum-subarray/description/)。
