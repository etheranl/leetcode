# [2411. 按位或最大的最小子数组长度 (Smallest Subarrays With Maximum Bitwise OR)](https://leetcode.cn/problems/smallest-subarrays-with-maximum-bitwise-or/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-subarrays-with-maximum-bitwise-or/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/description/) | 源码：[JavaScript](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.js) · [Go](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.go) · [Rust](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，数组中所有数字均为非负整数。对于&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;之间的每一个下标 <code>i</code>&nbsp;，你需要找出&nbsp;<code>nums</code>&nbsp;中一个 <strong>最小</strong> 非空子数组，它的起始位置为&nbsp;<code>i</code>&nbsp;（包含这个位置），同时有&nbsp;<strong>最大</strong>&nbsp;的 <strong>按位或</strong><b>运算值</b>&nbsp;。</p>

<ul>
	<li>换言之，令&nbsp;<code>B<sub>ij</sub></code>&nbsp;表示子数组&nbsp;<code>nums[i...j]</code>&nbsp;的按位或运算的结果，你需要找到一个起始位置为&nbsp;<code>i</code>&nbsp;的最小子数组，这个子数组的按位或运算的结果等于&nbsp;<code>max(B<sub>ik</sub>)</code>&nbsp;，其中&nbsp;<code>i &lt;= k &lt;= n - 1</code>&nbsp;。</li>
</ul>

<p>一个数组的按位或运算值是这个数组里所有数字按位或运算的结果。</p>

<p>请你返回一个大小为 <code>n</code>&nbsp;的整数数组<em>&nbsp;</em><code>answer</code>，其中<em>&nbsp;</em><code>answer[i]</code>是开始位置为&nbsp;<code>i</code>&nbsp;，按位或运算结果最大，且&nbsp;<strong>最短</strong>&nbsp;子数组的长度。</p>

<p><strong>子数组</strong>&nbsp;是数组里一段连续非空元素组成的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,0,2,1,3]
<b>输出：</b>[3,3,2,2,1]
<strong>解释：</strong>
任何位置开始，最大按位或运算的结果都是 3 。
- 下标 0 处，能得到结果 3 的最短子数组是 [1,0,2] 。
- 下标 1 处，能得到结果 3 的最短子数组是 [0,2,1] 。
- 下标 2 处，能得到结果 3 的最短子数组是 [2,1] 。
- 下标 3 处，能得到结果 3 的最短子数组是 [1,3] 。
- 下标 4 处，能得到结果 3 的最短子数组是 [3] 。
所以我们返回 [3,3,2,2,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2]
<b>输出：</b>[2,1]
<strong>解释：
</strong>下标 0 处，能得到最大按位或运算值的最短子数组长度为 2 。
下标 1 处，能得到最大按位或运算值的最短子数组长度为 1 。
所以我们返回 [2,1] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 对每个起点 $i$ 向右扫描求最短使 OR 最大的子数组，最坏 $O(n^2)$， $n \le 10^5$ 不可行。从 $i$ 出发的最大 OR 由「每一位最靠左的 $1$」决定，这些位置只会出现在 $i$ 右侧。
>
> 倒序扫描，用长度 $32$ 的数组记下每位最近一次出现 $1$ 的下标。若当前位已是 $1$ 则更新该下标；否则该位必须延伸到更右侧的记录，子数组长度取这些延伸的最大值。

要找到每个以 $i$ 作为起始位置的最短子数组，满足或运算结果最大，那么必须让这个结果的 $1$ 尽可能多。

我们用一个 $32$ 位大小的数组 $f$ 来记录每一位 $1$ 最早出现的位置。

逆序遍历数组 $\textit{nums}[i]$，对于 $\textit{nums}[i]$ 数字中的第 $j$ 位，如果为 $1$，那么 $f[j]$ 就是 $i$。否则如果 $f[j]$ 不为 $-1$，说明右侧找到了满足第 $j$ 位为 $1$ 的数字，更新长度。

