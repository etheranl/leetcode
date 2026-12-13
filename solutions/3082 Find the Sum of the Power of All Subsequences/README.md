# [3082. 求出所有子序列的能量和 (Find the Sum of the Power of All Subsequences)](https://leetcode.cn/problems/find-the-sum-of-the-power-of-all-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-sum-of-the-power-of-all-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/) | 源码：[JavaScript](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.js) · [Go](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.go) · [Rust](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一个整数数组的 <strong>能量</strong>&nbsp;定义为和 <strong>等于</strong>&nbsp;<code>k</code>&nbsp;的子序列的数目。</p>

<p>请你返回 <code>nums</code>&nbsp;中所有子序列的 <strong>能量和</strong>&nbsp;。</p>

<p>由于答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> nums = [1,2,3], k = 3 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 6 </span></p>

<p><strong>解释：</strong></p>

<p>总共有&nbsp;<code>5</code>&nbsp;个能量不为 0 的子序列：</p>

<ul>
	<li>子序列&nbsp;<code>[<u><em><strong>1</strong></em></u>,<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>]</code> 有&nbsp;<code>2</code>&nbsp;个和为&nbsp;<code>3</code>&nbsp;的子序列：<code>[1,2,<u><strong><em>3</em></strong></u>]</code> 和 <code>[<u><strong><em>1</em></strong></u>,<u><strong><em>2</em></strong></u>,3]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[<u><em><strong>1</strong></em></u>,2,<u><em><strong>3</strong></em></u>]</code>&nbsp;有 <code>1</code>&nbsp;个和为&nbsp;<code>3</code>&nbsp;的子序列：<code>[1,2,<u><strong><em>3</em></strong></u>]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[1,<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>]</code> 有&nbsp;<code>1</code>&nbsp;个和为&nbsp;<code>3</code>&nbsp;的子序列：<code>[1,2,<u><strong><em>3</em></strong></u>]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[<u><em><strong>1</strong></em></u>,<u><em><strong>2</strong></em></u>,3]</code>&nbsp;有&nbsp;<code>1</code>&nbsp;个和为&nbsp;<code>3</code>&nbsp;的子序列：<code>[<u><strong><em>1</em></strong></u>,<u><strong><em>2</em></strong></u>,3]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[1,2,<u><em><strong>3</strong></em></u>]</code>&nbsp;有&nbsp;<code>1</code>&nbsp;个和为&nbsp;<code>3</code>&nbsp;的子序列：<code>[1,2,<u><strong><em>3</em></strong></u>]</code>&nbsp;。</li>
</ul>

<p>所以答案为&nbsp;<code>2 + 1 + 1 + 1 + 1 = 6</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> nums = [2,3,3], k = 5 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 4 </span></p>

<p><strong>解释：</strong></p>

<p>总共有&nbsp;<code>3</code>&nbsp;个能量不为 0 的子序列：</p>

<ul>
	<li>子序列&nbsp;<code>[<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>,<u><em><strong>3</strong></em></u>]</code>&nbsp;有 2 个子序列和为&nbsp;<code>5</code>&nbsp;：<code>[<u><strong><em>2</em></strong></u>,3,<u><strong><em>3</em></strong></u>]</code> 和&nbsp;<code>[<u><strong><em>2</em></strong></u>,<u><strong><em>3</em></strong></u>,3]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[<u><em><strong>2</strong></em></u>,3,<u><em><strong>3</strong></em></u>]</code>&nbsp;有 1 个子序列和为&nbsp;<code>5</code>&nbsp;：<code>[<u><strong><em>2</em></strong></u>,3,<u><strong><em>3</em></strong></u>]</code>&nbsp;。</li>
	<li>子序列&nbsp;<code>[<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>,3]</code>&nbsp;有 1 个子序列和为 <code>5</code>&nbsp;：<code>[<u><strong><em>2</em></strong></u>,<u><strong><em>3</em></strong></u>,3]</code>&nbsp;。</li>
</ul>

<p>所以答案为&nbsp;<code>2 + 1 + 1 = 4</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> nums = [1,2,3], k = 7 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 0 </span></p>

<p><strong>解释：</strong>不存在和为 <code>7</code>&nbsp;的子序列，所以 <code>nums</code>&nbsp;的能量和为&nbsp;<code>0</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 对每个子序列 $S$，再统计 $S$ 的和为 $k$ 的子序列个数，最后对所有 $S$ 求和。 $n,k \le 100$。
>
> 元素有三种身份：不在 $S$、在 $S$ 但不在求和子序列 $T$、在 $T$ 中。前两种对和的贡献相同，系数均为上一状态。
>
> 因此 $f[i][j]=2f[i-1][j]+f[i-1][j-x]$，初值 $f[0][0]=1$。

