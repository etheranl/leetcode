# [3984. 可整除游戏 (Divisible Game)](https://leetcode.cn/problems/divisible-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/divisible-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divisible-game/description/) | 源码：[JavaScript](./3984%20Divisible%20Game.js) · [Go](./3984%20Divisible%20Game.go) · [Rust](./3984%20Divisible%20Game.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>Alice 和 Bob 正在玩一个游戏。Alice 会选择：</p>

<ul>
	<li>一个整数 <code>k</code>，满足 <code>k &gt; 1</code>。</li>
	<li>两个整数 <code>l</code> 和 <code>r</code>，满足 <code>0 &lt;= l &lt;= r &lt; n</code>。</li>
</ul>

<p>初始时，Alice 和 Bob 的分数都为 0。</p>

<p>对于区间 <code>[l, r]</code>（包含两端）中的每个下标 <code>i</code>：</p>

<ul>
	<li>如果 <code>nums[i]</code> 能被 <code>k</code> 整除，则 Alice 的分数<strong>&nbsp;增加</strong> <code>nums[i]</code>。</li>
	<li>否则，Bob 的分数&nbsp;<strong>增加</strong> <code>nums[i]</code>。</li>
</ul>

<p><strong>分数差&nbsp;</strong>定义为 Alice 的分数&nbsp;<strong>减去</strong> Bob 的分数。</p>

<p>Alice 希望&nbsp;<strong>最大化</strong>&nbsp;分数差。如果有多个 <code>k</code> 可以达到<strong>&nbsp;最大&nbsp;</strong>分数差，她会选择其中&nbsp;<strong>最小&nbsp;</strong>的 <code>k</code>。</p>

<p>返回<strong>&nbsp;最大&nbsp;</strong>分数差与所选 <code>k</code> 的&nbsp;<strong>乘积</strong>&nbsp;。由于结果可能很大，请返回其对 <code>10<sup>9</sup> + 7</code> 取余数后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,6,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">36</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>Alice 可以选择 <code>k = 2</code>、<code>l = 1</code> 和 <code>r = 3</code>。</li>
	<li><code>nums[1..3]</code> 中的所有值都能被 2 整除，因此 Alice 的分数为 <code>4 + 6 + 8 = 18</code>，Bob 的分数为 0。</li>
	<li>分数差为 18，这是可能达到的最大值。在所有能达到该分数差的 <code>k</code> 中，最小的是 2。</li>
	<li>因此，答案为 <code>18 * 2 = 36</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>Alice 可以选择 <code>k = 2</code>、<code>l = 0</code> 和 <code>r = 2</code>。</li>
	<li><code>nums[0]</code> 和 <code>nums[2]</code> 能被 2 整除，因此 Alice 的分数为 <code>2 + 2 = 4</code>。<code>nums[1]</code> 不能被 2 整除，因此 Bob 的分数为 1。</li>
	<li>分数差为 <code>4 - 1 = 3</code>，这是可能达到的最大值。在所有能达到该分数差的 <code>k</code> 中，最小的是 2。</li>
	<li>因此，答案为 <code>3 * 2 = 6</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1000000005</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>Alice 必须选择某个 <code>k &gt; 1</code>。最小可选值为 <code>k = 2</code>。</li>
	<li>由于 <code>nums[0]</code> 不能被 2 整除，Alice 的分数为 0，而 Bob 的分数为 1。</li>
	<li>分数差为 -1，这是可能达到的最大值。</li>
	<li>因此，答案为 <code>-1 * 2 = -2</code>。对 <code>10<sup>9</sup> + 7</code> 取余数后等于 1000000005。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> Alice 选 $k>1$ 与子数组，能被 $k$ 整除的加到她，其余加到 Bob，分数差是「段内 $k$ 的倍数和减去非倍数和」。这等于 $2\cdot(\text{倍数和})-\text{段和}$。
>
> 对每个可能的 $k$，倍数出现位置构成若干段，最大差在这些段的前缀和上取。再在达到最大差的 $k$ 中取最小者，乘差取模。
>
> 仓库中该题尚无实现代码，思考止于「按 $k$ 收集倍数段」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Alice picks $k>1$ and a subarray; multiples of $k$ go to her and the rest to Bob. The gap is $2\cdot(\text{sum of multiples})-\text{subarray sum}$.
>
> For each $k$, multiples form runs whose prefix sums yield the best gap. Among those $k$ that attain the maximum gap, take the smallest and multiply.
>
> This directory has no implemented solution yet; the walkthrough stops at grouping multiples by $k$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["预处理素数表并枚举候选质因子 k"]
    A --> B["映射元素为 k 倍数记 +nums[i]、非倍数记 -nums[i]"]
    B --> C["运行最大子数组和求当前 k 下最高得分差"]
    C --> D["取能达到最大得分差的最小质因子 k"]
    D --> A
    A -->|"枚举结束"| Z(["返回最小最优 k 乘最大分差取模"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3984 Divisible Game.js](./3984%20Divisible%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divisible-game/description/
 */

const PRIMES_3984 = (() => {
    const limit = 1000;
    const isComp = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!isComp[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) {
                isComp[j] = 1;
            }
        }
    }
    return primes;
})();

