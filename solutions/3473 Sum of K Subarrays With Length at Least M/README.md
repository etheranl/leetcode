# [3473. 长度至少为 M 的 K 个子数组之和 (Sum of K Subarrays With Length at Least M)](https://leetcode.cn/problems/sum-of-k-subarrays-with-length-at-least-m/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-k-subarrays-with-length-at-least-m/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/) | 源码：[JavaScript](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.js) · [Go](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.go) · [Rust](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>k</code> 和 <code>m</code>。</p>

<p>返回数组 <code>nums</code> 中&nbsp;<code>k</code> 个不重叠子数组的&nbsp;<strong>最大&nbsp;</strong>和，其中每个子数组的长度&nbsp;<strong>至少&nbsp;</strong>为 <code>m</code>。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一个连续序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,-1,3,3,4], k = 2, m = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">13</span></p>

<p><strong>解释:</strong></p>

<p>最优的选择是:</p>

<ul>
	<li>子数组 <code>nums[3..5]</code> 的和为 <code>3 + 3 + 4 = 10</code>（长度为 <code>3 &gt;= m</code>）。</li>
	<li>子数组 <code>nums[0..1]</code> 的和为 <code>1 + 2 = 3</code>（长度为 <code>2 &gt;= m</code>）。</li>
</ul>

<p>总和为 <code>10 + 3 = 13</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [-10,3,-1,-2], k = 4, m = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">-10</span></p>

<p><strong>解释:</strong></p>

<p>最优的选择是将每个元素作为一个子数组。输出为 <code>(-10) + 3 + (-1) + (-2) = -10</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= floor(nums.length / m)</code></li>
	<li><code>1 &lt;= m &lt;= 3</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 选出 $k$ 段长度至少为 $m$ 的不重叠子数组，最大化它们的元素和。 $n$ 与 $k$、 $m$ 的乘积需控制在 DP 可承受范围。
>
> 是否「正在取当前段」要把段长约束写进状态，否则无法保证每段 $\ge m$。
>
> 设 $f[i][j][0/1]$ 为考虑前 $i$ 个数、已完成 $j$ 段、当前是否在段内的最大和。转移跳过 $i$，或开启/延长一段（延长时前缀和差分保证长度）。取 $f[n][k][*]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We pick $k$ non-overlapping subarrays of length at least $m$ and maximize their total sum. The product of $n$, $k$, and $m$ must stay in a DP range.
>
> Whether we are currently inside a segment has to be part of the state, otherwise the length floor cannot be enforced.
>
> $f[i][j][0/1]$ considers the first $i$ elements, $j$ finished segments, and whether we are inside one. We skip $i$, or start/extend a segment. The answer is $f[n][k][*]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、k 与最小段长 m"]) --> A["计算前缀和 prefix，初始化 dp[0]=0"]
    A --> B["外层按段数 1 到 k 逐轮迭代"]
    B --> C["内层维护间隔 ≥ m 的合法前驱最优值 maxPrev"]
    C --> D["递推 dp_new[i] = max(dp_new[i-1], prefix[i] + maxPrev)"]
    D --> B
    B -->|"k 轮完成"| Z(["返回 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3473 Sum of K Subarrays With Length at Least M.js](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maxSum = function(nums, k, m) {
    const n = nums.length;
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    let dp = new Array(n + 1).fill(-Infinity);
    dp[0] = 0;
    for (let i = 1; i <= k; i++) {
        const newDp = new Array(n + 1).fill(-Infinity);
        let mx = -Infinity;
        const start = i * m - 1;
        for (let j = start; j < n; j++) {
            if (dp[j + 1 - m] > mx) mx = dp[j + 1 - m];
            let best = prefix[j + 1] - prefix[j + 1 - m] + mx;
            if (j !== start) {
                const ext = newDp[j] + nums[j];
                if (ext > best) best = ext;
            }
            newDp[j + 1] = best;
        }
        dp = newDp;
    }
    let ans = -Infinity;
    for (let i = k * m; i <= n; i++) {
        if (dp[i] > ans) ans = dp[i];
    }
    return ans;
};
```

### Go

> 源码：[3473 Sum of K Subarrays With Length at Least M.go](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/

func maxSum(nums []int, k int, m int) int {
	const negInf = -1_000_000_000
	n := len(nums)
	prefix := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + nums[i]
	}

	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		dp[i] = negInf
	}

	for i := 1; i <= k; i++ {
		newDp := make([]int, n+1)
		for idx := range newDp {
			newDp[idx] = negInf
		}
		mx := negInf
		start := i*m - 1
		for j := start; j < n; j++ {
			if dp[j+1-m] > mx {
				mx = dp[j+1-m]
			}
			best := prefix[j+1] - prefix[j+1-m] + mx
			if j != start {
				best = max(best, newDp[j]+nums[j])
			}
			newDp[j+1] = best
		}
		dp = newDp
	}

	ans := negInf
	for i := k * m; i <= n; i++ {
		if dp[i] > ans {
			ans = dp[i]
		}
	}
	return ans
}
```

### Rust

> 源码：[3473 Sum of K Subarrays With Length at Least M.rs](./3473%20Sum%20of%20K%20Subarrays%20With%20Length%20at%20Least%20M.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/

impl Solution {
    pub fn max_sum(nums: Vec<i32>, k: i32, m: i32) -> i32 {
        const NEG_INF: i64 = i64::MIN / 4;
        let n = nums.len();
        let (k, m) = (k as usize, m as usize);
        let mut prefix = vec![0i64; n + 1];
        for i in 0..n {
            prefix[i + 1] = prefix[i] + nums[i] as i64;
        }

        let mut dp = vec![NEG_INF; n + 1];
        dp[0] = 0;
        for i in 1..=k {
            let mut new_dp = vec![NEG_INF; n + 1];
            let mut mx = NEG_INF;
            let start = i * m - 1;
            for j in start..n {
                mx = mx.max(dp[j + 1 - m]);
                let mut best = prefix[j + 1] - prefix[j + 1 - m] + mx;
                if j != start {
                    best = best.max(new_dp[j] + nums[j] as i64);
                }
                new_dp[j + 1] = best;
            }
            dp = new_dp;
        }
        *dp[k * m..=n].iter().max().unwrap() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3473](https://leetcode.cn/problems/sum-of-k-subarrays-with-length-at-least-m/description/) · [LeetCode #3473](https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/)。
