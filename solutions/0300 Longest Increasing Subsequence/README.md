# [300. 最长递增子序列 (Longest Increasing Subsequence)](https://leetcode.cn/problems/longest-increasing-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-increasing-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-increasing-subsequence/description/) | 源码：[JavaScript](./300%20Longest%20Increasing%20Subsequence.js) · [Go](./300%20Longest%20Increasing%20Subsequence.go) · [Rust](./300%20Longest%20Increasing%20Subsequence.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，找到其中最长严格递增子序列的长度。</p>

<p><strong>子序列&nbsp;</strong>是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，<code>[3,6,2,7]</code> 是数组 <code>[0,3,1,6,2,2,7]</code> 的<span data-keyword="subsequence-array">子序列</span>。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,9,2,5,3,7,101,18]
<strong>输出：</strong>4
<strong>解释：</strong>最长递增子序列是 [2,3,7,101]，因此长度为 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,0,3,2,3]
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,7,7,7,7,7,7]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2500</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b></p>

<ul>
	<li>你能将算法的时间复杂度降低到&nbsp;<code>O(n log(n))</code> 吗?</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子序列须保持相对顺序且严格递增。若枚举全部子序列，长度为 $n$ 时状态过多； $n \le 2500$，故可接受按结尾位置转移。
>
> 以 $\textit{nums}[i]$ 结尾的最长递增子序列，只依赖于左侧更小的元素。为此定义 $f[i]$ 为该长度，枚举 $j < i$ 且 $\textit{nums}[j] < \textit{nums}[i]$，取 $f[j]+1$ 的最大值。每个位置独立成段时长度为 $1$，最终答案为 $\max f$。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的最长递增子序列的长度，初始时 $f[i] = 1$，答案为 $f[i]$ 的最大值。

对于 $f[i]$，我们需要枚举 $0 \le j \lt i$，如果 $\textit{nums}[j] \lt \textit{nums}[i]$，则 $f[i] = \max(f[i], f[j] + 1)$。

最后的答案即为 $f[i]$ 的最大值。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subsequence must keep relative order and increase strictly. Enumerating all subsequences explodes with $n$; $n \le 2500$ still allows an $O(n^2)$ transfer by ending index.
>
> The LIS ending at $\textit{nums}[i]$ depends only on smaller values to its left. Define $f[i]$ as that length, and for each $j < i$ with $\textit{nums}[j] < \textit{nums}[i]$ take $\max(f[j]+1)$. A singleton has length $1$, and the answer is $\max f$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化递增末尾数组 tails = []"]
    A --> B["遍历每个元素 num"]
    B --> C["二分查找 tails 中首个 ≥ num 的位置 lo"]
    C --> D["更新 tails[lo] = num (若越界则追加到末尾)"]
    D --> E{"还有剩余元素?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 tails.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[300 Longest Increasing Subsequence.js](./300%20Longest%20Increasing%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-increasing-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function (nums) {
  const tails = [];
  for (const num of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < num) lo = mid + 1; else hi = mid;
    }
    tails[lo] = num;
  }
  return tails.length;
};
```

### Go

> 源码：[300 Longest Increasing Subsequence.go](./300%20Longest%20Increasing%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-increasing-subsequence/description/

func lengthOfLIS(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = 1
	}
	ans := 1
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] {
				f[i] = max(f[i], f[j]+1)
				ans = max(ans, f[i])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[300 Longest Increasing Subsequence.rs](./300%20Longest%20Increasing%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-increasing-subsequence/description/

impl Solution {
    pub fn length_of_lis(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut f = vec![1; n];
        for i in 1..n {
            for j in 0..i {
                if nums[j] < nums[i] {
                    f[i] = f[i].max(f[j] + 1);
                }
            }
        }
        *f.iter().max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #300](https://leetcode.cn/problems/longest-increasing-subsequence/description/) · [LeetCode #300](https://leetcode.com/problems/longest-increasing-subsequence/description/)。