题目需要我们在给定数组 $\textit{nums}$ 中找到所有子序列 $S$，然后计算每个 $S$ 的每个子序列 $T$ 的和等于 $k$ 的方案数。

我们定义 $f[i][j]$ 表示前 $i$ 个数构成的若干个子序列中，每个子序列的子序列和等于 $j$ 的方案数。初始时 $f[0][0] = 1$，其余位置均为 $0$。

对于第 $i$ 个数 $x$，有以下三种情况：

1. 不在子序列 $S$ 中，此时 $f[i][j] = f[i-1][j]$；
1. 在子序列 $S$，但不在子序列 $T$ 中，此时 $f[i][j] = f[i-1][j]$；
1. 在子序列 $S$，且在子序列 $T$ 中，此时 $f[i][j] = f[i-1][j-x]$。

综上，状态转移方程为：

$$
f[i][j] = f[i-1][j] \times 2 + f[i-1][j-x]
$$

最终答案为 $f[n][k]$。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> For every subsequence $S$ we count subsequences of $S$ whose sum is $k$, then sum those counts. $n,k \le 100$.
>
> An element may be outside $S$, in $S$ but not in the summing subsequence $T$, or in $T$. The first two share the same sum and both copy the previous state.
>
> Hence $f[i][j]=2f[i-1][j]+f[i-1][j-x]$ with $f[0][0]=1$.

The problem requires us to find all subsequences $S$ in the given array $\textit{nums}$, and then calculate the number of ways for each subsequence $T$ such that the sum of $T$ equals $k$.

We define $f[i][j]$ to represent the number of ways to form subsequences with the first $i$ numbers such that the sum of each subsequence equals $j$. Initially, $f[0][0] = 1$, and all other positions are $0$.

For the $i$-th number $x$, there are three cases:

1. Not in the subsequence $S$, in which case $f[i][j] = f[i-1][j]$;
2. In the subsequence $S$, but not in the subsequence $T$, in which case $f[i][j] = f[i-1][j]$;
3. In the subsequence $S$, and in the subsequence $T$, in which case $f[i][j] = f[i-1][j-x]$.

In summary, the state transition equation is:

$$
f[i][j] = f[i-1][j] \times 2 + f[i-1][j-x]
$$

The final answer is $f[n][k]$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{nums}$, and $k$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标和 k"]) --> A["初始化 f[0][0] = 1"]
    A --> B["遍历元素 x = nums[i]"]
    B --> C["枚举和 j 从 k 倒序到 0"]
    C --> D["不入 T 的两种选法: f[i][j] = 2 * f[i-1][j]"]
    D --> E{"j ≥ x?"}
    E -->|"是"| F["选入 T: 累加 f[i-1][j-x] 取模"]
    E -->|"否"| G["保持当前转移值"]
    F --> Z(["返回 f[n][k]"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3082 Find the Sum of the Power of All Subsequences.js](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumOfPower(nums, k) {
    const mod = 10 ** 9 + 7;
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j <= k; ++j){
            f[i][j] = f[i - 1][j] * 2 % mod;
            if (j >= nums[i - 1]) {
                f[i][j] = (f[i][j] + f[i - 1][j - nums[i - 1]]) % mod;
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[3082 Find the Sum of the Power of All Subsequences.go](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/

func sumOfPower(nums []int, k int) int {
	const mod int = 1e9 + 7
	n := len(nums)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		for j := 0; j <= k; j++ {
			f[i][j] = (f[i-1][j] * 2) % mod
			if j >= nums[i-1] {
				f[i][j] = (f[i][j] + f[i-1][j-nums[i-1]]) % mod
			}
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[3082 Find the Sum of the Power of All Subsequences.rs](./3082%20Find%20the%20Sum%20of%20the%20Power%20of%20All%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/

impl Solution {
    pub fn sum_of_power(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let k = k as usize;
        let mut f = vec![0i64; k + 1];
        f[0] = 1;
        for &x in &nums {
            let x = x as usize;
            let mut nf = vec![0i64; k + 1];
            for j in 0..=k {
                nf[j] = (f[j] * 2) % MOD;
                if j >= x {
                    nf[j] = (nf[j] + f[j - x]) % MOD;
                }
            }
            f = nf;
        }
        f[k] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3082](https://leetcode.cn/problems/find-the-sum-of-the-power-of-all-subsequences/description/) · [LeetCode #3082](https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/)。
