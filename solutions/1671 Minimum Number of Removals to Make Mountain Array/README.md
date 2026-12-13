# [1671. 得到山形数组的最少删除次数 (Minimum Number of Removals to Make Mountain Array)](https://leetcode.cn/problems/minimum-number-of-removals-to-make-mountain-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-removals-to-make-mountain-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/description/) | 源码：[JavaScript](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.js) · [Go](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.go) · [Rust](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.rs)

## 题目描述

<p>我们定义&nbsp;<code>arr</code>&nbsp;是 <b>山形数组</b>&nbsp;当且仅当它满足：</p>

<ul>
	<li><code>arr.length &gt;= 3</code></li>
	<li>存在某个下标&nbsp;<code>i</code>&nbsp;（<strong>从 0 开始</strong>）&nbsp;满足&nbsp;<code>0 &lt; i &lt; arr.length - 1</code>&nbsp;且：
	<ul>
		<li><code>arr[0] &lt; arr[1] &lt; ... &lt; arr[i - 1] &lt; arr[i]</code></li>
		<li><code>arr[i] &gt; arr[i + 1] &gt; ... &gt; arr[arr.length - 1]</code></li>
	</ul>
	</li>
</ul>

<p>给你整数数组&nbsp;<code>nums</code>​ ，请你返回将 <code>nums</code>&nbsp;变成 <strong>山形状数组</strong>&nbsp;的​ <strong>最少</strong>&nbsp;删除次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,3,1]
<b>输出：</b>0
<b>解释：</b>数组本身就是山形数组，所以我们不需要删除任何元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,1,5,6,2,3,1]
<b>输出：</b>3
<b>解释：</b>一种方法是将下标为 0，1 和 5 的元素删除，剩余元素为 [1,5,6,3,1] ，是山形数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>题目保证&nbsp;<code>nums</code> 删除一些元素后一定能得到山形数组。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 山形数组在峰两侧严格升降。删最少元素等于留下最长山形子序列。 $n \le 1000$，可对每个峰算左侧 LIS 与右侧 LDS。
>
> $\textit{left}[i]$、 $\textit{right}[i]$ 分别为以 $i$ 结尾的最长上升、以 $i$ 开头的最长下降；峰须满足两者都大于 $1$。
>
> 最少删除为 $n-\max(\textit{left}[i]+\textit{right}[i]-1)$。

本题可以转化为求最长上升子序列和最长下降子序列。

我们定义 $\textit{left}[i]$ 表示以 $\textit{nums}[i]$ 结尾的最长上升子序列的长度，定义 $\textit{right}[i]$ 表示以 $\textit{nums}[i]$ 开头的最长下降子序列的长度。

那么最终答案就是 $n - \max(\textit{left}[i] + \textit{right}[i] - 1)$，其中 $1 \leq i \leq n$，并且 $\textit{left}[i] \gt 1$ 且 $\textit{right}[i] \gt 1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A mountain rises then falls around a peak. Fewest deletions means the longest mountain subsequence. $n \le 1000$, so for each peak compute a LIS on the left and an LDS on the right.
>
> $\textit{left}[i]$ and $\textit{right}[i]$ are those lengths; a peak needs both greater than $1$.
>
> The answer is $n-\max(\textit{left}[i]+\textit{right}[i]-1)$.

This problem can be transformed into finding the longest increasing subsequence and the longest decreasing subsequence.

We define $\textit{left}[i]$ as the length of the longest increasing subsequence ending with $\textit{nums}[i]$, and define $\textit{right}[i]$ as the length of the longest decreasing subsequence starting with $\textit{nums}[i]$.

Then the final answer is $n - \max(\textit{left}[i] + \textit{right}[i] - 1)$, where $1 \leq i \leq n$, and $\textit{left}[i] \gt 1$ and $\textit{right}[i] \gt 1$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从左向右 DP 求以 i 结尾的 LIS 长度 left[i]"]
    A --> B["从右向左 DP 求以 i 开头的 LDS 长度 right[i]"]
    B --> C["枚举山峰 i 检查 left[i] 大于 1 且 right[i] 大于 1"]
    C --> D["更新最大山峰长度 mx = max(mx, left[i]+right[i]-1)"]
    D --> E{"所有山峰枚举完成?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最少删除次数 n - mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1671 Minimum Number of Removals to Make Mountain Array.js](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumMountainRemovals(nums) {
    const n = nums.length;
    const left = Array(n).fill(1);
    const right = Array(n).fill(1);
    for(let i = 1; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (nums[i] > nums[j]) {
                left[i] = Math.max(left[i], left[j] + 1);
            }
        }
    }
    for(let i = n - 2; i >= 0; --i){
        for(let j = i + 1; j < n; ++j){
            if (nums[i] > nums[j]) {
                right[i] = Math.max(right[i], right[j] + 1);
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (left[i] > 1 && right[i] > 1) {
            ans = Math.max(ans, left[i] + right[i] - 1);
        }
    }
    return n - ans;
}
```

### Go

> 源码：[1671 Minimum Number of Removals to Make Mountain Array.go](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/description/

func minimumMountainRemovals(nums []int) int {
	n := len(nums)
	left, right := make([]int, n), make([]int, n)
	for i := range left {
		left[i], right[i] = 1, 1
	}
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[i] > nums[j] {
				left[i] = max(left[i], left[j]+1)
			}
		}
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			if nums[i] > nums[j] {
				right[i] = max(right[i], right[j]+1)
			}
		}
	}
	ans := 0
	for i := range left {
		if left[i] > 1 && right[i] > 1 {
			ans = max(ans, left[i]+right[i]-1)
		}
	}
	return n - ans
}
```

### Rust

> 源码：[1671 Minimum Number of Removals to Make Mountain Array.rs](./1671%20Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/description/

impl Solution {
    pub fn minimum_mountain_removals(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut left = vec![1; n];
        let mut right = vec![1; n];
        for i in 1..n {
            for j in 0..i {
                if nums[i] > nums[j] {
                    left[i] = left[i].max(left[j] + 1);
                }
            }
        }
        for i in (0..n - 1).rev() {
            for j in i + 1..n {
                if nums[i] > nums[j] {
                    right[i] = right[i].max(right[j] + 1);
                }
            }
        }

        let mut ans = 0;
        for i in 0..n {
            if left[i] > 1 && right[i] > 1 {
                ans = ans.max(left[i] + right[i] - 1);
            }
        }

        (n as i32) - ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1671](https://leetcode.cn/problems/minimum-number-of-removals-to-make-mountain-array/description/) · [LeetCode #1671](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/description/)。
