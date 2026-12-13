# [1712. 将数组分成三个子数组的方案数 (Ways to Split Array Into Three Subarrays)](https://leetcode.cn/problems/ways-to-split-array-into-three-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/ways-to-split-array-into-three-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/description/) | 源码：[JavaScript](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.js) · [Go](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.go) · [Rust](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.rs)

## 题目描述

<p>我们称一个分割整数数组的方案是 <strong>好的</strong> ，当它满足：</p>

<ul>
	<li>数组被分成三个 <strong>非空</strong> 连续子数组，从左至右分别命名为 <code>left</code> ， <code>mid</code> ， <code>right</code> 。</li>
	<li><code>left</code> 中元素和小于等于 <code>mid</code> 中元素和，<code>mid</code> 中元素和小于等于 <code>right</code> 中元素和。</li>
</ul>

<p>给你一个 <strong>非负</strong> 整数数组 <code>nums</code> ，请你返回 <strong>好的</strong> 分割 <code>nums</code> 方案数目。由于答案可能会很大，请你将结果对 <code>10<sup>9 </sup>+ 7</code> 取余后返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1]
<b>输出：</b>1
<b>解释：</b>唯一一种好的分割方案是将 nums 分成 [1] [1] [1] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,2,2,5,0]
<b>输出：</b>3
<b>解释：</b>nums 总共有 3 种好的分割方案：
[1] [2] [2,2,5,0]
[1] [2,2] [2,5,0]
[1,2] [2,2] [5,0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,1]
<b>输出：</b>0
<b>解释：</b>没有好的分割方案。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 三段非空且前缀和满足 $s_{\textit{left}}\le s_{\textit{mid}}\le s_{\textit{right}}$。两重枚举分割点为 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 元素非负，前缀和单调。固定左段右端 $i$ 后， $\textit{mid}$ 的右端落在一段连续区间，可用二分求出。
>
> 条件化为 $s[j]\ge 2s[i]$ 与 $s[k]\le (s[-1]+s[i])/2$。对每个 $i$ 做两次二分，方案数对 $10^9+7$ 取模。

我们先预处理出数组 $\textit{nums}$ 的前缀和数组 $s$，其中 $s[i]$ 表述数组 $\textit{nums}$ 前 $i+1$ 个元素之和。

由于数组 $\textit{nums}$ 的元素都是非负整数，因此前缀和数组 $s$ 是一个单调递增数组。

我们在 $[0,..n-2)$ 的范围内枚举 $\textit{left}$ 子数组所能到达的下标 $i$，然后利用前缀和数组单调递增的特性，通过二分查找的方式找到 $\textit{mid}$ 子数组分割的合理范围，记为 $[j, k)$，累加方案数 $k-j$。

二分细节上，子数组分割必须满足 $s[j] \geq s[i]$，并且 $s[n - 1] - s[k] \geq s[k] - s[i]$。即 $s[j] \geq s[i]$，且 $s[k] \leq \frac{s[n - 1] + s[i]}{2}$。

最后，将方案数对 $10^9+7$ 取模后返回即可。

