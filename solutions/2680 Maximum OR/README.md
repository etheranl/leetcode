# [2680. 最大或值 (Maximum OR)](https://leetcode.cn/problems/maximum-or/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-or/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-or/description/) | 源码：[JavaScript](./2680%20Maximum%20OR.js) · [Go](./2680%20Maximum%20OR.go) · [Rust](./2680%20Maximum%20OR.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code> 。每一次操作中，你可以选择一个数并将它乘&nbsp;<code>2</code>&nbsp;。</p>

<p>你最多可以进行 <code>k</code>&nbsp;次操作，请你返回<em>&nbsp;</em><code>nums[0] | nums[1] | ... | nums[n - 1]</code>&nbsp;的最大值。</p>

<p><code>a | b</code>&nbsp;表示两个整数 <code>a</code>&nbsp;和 <code>b</code>&nbsp;的 <strong>按位或</strong>&nbsp;运算。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [12,9], k = 1
<b>输出：</b>30
<b>解释：</b>如果我们对下标为 1 的元素进行操作，新的数组为 [12,18] 。此时得到最优答案为 12 和 18 的按位或运算的结果，也就是 30 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [8,1,2], k = 2
<b>输出：</b>35
<b>解释：</b>如果我们对下标 0 处的元素进行操作，得到新数组 [32,1,2] 。此时得到最优答案为 32|1|2 = 35 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 预处理

> **思考**
>
> 可把某数左移至多 $k$ 次，使全体按位或最大。移位分散到多个数会把高位拆开，不如把 $k$ 次全给同一个数。
>
> 枚举被放大的 $\textit{nums}[i]$ 时，其余部分是其前缀或与后缀或，预处理 $\textit{suf}$ 后一次扫描即可。

我们注意到，为了使得答案最大，我们应该将 $k$ 次乘 $2$ 作用于同一个数。

我们先预处理出数组 $\textit{nums}$ 的后缀或值数组 $\textit{suf}$，其中 $\textit{suf}[i]$ 表示 $\textit{nums}[i], \textit{nums}[i + 1], \cdots, \textit{nums}[n - 1]$ 的按位或值。

接下来，我们从左到右遍历数组 $\textit{nums}$，同时维护当前的前缀或值 $\textit{pre}$。对于当前遍历到的位置 $i$，我们将 $\textit{nums}[i]$ 乘 $2$ 的 $k$ 次方，即 $\textit{nums}[i] \times 2^k$，与 $\textit{pre}$ 进行按位或运算，得到的结果再与 $\textit{suf}[i + 1]$ 进行按位或运算，即可得到以 $\textit{nums}[i]$ 为最后一个数的最大或值。枚举所有的 $i$，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Preprocessing

> **Thinking**
>
> We may left-shift numbers a total of $k$ times to maximize the bitwise OR. Spreading shifts splits high bits; giving all $k$ shifts to one value is optimal.
>
> When $\textit{nums}[i]$ is the boosted value, the rest is its prefix OR and suffix OR. A precomputed $\textit{suf}$ lets one scan try every index.

We notice that in order to maximize the answer, we should apply $k$ times of bitwise OR to the same number.

First, we preprocess the suffix OR value array $\textit{suf}$ of the array $\textit{nums}$, where $\textit{suf}[i]$ represents the bitwise OR value of $\textit{nums}[i], \textit{nums}[i + 1], \cdots, \textit{nums}[n - 1]$.

Next, we traverse the array $\textit{nums}$ from left to right, and maintain the current prefix OR value $\textit{pre}$. For the current position $i$, we perform $k$ times of bitwise left shift on $\textit{nums}[i]$, i.e., $\textit{nums}[i] \times 2^k$, and perform bitwise OR operation with $\textit{pre}$ to obtain the intermediate result. Then, we perform bitwise OR operation with $\textit{suf}[i + 1]$ to obtain the maximum OR value with $\textit{nums}[i]$ as the last number. By enumerating all possible positions $i$, we can obtain the final answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与操作次数 k"]) --> A["倒序预处理后缀按位或数组 suf"]
    A --> B["初始化 ans = 0 与前缀或 pre = 0"]
    B --> C["枚举被放大元素 nums[i]"]
    C --> D["计算 pre | (nums[i] 左移 k 位) | suf[i+1] 更新 ans"]
    D --> E["更新 pre = pre | nums[i]"]
    E --> Z(["遍历结束返回最大或值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2680 Maximum OR.js](./2680%20Maximum%20OR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-or/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumOr(nums, k) {
    const n = nums.length;
    const suf = Array(n + 1).fill(0n);
    for(let i = n - 1; i >= 0; i--){
        suf[i] = suf[i + 1] | BigInt(nums[i]);
    }
    let [ans, pre] = [
        0,
        0n
    ];
    for(let i = 0; i < n; i++){
        ans = Math.max(Number(ans), Number(pre | BigInt(nums[i]) << BigInt(k) | suf[i + 1]));
        pre |= BigInt(nums[i]);
    }
    return ans;
}
```

### Go

> 源码：[2680 Maximum OR.go](./2680%20Maximum%20OR.go)

```go
// @desc see:https://leetcode.com/problems/maximum-or/description/

func maximumOr(nums []int, k int) int64 {
	n := len(nums)
	suf := make([]int, n+1)
	for i := n - 1; i >= 0; i-- {
		suf[i] = suf[i+1] | nums[i]
	}
	ans, pre := 0, 0
	for i, x := range nums {
		ans = max(ans, pre|(nums[i]<<k)|suf[i+1])
		pre |= x
	}
	return int64(ans)
}
```

### Rust

> 源码：[2680 Maximum OR.rs](./2680%20Maximum%20OR.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-or/description/

impl Solution {
    pub fn maximum_or(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mut suf = vec![0; n + 1];

        for i in (0..n).rev() {
            suf[i] = suf[i + 1] | (nums[i] as i64);
        }

        let mut ans = 0i64;
        let mut pre = 0i64;
        let k64 = k as i64;
        for i in 0..n {
            ans = ans.max(pre | ((nums[i] as i64) << k64) | suf[i + 1]);
            pre |= nums[i] as i64;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2680](https://leetcode.cn/problems/maximum-or/description/) · [LeetCode #2680](https://leetcode.com/problems/maximum-or/description/)。
