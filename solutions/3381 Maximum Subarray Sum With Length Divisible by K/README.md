# [3381. 长度可被 K 整除的子数组的最大元素和 (Maximum Subarray Sum With Length Divisible by K)](https://leetcode.cn/problems/maximum-subarray-sum-with-length-divisible-by-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-with-length-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/description/) | 源码：[JavaScript](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.js) · [Go](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.go) · [Rust](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>&nbsp;。</p>

<p>返回 <code>nums</code> 中一个&nbsp;<span data-keyword="subarray-nonempty">非空子数组&nbsp;</span>的&nbsp;<strong>最大&nbsp;</strong>和，要求该子数组的长度可以 <strong>被</strong> <code>k</code> <strong>整除</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[1, 2]</code> 的和为 3，其长度为 2，可以被 1 整除。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,-2,-3,-4,-5], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">-10</span></p>

<p><strong>解释：</strong></p>

<p>满足题意且和最大的子数组是 <code>[-1, -2, -3, -4]</code>，其长度为 4，可以被 4 整除。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-5,1,2,-3,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>满足题意且和最大的子数组是 <code>[1, 2, -3, 4]</code>，其长度为 4，可以被 2 整除。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 子数组长度是 $k$ 的倍数，当且仅当两端前缀下标模 $k$ 相同。 $n \le 2 \times 10^5$，按余数维护最小前缀和。
>
> $f[r]$ 记录余数为 $r$ 的前缀和最小值。扫到 $j$ 时，用 $s-f[j \bmod k]$ 更新答案，再把 $s$ 写入 $f[j \bmod k]$。
>
> 初始 $f[k-1]=0$ 对应空前缀（下标 $-1$）。

根据题目描述，要使得子数组的长度可以被 $k$ 整除，等价于要求子数组 $\textit{nums}[i+1 \ldots j]$ 中，满足 $i \bmod k = j \bmod k$。

我们可以枚举子数组的右端点 $j$，并使用一个长度为 $k$ 的数组 $f$ 来记录每个模 $k$ 的前缀和的最小值。初始时 $f[k-1] = 0$，表示下标 $-1$ 的前缀和为 $0$。

那么对于当前的右端点 $j$，前缀和为 $s$，我们可以计算出以 $j$ 为右端点的、长度可以被 $k$ 整除的子数组的最大和为 $s - f[j \bmod k]$，以此更新答案。同时，我们也需要更新 $f[j \bmod k]$，使其等于当前前缀和 $s$ 和 $f[j \bmod k]$ 的较小值。

枚举结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> A subarray length is a multiple of $k$ iff the two prefix indices share a residue modulo $k$. With $n \le 2 \times 10^5$ we keep the minimum prefix of each residue.
>
> $f[r]$ is the smallest prefix whose index is $r$ modulo $k$. At $j$ we update the answer by $s-f[j \bmod k]$, then write $s$ into that slot.
>
> The sentinel $f[k-1]=0$ stands for the empty prefix at index $-1$.

According to the problem description, for a subarray's length to be divisible by $k$, it is equivalent to requiring that for subarray $\textit{nums}[i+1 \ldots j]$, we have $i \bmod k = j \bmod k$.

We can enumerate the right endpoint $j$ of the subarray and use an array $f$ of length $k$ to record the minimum prefix sum for each modulo $k$. Initially, $f[k-1] = 0$, indicating that the prefix sum at index $-1$ is $0$.

Then for the current right endpoint $j$ with prefix sum $s$, we can calculate the maximum sum of subarrays ending at $j$ with length divisible by $k$ as $s - f[j \bmod k]$, and update the answer accordingly. At the same time, we need to update $f[j \bmod k]$ to be the minimum of the current prefix sum $s$ and $f[j \bmod k]$.

After the enumeration is complete, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与正整数 k"]) --> A["初始化余数最小前缀 f 为无穷大且 f[k-1] = 0"]
    A --> B["初始化前缀和 s = 0，答案 ans = -∞"]
    B --> C["遍历元素 nums[i]，累加 s += nums[i]"]
    C --> D["用 s - f[i % k] 更新最大和 ans"]
    D --> E["更新 f[i % k] = min(f[i % k], s)"]
    E --> Z(["返回最大子数组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3381 Maximum Subarray Sum With Length Divisible by K.js](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxSubarraySum(nums, k) {
    const f = Array(k).fill(Infinity);
    f[k - 1] = 0;
    let ans = -Infinity;
    let s = 0;
    for(let i = 0; i < nums.length; ++i){
        s += nums[i];
        ans = Math.max(ans, s - f[i % k]);
        f[i % k] = Math.min(f[i % k], s);
    }
    return ans;
}
```

### Go

> 源码：[3381 Maximum Subarray Sum With Length Divisible by K.go](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/description/

func maxSubarraySum(nums []int, k int) int64 {
	inf := int64(1) << 62
	f := make([]int64, k)
	for i := range f {
		f[i] = inf
	}
	f[k-1] = 0

	var s, ans int64
	ans = -inf
	for i := 0; i < len(nums); i++ {
		s += int64(nums[i])
		ans = max(ans, s-f[i%k])
		f[i%k] = min(f[i%k], s)
	}

	return ans
}
```

### Rust

> 源码：[3381 Maximum Subarray Sum With Length Divisible by K.rs](./3381%20Maximum%20Subarray%20Sum%20With%20Length%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/description/

impl Solution {
    pub fn max_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        let k = k as usize;
        let inf = 1i64 << 62;
        let mut f = vec![inf; k];
        f[k - 1] = 0;
        let mut s = 0i64;
        let mut ans = -inf;
        for (i, &x) in nums.iter().enumerate() {
            s += x as i64;
            ans = ans.max(s - f[i % k]);
            f[i % k] = f[i % k].min(s);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3381](https://leetcode.cn/problems/maximum-subarray-sum-with-length-divisible-by-k/description/) · [LeetCode #3381](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/description/)。
