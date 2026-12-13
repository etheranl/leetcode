# [1856. 子数组最小乘积的最大值 (Maximum Subarray Min-Product)](https://leetcode.cn/problems/maximum-subarray-min-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`前缀和`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-min-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-min-product/description/) | 源码：[JavaScript](./1856%20Maximum%20Subarray%20Min-Product.js) · [Go](./1856%20Maximum%20Subarray%20Min-Product.go) · [Rust](./1856%20Maximum%20Subarray%20Min-Product.rs)

## 题目描述

<p>一个数组的 <strong>最小乘积</strong> 定义为这个数组中 <strong>最小值</strong> <strong>乘以 </strong>数组的 <strong>和</strong> 。</p>

<ul>
	<li>比方说，数组 <code>[3,2,5]</code> （最小值是 <code>2</code>）的最小乘积为 <code>2 * (3+2+5) = 2 * 10 = 20</code> 。</li>
</ul>

<p>给你一个正整数数组 <code>nums</code> ，请你返回 <code>nums</code> 任意 <strong>非空子数组</strong> 的<strong>最小乘积</strong> 的 <strong>最大值</strong> 。由于答案可能很大，请你返回答案对  <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>的结果。</p>

<p>请注意，最小乘积的最大值考虑的是取余操作 <strong>之前</strong> 的结果。题目保证最小乘积的最大值在 <strong>不取余</strong> 的情况下可以用 <strong>64 位有符号整数</strong> 保存。</p>

<p><strong>子数组</strong> 定义为一个数组的 <strong>连续</strong> 部分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,<strong>2,3,2</strong>]
<b>输出：</b>14
<b>解释：</b>最小乘积的最大值由子数组 [2,3,2] （最小值是 2）得到。
2 * (2+3+2) = 2 * 7 = 14 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,<strong>3,3</strong>,1,2]
<b>输出：</b>18
<b>解释：</b>最小乘积的最大值由子数组 [3,3] （最小值是 3）得到。
3 * (3+3) = 3 * 6 = 18 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,1,<strong>5,6,4</strong>,2]
<b>输出：</b>60
<b>解释：</b>最小乘积的最大值由子数组 [5,6,4] （最小值是 4）得到。
4 * (5+6+4) = 4 * 15 = 60 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 前缀和

> **思考**
>
> 子数组的最小乘积是其最小值乘以区间和，求全局最大。枚举区间为 $O(n^2)$， $n\le 10^5$ 无法通过。
>
> 每个位置作为最小值时，贡献区间是它向左到第一个更小元素、向右到第一个不更大的元素。单调栈求出左右边界，前缀和在 $O(1)$ 内得到区间和，枚举每个最小值取最大乘积。

我们可以枚举每个元素 $\textit{nums}[i]$ 作为子数组的最小值，找出子数组的左右边界 $\textit{left}[i]$ 和 $\textit{right}[i]$。其中 $\textit{left}[i]$ 表示 $i$ 左侧第一个严格小于 $\textit{nums}[i]$ 的位置，而 $\textit{right}[i]$ 表示 $i$ 右侧第一个小于等于 $\textit{nums}[i]$ 的位置。

为了方便地算出子数组的和，我们可以预处理出前缀和数组 $s$，其中 $s[i]$ 表示 $\textit{nums}$ 前 $i$ 个元素的和。

那么以 $\textit{nums}[i]$ 作为子数组最小值的最小乘积为 $\textit{nums}[i] \times (s[\textit{right}[i]] - s[\textit{left}[i] + 1])$。我们可以枚举每个元素 $\textit{nums}[i]$，求出以 $\textit{nums}[i]$ 作为子数组最小值的最小乘积，然后取最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack + Prefix Sum

> **Thinking**
>
> The min-product of a subarray is its minimum times its sum. Enumerating intervals is $O(n^2)$ and too slow for $n\le 10^5$.
>
> When $\textit{nums}[i]$ is the minimum, the interval runs to the previous strictly smaller value on the left and the next smaller-or-equal value on the right. A monotonic stack finds those bounds; prefix sums give the range sum in $O(1)$. Maximize over every such candidate.

