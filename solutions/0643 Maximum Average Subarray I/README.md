# [643. 子数组最大平均数 I (Maximum Average Subarray I)](https://leetcode.cn/problems/maximum-average-subarray-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-average-subarray-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-average-subarray-i/description/) | 源码：[JavaScript](./643%20Maximum%20Average%20Subarray%20I.js) · [Go](./643%20Maximum%20Average%20Subarray%20I.go) · [Rust](./643%20Maximum%20Average%20Subarray%20I.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个元素组成的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>请你找出平均数最大且 <strong>长度为 <code>k</code></strong> 的连续子数组，并输出该最大平均数。</p>

<p>任何误差小于 <code>10<sup>-5</sup></code> 的答案都将被视为正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,12,-5,-6,50,3], k = 4
<strong>输出：</strong>12.75
<strong>解释：</strong>最大平均数 (12-5-6+50)/4 = 51/4 = 12.75
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5], k = 1
<strong>输出：</strong>5.00000
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= k &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 定长 $k$ 子数组的最大平均值等价于最大和。每次重算窗口是 $O(nk)$， $n$ 可达 $10^5$。
>
> 维护长度为 $k$ 的滑动和，右端加入、左端减去，记录最大和再除以 $k$。

我们维护一个长度为 $k$ 的滑动窗口，每次计算窗口内的和 $s$，取最大的和 $s$ 作为答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> The maximum average of a window of length $k$ is the maximum sum. Recomputing each window is $O(nk)$ for $n\le 10^5$.
>
> Slide a length-$k$ sum: add the entering value, drop the leaving one, and divide the best sum by $k$.

We maintain a sliding window of length $k$, and for each window, we calculate the sum $s$ of the numbers within the window. We take the maximum sum $s$ as the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口长度 k"]) --> A["计算前 k 个元素之和 s，置 ans = s"]
    A --> B{"i 从 k 遍历到 n - 1?"}
    B -->|"否"| Z(["返回最大平均值 ans / k"])
    B -->|"是"| C["更新窗口和 s += nums[i] - nums[i - k]"]
    C --> D["更新最大和 ans = max(ans, s)"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[643 Maximum Average Subarray I.js](./643%20Maximum%20Average%20Subarray%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-average-subarray-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findMaxAverage(nums, k) {
    let s = 0;
    for(let i = 0; i < k; ++i){
        s += nums[i];
    }
    let ans = s;
    for(let i = k; i < nums.length; ++i){
        s += nums[i] - nums[i - k];
        ans = Math.max(ans, s);
    }
    return ans / k;
}
```

### Go

> 源码：[643 Maximum Average Subarray I.go](./643%20Maximum%20Average%20Subarray%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-average-subarray-i/description/

func findMaxAverage(nums []int, k int) float64 {
	s := 0
	for _, x := range nums[:k] {
		s += x
	}
	ans := s
	for i := k; i < len(nums); i++ {
		s += nums[i] - nums[i-k]
		ans = max(ans, s)
	}
	return float64(ans) / float64(k)
}
```

### Rust

> 源码：[643 Maximum Average Subarray I.rs](./643%20Maximum%20Average%20Subarray%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-average-subarray-i/description/

impl Solution {
    pub fn find_max_average(nums: Vec<i32>, k: i32) -> f64 {
        let k = k as usize;
        let n = nums.len();
        let mut s = nums.iter().take(k).sum::<i32>();
        let mut ans = s;
        for i in k..n {
            s += nums[i] - nums[i - k];
            ans = ans.max(s);
        }
        f64::from(ans) / f64::from(k as i32)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #643](https://leetcode.cn/problems/maximum-average-subarray-i/description/) · [LeetCode #643](https://leetcode.com/problems/maximum-average-subarray-i/description/)。
