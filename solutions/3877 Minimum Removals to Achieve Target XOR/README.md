# [3877. 达到目标异或值的最少删除次数 (Minimum Removals to Achieve Target XOR)](https://leetcode.cn/problems/minimum-removals-to-achieve-target-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-removals-to-achieve-target-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/) | 源码：[JavaScript](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.js) · [Go](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.go) · [Rust](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>target</code>。</p>

<p>你可以从 <code>nums</code> 中移除 <strong>任意</strong> 数量的元素（可能为零）。</p>

<p>返回使剩余元素的 <strong>按位异或和</strong> 等于 <code>target</code> 所需的 <strong>最小</strong> 移除次数。如果无法达到 <code>target</code>，则返回 -1。</p>

<p>空数组的按位异或和为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], target = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除 <code>nums[1] = 2</code> 后剩余 <code>[nums[0], nums[2]] = [1, 3]</code>。</li>
	<li><code>[1, 3]</code> 的异或和为 2，等于 <code>target</code>。</li>
	<li>无法在少于 1 次移除的情况下达到异或和 = 2，因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4], target = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法通过移除元素来达到 <code>target</code>。因此，答案为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7], target = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>所有元素的异或和为 <code>nums[0] = 7</code>，等于 <code>target</code>。因此，无需移除任何元素。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 40</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 删最少元素使剩余异或为 $\textit{target}$。 $n \le 40$，值 $\le 10^4$，异或值域约 $2^{14}$。
>
> 等价于选尽可能多的元素使其异或为 $\textit{target}$，再倒推删除数。
>
> 令 $f[i][j]$ 为前 $i$ 个元素异或为 $j$ 时最多能选多少个，转移为选或不选当前值。
>
> 若 $\textit{target}$ 已超出值域上界则无解；否则答案为 $n-f[n][\textit{target}]$。

我们定义一个二维数组 $f$，其中 $f[i][j]$ 表示从前 $i$ 个元素中选择一些元素，使得它们的异或和为 $j$ 的最大选择数量。初始时 $f[0][0] = 0$，其他 $f[0][j]$ 都为负无穷。

对于每个元素 $\textit{nums}[i - 1]$，我们可以选择不使用它，那么 $f[i][j]$ 就等于 $f[i - 1][j]$；或者选择使用它，那么 $f[i][j]$ 就等于 $f[i - 1][j \oplus \textit{nums}[i - 1]] + 1$。因此，我们有转移方程：

$$
\begin{aligned}
f[i][j] = \max(f[i - 1][j], f[i - 1][j \oplus \textit{nums}[i - 1]] + 1)
\end{aligned}
$$

最后，如果 $f[n][\textit{target}]$ 小于 0，说明无法达到目标异或值，返回 -1；否则返回 $n - f[n][\textit{target}]$，即需要移除的元素数量。

时间复杂度 $O(n 2^m)$，空间复杂度 $O(n 2^m)$。其中 $n$ 是数组长度，而 $m$ 是数组中最大元素的二进制位数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Delete as few entries as possible so the XOR of the rest is $\textit{target}$. $n \le 40$ and values $\le 10^4$, so the XOR universe is about $2^{14}$.
>
> Equivalently, select as many entries as possible with XOR $\textit{target}$, then invert to deletions.
>
> Let $f[i][j]$ be the most items among the first $i$ whose XOR is $j$, choosing or skipping the current value.
>
> If $\textit{target}$ already exceeds the value-bit universe, it is impossible; otherwise the answer is $n-f[n][\textit{target}]$.

We define a 2D array $f$, where $f[i][j]$ represents the maximum number of elements we can select from the first $i$ elements such that their XOR sum equals $j$. Initially, $f[0][0] = 0$ and all other $f[0][j]$ are negative infinity.

For each element $\textit{nums}[i - 1]$, we can choose not to use it, in which case $f[i][j]$ equals $f[i - 1][j]$; or we can choose to use it, in which case $f[i][j]$ equals $f[i - 1][j \oplus \textit{nums}[i - 1]] + 1$. Thus, the transition equation is:

$$
\begin{aligned}
f[i][j] = \max(f[i - 1][j], f[i - 1][j \oplus \textit{nums}[i - 1]] + 1)
\end{aligned}
$$

Finally, if $f[n][\textit{target}]$ is less than $0$, it means the target XOR value cannot be achieved, and we return $-1$; otherwise, we return $n - f[n][\textit{target}]$, which is the number of elements that need to be removed.

The time complexity is $O(n 2^m)$, and the space complexity is $O(n 2^m)$, where $n$ is the length of the array and $m$ is the number of binary bits of the maximum element in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["求覆盖 max(nums) 的最小 2 的幂上界 2^m"]
    A --> B{"target ≥ 2^m?"}
    B -->|"是"| C(["无法异或得到，返回 -1"])
    B -->|"否"| D["定义 DP f[i][j] 为前 i 个数异或得 j 的最多保留数"]
    D --> E["状态转移: f[i][j] = max(f[i-1][j], f[i-1][j ^ x] + 1)"]
    E --> Z(["若 f[n][target] 有效返回 n - f[n][target]，否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3877 Minimum Removals to Achieve Target XOR.js](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function minRemovals(nums, target) {
    let mx = Math.max(...nums);
    let m = 0;
    while(1 << m <= mx){
        m++;
    }
    if (1 << m <= target) {
        return -1;
    }
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(1 << m).fill(-Infinity));
    f[0][0] = 0;
    for(let i = 1; i <= n; i++){
        const x = nums[i - 1];
        for(let j = 0; j < 1 << m; j++){
            f[i][j] = Math.max(f[i - 1][j], f[i - 1][j ^ x] + 1);
        }
    }
    if (f[n][target] < 0) {
        return -1;
    }
    return n - f[n][target];
}
```

### Go

> 源码：[3877 Minimum Removals to Achieve Target XOR.go](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/

func minRemovals(nums []int, target int) int {
	m := bits.Len(uint(slices.Max(nums)))
	if (1 << m) <= target {
		return -1
	}

	n := len(nums)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, 1<<m)
		for j := range f[i] {
			f[i][j] = math.MinInt
		}
	}
	f[0][0] = 0

	for i := 1; i <= n; i++ {
		x := nums[i-1]
		for j := 0; j < (1 << m); j++ {
			f[i][j] = max(f[i-1][j], f[i-1][j^x]+1)
		}
	}

	if f[n][target] < 0 {
		return -1
	}
	return n - f[n][target]
}
```

### Rust

> 源码：[3877 Minimum Removals to Achieve Target XOR.rs](./3877%20Minimum%20Removals%20to%20Achieve%20Target%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/

impl Solution {
    pub fn min_removals(nums: Vec<i32>, target: i32) -> i32 {
        let mx = *nums.iter().max().unwrap_or(&0) as u32;
        let m = 32 - mx.leading_zeros();
        if target < 0 || (target as i64) >= (1i64 << m) {
            return -1;
        }

        let lim = 1usize << m;
        let mut dp = vec![i32::MIN / 2; lim];
        dp[0] = 0;
        for &x in &nums {
            let x = x as usize;
            let mut nxt = dp.clone();
            for j in 0..lim {
                nxt[j] = nxt[j].max(dp[j ^ x] + 1);
            }
            dp = nxt;
        }

        let keep = dp[target as usize];
        if keep < 0 {
            -1
        } else {
            nums.len() as i32 - keep
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3877](https://leetcode.cn/problems/minimum-removals-to-achieve-target-xor/description/) · [LeetCode #3877](https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/)。
