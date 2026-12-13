# [2518. 好分区的数目 (Number of Great Partitions)](https://leetcode.cn/problems/number-of-great-partitions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-great-partitions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-great-partitions/description/) | 源码：[JavaScript](./2518%20Number%20of%20Great%20Partitions.js) · [Go](./2518%20Number%20of%20Great%20Partitions.go) · [Rust](./2518%20Number%20of%20Great%20Partitions.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p><strong>分区</strong> 的定义是：将数组划分成两个有序的 <strong>组</strong> ，并满足每个元素 <strong>恰好</strong> 存在于 <strong>某一个</strong> 组中。如果分区中每个组的元素和都大于等于 <code>k</code> ，则认为分区是一个好分区。</p>

<p>返回 <strong>不同</strong> 的好分区的数目。由于答案可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p>如果在两个分区中，存在某个元素 <code>nums[i]</code> 被分在不同的组中，则认为这两个分区不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], k = 4
<strong>输出：</strong>6
<strong>解释：</strong>好分区的情况是 ([1,2,3], [4]), ([1,3], [2,4]), ([1,4], [2,3]), ([2,3], [1,4]), ([2,4], [1,3]) 和 ([4], [1,2,3]) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3,3], k = 4
<strong>输出：</strong>0
<strong>解释：</strong>数组中不存在好分区。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,6], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>可以将 nums[0] 放入第一个分区或第二个分区中。
好分区的情况是 ([6], [6]) 和 ([6], [6]) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, k &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向思维 + 动态规划

> **思考**
>
> 把数组分成两个子序列（每个元素入且只入一侧），要求两侧元素和都不小于 $k$。全部 $2^n$ 种分法在 $n\le 10^3$、 $k\le 10^3$ 时不能直接枚举；若某一侧和已经小于 $k$，则该分法不合法。
>
> 若总和不足 $2k$，两侧不可能同时达标，答案为 $0$。否则先算全部 $2^n$ 个划分，再减去“某一侧和小于 $k$”的坏划分。坏划分对应选出一个和小于 $k$ 的子集作为其中一侧，这是容量为 $k-1$ 的 $0$-$1$ 背包；每一侧都可扮演“小和”角色，故坏方案数为子集数的两倍。

对于一个长度为 $n$ 的数组 $\textit{nums}$，每个元素都可以选择放入第一个分区或第二个分区，因此一共有 $2^n$ 种分区方式。每一种分区方式，得到的结果可以是“好分区”或者“坏分区”，题目要我们求“好分区”的个数，我们可以转换为求“坏分区”的个数。那么“好分区”的个数就是 $2^n$ 减去“坏分区”的个数。

“坏分区”实际上就是从数组 $\textit{nums}$ 中选出若干个元素，使得这若干个元素之和不超过 $k$。这可以通过动态规划（0-1 背包问题）来求解。

我们用 $f[i][j]$ 表示从数组 $\textit{nums}$ 的前 $i$ 个元素中选出若干个元素，使得这若干个元素之和为 $j$ 的方案数。那么 $f[i][j]$ 的状态转移方程为：

$$
f[i][j] = \left\{
\begin{aligned}
&f[i - 1][j] & \text{如果不选第 } i \text{ 个元素} \\
&f[i - 1][j - \textit{nums}[i - 1]] & \text{如果选第 } i \text{ 个元素}
\end{aligned}
\right.
$$

那么“坏分区”的个数就是 $\sum_{j=0}^{k-1} f[n][j] \times 2$，其中 $n$ 为数组 $\textit{nums}$ 的长度。最后，我们用 $2^n$ 减去“坏分区”的个数，即可得到“好分区”的个数。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k$ 为整数 $k$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each element goes to exactly one of two groups, and both group sums must be at least $k$. There are $2^n$ assignments; $n$ and $k$ are up to $10^3$, so listing them is impossible, but a group whose sum is already below $k$ is exactly the forbidden case.
>
> If the total sum is less than $2k$, both sides cannot succeed and the answer is $0$. Otherwise subtract the bad partitions from $2^n$. A bad partition is a subset with sum $<k$ used as one side — a $0$-$1$ knapsack of capacity $k-1$. Either side may be the small one, so the bad count is twice the number of such subsets.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A{"数组总和 sum 小于 2 × k?"}
    A -->|"是"| B(["两侧不可能同时达标，返回 0"])
    A -->|"否"| C["初始化 0-1 背包 dp[0] = 1 与总分法 totalWays = 1"]
    C --> D["遍历元素 v：totalWays 乘 2 取模并逆序更新背包 dp[j]"]
    D --> E["累计所有和小于 k 的坏子集数 badSum = sum(dp[0..k-1])"]
    E --> F["容斥减去两侧各自的坏分法：totalWays - 2 × badSum"]
    F --> Z(["取模返回好分区数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2518 Number of Great Partitions.js](./2518%20Number%20of%20Great%20Partitions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-great-partitions/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function(nums, k) {
  let sum = 0;
  for (const v of nums) sum += v;
  if (sum < k * 2) return 0;

  const MOD = 1000000007;
  const dp = new Int32Array(k);
  dp[0] = 1;
  let totalWays = 1;
  for (const v of nums) {
    totalWays = (totalWays * 2) % MOD;
    if (v < k) {
      for (let j = k - 1; j >= v; j--) {
        let val = dp[j] + dp[j - v];
        if (val >= MOD) val -= MOD;
        dp[j] = val;
      }
    }
  }

  let bad = 0;
  for (let j = 0; j < k; j++) {
    bad += dp[j];
    if (bad >= MOD) bad -= MOD;
  }
  return ((totalWays - ((bad * 2) % MOD)) % MOD + MOD) % MOD;
};
```

### Go

> 源码：[2518 Number of Great Partitions.go](./2518%20Number%20of%20Great%20Partitions.go)

```go
// @desc see:https://leetcode.com/problems/number-of-great-partitions/description/

func countPartitions(nums []int, k int) int {
	s := 0
	for _, v := range nums {
		s += v
	}
	if s < k*2 {
		return 0
	}
	const mod int = 1e9 + 7
	n := len(nums)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k)
	}
	f[0][0] = 1
	ans := 1
	for i := 1; i <= n; i++ {
		v := nums[i-1]
		ans = ans * 2 % mod
		for j := 0; j < k; j++ {
			f[i][j] = f[i-1][j]
			if j >= v {
				f[i][j] = (f[i][j] + f[i-1][j-v]) % mod
			}
		}
	}
	for j := 0; j < k; j++ {
		ans = (ans - f[n][j]*2%mod + mod) % mod
	}
	return ans
}
```

### Rust

> 源码：[2518 Number of Great Partitions.rs](./2518%20Number%20of%20Great%20Partitions.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-great-partitions/description/

impl Solution {
    pub fn count_partitions(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2518](https://leetcode.cn/problems/number-of-great-partitions/description/) · [LeetCode #2518](https://leetcode.com/problems/number-of-great-partitions/description/)。
