# [3444. 使数组包含目标值倍数的最少增量 (Minimum Increments for Target Multiples in an Array)](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`位掩码`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/) | 源码：[JavaScript](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.js) · [Go](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.go) · [Rust](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.rs)

## 题目描述

<p>给你两个数组&nbsp;<code>nums</code>&nbsp;和&nbsp;<code>target</code>&nbsp;。</p>

<p>在一次操作中，你可以将 <code>nums</code>&nbsp;中的任意一个元素递增 1 。</p>

<p>返回要使 <code>target</code> 中的每个元素在 <code>nums</code> 中 <strong>至少</strong> 存在一个倍数所需的 <strong>最少操作次数</strong> 。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], target = [4]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>满足题目条件的最少操作次数是&nbsp;1 。</p>

<ul>
	<li>将 3 增加到&nbsp;4 ，需要&nbsp;1 次操作，4 是目标值&nbsp;4 的倍数。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [8,4], target = [10,5]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>满足题目条件的最少操作次数是 2&nbsp;。</p>

<ul>
	<li>将 8 增加到&nbsp;10 ，需要 2 次操作，10 是目标值 5 和 10 的倍数。</li>
</ul>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,9,10], target = [7]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p>数组中已经包含目标值 7 的一个倍数，不需要执行任何额外操作。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= target.length &lt;= 4</code></li>
	<li><code>target.length &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个目标值都要在数组中存在某个元素成为其倍数，操作是把元素加一。目标个数很少，元素可达 $10^5$。
