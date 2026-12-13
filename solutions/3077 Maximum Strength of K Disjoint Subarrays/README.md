# [3077. K 个不相交子数组的最大能量值 (Maximum Strength of K Disjoint Subarrays)](https://leetcode.cn/problems/maximum-strength-of-k-disjoint-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-strength-of-k-disjoint-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/) | 源码：[JavaScript](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.js) · [Go](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.go) · [Rust](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正奇数</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p><code>x</code> 个子数组的能量值定义为&nbsp;<code>strength = sum[1] * x - sum[2] * (x - 1) + sum[3] * (x - 2) - sum[4] * (x - 3) + ... + sum[x] * 1</code> ，其中&nbsp;<code>sum[i]</code>&nbsp;是第 <code>i</code>&nbsp;个子数组的和。更正式的，能量值是满足&nbsp;<code>1 &lt;= i &lt;= x</code>&nbsp;的所有&nbsp;<code>i</code>&nbsp;对应的&nbsp;<code>(-1)<sup>i+1</sup> * sum[i] * (x - i + 1)</code>&nbsp;之和。</p>

<p>你需要在 <code>nums</code>&nbsp;中选择 <code>k</code>&nbsp;个 <strong>不相交</strong><strong>子数组</strong>&nbsp;，使得&nbsp;<strong>能量值最大</strong>&nbsp;。</p>

<p>请你返回可以得到的 <strong>最大</strong><strong>能量值</strong>&nbsp;。</p>

<p><strong>注意</strong>，选出来的所有子数组&nbsp;<strong>不</strong>&nbsp;需要覆盖整个数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,-1,2], k = 3
<b>输出：</b>22
<b>解释：</b>选择 3 个子数组的最好方式是选择：nums[0..2] ，nums[3..3] 和 nums[4..4] 。能量值为 (1 + 2 + 3) * 3 - (-1) * 2 + 2 * 1 = 22 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [12,-2,-2,-2,-2], k = 5
<b>输出：</b>64
<b>解释：</b>唯一一种选 5 个不相交子数组的方案是：nums[0..0] ，nums[1..1] ，nums[2..2] ，nums[3..3] 和 nums[4..4] 。能量值为 12 * 5 - (-2) * 4 + (-2) * 3 - (-2) * 2 + (-2) * 1 = 64 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [-1,-2,-3], k = 1
<b>输出：</b>-1
<b>解释：</b>选择 1 个子数组的最优方案是：nums[0..0] 。能量值为 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>1 &lt;= n * k &lt;= 10<sup>6</sup></code></li>
	<li><code>k</code> 是奇数。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 选 $k$ 个不相交子数组，第 $j$ 个带权 $k-j+1$ 且符号交替。 $n \cdot k \le 10^6$，可接受 $O(nk)$ DP。
>
> 每个位置要决定：不选、接到当前段、或新开一段。新开一段才改变段号与符号。
>
> 状态 $f[i][j][0/1]$ 表示前 $i$ 个数已选 $j$ 段、第 $i$ 个数是否在段内。按符号 $\textit{sign}$ 与系数 $k-j+1$ 转移。

对于第 $i$ 个数 $\textit{nums}[i - 1]$，如果它被选择，且位于第 $j$ 个子数组，那么它对答案的贡献是 $\textit{nums}[i - 1] \times (k - j + 1) \times (-1)^{j+1}$，我们不妨将 $(-1)^{j+1}$ 记为 $\textit{sign}$，那么它对答案的贡献是 $\textit{sign} \times \textit{nums}[i - 1] \times (k - j + 1)$。

我们定义 $f[i][j][0]$ 表示从前 $i$ 个数中选择 $j$ 个子数组，且第 $i$ 个数不被选的最大能量值，定义 $f[i][j][1]$ 表示从前 $i$ 个数中选择 $j$ 个子数组，且第 $i$ 个数被选的最大能量值。初始时 $f[0][0][0] = 0$，其余的值都是 $-\infty$。

当 $i > 0$ 时，我们考虑 $f[i][j]$ 如何进行状态转移。

如果第 $i$ 个数不被选，那么第 $i-1$ 个数既可以被选，也可以不被选，所以 $f[i][j][0] = \max(f[i-1][j][0], f[i-1][j][1])$。

如果第 $i$ 个数被选，此时如果第 $i-1$ 个数与第 $i$ 个数位于同一个子数组中，那么 $f[i][j][1] = \max(f[i][j][1], f[i-1][j][1] + \textit{sign} \times \textit{nums}[i-1] \times (k - j + 1))$，否则 $f[i][j][1] = \max(f[i][j][1], \max(f[i-1][j-1][0], f[i-1][j-1][1]) + \textit{sign} \times \textit{nums}[i-1] \times (k - j + 1))$。我们取这两种情况的最大值作为 $f[i][j][1]$。

最终答案是 $\max(f[n][k][0], f[n][k][1])$。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We pick $k$ disjoint subarrays; the $j$-th has weight $k-j+1$ and alternating sign. $n \cdot k \le 10^6$ allows an $O(nk)$ DP.
>
> Each position may skip, continue the current segment, or open a new one. Only a new segment changes the index and the sign.
>
> $f[i][j][0/1]$ is the best value using the first $i$ numbers, $j$ segments, and whether index $i$ is taken. Transitions use $\textit{sign}$ and the factor $k-j+1$.