时间复杂度 $O(n \log m)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $m$ 为数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> From each start $i$, scanning right for the shortest maximum-OR subarray is $O(n^2)$ and fails at $n\le 10^5$. The maximum OR from $i$ is fixed by the leftmost $1$ of each bit, all of which lie at or to the right of $i$.
>
> Scan backward and keep, for each of $32$ bits, the latest index where that bit is $1$. If the current value already has the bit, update the index; otherwise the window must reach the recorded index. The length is the farthest such reach.

To find the shortest subarray starting at position $i$ that maximizes the bitwise OR operation, we need to maximize the number of $1$s in the result.

We use an array $f$ of size $32$ to record the earliest position of each bit $1$.

We traverse the array $\textit{nums}[i]$ in reverse order. For the $j$-th bit of $\textit{nums}[i]$, if it is $1$, then $f[j]$ is $i$. Otherwise, if $f[j]$ is not $-1$, it means that a number satisfying the $j$-th bit as $1$ is found on the right, so we update the length.

The time complexity is $O(n \log m)$, where $n$ is the length of the array $\textit{nums}$, and $m$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负数组 nums"]) --> A["初始化长度 32 数组 f = -1 记每位最近 1 下标"]
    A --> B["从下标 n - 1 到 0 逆序遍历元素 nums[i]"]
    B --> C["枚举 0 到 31 二进制位 j，右边界初值设为 i"]
    C --> D{"nums[i] 第 j 位为 1?"}
    D -->|"是"| E["更新最近出现位置 f[j] = i"]
    D -->|"否"| F["若 f[j] ≠ -1，右边界扩展至 max(右边界, f[j])"]
    E --> G["记录起点 i 的最小长度 ans[i] = 右边界 - i + 1"]
    F --> G
    G --> Z(["逆序遍历结束，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2411 Smallest Subarrays With Maximum Bitwise OR.js](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function smallestSubarrays(nums) {
    const n = nums.length;
    const ans = Array(n).fill(1);
    const f = Array(32).fill(-1);
    for(let i = n - 1; i >= 0; i--){
        let t = 1;
        for(let j = 0; j < 32; j++){
            if (nums[i] >> j & 1) {
                f[j] = i;
            } else if (f[j] !== -1) {
                t = Math.max(t, f[j] - i + 1);
            }
        }
        ans[i] = t;
    }
    return ans;
}
```

### Go

> 源码：[2411 Smallest Subarrays With Maximum Bitwise OR.go](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.go)

```go
// @desc see:https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/description/

func smallestSubarrays(nums []int) []int {
	n := len(nums)
	f := make([]int, 32)
	for i := range f {
		f[i] = -1
	}
	ans := make([]int, n)
	for i := n - 1; i >= 0; i-- {
		t := 1
		for j := 0; j < 32; j++ {
			if ((nums[i] >> j) & 1) == 1 {
				f[j] = i
			} else if f[j] != -1 {
				t = max(t, f[j]-i+1)
			}
		}
		ans[i] = t
	}
	return ans
}
```

### Rust

> 源码：[2411 Smallest Subarrays With Maximum Bitwise OR.rs](./2411%20Smallest%20Subarrays%20With%20Maximum%20Bitwise%20OR.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/description/

impl Solution {
    pub fn smallest_subarrays(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut ans = vec![1; n];
        let mut f = vec![-1; 32];

        for i in (0..n).rev() {
            let mut t = 1;
            for j in 0..32 {
                if (nums[i] >> j) & 1 != 0 {
                    f[j] = i as i32;
                } else if f[j] != -1 {
                    t = t.max(f[j] - i as i32 + 1);
                }
            }
            ans[i] = t;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2411](https://leetcode.cn/problems/smallest-subarrays-with-maximum-bitwise-or/description/) · [LeetCode #2411](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/description/)。
