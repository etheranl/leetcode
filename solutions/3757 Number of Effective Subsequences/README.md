# [3757. 有效子序列的数量 (Number of Effective Subsequences)](https://leetcode.cn/problems/number-of-effective-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-effective-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-effective-subsequences/description/) | 源码：[JavaScript](./3757%20Number%20of%20Effective%20Subsequences.js) · [Go](./3757%20Number%20of%20Effective%20Subsequences.go) · [Rust](./3757%20Number%20of%20Effective%20Subsequences.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>数组的&nbsp;<strong>强度&nbsp;</strong>定义为数组中所有元素的&nbsp;<strong>按位或 (Bitwise OR)&nbsp;&nbsp;</strong>。</p>

<p>如果移除某个&nbsp;<strong>子序列&nbsp;</strong>会使剩余数组的&nbsp;<strong>强度严格减少&nbsp;</strong>，那么该子序列被称为&nbsp;<strong>有效子序列&nbsp;</strong>。</p>

<p>返回数组中&nbsp;<strong>有效子序列&nbsp;</strong>的数量。由于答案可能很大，请返回结果对 <code>10<sup>9</sup> + 7</code> 取模后的值。</p>

<p><strong>子序列&nbsp;</strong>是一个&nbsp;<strong>非空&nbsp;</strong>数组，它是由另一个数组删除一些（或不删除任何）元素，并且不改变剩余元素的相对顺序得到的。</p>

<p>空数组的按位或为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组的按位或为 <code>1 OR 2 OR 3 = 3</code>。</li>
	<li>有效子序列为：
	<ul>
		<li><code>[1, 3]</code>：剩余元素 <code>[2]</code> 的按位或为 2。</li>
		<li><code>[2, 3]</code>：剩余元素 <code>[1]</code> 的按位或为 1。</li>
		<li><code>[1, 2, 3]</code>：剩余元素 <code>[]</code> 的按位或为 0。</li>
	</ul>
	</li>
	<li>因此，有效子序列的总数为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,4,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组的按位或为 <code>7 OR 4 OR 6 = 7</code>。</li>
	<li>有效子序列为：
	<ul>
		<li><code>[7]</code>：剩余元素 <code>[4, 6]</code> 的按位或为 6。</li>
		<li><code>[7, 4]</code>：剩余元素 <code>[6]</code> 的按位或为 6。</li>
		<li><code>[7, 6]</code>：剩余元素 <code>[4]</code> 的按位或为 4。</li>
		<li><code>[7, 4, 6]</code>：剩余元素 <code>[]</code> 的按位或为 0。</li>
	</ul>
	</li>
	<li>因此，有效子序列的总数为 4。</li>
