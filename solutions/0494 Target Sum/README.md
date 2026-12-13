# [494. 目标和 (Target Sum)](https://leetcode.cn/problems/target-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`回溯`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/target-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/target-sum/description/) | 源码：[JavaScript](./494%20Target%20Sum.js) · [Go](./494%20Target%20Sum.go) · [Rust](./494%20Target%20Sum.rs)

## 题目描述

<p>给你一个非负整数数组 <code>nums</code> 和一个整数 <code>target</code> 。</p>

<p>向数组中的每个整数前添加&nbsp;<code>'+'</code> 或 <code>'-'</code> ，然后串联起所有整数，可以构造一个 <strong>表达式</strong> ：</p>

<ul>
	<li>例如，<code>nums = [2, 1]</code> ，可以在 <code>2</code> 之前添加 <code>'+'</code> ，在 <code>1</code> 之前添加 <code>'-'</code> ，然后串联起来得到表达式 <code>"+2-1"</code> 。</li>
</ul>

<p>返回可以通过上述方法构造的、运算结果等于 <code>target</code> 的不同 <strong>表达式</strong> 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1,1], target = 3
<strong>输出：</strong>5
<strong>解释：</strong>一共有 5 种方法让最终目标和为 3 。
-1 + 1 + 1 + 1 + 1 = 3
+1 - 1 + 1 + 1 + 1 = 3
+1 + 1 - 1 + 1 + 1 = 3
+1 + 1 + 1 - 1 + 1 = 3
+1 + 1 + 1 + 1 - 1 = 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], target = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 20</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= sum(nums[i]) &lt;= 1000</code></li>
	<li><code>-1000 &lt;= target &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 给每个数加正号或负号使结果为 $\textit{target}$。 $2^n$ 枚举在 $n\le 20$ 时勉强，但可以化成子集和。
>
> 记负号部分之和为 $x$，则 $(s-x)-x=\textit{target}$，即 $x=(s-\textit{target})/2$。 $s<\textit{target}$ 或差为奇数则无解。 $f[i][j]$ 为前 $i$ 个数凑出 $j$ 的方案数。
>
> 空集对应 $f[0][0]=1$。选或不选 $x$ 的转移与 $0$-$1$ 背包计数相同。

我们记数组 $\textit{nums}$ 所有元素的和为 $s$，添加负号的元素之和为 $x$，则添加正号的元素之和为 $s - x$，则有：

$$
(s - x) - x = \textit{target} \Rightarrow x = \frac{s - \textit{target}}{2}
$$

由于 $x \geq 0$，且 $x$ 为整数，所以 $s \geq \textit{target}$ 且 $s - \textit{target}$ 为偶数。如果不满足这两个条件，则直接返回 $0$。

接下来，我们可以将问题转化为：在数组 $\textit{nums}$ 中选取若干元素，使得这些元素之和等于 $\frac{s - \textit{target}}{2}$，问有多少种选取方法。

我们可以使用动态规划来解决这个问题。定义 $f[i][j]$ 表示在数组 $\textit{nums}$ 的前 $i$ 个元素中选取若干元素，使得这些元素之和等于 $j$ 的选取方案数。

对于 $\textit{nums}[i - 1]$，我们有两种选择：选取或不选取。如果我们不选取 $\textit{nums}[i - 1]$，则 $f[i][j] = f[i - 1][j]$；如果我们选取 $\textit{nums}[i - 1]$，则 $f[i][j] = f[i - 1][j - \textit{nums}[i - 1]]$。因此，状态转移方程为：

$$
f[i][j] = f[i - 1][j] + f[i - 1][j - \textit{nums}[i - 1]]
$$

其中，选取的前提是 $j \geq \textit{nums}[i - 1]$。

最终答案即为 $f[m][n]$。其中 $m$ 为数组 $\textit{nums}$ 的长度，而 $n = \frac{s - \textit{target}}{2}$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Assign $+$ or $-$ so the expression equals $\textit{target}$. $2^n$ is tight for $n\le 20$; the problem is a subset sum.
>
> If the negative part sums to $x$, then $(s-x)-x=\textit{target}$, so $x=(s-\textit{target})/2$. Impossible when $s<\textit{target}$ or the difference is odd. $f[i][j]$ is the number of ways for the first $i$ numbers to sum to $j$.
>
> The empty subset gives $f[0][0]=1$. Take-or-skip is the usual $0$-$1$ knapsack count.

