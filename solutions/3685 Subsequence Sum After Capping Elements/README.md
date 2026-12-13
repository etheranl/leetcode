# [3685. 含上限元素的子序列和 (Subsequence Sum After Capping Elements)](https://leetcode.cn/problems/subsequence-sum-after-capping-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequence-sum-after-capping-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/) | 源码：[JavaScript](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.js) · [Go](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.go) · [Rust](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.rs)

## 题目描述

<p data-end="320" data-start="259">给你一个大小为 <code>n</code> 的整数数组 <code>nums</code> 和一个正整数 <code>k</code>。</p>

<p data-end="294" data-start="163">通过将每个元素 <code>nums[i]</code> 替换为 <code>min(nums[i], x)</code>，可以得到一个由值 <code>x</code> <strong>限制</strong>（capped）的数组。</p>

<p data-end="511" data-start="296">对于从 1 到 <code data-end="316" data-start="313">n</code> 的每个整数 <code data-end="332" data-start="329">x</code>，确定是否可以从由 <code>x</code> 限制的数组中选择一个&nbsp;<strong>子序列</strong>，使所选元素的和&nbsp;<strong>恰好&nbsp;</strong>为 <code data-end="510" data-start="507">k</code>。</p>

<p data-end="788" data-start="649">返回一个下标从&nbsp;<strong>0 </strong>开始的布尔数组 <code data-end="680" data-start="672">answer</code>，其大小为 <code data-end="694" data-start="691">n</code>，其中 <code data-end="713" data-start="702">answer[i]</code> 为 <code data-end="723" data-start="717">true</code> 表示当 <code data-end="764" data-start="753">x = i + 1</code> 时可以选出满足要求的子序列；否则为 <code data-end="777" data-start="770">false</code>。</p>
<strong>子序列</strong>&nbsp;是一个从数组中通过删除一些或不删除任何元素（且不改变剩余元素顺序）派生出来的<b>&nbsp;非空</b>&nbsp;数组。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,4], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">[false,false,true,true]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>x = 1</code>，限制后的数组为 <code>[1, 1, 1, 1]</code>。可能的和为 <code>1, 2, 3, 4</code>，因此无法选出和为 <code>5</code>&nbsp;的子序列。</li>
	<li>对于 <code>x = 2</code>，限制后的数组为 <code>[2, 2, 2, 2]</code>。可能的和为 <code>2, 4, 6, 8</code>，因此无法选出和为 <code>5</code>&nbsp;的子序列。</li>
	<li>对于 <code>x = 3</code>，限制后的数组为 <code>[3, 3, 2, 3]</code>。可以选择子序列 <code>[2, 3]</code>，其和为 <code>5</code>，能选出满足要求的子序列。</li>
	<li>对于 <code>x = 4</code>，限制后的数组为 <code>[4, 3, 2, 4]</code>。可以选择子序列 <code>[3, 2]</code>，其和为 <code>5</code>，能选出满足要求的子序列。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[true,true,true,true,true]</span></p>

<p><strong>解释：</strong></p>

<p>对于每个值 <code>x</code>，总是可以从限制后的数组中选择一个子序列，其和正好为 <code>3</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 4000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
	<li><code>1 &lt;= k &lt;= 4000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个上限 $x=1\ldots n$，把大于 $x$ 的元素视为 $x$ 后，判断能否选出子序列和为 $k$。 $n\le 4000$，每个 $x$ 单独做背包为 $O(n^2k)$，过慢。