时间复杂度 $O(n \log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> We need three nonempty parts with $s_{\textit{left}}\le s_{\textit{mid}}\le s_{\textit{right}}$. Two nested cuts are $O(n^2)$ and fail for $n\le 10^5$.
>
> Values are nonnegative, so prefix sums are monotone. After fixing the left cut $i$, the mid cut lies in a contiguous range and can be found by binary search.
>
> The range is $s[j]\ge 2s[i]$ and $s[k]\le (s[-1]+s[i])/2$. Two binary searches per $i$ count the ways, taken modulo $10^9+7$.

First, we preprocess the prefix sum array $s$ of the array $\textit{nums}$, where $s[i]$ represents the sum of the first $i+1$ elements of the array $\textit{nums}$.

Since all elements of the array $\textit{nums}$ are non-negative integers, the prefix sum array $s$ is a monotonically increasing array.

We enumerate the index $i$ that the $\textit{left}$ subarray can reach in the range $[0,..n-2)$, and then use the monotonically increasing characteristic of the prefix sum array to find the reasonable range of the $\textit{mid}$ subarray split by binary search, denoted as $[j, k)$, and accumulate the number of schemes $k-j$.

In the binary search details, the subarray split must satisfy $s[j] \geq s[i]$ and $s[n - 1] - s[k] \geq s[k] - s[i]$. That is, $s[j] \geq s[i]$ and $s[k] \leq \frac{s[n - 1] + s[i]}{2}$.

Finally, return the number of schemes modulo $10^9+7$.

The time complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负数组 nums"]) --> A["构建前缀和数组 s"]
    A --> B["枚举第一段右端点 i（0 到 n - 3）"]
    B --> C["二分查找中段右端最小位置 l，满足 s[l] ≥ 2 * s[i]"]
    C --> D["二分查找中段右端最大位置 r，满足 s[r] ≤ (s[n-1] + s[i]) / 2"]
    D --> E["若 r ≥ l，累加合法切分数 r - l + 1 并取模"]
    E --> B
    B --> Z(["返回总方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1712 Ways to Split Array Into Three Subarrays.js](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToSplit = function (nums) {
    const mod = 1e9 + 7;
    const n = nums.length;
    const s = new Array(n).fill(nums[0]);
    for (let i = 1; i < n; ++i) {
        s[i] = s[i - 1] + nums[i];
    }
    function search(s, x, left, right) {
        while (left < right) {
            const mid = (left + right) >> 1;
            if (s[mid] >= x) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    }
    let ans = 0;
    for (let i = 0; i < n - 2; ++i) {
        const j = search(s, s[i] << 1, i + 1, n - 1);
        const k = search(s, ((s[n - 1] + s[i]) >> 1) + 1, j, n - 1);
        ans = (ans + k - j) % mod;
    }
    return ans;
};
```

### Go

> 源码：[1712 Ways to Split Array Into Three Subarrays.go](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/description/

func waysToSplit(nums []int) (ans int) {
	const mod int = 1e9 + 7
	n := len(nums)
	s := make([]int, n)
	s[0] = nums[0]
	for i := 1; i < n; i++ {
		s[i] = s[i-1] + nums[i]
	}
	for i := 0; i < n-2; i++ {
		j := sort.Search(n-1, func(h int) bool { return h > i && s[h] >= (s[i]<<1) })
		k := sort.Search(n-1, func(h int) bool { return h >= j && s[h] > (s[n-1]+s[i])>>1 })
		ans = (ans + k - j) % mod
	}
	return
}
```

### Rust

> 源码：[1712 Ways to Split Array Into Three Subarrays.rs](./1712%20Ways%20to%20Split%20Array%20Into%20Three%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/description/

impl Solution {
    pub fn ways_to_split(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let sum = nums.iter().sum::<i32>();
        let max_left_and_middle_sum = sum * 2 / 3;
        let mut min_left_split = 1;
        let mut min_left_sum = nums[0];
        let mut max_left_split = 1;
        let mut max_left_sum = min_left_sum;
        let mut left_and_middle_sum = min_left_sum;
        let mut result = 0_u64;

        for (i, num) in (1..).zip(&nums[1..n - 1]) {
            left_and_middle_sum += num;

            if left_and_middle_sum > max_left_and_middle_sum {
                break;
            }

            while min_left_split < i && min_left_sum < left_and_middle_sum * 2 - sum {
                min_left_sum += nums[min_left_split];
                min_left_split += 1;
            }

            while max_left_split <= i && max_left_sum * 2 <= left_and_middle_sum {
                max_left_sum += nums[max_left_split];
                max_left_split += 1;
            }

            result += (max_left_split - min_left_split) as u64;
        }

        (result % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1712](https://leetcode.cn/problems/ways-to-split-array-into-three-subarrays/description/) · [LeetCode #1712](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/description/)。