Let's denote the sum of all elements in the array $\textit{nums}$ as $s$, and the sum of elements to which we assign a negative sign as $x$. Therefore, the sum of elements with a positive sign is $s - x$. We have:

$$
(s - x) - x = \textit{target} \Rightarrow x = \frac{s - \textit{target}}{2}
$$

Since $x \geq 0$ and $x$ must be an integer, it follows that $s \geq \textit{target}$ and $s - \textit{target}$ must be even. If these two conditions are not met, we directly return $0$.

Next, we can transform the problem into: selecting several elements from the array $\textit{nums}$ such that the sum of these elements equals $\frac{s - \textit{target}}{2}$. We are asked how many ways there are to make such a selection.

We can use dynamic programming to solve this problem. Define $f[i][j]$ as the number of ways to select several elements from the first $i$ elements of the array $\textit{nums}$ such that the sum of these elements equals $j$.

For $\textit{nums}[i - 1]$, we have two choices: to select or not to select. If we do not select $\textit{nums}[i - 1]$, then $f[i][j] = f[i - 1][j]$; if we do select $\textit{nums}[i - 1]$, then $f[i][j] = f[i - 1][j - \textit{nums}[i - 1]]$. Therefore, the state transition equation is:

$$
f[i][j] = f[i - 1][j] + f[i - 1][j - \textit{nums}[i - 1]]
$$

This selection is based on the premise that $j \geq \textit{nums}[i - 1]$.

The final answer is $f[m][n]$, where $m$ is the length of the array $\textit{nums}$, and $n = \frac{s - \textit{target}}{2}$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["计算数组总和 total"]
    A --> B{"|target| 大于 total 或 total+target 为奇数?"}
    B -->|"是"| Z(["返回 0"])
    B -->|"否"| C["设背包容量 goal = (total + target) / 2, 初始化 dp[0] = 1"]
    C --> D["遍历每个元素 num, 倒序枚举 s = goal 到 num"]
    D --> E["状态转移 dp[s] += dp[s - num]"]
    E --> F(["返回 dp[goal]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[494 Target Sum.js](./494%20Target%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/target-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (Math.abs(target) > total || (total + target) % 2) return 0;
  const goal = (total + target) / 2, dp = new Array(goal + 1).fill(0);
  dp[0] = 1;
  for (const num of nums) for (let s = goal; s >= num; s--) dp[s] += dp[s - num];
  return dp[goal];
};
```

### Go

> 源码：[494 Target Sum.go](./494%20Target%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/target-sum/description/

func findTargetSumWays(nums []int, target int) int {
	s := 0
	for _, x := range nums {
		s += x
	}
	if s < target || (s-target)%2 != 0 {
		return 0
	}
	m, n := len(nums), (s-target)/2
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	f[0][0] = 1
	for i := 1; i <= m; i++ {
		for j := 0; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if j >= nums[i-1] {
				f[i][j] += f[i-1][j-nums[i-1]]
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[494 Target Sum.rs](./494%20Target%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/target-sum/description/

impl Solution {
    pub fn find_target_sum_ways(nums: Vec<i32>, target: i32) -> i32 {
        let s: i32 = nums.iter().sum();
        if s < target || (s - target) % 2 != 0 {
            return 0;
        }
        let m = nums.len();
        let n = ((s - target) / 2) as usize;
        let mut f = vec![vec![0; n + 1]; m + 1];
        f[0][0] = 1;
        for i in 1..=m {
            for j in 0..=n {
                f[i][j] = f[i - 1][j];
                if j as i32 >= nums[i - 1] {
                    f[i][j] += f[i - 1][j - nums[i - 1] as usize];
                }
            }
        }
        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #494](https://leetcode.cn/problems/target-sum/description/) · [LeetCode #494](https://leetcode.com/problems/target-sum/description/)。