>
> 不超过 $x$ 的原值可预先做 $0$-$1$ 背包；大于 $x$ 的个数 $c$ 相当于 $c$ 个值为 $x$ 的物品。从小到大推进 $x$，背包只插入新进入「不超过 $x$」的值。
>
> 对当前背包可达集，检查是否存在 $t\le k$ 且 $k-t$ 为不超过 $c$ 个 $x$ 的和。位集加速后对每个 $x$ 可在 $O(k/w)$ 判定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For every cap $x=1\ldots n$, treat larger entries as $x$ and ask whether some subsequence sums to $k$. A fresh knapsack per $x$ is $O(n^2k)$ and too slow for $n\le 4000$.
>
> Values already $\le x$ form a $0$-$1$ knapsack; the $c$ values above $x$ become $c$ copies of $x$. Increase $x$ and insert each newly uncapped value once.
>
> On the current reachable set, test whether some $t\le k$ leaves $k-t$ writable as at most $c$ copies of $x$. A bitset makes each $x$ an $O(k/w)$ query.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标和 k"]) --> A["升序排序 nums, 初始化位集 dp[0] = 1"]
    A --> B["从小到大枚举上限 x = 1 到 n"]
    B --> C["将新达到 ≤ x 的元素做 0-1 背包并入 dp"]
    C --> D["统计大于 x 的元素个数 c"]
    D --> E["检查 dp 中是否存在可达和 t 使 k - t 为 ≤ c 个 x 之和"]
    E --> F["记录 ans[x - 1] 并推进到下一个 x"]
    F --> Z(["返回布尔结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3685 Subsequence Sum After Capping Elements.js](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean[]}
 */
var subsequenceSumAfterCapping = function(nums, k) {
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    const ans = new Array(n).fill(false);
    const W = (k >>> 5) + 1;
    const dp = new Uint32Array(W);
    dp[0] = 1;

    let i = 0;
    for (let x = 1; x <= n; x++) {
        while (i < n && sorted[i] < x) {
            const v = sorted[i++];
            if (v <= k) {
                const ws = v >>> 5;
                const bs = v & 31;
                if (bs === 0) {
                    for (let w = W - 1; w >= ws; w--) {
                        dp[w] |= dp[w - ws];
                    }
                } else {
                    const rs = 32 - bs;
                    for (let w = W - 1; w > ws; w--) {
                        dp[w] |= (dp[w - ws] << bs) | (dp[w - ws - 1] >>> rs);
                    }
                    dp[ws] |= dp[0] << bs;
                }
            }
        }
        const rem = n - i;
        const start = Math.max(k % x, k - rem * x);
        for (let j = start; j <= k; j += x) {
            if ((dp[j >>> 5] >>> (j & 31)) & 1) {
                ans[x - 1] = true;
                break;
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[3685 Subsequence Sum After Capping Elements.go](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/

import (
	"math/big"
	"slices"
)
func subsequenceSumAfterCapping1(nums []int, k int) []bool {
	slices.Sort(nums)

	n := len(nums)
	ans := make([]bool, n)
	f := make([]bool, k+1)
	f[0] = true // 不选元素，和为 0

	i := 0
	for x := 1; x <= n; x++ {
		// 增量地考虑所有等于 x 的数
		// 小于 x 的数在之前的循环中已计算完毕，无需重复计算
		for i < n && nums[i] == x {
			for j := k; j >= nums[i]; j-- {
				f[j] = f[j] || f[j-nums[i]] // 0-1 背包：不选 or 选
			}
			i++
		}

		// 枚举（从大于 x 的数中）选了 j 个 x
		for j := range min(n-i, k/x) + 1 {
			if f[k-j*x] {
				ans[x-1] = true
				break
			}
		}
	}
	return ans
}

func subsequenceSumAfterCapping(nums []int, k int) []bool {
	slices.Sort(nums)

	n := len(nums)
	ans := make([]bool, n)
	f := big.NewInt(1)
	u := new(big.Int).Lsh(big.NewInt(1), uint(k+1))
	u.Sub(u, big.NewInt(1))

	i := 0
	for x := 1; x <= n; x++ {
		// 增量地考虑所有等于 x 的数
		for i < n && nums[i] == x {
			shifted := new(big.Int).Lsh(f, uint(nums[i]))
			f.Or(f, shifted).And(f, u) // And(f, u) 保证 f 的二进制长度 <= k+1
			i++
		}

		// 枚举（从大于 x 的数中）选了 j 个 x
		for j := range min(n-i, k/x) + 1 {
			if f.Bit(k-j*x) > 0 {
				ans[x-1] = true
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3685 Subsequence Sum After Capping Elements.rs](./3685%20Subsequence%20Sum%20After%20Capping%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/

impl Solution {
    pub fn subsequence_sum_after_capping(mut nums: Vec<i32>, k: i32) -> Vec<bool> {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let words = k / 64 + 1;
        let mut f = vec![0u64; words];
        f[0] = 1;

        let last_mask = if k % 64 == 63 {
            u64::MAX
        } else {
            (1u64 << (k % 64 + 1)) - 1
        };

        let mut ans = vec![false; n];
        let mut i = 0;

        for x in 1..=n {
            while i < n && nums[i] as usize == x {
                let shift = nums[i] as usize;
                if shift <= k {
                    let word_shift = shift / 64;
                    let bit_shift = shift % 64;
                    for w in (word_shift..words).rev() {
                        let mut val = f[w - word_shift] << bit_shift;
                        if bit_shift > 0 && w > word_shift {
                            val |= f[w - word_shift - 1] >> (64 - bit_shift);
                        }
                        f[w] |= val;
                    }
                    f[words - 1] &= last_mask;
                }
                i += 1;
            }

            let max_j = (n - i).min(k / x);
            for j in 0..=max_j {
                let rem = k - j * x;
                if (f[rem / 64] >> (rem % 64)) & 1 == 1 {
                    ans[x - 1] = true;
                    break;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3685](https://leetcode.cn/problems/subsequence-sum-after-capping-elements/description/) · [LeetCode #3685](https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/)。
