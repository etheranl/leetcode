# [416. 分割等和子集 (Partition Equal Subset Sum)](https://leetcode.cn/problems/partition-equal-subset-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-equal-subset-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-equal-subset-sum/description/) | 源码：[JavaScript](./416%20Partition%20Equal%20Subset%20Sum.js) · [Go](./416%20Partition%20Equal%20Subset%20Sum.go) · [Rust](./416%20Partition%20Equal%20Subset%20Sum.rs)

## 题目描述

<p>给你一个 <strong>只包含正整数 </strong>的 <strong>非空 </strong>数组 <code>nums</code> 。请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,11,5]
<strong>输出：</strong>true
<strong>解释：</strong>数组可以分割成 [1, 5, 5] 和 [11] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,5]
<strong>输出：</strong>false
<strong>解释：</strong>数组不能分割成两个元素和相等的子集。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 200</code></li>
	<li><code>1 <= nums[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 等和划分即能否选出一个子集，其和为总和的一半。总和为奇数则不可能。子集枚举在 $n\le 200$ 时不可行。
>
> 这是容量为 $m=s/2$ 的 $0$-$1$ 背包：令 $f[i][j]$ 表示前 $i$ 个数能否凑出 $j$，转移为选或不选 $x$。 $n$ 与 $m$ 的乘积可接受。
>
> 先判奇偶再填表，空集对应 $f[0][0]=\textit{true}$，保证转移有起点。

我们先计算出数组的总和 $s$，如果总和是奇数，那么一定不能分割成两个和相等的子集，直接返回 $\textit{false}$。如果总和是偶数，我们记目标子集的和为 $m = \frac{s}{2}$，那么问题就转化成了：是否存在一个子集，使得其元素的和为 $m$。

我们定义 $f[i][j]$ 表示前 $i$ 个数中选取若干个数，使得其元素的和恰好为 $j$。初始时 $f[0][0] = \textit{true}$，其余 $f[i][j] = \textit{false}$。答案为 $f[n][m]$。

考虑 $f[i][j]$，如果我们选取了第 $i$ 个数 $x$，那么 $f[i][j] = f[i - 1][j - x]$；如果我们没有选取第 $i$ 个数 $x$，那么 $f[i][j] = f[i - 1][j]$。因此状态转移方程为：

$$
f[i][j] = f[i - 1][j] \text{ or } f[i - 1][j - x] \text{ if } j \geq x
$$

最终答案为 $f[n][m]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为数组的总和的一半和数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Equal partition means a subset sums to half the total. An odd total is impossible. Subset enumeration is too large for $n\le 200$.
>
> This is $0$-$1$ knapsack with capacity $m=s/2$: $f[i][j]$ is whether the first $i$ numbers can make $j$, taking or skipping $x$. The $n\times m$ table fits the limits.
>
> Reject an odd sum first. The empty subset gives $f[0][0]=\textit{true}$, which seeds the recurrence.

First, we calculate the total sum $s$ of the array. If the total sum is odd, it cannot be divided into two subsets with equal sums, so we directly return `false`. If the total sum is even, we set the target subset sum to $m = \frac{s}{2}$. The problem is then transformed into: does there exist a subset whose element sum is $m$?

We define $f[i][j]$ to represent whether it is possible to select several numbers from the first $i$ numbers so that their sum is exactly $j$. Initially, $f[0][0] = \textit{true}$ and the rest $f[i][j] = \textit{false}$. The answer is $f[n][m]$.

Considering $f[i][j]$, if we select the $i$-th number $x$, then $f[i][j] = f[i - 1][j - x]$. If we do not select the $i$-th number $x$, then $f[i][j] = f[i - 1][j]$. Therefore, the state transition equation is:

$$
f[i][j] = f[i - 1][j] \text{ or } f[i - 1][j - x] \text{ if } j \geq x
$$

The final answer is $f[n][m]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are half of the total sum of the array and the length of the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["计算总和 total，若为奇数则直接返回 false"]
    A --> B["令背包容量 half = total / 2，初始化 dp[0] = true"]
    B --> C["外层遍历数组元素 num"]
    C --> D["内层倒序遍历容量 s 从 half 至 num"]
    D --> E["状态转移 dp[s] = dp[s] 或 dp[s - num]"]
    E --> D
    C --> Z(["返回 dp[half] 是否可达"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[416 Partition Equal Subset Sum.js](./416%20Partition%20Equal%20Subset%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-equal-subset-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  const half = total / 2, dp = new Array(half + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let s = half; s >= num; s--) if (dp[s - num]) dp[s] = true;
    if (dp[half]) return true;
  }
  return dp[half];
};
```

### Go

> 源码：[416 Partition Equal Subset Sum.go](./416%20Partition%20Equal%20Subset%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/partition-equal-subset-sum/description/

func canPartition(nums []int) bool {
	s := 0
	for _, x := range nums {
		s += x
	}
	if s%2 == 1 {
		return false
	}
	n, m := len(nums), s>>1
	f := make([][]bool, n+1)
	for i := range f {
		f[i] = make([]bool, m+1)
	}
	f[0][0] = true
	for i := 1; i <= n; i++ {
		x := nums[i-1]
		for j := 0; j <= m; j++ {
			f[i][j] = f[i-1][j] || (j >= x && f[i-1][j-x])
		}
	}
	return f[n][m]
}
```

### Rust

> 源码：[416 Partition Equal Subset Sum.rs](./416%20Partition%20Equal%20Subset%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-equal-subset-sum/description/

impl Solution {
    pub fn can_partition(nums: Vec<i32>) -> bool {
        let s: i32 = nums.iter().sum();
        if s % 2 != 0 {
            return false;
        }
        let m = (s / 2) as usize;
        let n = nums.len();
        let mut f = vec![vec![false; m + 1]; n + 1];
        f[0][0] = true;

        for i in 1..=n {
            let x = nums[i - 1] as usize;
            for j in 0..=m {
                f[i][j] = f[i - 1][j] || (j >= x && f[i - 1][j - x]);
            }
        }

        f[n][m]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #416](https://leetcode.cn/problems/partition-equal-subset-sum/description/) · [LeetCode #416](https://leetcode.com/problems/partition-equal-subset-sum/description/)。
