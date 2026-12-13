# [1749. 任意子数组和的绝对值的最大值 (Maximum Absolute Sum of Any Subarray)](https://leetcode.cn/problems/maximum-absolute-sum-of-any-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-absolute-sum-of-any-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/description/) | 源码：[JavaScript](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.js) · [Go](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.go) · [Rust](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。一个子数组 <code>[nums<sub>l</sub>, nums<sub>l+1</sub>, ..., nums<sub>r-1</sub>, nums<sub>r</sub>]</code> 的 <strong>和的绝对值</strong> 为 <code>abs(nums<sub>l</sub> + nums<sub>l+1</sub> + ... + nums<sub>r-1</sub> + nums<sub>r</sub>)</code> 。</p>

<p>请你找出 <code>nums</code> 中 <strong>和的绝对值</strong> 最大的任意子数组（<b>可能为空</b>），并返回该 <strong>最大值</strong> 。</p>

<p><code>abs(x)</code> 定义如下：</p>

<ul>
	<li>如果 <code>x</code> 是负整数，那么 <code>abs(x) = -x</code> 。</li>
	<li>如果 <code>x</code> 是非负整数，那么 <code>abs(x) = x</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,-3,2,3,-4]
<b>输出：</b>5
<b>解释：</b>子数组 [2,3] 和的绝对值最大，为 abs(2+3) = abs(5) = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,-5,1,-4,3,-2]
<b>输出：</b>8
<b>解释：</b>子数组 [-5,1,-4] 和的绝对值最大，为 abs(-5+1-4) = abs(-8) = 8 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子数组和的绝对值最大，等于最大子段和与最小子段和绝对值之中的较大者。
>
> Kadane 同时维护以当前位置结尾的最大和 $f$ 与最小和 $g$，答案取 $f$ 与 $|g|$ 的全程最大。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的子数组的和的最大值，定义 $g[i]$ 表示以 $\textit{nums}[i]$ 结尾的子数组的和的最小值。那么 $f[i]$ 和 $g[i]$ 的状态转移方程如下：

$$
\begin{aligned}
f[i] &= \max(f[i - 1], 0) + \textit{nums}[i] \\
g[i] &= \min(g[i - 1], 0) + \textit{nums}[i]
\end{aligned}
$$

最后答案为 $\max(f[i], |g[i]|)$ 的最大值。

由于 $f[i]$ 和 $g[i]$ 只与 $f[i - 1]$ 和 $g[i - 1]$ 有关，因此我们可以使用两个变量代替数组，将空间复杂度降低到 $O(1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The maximum absolute subarray sum is the larger of the maximum subarray sum and the absolute minimum subarray sum.
>
> Kadane tracks the best and worst sums $f,g$ ending here; the answer is the global max of $f$ and $|g|$.

We define $f[i]$ to represent the maximum value of the subarray ending with $\textit{nums}[i]$, and define $g[i]$ to represent the minimum value of the subarray ending with $\textit{nums}[i]$. Then the state transition equation of $f[i]$ and $g[i]$ is as follows:

$$
\begin{aligned}
f[i] &= \max(f[i - 1], 0) + \textit{nums}[i] \\
g[i] &= \min(g[i - 1], 0) + \textit{nums}[i]
\end{aligned}
$$

The final answer is the maximum value of $\max(f[i], |g[i]|)$.

Since $f[i]$ and $g[i]$ are only related to $f[i - 1]$ and $g[i - 1]$, we can use two variables to replace the array, reducing the space complexity to $O(1)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化当前最大子段和 f = 0，最小子段和 g = 0，答案 ans = 0"]
    A --> B["遍历每个元素 x"]
    B --> C["更新 f = max(f, 0) + x 与 g = min(g, 0) + x"]
    C --> D["更新 ans = max(ans, f, -g)"]
    D --> B
    B --> Z(["返回最大绝对值子数组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1749 Maximum Absolute Sum of Any Subarray.js](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAbsoluteSum(nums) {
    let f = 0;
    let g = 0;
    let ans = 0;
    for (const x of nums){
        f = Math.max(f, 0) + x;
        g = Math.min(g, 0) + x;
        ans = Math.max(ans, f, -g);
    }
    return ans;
}
```

### Go

> 源码：[1749 Maximum Absolute Sum of Any Subarray.go](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/description/

func maxAbsoluteSum(nums []int) (ans int) {
	var f, g int
	for _, x := range nums {
		f = max(f, 0) + x
		g = min(g, 0) + x
		ans = max(ans, max(f, abs(g)))
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1749 Maximum Absolute Sum of Any Subarray.rs](./1749%20Maximum%20Absolute%20Sum%20of%20Any%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/description/

impl Solution {
    pub fn max_absolute_sum(nums: Vec<i32>) -> i32 {
        let mut f = 0;
        let mut g = 0;
        let mut ans = 0;
        for x in nums {
            f = i32::max(f, 0) + x;
            g = i32::min(g, 0) + x;
            ans = i32::max(ans, f.max(-g));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1749](https://leetcode.cn/problems/maximum-absolute-sum-of-any-subarray/description/) · [LeetCode #1749](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/description/)。