/**
 * @param {number[]} nums
 * @return {number}
 */
var divisibleGame = function(nums) {
    const n = nums.length;
    const prefix = new Float64Array(n + 1);
    const lookup = new Map();
    let minVal = nums[0];
    for (let i = 0; i < n; i++) {
        const val = nums[i];
        prefix[i + 1] = prefix[i] + val;
        if (val < minVal) minVal = val;
        let x = val;
        for (let t = 0; t < PRIMES_3984.length; t++) {
            const p = PRIMES_3984[t];
            if (p * p > x) break;
            if (x % p === 0) {
                let arr = lookup.get(p);
                if (!arr) {
                    arr = [];
                    lookup.set(p, arr);
                }
                arr.push(i);
                while (x % p === 0) x /= p;
            }
        }
        if (x > 1) {
            let arr = lookup.get(x);
            if (!arr) {
                arr = [];
                lookup.set(x, arr);
            }
            arr.push(i);
        }
    }
    let bestDiff = -minVal;
    let bestK = 2;
    for (const [p, idxs] of lookup) {
        let total = 0;
        let j = -1;
        for (let t = 0; t < idxs.length; t++) {
            const i = idxs[t];
            total = Math.max(total - (prefix[i] - prefix[j + 1]), 0) + nums[i];
            if (total > bestDiff) {
                bestDiff = total;
                bestK = p;
            } else if (total === bestDiff && p < bestK) {
                bestK = p;
            }
            j = i;
        }
    }
    const MOD = 1000000007n;
    return Number((((BigInt(bestDiff) * BigInt(bestK)) % MOD) + MOD) % MOD);
};
```

### Go

> 源码：[3984 Divisible Game.go](./3984%20Divisible%20Game.go)

```go
// @desc see:https://leetcode.com/problems/divisible-game/description/

import (
	"math"
)
const mx = 1_000_001

var primeDivisors [mx][]int32

// 预处理每个数的质因子
func init() {
	for i := int32(2); i < mx; i++ {
		if primeDivisors[i] == nil { // i 是质数
			for j := i; j < mx; j += i { // 枚举 i 的倍数 j
				primeDivisors[j] = append(primeDivisors[j], i) // i 是 j 的质因子
			}
		}
	}
}

func divisibleGame(nums []int) (ans int) {
	const mod = 1_000_000_007

	n := len(nums)
	sum := make([]int, n+1)
	for i, x := range nums {
		sum[i+1] = sum[i] + x
	}
	if sum[n] == n {
		// 每个数都是 1
		// 最优是只选一个 1（分数差为 -1），最小 k 为 2
		return mod - 2
	}

	f := map[int32]int{}
	last := map[int32]int{}
	maxDiff, bestK := math.MinInt, int32(0)

	for i, x := range nums {
		for _, p := range primeDivisors[x] {
			diff := max(f[p]-sum[i]+sum[last[p]], 0) + x
			f[p] = diff
			if diff > maxDiff || diff == maxDiff && p < bestK {
				maxDiff, bestK = diff, p
			}
			last[p] = i + 1
		}
	}

	return maxDiff * int(bestK) % mod
}
```

### Rust

> 源码：[3984 Divisible Game.rs](./3984%20Divisible%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/divisible-game/description/

use std::collections::HashMap;
use std::sync::OnceLock;

static SPF: OnceLock<Vec<i32>> = OnceLock::new();

fn get_spf() -> &'static [i32] {
    SPF.get_or_init(|| {
        const MX: usize = 1_000_001;
        let mut spf = vec![0i32; MX];
        for i in 2..MX {
            if spf[i] == 0 {
                spf[i] = i as i32;
                if i * i < MX {
                    for j in (i * i..MX).step_by(i) {
                        if spf[j] == 0 {
                            spf[j] = i as i32;
                        }
                    }
                }
            }
        }
        spf
    })
}

impl Solution {
    pub fn divisible_game(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let spf = get_spf();
        let n = nums.len();
        let mut sum = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            sum[i + 1] = sum[i] + x as i64;
        }
        if sum[n] == n as i64 {
            return (MOD - 2) as i32;
        }

        let mut f: HashMap<i32, i64> = HashMap::new();
        let mut last: HashMap<i32, usize> = HashMap::new();
        let mut max_diff = i64::MIN;
        let mut best_k = 0i32;

        for (i, &x) in nums.iter().enumerate() {
            let mut y = x;
            while y > 1 {
                let p = spf[y as usize];
                while y % p == 0 {
                    y /= p;
                }
                let prev_f = *f.get(&p).unwrap_or(&0);
                let prev_idx = *last.get(&p).unwrap_or(&0);
                let diff = (prev_f - sum[i] + sum[prev_idx]).max(0) + x as i64;
                f.insert(p, diff);
                if diff > max_diff || (diff == max_diff && p < best_k) {
                    max_diff = diff;
                    best_k = p;
                }
                last.insert(p, i + 1);
            }
        }

        ((max_diff % MOD) * (best_k as i64) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3984](https://leetcode.cn/problems/divisible-game/description/) · [LeetCode #3984](https://leetcode.com/problems/divisible-game/description/)。