>
> 一个元素可以同时覆盖若干目标，其最优是增加到这些目标 LCM 的某个倍数。对单个元素枚举子集的增量，再在元素间做最小费用覆盖。
>
> 状压 DP： $f[s]$ 表示已覆盖目标集合 $s$ 的最小增量。每个元素产生 $2^{|\textit{target}|}$ 种「单独覆盖子集 $t$」的费用，用来更新 $f$。 $|\textit{target}|\le 4$ 时可行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every target must divide at least one array element; we may only increment. There are few targets and up to $10^5$ elements.
>
> One element may cover several targets by rising to a multiple of their LCM. We compute that increment per subset, then cover the targets across elements.
>
> Bitmask DP: $f[s]$ is the minimum increment to cover set $s$. Each element offers a cost for every subset $t$ and relaxes $f$. This is practical for $|\textit{target}|\le 4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["预处理 target 每个子集 mask 的 LCM"]
    A --> B["初始化状压数组 f[0]=0，其余为 ∞"]
    B --> C{"遍历元素 x = nums[i]?"}
    C -->|"是"| D["计算 x 增至各子集 LCM 倍数的最小增量 cost"]
    D --> E["倒序枚举已覆盖状态 s，转移更新 f[s ∪ sub]"]
    E --> C
    C -->|"否"| Z(["返回全覆盖状态 f[(1≪m)-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3444 Minimum Increments for Target Multiples in an Array.js](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumIncrements = function(nums, target) {
    const gcd = (a, b) => {
        while (b !== 0n) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const m = target.length;
    const total = 1 << m;
    const LIMIT = 1000000000n;
    const lcms = new Int32Array(total);
    for (let mask = 1; mask < total; mask++) {
        let l = 1n;
        for (let i = 0; i < m; i++) {
            if (mask & (1 << i)) {
                const ti = BigInt(target[i]);
                l = (l / gcd(l, ti)) * ti;
                if (l > LIMIT) {
                    l = 0n;
                    break;
                }
            }
        }
        lcms[mask] = Number(l);
    }

    const INF = 1e15;
    const dp = new Array(total).fill(INF);
    dp[0] = 0;
    const full = total - 1;
    for (const x of nums) {
        for (let mask = full; mask >= 0; mask--) {
            const base = dp[mask];
            if (base === INF) continue;
            const rem = full ^ mask;
            for (let sub = rem; sub > 0; sub = (sub - 1) & rem) {
                const l = lcms[sub];
                if (l === 0) continue;
                const r = x % l;
                const cand = base + (r === 0 ? 0 : l - r);
                if (cand < dp[mask | sub]) {
                    dp[mask | sub] = cand;
                }
            }
        }
    }
    return dp[full];
};
```

### Go

> 源码：[3444 Minimum Increments for Target Multiples in an Array.go](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/

import (
	"container/heap"
	"math"
	"slices"
)
func minimumIncrements(nums []int, target []int) int {
	m := len(target)
	lcms := make([]int, 1<<m)
	lcms[0] = 1
	for i, t := range target {
		bit := 1 << i
		for mask, l := range lcms[:bit] {
			lcms[bit|mask] = lcm(t, l)
		}
	}

	maxLcm := max(slices.Max(nums)*m, slices.Max(target))
	candidateIndices := map[int]struct{}{}
	for _, l := range lcms[1:] {
		if l > maxLcm {
			continue
		}
		h := hp{}
		for i, x := range nums {
			p := pair{(l - x%l) % l, i}
			if len(h) < m {
				heap.Push(&h, p)
			} else {
				h.update(p)
			}
		}
		for _, p := range h {
			candidateIndices[p.i] = struct{}{}
		}
	}

	f := make([]int, 1<<m)
	for j := 1; j < 1<<m; j++ {
		f[j] = math.MaxInt / 2
	}
	for i := range candidateIndices {
		x := nums[i]
		for j := 1<<m - 1; j > 0; j-- {
			for sub := j; sub > 0; sub = (sub - 1) & j {
				l := lcms[sub]
				f[j] = min(f[j], f[j^sub]+(l-x%l)%l)
			}
		}
	}
	return f[1<<m-1]
}

func gcd(a, b int) int { for a != 0 { a, b = b%a, a }; return b }
func lcm(a, b int) int { return a / gcd(a, b) * b }

type pair struct{ op, i int }
type hp []pair
func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].op > h[j].op }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (hp) Pop() (_ any)         { return }
func (h *hp) update(p pair) {
	if p.op < (*h)[0].op {
		(*h)[0] = p
		heap.Fix(h, 0)
	}
}

func minimumIncrements3(nums []int, target []int) int {
	// 预处理 target 的所有子集的 LCM
	m := len(target)
	lcms := make([]int, 1<<m)
	lcms[0] = 1
	for i, t := range target {
		bit := 1 << i
		for mask, l := range lcms[:bit] {
			lcms[bit|mask] = lcm(t, l)
		}
	}

	f := make([]int, 1<<m)
	for j := 1; j < 1<<m; j++ {
		f[j] = math.MaxInt / 2
	}
	for _, x := range nums {
		for j := 1<<m - 1; j > 0; j-- {
			for sub := j; sub > 0; sub = (sub - 1) & j {
				l := lcms[sub]
				f[j] = min(f[j], f[j^sub]+(l-x%l)%l)
			}
		}
	}
	return f[1<<m-1]
}

func minimumIncrements2(nums []int, target []int) int {
	// 预处理 target 的所有子集的 LCM
	m := len(target)
	lcms := make([]int, 1<<m)
	lcms[0] = 1
	for i, t := range target {
		bit := 1 << i
		for mask, l := range lcms[:bit] {
			lcms[bit|mask] = lcm(t, l)
		}
	}

	n := len(nums)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, 1<<m)
	}
	for j := 1; j < 1<<m; j++ {
		f[0][j] = math.MaxInt / 2
	}
	for i, x := range nums {
		for j := 1; j < 1<<m; j++ {
			// 不修改 nums[i]
			f[i+1][j] = f[i][j]
			// 枚举 j 的所有非空子集 sub，把 nums[i] 改成 lcms[sub] 的倍数
			for sub := j; sub > 0; sub = (sub - 1) & j {
				l := lcms[sub]
				f[i+1][j] = min(f[i+1][j], f[i][j^sub]+(l-x%l)%l)
			}
		}
	}
	return f[n][1<<m-1]
}

func minimumIncrements1(nums []int, target []int) int {
	// 计算 target 的所有子集的 LCM
	m := len(target)
	lcms := make([]int, 1<<m)
	lcms[0] = 1
	for i, t := range target {
		bit := 1 << i
		for mask, l := range lcms[:bit] {
			lcms[bit|mask] = lcm(t, l)
		}
	}

	n := len(nums)
	memo := make([][]int, n)
	for i := range memo {
		memo[i] = make([]int, 1<<m)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	var dfs func(int, int) int
	dfs = func(i, j int) (res int) {
		if j == 0 {
			return
		}
		if i < 0 { // 不能有剩余元素
			return math.MaxInt / 2
		}
		p := &memo[i][j]
		if *p != -1 {
			return *p
		}
		defer func() { *p = res }()
		// 不修改 nums[i]
		res = dfs(i-1, j)
		// 枚举 j 的所有非空子集 sub，把 nums[i] 改成 lcms[sub] 的倍数
		for sub := j; sub > 0; sub = (sub - 1) & j {
			l := lcms[sub]
			res = min(res, dfs(i-1, j^sub)+(l-nums[i]%l)%l)
		}
		return
	}
	return dfs(n-1, 1<<m-1)
}
```

### Rust

> 源码：[3444 Minimum Increments for Target Multiples in an Array.rs](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/

use std::collections::{BinaryHeap, HashSet};

impl Solution {
    pub fn minimum_increments(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while a != 0 {
                let r = b % a;
                b = a;
                a = r;
            }
            b
        }
        fn lcm(a: i64, b: i64) -> i64 {
            a / gcd(a, b) * b
        }

        let m = target.len();
        let mut lcms = vec![1i64; 1 << m];
        for (i, &t) in target.iter().enumerate() {
            let bit = 1 << i;
            let t = t as i64;
            for mask in 0..bit {
                lcms[bit | mask] = lcm(t, lcms[mask]);
            }
        }

        let max_num = *nums.iter().max().unwrap() as i64;
        let max_target = *target.iter().max().unwrap() as i64;
        let max_lcm = (max_num * m as i64).max(max_target);

        let mut candidate_indices = HashSet::new();
        for &l in &lcms[1..] {
            if l > max_lcm {
                continue;
            }
            let mut h: BinaryHeap<(i64, usize)> = BinaryHeap::new();
            for (i, &x) in nums.iter().enumerate() {
                let x = x as i64;
                let op = (l - x % l) % l;
                if h.len() < m {
                    h.push((op, i));
                } else if op < h.peek().unwrap().0 {
                    h.pop();
                    h.push((op, i));
                }
            }
            for (_, i) in h {
                candidate_indices.insert(i);
            }
        }

        let mut f = vec![i64::MAX / 2; 1 << m];
        f[0] = 0;
        for i in candidate_indices {
            let x = nums[i] as i64;
            for j in (1..(1 << m)).rev() {
                let mut sub = j;
                while sub > 0 {
                    let l = lcms[sub];
                    f[j] = f[j].min(f[j ^ sub] + (l - x % l) % l);
                    sub = (sub - 1) & j;
                }
            }
        }
        f[(1 << m) - 1] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3444](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/) · [LeetCode #3444](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/)。