We can enumerate each element $\textit{nums}[i]$ as the minimum value of the subarray, and find the left and right boundaries $\textit{left}[i]$ and $\textit{right}[i]$ of the subarray. Where $\textit{left}[i]$ represents the first position strictly less than $\textit{nums}[i]$ on the left side of $i$, and $\textit{right}[i]$ represents the first position less than or equal to $\textit{nums}[i]$ on the right side of $i$.

To conveniently calculate the sum of the subarray, we can preprocess the prefix sum array $s$, where $s[i]$ represents the sum of the first $i$ elements of $\textit{nums}$.

Then the minimum product with $\textit{nums}[i]$ as the minimum value of the subarray is $\textit{nums}[i] \times (s[\textit{right}[i]] - s[\textit{left}[i] + 1])$. We can enumerate each element $\textit{nums}[i]$, find the minimum product with $\textit{nums}[i]$ as the minimum value of the subarray, and then take the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["计算前缀和 s, 初始化左右边界数组 left 与 right"]) --> A["单调递增栈从左向右求左侧首个更小元 left[i]"]
    A --> B["单调递增栈从右向左求右侧首个不更大元 right[i]"]
    B --> C["枚举 i 计算 nums[i] × 区间和(left[i]+1 .. right[i]-1)"]
    C --> Z(["取最大乘积并对 10⁹+7 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1856 Maximum Subarray Min-Product.js](./1856%20Maximum%20Subarray%20Min-Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-min-product/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSumMinProduct(nums) {
    const n = nums.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length && nums[stk.at(-1)] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk.at(-1)] > nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = 0n;
    const mod = 10 ** 9 + 7;
    for(let i = 0; i < n; ++i){
        const t = BigInt(nums[i]) * BigInt(s[right[i]] - s[left[i] + 1]);
        if (ans < t) {
            ans = t;
        }
    }
    return Number(ans % BigInt(mod));
}
```

### Go

> 源码：[1856 Maximum Subarray Min-Product.go](./1856%20Maximum%20Subarray%20Min-Product.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-min-product/description/

func maxSumMinProduct(nums []int) int {
	n := len(nums)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	stk := []int{}
	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[stk[len(stk)-1]] > nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	ans := 0
	for i, x := range nums {
		if t := x * (s[right[i]] - s[left[i]+1]); ans < t {
			ans = t
		}
	}
	const mod = 1e9 + 7
	return ans % mod
}
```

### Rust

> 源码：[1856 Maximum Subarray Min-Product.rs](./1856%20Maximum%20Subarray%20Min-Product.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-min-product/description/

impl Solution {
    pub fn max_sum_min_product(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut stack = Vec::<(u32, u64)>::with_capacity(nums.len());

        let left_sums = nums
            .iter()
            .map(|&num| {
                let mut left_sum = 0;

                while let Some(&(top_num, top_sum)) = stack.last() {
                    if top_num >= num {
                        stack.pop();
                        left_sum += top_sum;
                    } else {
                        break;
                    }
                }

                stack.push((num, left_sum + u64::from(num)));

                left_sum
            })
            .collect::<Box<_>>();

        stack.clear();

        let mut result = 0;

        for (&num, &left_sum) in nums.iter().zip(&*left_sums).rev() {
            let num = u64::from(num);
            let mut right_sum = num;

            while let Some(&(top_num, top_sum)) = stack.last() {
                if top_num >= num as u32 {
                    stack.pop();
                    right_sum += top_sum;
                } else {
                    break;
                }
            }

            stack.push((num as u32, right_sum));

            result = result.max(num * (left_sum + right_sum));
        }

        (result % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1856](https://leetcode.cn/problems/maximum-subarray-min-product/description/) · [LeetCode #1856](https://leetcode.com/problems/maximum-subarray-min-product/description/)。
