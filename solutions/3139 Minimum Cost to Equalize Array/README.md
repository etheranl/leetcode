# [3139. 使数组中所有元素相等的最小开销 (Minimum Cost to Equalize Array)](https://leetcode.cn/problems/minimum-cost-to-equalize-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-equalize-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-equalize-array/description/) | 源码：[JavaScript](./3139%20Minimum%20Cost%20to%20Equalize%20Array.js) · [Go](./3139%20Minimum%20Cost%20to%20Equalize%20Array.go) · [Rust](./3139%20Minimum%20Cost%20to%20Equalize%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和两个整数&nbsp;<code>cost1</code> 和&nbsp;<code>cost2</code>&nbsp;。你可以执行以下&nbsp;<strong>任一</strong>&nbsp;操作&nbsp;<strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>从 <code>nums</code>&nbsp;中选择下标 <code>i</code>&nbsp;并且将 <code>nums[i]</code>&nbsp;<strong>增加</strong> <code>1</code>&nbsp;，开销为 <code>cost1</code>。</li>
	<li>选择 <code>nums</code>&nbsp;中两个 <strong>不同</strong>&nbsp;下标 <code>i</code>&nbsp;和 <code>j</code>&nbsp;，并且将 <code>nums[i]</code>&nbsp;和 <code>nums[j]</code>&nbsp;都&nbsp;<strong>增加</strong> <code>1</code>&nbsp;，开销为 <code>cost2</code>&nbsp;。</li>
</ul>

<p>你的目标是使数组中所有元素都 <strong>相等</strong>&nbsp;，请你返回需要的 <strong>最小开销</strong>&nbsp;之和。</p>

<p>由于答案可能会很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,1], cost1 = 5, cost2 = 2</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作可以使数组中所有元素相等：</p>

<ul>
	<li>将&nbsp;<code>nums[1]</code>&nbsp;增加 1 ，开销为 5 ，<code>nums</code> 变为&nbsp;<code>[4,2]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[1]</code>&nbsp;增加 1 ，开销为 5 ，<code>nums</code> 变为&nbsp;<code>[4,3]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[1]</code>&nbsp;增加 1 ，开销为 5 ，<code>nums</code> 变为&nbsp;<code>[4,4]</code>&nbsp;。</li>
</ul>

<p>总开销为 15 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,3,3,3,5], cost1 = 2, cost2 = 1</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><b>解释：</b></p>

<p>执行以下操作可以使数组中所有元素相等：</p>

<ul>
	<li>将&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[1]</code>&nbsp;同时增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[3,4,3,3,5]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[2]</code>&nbsp;同时增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[4,4,4,3,5]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[3]</code>&nbsp;同时增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[5,4,4,4,5]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[1]</code> 和&nbsp;<code>nums[2]</code>&nbsp;同时增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[5,5,5,4,5]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[3]</code>&nbsp;增加 1 ，开销为 2 ，<code>nums</code> 变为&nbsp;<code>[5,5,5,5,5]</code>&nbsp;。</li>
</ul>

<p>总开销为 6 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,5,3], cost1 = 1, cost2 = 3</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作可以使数组中所有元素相等：</p>

<ul>
	<li>将&nbsp;<code>nums[0]</code>&nbsp;增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[4,5,3]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[0]</code>&nbsp;增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[5,5,3]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[2]</code>&nbsp;增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[5,5,4]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[2]</code>&nbsp;增加 1 ，开销为 1 ，<code>nums</code> 变为&nbsp;<code>[5,5,5]</code>&nbsp;。</li>
</ul>

