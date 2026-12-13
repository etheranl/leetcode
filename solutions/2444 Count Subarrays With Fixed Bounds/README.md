# [2444. 统计定界子数组的数目 (Count Subarrays With Fixed Bounds)](https://leetcode.cn/problems/count-subarrays-with-fixed-bounds/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-fixed-bounds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/description/) | 源码：[JavaScript](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.js) · [Go](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.go) · [Rust](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>minK</code> 以及 <code>maxK</code> 。</p>

<p><code>nums</code> 的定界子数组是满足下述条件的一个子数组：</p>

<ul>
	<li>子数组中的 <strong>最小值</strong> 等于 <code>minK</code> 。</li>
	<li>子数组中的 <strong>最大值</strong> 等于 <code>maxK</code> 。</li>
</ul>

<p>返回定界子数组的数目。</p>

<p>子数组是数组中的一个连续部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,5,2,7,5], minK = 1, maxK = 5
<strong>输出：</strong>2
<strong>解释：</strong>定界子数组是 [1,3,5] 和 [1,3,5,2] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,1,1], minK = 1, maxK = 1
<strong>输出：</strong>10
<strong>解释：</strong>nums 的每个子数组都是一个定界子数组。共有 10 个子数组。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], minK, maxK &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举右端点

> **思考**
>
> $n \le 10^5$，定界子数组要求元素落在 $[\textit{minK},\textit{maxK}]$ 且两端极值都出现。以右端 $i$ 统计时，左端必须晚于最近的越界位置，且不晚于最近的 $\textit{minK}$ 与 $\textit{maxK}$ 中较左者。
>
> 维护越界下标 $k$ 以及 $j_1$、 $j_2$，答案累加 $\max(0,\min(j_1,j_2)-k)$。每个右端 $O(1)$。

由题意，我们可以知道，定界子数组的所有元素都在区间 $[\textit{minK}, \textit{maxK}]$ 中，且最小值一定为 $\textit{minK}$，最大值一定为 $\textit{maxK}$。

我们遍历数组 $\textit{nums}$，统计以 $\textit{nums}[i]$ 为右端点的定界子数组的个数，然后将所有的个数相加即可。

具体实现逻辑如下：

1. 维护最近一个不在区间 $[\textit{minK}, \textit{maxK}]$ 中的元素的下标 $k$，初始值为 $-1$。那么当前元素 $\textit{nums}[i]$ 的左端点一定大于 $k$。
2. 维护最近一个值为 $\textit{minK}$ 的下标 $j_1$，最近一个值为 $\textit{maxK}$ 的下标 $j_2$，初始值均为 $-1$。那么当前元素 $\textit{nums}[i]$ 的左端点一定小于等于 $\min(j_1, j_2)$。
3. 综上可知，以当前元素为右端点的定界子数组的个数为 $\max\bigl(0,\ \min(j_1, j_2) - k\bigr)$。累加所有的个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate the Right Endpoint

> **Thinking**
>
> At $n\le 10^5$, a fixed-bound subarray stays inside $[\textit{minK},\textit{maxK}]$ and contains both extrema. For a right end $i$, the left end must be after the last out-of-range index and at most the earlier of the last $\textit{minK}$ and $\textit{maxK}$.
>
> Keep those three indices $k,j_1,j_2$ and add $\max(0,\min(j_1,j_2)-k)$. Each right end is $O(1)$.

According to the problem description, we know that all elements of a bounded subarray are within the range $[\textit{minK}, \textit{maxK}]$, and the minimum value must be $\textit{minK}$, while the maximum value must be $\textit{maxK}$.

We iterate through the array $\textit{nums}$ and count the number of bounded subarrays with $\textit{nums}[i]$ as the right endpoint. Then, we sum up all the counts.

The specific implementation logic is as follows:

1. Maintain the index $k$ of the most recent element that is not within the range $[\textit{minK}, \textit{maxK}]$, initialized to $-1$. The left endpoint of the current element $\textit{nums}[i]$ must be greater than $k$.
2. Maintain the most recent index $j_1$ where the value is $\textit{minK}$ and the most recent index $j_2$ where the value is $\textit{maxK}$, both initialized to $-1$. The left endpoint of the current element $\textit{nums}[i]$ must be less than or equal to $\min(j_1, j_2)$.
3. Based on the above, the number of bounded subarrays with the current element as the right endpoint is $\max\bigl(0,\ \min(j_1, j_2) - k\bigr)$. Accumulate all these counts to get the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、minK 与 maxK"]) --> A["初始化 ans = 0，最近越界与极值指针 k = j1 = j2 = -1"]
    A --> B["枚举右端点 i 遍历数组元素 x = nums[i]"]
    B --> C{"x 小于 minK 或大于 maxK?"}
    C -->|"是"| D["更新最近越界位置 k = i"]
    C -->|"否"| E["若 x == minK 更新 j1 = i；若 x == maxK 更新 j2 = i"]
    D --> F["累加合法子数组数 ans += max(0, min(j1, j2) - k)"]
    E --> F
    F --> Z(["遍历结束，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2444 Count Subarrays With Fixed Bounds.js](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-fixed-bounds/description/
 */

/**
 * @param {number[]} nums
 * @param {number} minK
 * @param {number} maxK
 * @return {number}
 */
function countSubarrays(nums, minK, maxK) {
    let ans = 0;
    let [j1, j2, k] = [
        -1,
        -1,
        -1
    ];
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] < minK || nums[i] > maxK) k = i;
        if (nums[i] === minK) j1 = i;
        if (nums[i] === maxK) j2 = i;
        ans += Math.max(0, Math.min(j1, j2) - k);
    }
    return ans;
}
```

### Go

> 源码：[2444 Count Subarrays With Fixed Bounds.go](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-fixed-bounds/description/

func countSubarrays(nums []int, minK int, maxK int) int64 {
	ans := 0
	j1, j2, k := -1, -1, -1
	for i, v := range nums {
		if v < minK || v > maxK {
			k = i
		}
		if v == minK {
			j1 = i
		}
		if v == maxK {
			j2 = i
		}
		ans += max(0, min(j1, j2)-k)
	}
	return int64(ans)
}
```

### Rust

> 源码：[2444 Count Subarrays With Fixed Bounds.rs](./2444%20Count%20Subarrays%20With%20Fixed%20Bounds.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-fixed-bounds/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, min_k: i32, max_k: i32) -> i64 {
        let mut ans: i64 = 0;
        let mut j1: i64 = -1;
        let mut j2: i64 = -1;
        let mut k: i64 = -1;
        for (i, &v) in nums.iter().enumerate() {
            let i = i as i64;
            if v < min_k || v > max_k {
                k = i;
            }
            if v == min_k {
                j1 = i;
            }
            if v == max_k {
                j2 = i;
            }
            let m = j1.min(j2);
            if m > k {
                ans += m - k;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2444](https://leetcode.cn/problems/count-subarrays-with-fixed-bounds/description/) · [LeetCode #2444](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/description/)。
