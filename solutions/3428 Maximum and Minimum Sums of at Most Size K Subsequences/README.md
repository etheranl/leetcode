# [3428. 最多 K 个元素的子序列的最值之和 (Maximum and Minimum Sums of at Most Size K Subsequences)](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/) | 源码：[JavaScript](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.js) · [Go](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.go) · [Rust](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个正整数 <code>k</code>，返回所有长度最多为 <code>k</code> 的 <strong>子序列</strong> 中&nbsp;<strong>最大值&nbsp;</strong>与&nbsp;<strong>最小值&nbsp;</strong>之和的总和。</p>

<p><strong>非空子序列</strong>&nbsp;是指从另一个数组中删除一些或不删除任何元素（且不改变剩余元素的顺序）得到的数组。</p>

<p>由于答案可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> 取余数的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 2</span></p>

<p><strong>输出：</strong> 24</p>

<p><strong>解释：</strong></p>

<p>数组 <code>nums</code> 中所有长度最多为 2 的子序列如下：</p>

<table style="border: 1px solid black; border-collapse: collapse;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子序列</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[3]</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 3]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 3]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><strong>总和</strong></td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">24</td>
		</tr>
	</tbody>
</table>

<p>因此，输出为 24。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,0,6], k = 1</span></p>

<p><strong>输出：</strong> 22</p>

<p><strong>解释：</strong></p>

<p>对于长度恰好为 1 的子序列，最小值和最大值均为元素本身。因此，总和为 <code>5 + 5 + 0 + 0 + 6 + 6 = 22</code>。</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], k = 2</span></p>

<p><strong>输出：</strong> 12</p>

<p><strong>解释：</strong></p>

<p>子序列 <code>[1, 1]</code> 和 <code>[1]</code> 各出现 3 次。对于所有这些子序列，最小值和最大值均为 1。因此，总和为 12。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(100, nums.length)</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计所有长度不超过 $k$ 的子序列中最大值之和与最小值之和。 $n\le 10^5$， $k\le 100$，不能枚举子序列。
>
> 把数组排序后，每个元素作为最大值（最小值）的次数，等于在它左侧（右侧）再选至多 $k-1$ 个元素的组合数。
>
> 因此排序后枚举 $a_i$，累加 $a_i\cdot\sum_{j=0}^{\min(i,k-1)}C(i,j)$ 作为最大贡献，最小贡献对称。组合数按行递推即可，因为 $k$ 只有 $100$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the sum of maxima plus the sum of minima over subsequences of length at most $k$. $n\le 10^5$ and $k\le 100$ rule out listing subsequences.
>
> After sorting, the number of times $a_i$ is a maximum (minimum) equals the number of ways to pick at most $k-1$ elements from its left (right).
>
> We therefore add $a_i\cdot\sum_{j=0}^{\min(i,k-1)}C(i,j)$ as a max contribution, and the symmetric min contribution. Binomial coefficients are built row-wise because $k$ is only $100$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度上限 k"]) --> A["将数组 nums 升序排序"]
    A --> B["递推构建组合数表 C[i][j] (j 小于 k)"]
    B --> C["枚举下标 i 计算元素在左侧/右侧至多选 k-1 个的系数"]
    C --> D["分别累加 nums[i] 作为最大值与最小值的贡献"]
    D --> E["结果对 1000000007 取模"]
    E --> Z(["返回最值总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3428 Maximum and Minimum Sums of at Most Size K Subsequences.js](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMaxSums = function(nums, k) {
    const MOD = 1000000007n;
    const n = nums.length;
    nums.sort((a, b) => a - b);

    const modPow = (base, exp) => {
        let res = 1n;
        base %= MOD;
        while (exp > 0n) {
            if (exp & 1n) res = (res * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return res;
    };

    const fact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    }
    const invFact = new Array(n + 1);
    invFact[n] = modPow(fact[n], MOD - 2n);
    for (let i = n; i >= 1; i--) {
        invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
    }

    let result = 0n;
    let cnt = 1n;
    const km1 = k - 1;
    const invKm1 = invFact[km1];
    for (let i = 0; i < n; i++) {
        result = (result + BigInt(nums[i] + nums[n - 1 - i]) * cnt) % MOD;
        const c = i >= km1 ? (((fact[i] * invKm1) % MOD) * invFact[i - km1]) % MOD : 0n;
        cnt = (cnt * 2n - c + MOD) % MOD;
    }
    return Number(result);
};
```

### Go

> 源码：[3428 Maximum and Minimum Sums of at Most Size K Subsequences.go](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/

import "slices"
const mod = 1_000_000_007
const mx = 100_000

var f [mx]int    // f[i] = i!
var invF [mx]int // invF[i] = i!^-1

func init() {
	f[0] = 1
	for i := 1; i < mx; i++ {
		f[i] = f[i-1] * i % mod
	}

	invF[mx-1] = pow(f[mx-1], mod-2)
	for i := mx - 1; i > 0; i-- {
		invF[i-1] = invF[i] * i % mod
	}
}

func pow(x, n int) int {
	res := 1
	for ; n > 0; n /= 2 {
		if n%2 > 0 {
			res = res * x % mod
		}
		x = x * x % mod
	}
	return res
}

func comb(n, m int) int {
	if m > n {
		return 0
	}
	return f[n] * invF[m] % mod * invF[n-m] % mod
}

func minMaxSums(nums []int, k int) (ans int) {
	slices.Sort(nums)
	s := 1
	for i, x := range nums {
		ans = (ans + s*(x+nums[len(nums)-1-i])) % mod
		s = (s*2 - comb(i, k-1) + mod) % mod
	}
	return
}
```

### Rust

> 源码：[3428 Maximum and Minimum Sums of at Most Size K Subsequences.rs](./3428%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/

impl Solution {
    pub fn min_max_sums(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn pow_mod(mut x: i64, mut e: i64) -> i64 {
            let mut res = 1i64;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * x % MOD;
                }
                x = x * x % MOD;
                e >>= 1;
            }
            res
        }

        let mut nums = nums;
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;

        let mut f = vec![1i64; n + 1];
        for i in 1..=n {
            f[i] = f[i - 1] * (i as i64) % MOD;
        }
        let mut inv_f = vec![1i64; n + 1];
        inv_f[n] = pow_mod(f[n], MOD - 2);
        for i in (1..=n).rev() {
            inv_f[i - 1] = inv_f[i] * (i as i64) % MOD;
        }

        let comb = |nn: usize, mm: usize| -> i64 {
            if mm > nn {
                0
            } else {
                f[nn] * inv_f[mm] % MOD * inv_f[nn - mm] % MOD
            }
        };

        let mut ans = 0i64;
        let mut s = 1i64;
        for i in 0..n {
            let pair_sum = (nums[i] as i64 + nums[n - 1 - i] as i64).rem_euclid(MOD);
            ans = (ans + s * pair_sum) % MOD;
            s = (s * 2 - comb(i, k - 1) + MOD) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3428](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/) · [LeetCode #3428](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/)。