<p>总开销为 4 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= cost1 &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= cost2 &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只能把元素升高，目标值至少是当前最大值。 $n\le 10^5$，不能对每个目标模拟每一次 $+1$。
>
> 若 $2\cdot \textit{cost1}\le \textit{cost2}$，双升从不更优，答案退化为缺口总和乘 $\textit{cost1}$。否则应对缺口配对使用操作二，并注意最大缺口过大时无法任意配对。
>
> 目标还可继续升高以改善配对，升高范围受最大缺口约束，枚举量与 $n$ 无关。对每个候选目标用缺口总和与最大缺口计算两种操作的次数，取最小费用并对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Elements may only increase, so the common target is at least the current maximum. $n\le 10^5$ forbids simulating each increment.
>
> When $2\cdot \textit{cost1}\le \textit{cost2}$ the pairwise operation never helps and the cost is the total gap times $\textit{cost1}$. Otherwise gaps should be paired, except when the largest gap is too big to pair freely.
>
> Raising the target further can improve pairing and only a bounded number of extra levels matter. For each candidate, turn the total gap and the largest gap into operation counts and keep the minimum cost modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, cost1 与 cost2"]) --> A["求数组最大值 mx, 最小值 mn 与总和 sum"]
    A --> B{"2*cost1 ≤ cost2?"}
    B -->|"是"| C(["双升不划算, 直接返回总缺口 * cost1"])
    B -->|"否"| D["在 [mx, 2*mx] 枚举最终目标值 v"]
    D --> E["根据总缺口与最大缺口计算配对操作二次数"]
    E --> F["取各目标值最小开销并对 10^9+7 取模"]
    F --> Z(["返回最小总开销"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3139 Minimum Cost to Equalize Array.js](./3139%20Minimum%20Cost%20to%20Equalize%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
var minCostToEqualizeArray = function(nums, cost1, cost2) {
  const MOD = 1000000007n;
  const n = BigInt(nums.length);
  const c1 = BigInt(cost1);
  const c2 = BigInt(cost2);

  let mx = nums[0];
  let mn = nums[0];
  let sum = 0n;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (v > mx) mx = v;
    if (v < mn) mn = v;
    sum += BigInt(v);
  }

  const maxV = BigInt(mx);
  const minV = BigInt(mn);
  let total = maxV * n - sum;

  if (n <= 2n || c1 * 2n <= c2) {
    return Number((total * c1) % MOD);
  }

  const minBig = (a, b) => (a < b ? a : b);
  const diff = maxV - minV;
  let cnt1 = diff - (total - diff);
  if (cnt1 < 0n) cnt1 = 0n;
  let cnt2 = total - cnt1;
  let res = (cnt1 + (cnt2 & 1n)) * c1 + (cnt2 >> 1n) * c2;

  const x = cnt1 / (n - 2n);
  cnt1 %= n - 2n;
  total += n * x;
  cnt2 = total - cnt1;
  res = minBig(res, (cnt1 + (cnt2 & 1n)) * c1 + (cnt2 >> 1n) * c2);

  for (let k = 0; k < 2; k++) {
    total += n;
    res = minBig(res, (total & 1n) * c1 + (total >> 1n) * c2);
  }

  return Number(res % MOD);
};
```

### Go

> 源码：[3139 Minimum Cost to Equalize Array.go](./3139%20Minimum%20Cost%20to%20Equalize%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-array/description/

import "slices"
func minCostToEqualizeArray(nums []int, c1, c2 int) int {
	const mod = 1_000_000_007
	n := len(nums)
	m := slices.Min(nums)
	M := slices.Max(nums)
	base := n * M
	for _, x := range nums {
		base -= x
	}
	if n <= 2 || c1*2 <= c2 {
		return base * c1 % mod
	}

	f := func(x int) int {
		s := base + (x-M)*n
		d := x - m
		return max(s/2*c2+s%2*c1, (s-d)*c2+(d*2-s)*c1)
	}

	i := (n*M - m*2 - base + n - 3) / (n - 2)
	if i <= M {
		return min(f(M), f(M+1)) % mod
	}
	return min(f(M), f(i-1), f(i), f(i+1)) % mod
}
```

### Rust

> 源码：[3139 Minimum Cost to Equalize Array.rs](./3139%20Minimum%20Cost%20to%20Equalize%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-array/description/

impl Solution {
    pub fn min_cost_to_equalize_array(nums: Vec<i32>, cost1: i32, cost2: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len() as i64;
        let m = *nums.iter().min().unwrap() as i64;
        let big_m = *nums.iter().max().unwrap() as i64;
        let (c1, c2) = (cost1 as i64, cost2 as i64);

        let sum: i64 = nums.iter().map(|&x| x as i64).sum();
        let base = n * big_m - sum;
        if n <= 2 || c1 * 2 <= c2 {
            return (base % MOD * (c1 % MOD) % MOD) as i32;
        }

        let f = |x: i64| -> i64 {
            let s = base + (x - big_m) * n;
            let d = x - m;
            let opt1 = (s / 2) * c2 + (s % 2) * c1;
            let opt2 = (s - d) * c2 + (d * 2 - s) * c1;
            opt1.max(opt2)
        };

        let i = (n * big_m - m * 2 - base + n - 3) / (n - 2);
        let ans = if i <= big_m {
            f(big_m).min(f(big_m + 1))
        } else {
            f(big_m).min(f(i - 1)).min(f(i)).min(f(i + 1))
        };
        (ans % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3139](https://leetcode.cn/problems/minimum-cost-to-equalize-array/description/) · [LeetCode #3139](https://leetcode.com/problems/minimum-cost-to-equalize-array/description/)。
