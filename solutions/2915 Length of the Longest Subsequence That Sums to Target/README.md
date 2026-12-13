# [2915. 和为目标值的最长子序列的长度 (Length of the Longest Subsequence That Sums to Target)](https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/description/) | 源码：[JavaScript](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.js) · [Go](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.go) · [Rust](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>target</code>&nbsp;。</p>

<p>返回和为 <code>target</code>&nbsp;的 <code>nums</code>&nbsp;子序列中，子序列&nbsp;<strong>长度的最大值&nbsp;</strong>。如果不存在和为 <code>target</code>&nbsp;的子序列，返回 <code>-1</code>&nbsp;。</p>

<p><strong>子序列</strong> 指的是从原数组中删除一些或者不删除任何元素后，剩余元素保持原来的顺序构成的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5], target = 9
<b>输出：</b>3
<b>解释：</b>总共有 3 个子序列的和为 9 ：[4,5] ，[1,3,5] 和 [2,3,4] 。最长的子序列是 [1,3,5] 和 [2,3,4] 。所以答案为 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [4,1,3,2,1,5], target = 7
<b>输出：</b>4
<strong>解释：</strong>总共有 5 个子序列的和为 7 ：[4,3] ，[4,1,2] ，[4,2,1] ，[1,1,5] 和 [1,3,2,1] 。最长子序列为 [1,3,2,1] 。所以答案为 4 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,5,4,5], target = 3
<b>输出：</b>-1
<b>解释：</b>无法得到和为 3 的子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= target &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 求元素和恰为 $\textit{target}$ 的最长子序列，每个数至多用一次，属于 0-1 背包。 $n,\textit{target} \le 1000$，二维 $f[i][j]$ 记录前 $i$ 个数凑出 $j$ 的最大长度，不可行状态置为 $-\infty$。
>
> 转移在「不选 / 选 $x$」之间取最大。最终若 $f[n][\textit{target}]$ 非正则无解。

我们定义 $f[i][j]$ 表示前 $i$ 个数中选取若干个数，使得这若干个数的和恰好为 $j$ 的最长子序列的长度。初始时 $f[0][0]=0$，其余位置均为 $-\infty$。

对于 $f[i][j]$，我们考虑第 $i$ 个数 $x$，如果不选取 $x$，那么 $f[i][j]=f[i-1][j]$；如果选取 $x$，那么 $f[i][j]=f[i-1][j-x]+1$，其中 $j\ge x$。因此我们有状态转移方程：

$$
f[i][j]=\max\{f[i-1][j],f[i-1][j-x]+1\}
$$

最终答案为 $f[n][\textit{target}]$，如果 $f[n][\textit{target}]\le0$，则不存在和为 $\textit{target}$ 的子序列，返回 $-1$。

时间复杂度 $O(n \textit{target})$，空间复杂度 $O(n \textit{target})$。其中 $n$ 为数组长度，而 $\textit{target}$ 为目标值。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The longest subsequence whose sum is exactly $\textit{target}$ is a 0-1 knapsack ($n,\textit{target} \le 1000$). Let $f[i][j]$ be the best length using the first $i$ numbers to make $j$, with unreachable states at $-\infty$.
>
> The recurrence takes the better of skipping $x$ and taking it. If $f[n][\textit{target}]$ is non-positive, no solution exists.

We define $f[i][j]$ as the length of the longest subsequence that selects several numbers from the first $i$ numbers and the sum of these numbers is exactly $j$. Initially, $f[0][0]=0$, and all other positions are $-\infty$.

For $f[i][j]$, we consider the $i$th number $x$. If we do not select $x$, then $f[i][j]=f[i-1][j]$. If we select $x$, then $f[i][j]=f[i-1][j-x]+1$, where $j\ge x$. Therefore, we have the state transition equation:

$$
f[i][j]=\max\{f[i-1][j],f[i-1][j-x]+1\}
$$

The final answer is $f[n][\textit{target}]$. If $f[n][\textit{target}]\le0$, there is no subsequence with a sum of $\textit{target}$, return $-1$.

The time complexity is $O(n \textit{target})$, and the space complexity is $O(n \textit{target})$, where $n$ is the length of the array, and $\textit{target}$ is the target value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标和 target"]) --> A["初始化二维 DP f 为负无穷且 f[0][0]=0"]
    A --> B["遍历元素 x = nums[i-1]"]
    B --> C["枚举目标和 j 从 0 到 target"]
    C --> D["选或不选转移 f[i][j] = max(f[i-1][j], f[i-1][j-x]+1)"]
    D --> E{"DP 转移完成?"}
    E -->|"否"| B
    E -->|"是"| Z(["若 f[n][target] ≤ 0 返 -1 否则返长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2915 Length of the Longest Subsequence That Sums to Target.js](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function lengthOfLongestSubsequence(nums, target) {
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(target + 1).fill(-Infinity));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        const x = nums[i - 1];
        for(let j = 0; j <= target; ++j){
            f[i][j] = f[i - 1][j];
            if (j >= x) {
                f[i][j] = Math.max(f[i][j], f[i - 1][j - x] + 1);
            }
        }
    }
    return f[n][target] <= 0 ? -1 : f[n][target];
}
```

### Go

> 源码：[2915 Length of the Longest Subsequence That Sums to Target.go](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/description/

func lengthOfLongestSubsequence(nums []int, target int) int {
	n := len(nums)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, target+1)
		for j := range f[i] {
			f[i][j] = -(1 << 30)
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		x := nums[i-1]
		for j := 0; j <= target; j++ {
			f[i][j] = f[i-1][j]
			if j >= x {
				f[i][j] = max(f[i][j], f[i-1][j-x]+1)
			}
		}
	}
	if f[n][target] <= 0 {
		return -1
	}
	return f[n][target]
}
```

### Rust

> 源码：[2915 Length of the Longest Subsequence That Sums to Target.rs](./2915%20Length%20of%20the%20Longest%20Subsequence%20That%20Sums%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/description/

impl Solution {
    pub fn length_of_longest_subsequence(nums: Vec<i32>, target: i32) -> i32 {
        let target = target.cast_unsigned() as usize;

        let mut nums = nums
            .into_iter()
            .map(|x| x as u16)
            .filter(|&x| x <= (target as u16))
            .collect::<Box<_>>();

        nums.sort_unstable();

        let cache = &mut [i16::MIN; 1001][..=target];

        cache[0] = 0;

        let mut sum = 0;

        nums.iter().for_each(|&num| {
            let num = num as usize;

            (0..=sum.min(target - num)).rev().for_each(|i| {
                let cache_i = cache[i];
                let target = &mut cache[i + num];

                *target = (*target).max(cache_i + 1);
            });

            sum += num;
        });

        i32::from(i16::max(*cache.last().unwrap(), -1))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2915](https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/description/) · [LeetCode #2915](https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/description/)。