</ul>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [8,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组的按位或为 <code>8 OR 8 = 8</code>。</li>
	<li>只有子序列 <code>[8, 8]</code> 是有效的，因为移除它会使剩余数组为空，按位或为 0。</li>
	<li>因此，有效子序列的总数为 1。</li>
</ul>
</div>

<p><strong>示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组的按位或为 <code>2 OR 2 OR 1 = 3</code>。</li>
	<li>有效子序列为：
	<ul>
		<li><code>[1]</code>：剩余元素 <code>[2, 2]</code> 的按位或为 2。</li>
		<li><code>[2, 1]</code>（包括 <code>nums[0]</code> 和 <code>nums[2]</code>）：剩余元素 <code>[2]</code> 的按位或为 2。</li>
		<li><code>[2, 1]</code>（包括 <code>nums[1]</code> 和 <code>nums[2]</code>）：剩余元素 <code>[2]</code> 的按位或为 2。</li>
		<li><code>[2, 2]</code>：剩余元素 <code>[1]</code> 的按位或为 1。</li>
		<li><code>[2, 2, 1]</code>：剩余元素 <code>[]</code> 的按位或为 0。</li>
	</ul>
	</li>
	<li>因此，有效子序列的总数为 5。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有效子序列指删去它后数组的按位或严格变小，即该子序列覆盖了某个仅它才提供的比特。 $n\le 10^5$，按比特统计有多少个数提供该位，再对每个数看它是否独占某些位，用容斥或补集计数「删去后或不变」的子序列。答案对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subsequence is effective iff deleting it strictly decreases the array OR, i.e. it covers some bit that nothing outside provides. With $n\le 10^5$ we count how many values supply each bit, then count subsequences whose deletion leaves every bit still covered, and subtract from $2^n-1$. The answer is taken modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["求全体按位或 total 并提取有效比特集合 bits"]
    A --> B["统计每个状态 mask 的包含元素个数 cnt[mask]"]
    B --> C["做子集和 SOS DP 求各掩码对应可用元素数"]
    C --> D["结合 2 的幂与容斥原理扣除按位或不变的子序列"]
    D --> Z(["对 10^9+7 取模返回有效子序列数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3757 Number of Effective Subsequences.js](./3757%20Number%20of%20Effective%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-effective-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countEffective = function(nums) {
    const MOD = 1000000007;
    const n = nums.length;
    let total = 0;
    for (let i = 0; i < n; i++) total |= nums[i];

    const bits = [];
    for (let i = 0; (1 << i) <= total; i++) {
        if (total & (1 << i)) bits.push(i);
    }
    const B = bits.length;
    const M = 1 << B;
    const dp = new Int32Array(M);
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        let mask = 0;
        for (let j = 0; j < B; j++) {
            if (x & (1 << bits[j])) mask |= 1 << j;
        }
        dp[mask]++;
    }

    for (let i = 0; i < B; i++) {
        const bit = 1 << i;
        for (let mask = bit; mask < M; mask = (mask + 1) | bit) {
            dp[mask] += dp[mask ^ bit];
        }
    }

    const pow2 = new Int32Array(n + 1);
    pow2[0] = 1;
    for (let i = 0; i < n; i++) {
        let v = pow2[i] * 2;
        if (v >= MOD) v -= MOD;
        pow2[i + 1] = v;
    }

    const parity = new Uint8Array(M);
    const full = M - 1;
    let ans = 0;
    for (let mask = 1; mask < M; mask++) {
        const p = parity[mask >> 1] ^ (mask & 1);
        parity[mask] = p;
        const v = pow2[dp[full ^ mask]];
        if (p) {
            ans += v;
            if (ans >= MOD) ans -= MOD;
        } else {
            ans -= v;
            if (ans < 0) ans += MOD;
        }
    }
    return ans;
};
```

### Go

> 源码：[3757 Number of Effective Subsequences.go](./3757%20Number%20of%20Effective%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/number-of-effective-subsequences/description/

import "math/bits"
const mod = 1_000_000_007
const maxN = 100_001

var pow2 = [maxN]int{1}

func init() {
	// 预处理 2 的幂
	for i := 1; i < maxN; i++ {
		pow2[i] = pow2[i-1] * 2 % mod
	}
}

func countEffective(nums []int) int {
	or := 0
	for _, x := range nums {
		or |= x
	}

	w := bits.Len(uint(or))
	f := make([]int, 1<<w)
	for _, x := range nums {
		f[x]++
	}
	for i := range w {
		if or>>i&1 == 0 { // 优化：or 中是 0 的比特位无需计算
			continue
		}
		for s := 0; s < 1<<w; s++ {
			s |= 1 << i
			f[s] += f[s^1<<i]
		}
	}
	// 计算完毕后，f[s] 表示 nums 中的是 s 的子集的元素个数

	ans := pow2[len(nums)] // 所有子序列的个数
	// 枚举 or 的所有子集（包括空集）
	for sub, ok := or, true; ok; ok = sub != or {
		sign := 1 - bits.OnesCount(uint(or^sub))%2*2
		ans -= sign * pow2[f[sub]]
		sub = (sub - 1) & or
	}
	return (ans%mod + mod) % mod // 保证结果非负
}
```

### Rust

> 源码：[3757 Number of Effective Subsequences.rs](./3757%20Number%20of%20Effective%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-effective-subsequences/description/

impl Solution {
    pub fn count_effective(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let mut pow2 = vec![1i64; n + 1];
        for i in 1..=n {
            pow2[i] = pow2[i - 1] * 2 % MOD;
        }

        let or = nums.iter().fold(0usize, |acc, &x| acc | (x as usize));
        let w = (usize::BITS - or.leading_zeros()) as usize;
        let mut f = vec![0usize; 1 << w];
        for &x in &nums {
            f[x as usize] += 1;
        }
        for i in 0..w {
            if (or >> i) & 1 == 0 {
                continue;
            }
            for s in 0..(1usize << w) {
                if (s >> i) & 1 != 0 {
                    f[s] += f[s ^ (1 << i)];
                }
            }
        }

        let mut ans = pow2[n];
        let mut sub = or;
        loop {
            let sign: i64 = if (or ^ sub).count_ones() % 2 == 1 { -1 } else { 1 };
            ans = (ans - sign * pow2[f[sub]]) % MOD;
            if sub == 0 {
                break;
            }
            sub = (sub - 1) & or;
        }
        ((ans % MOD + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3757](https://leetcode.cn/problems/number-of-effective-subsequences/description/) · [LeetCode #3757](https://leetcode.com/problems/number-of-effective-subsequences/description/)。