For the $i$th number $\textit{nums}[i - 1]$, if it is selected and is in the $j$th subarray, then its contribution to the answer is $\textit{nums}[i - 1] \times (k - j + 1) \times (-1)^{j+1}$. We denote $(-1)^{j+1}$ as $\textit{sign}$, so its contribution to the answer is $\textit{sign} \times \textit{nums}[i - 1] \times (k - j + 1)$.

We define $f[i][j][0]$ as the maximum energy value when selecting $j$ subarrays from the first $i$ numbers, and the $i$th number is not selected. We define $f[i][j][1]$ as the maximum energy value when selecting $j$ subarrays from the first $i$ numbers, and the $i$th number is selected. Initially, $f[0][0][0] = 0$, and the rest of the values are $-\infty$.

When $i > 0$, we consider how $f[i][j]$ transitions.

If the $i$th number is not selected, then the $i-1$th number can either be selected or not selected, so $f[i][j][0] = \max(f[i-1][j][0], f[i-1][j][1])$.

If the $i$th number is selected, if the $i-1$th number and the $i$th number are in the same subarray, then $f[i][j][1] = \max(f[i][j][1], f[i-1][j][1] + \textit{sign} \times \textit{nums}[i-1] \times (k - j + 1))$, otherwise $f[i][j][1] = \max(f[i][j][1], \max(f[i-1][j-1][0], f[i-1][j-1][1]) + \textit{sign} \times \textit{nums}[i-1] \times (k - j + 1))$.

The final answer is $\max(f[n][k][0], f[n][k][1])$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数 k"]) --> A["定义状态 f[i][j][0/1]: 前 i 项已选 j 段, 第 i 项不在/在段内"]
    A --> B["外层枚举位置 i = 1..n, 内层枚举段数 j = 1..k"]
    B --> C["计算当前段权值 w = (k - j + 1) * (j 为奇取正, 偶取负)"]
    C --> D["转移不选态 f[i][j][0] = max(f[i-1][j][0], f[i-1][j][1])"]
    D --> E["转移在段态 f[i][j][1] = max(续段, 新开段 f[i-1][j-1][0/1]) + nums[i-1] * w"]
    E --> F{"DP 填表结束?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 max(f[n][k][0], f[n][k][1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3077 Maximum Strength of K Disjoint Subarrays.js](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumStrength(nums, k) {
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>[
                -Infinity,
                -Infinity
            ]));
    f[0][0][0] = 0;
    for(let i = 1; i <= n; i++){
        const x = nums[i - 1];
        for(let j = 0; j <= k; j++){
            const sign = (j & 1) === 1 ? 1 : -1;
            const val = sign * x * (k - j + 1);
            f[i][j][0] = Math.max(f[i - 1][j][0], f[i - 1][j][1]);
            f[i][j][1] = Math.max(f[i][j][1], f[i - 1][j][1] + val);
            if (j > 0) {
                f[i][j][1] = Math.max(f[i][j][1], Math.max(...f[i - 1][j - 1]) + val);
            }
        }
    }
    return Math.max(...f[n][k]);
}
```

### Go

> 源码：[3077 Maximum Strength of K Disjoint Subarrays.go](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/

func maximumStrength(nums []int, k int) int64 {
	n := len(nums)
	f := make([][][]int64, n+1)
	const inf int64 = math.MinInt64 / 2
	for i := range f {
		f[i] = make([][]int64, k+1)
		for j := range f[i] {
			f[i][j] = []int64{inf, inf}
		}
	}
	f[0][0][0] = 0
	for i := 1; i <= n; i++ {
		x := nums[i-1]
		for j := 0; j <= k; j++ {
			sign := int64(-1)
			if j&1 == 1 {
				sign = 1
			}
			val := sign * int64(x) * int64(k-j+1)
			f[i][j][0] = max(f[i-1][j][0], f[i-1][j][1])
			f[i][j][1] = max(f[i][j][1], f[i-1][j][1]+val)
			if j > 0 {
				t := max(f[i-1][j-1][0], f[i-1][j-1][1]) + val
				f[i][j][1] = max(f[i][j][1], t)
			}
		}
	}
	return max(f[n][k][0], f[n][k][1])
}
```

### Rust

> 源码：[3077 Maximum Strength of K Disjoint Subarrays.rs](./3077%20Maximum%20Strength%20of%20K%20Disjoint%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/

impl Solution {
    pub fn maximum_strength(nums: Vec<i32>, k: i32) -> i64 {
        let k = k as usize;
        let inf = i64::MIN / 2;
        let mut f = vec![[inf, inf]; k + 1];
        f[0][0] = 0;
        for &x in &nums {
            let mut nf = vec![[inf, inf]; k + 1];
            for j in 0..=k {
                let sign = if j & 1 == 1 { 1i64 } else { -1i64 };
                let val = sign * x as i64 * (k - j + 1) as i64;
                nf[j][0] = f[j][0].max(f[j][1]);
                if f[j][1] != inf {
                    nf[j][1] = nf[j][1].max(f[j][1] + val);
                }
                if j > 0 {
                    let prev = f[j - 1][0].max(f[j - 1][1]);
                    if prev != inf {
                        nf[j][1] = nf[j][1].max(prev + val);
                    }
                }
            }
            f = nf;
        }
        f[k][0].max(f[k][1])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3077](https://leetcode.cn/problems/maximum-strength-of-k-disjoint-subarrays/description/) · [LeetCode #3077](https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/)。
