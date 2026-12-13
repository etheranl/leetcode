# [3743. 循环划分的最大得分 (Maximize Cyclic Partition Score)](https://leetcode.cn/problems/maximize-cyclic-partition-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-cyclic-partition-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-cyclic-partition-score/description/) | 源码：[JavaScript](./3743%20Maximize%20Cyclic%20Partition%20Score.js) · [Go](./3743%20Maximize%20Cyclic%20Partition%20Score.go) · [Rust](./3743%20Maximize%20Cyclic%20Partition%20Score.rs)

## 题目描述

<p>给你一个&nbsp;<strong>循环&nbsp;</strong>数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>将 <code>nums</code> <strong>划分&nbsp;</strong>为&nbsp;<strong>最多</strong> <code>k</code> 个子数组。由于 <code>nums</code> 是循环数组，这些子数组可以从数组末尾环绕回起点。</p>

<p>子数组的&nbsp;<strong>范围&nbsp;</strong>定义为其&nbsp;<strong>最大值&nbsp;</strong>与&nbsp;<strong>最小值&nbsp;</strong>的差值。划分的&nbsp;<strong>得分&nbsp;</strong>是所有子数组范围的总和。</p>

<p>返回所有循环划分方案中可能获得的&nbsp;<strong>最大得分&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一个连续非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums</code> 划分为 <code>[2, 3]</code> 和 <code>[3, 1]</code>（环绕）。</li>
	<li><code>[2, 3]</code> 的范围是 <code>max(2, 3) - min(2, 3) = 3 - 2 = 1</code>。</li>
	<li><code>[3, 1]</code> 的范围是 <code>max(3, 1) - min(3, 1) = 3 - 1 = 2</code>。</li>
	<li>总得分为 <code>1 + 2 = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums</code> 划分为 <code>[1, 2, 3, 3]</code>。</li>
	<li><code>[1, 2, 3, 3]</code> 的范围是 <code>max(1, 2, 3, 3) - min(1, 2, 3, 3) = 3 - 1 = 2</code>。</li>
	<li>总得分为 <code>2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>与示例 1 相同，将 <code>nums</code> 划分为 <code>[2, 3]</code> 和 <code>[3, 1]</code>。注意，可以将&nbsp;<code>nums</code>&nbsp;划分为少于 <code>k</code> 个子数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数组循环且至多分成 $k$ 段，得分是各段 $\max-\min$ 之和。 $n\le 1000$，可枚举循环断点把环拉直，再在线性数组上做「至多 $k$ 段、最大化极差和」的区间 DP。相邻段在断点处不共享元素。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is circular and we may use at most $k$ segments; the score is the sum of $\max-\min$ over segments. With $n\le 1000$ we can cut the cycle at each start, then run an interval DP that partitions the linear array into at most $k$ pieces maximizing the sum of ranges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 nums 与最大段数 k"]) --> A["计算有效段上限 limit = min(k, n/2)"]
    A --> B{"枚举循环断点 base?"}
    B -->|"是"| C["以 base 展开线性数组，做至多 limit 段区间 DP"]
    C --> D["状态转移最大化各段 (max - min) 之和"]
    D --> E["更新全局最大得分 result"]
    E --> B
    B -->|"否"| Z(["返回最大得分 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3743 Maximize Cyclic Partition Score.js](./3743%20Maximize%20Cyclic%20Partition%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function(nums, k) {
    const n = nums.length;
    const limit = Math.min(k, n >> 1);
    if (limit === 0) return 0;

    const solve = (base) => {
        let dp = new Float64Array(n + 1);
        let newDp = new Float64Array(n + 1);
        let result = 0;
        for (let i = 0; i < limit; i++) {
            newDp.fill(-Infinity);
            let x = -Infinity;
            let y = -Infinity;
            for (let j = i; j < n; j++) {
                const v = nums[(base + j) % n];
                const d = dp[j];
                if (d - v > x) x = d - v;
                if (d + v > y) y = d + v;
                let best = newDp[j];
                if (x + v > best) best = x + v;
                if (y - v > best) best = y - v;
                newDp[j + 1] = best;
            }
            const tmp = dp;
            dp = newDp;
            newDp = tmp;
            if (dp[n] > result) result = dp[n];
        }
        return result;
    };

    let minIdx = 0;
    for (let i = 1; i < n; i++) {
        if (nums[i] < nums[minIdx]) minIdx = i;
    }
    return Math.max(solve(minIdx), solve((minIdx + 1) % n));
};
```

### Go

> 源码：[3743 Maximize Cyclic Partition Score.go](./3743%20Maximize%20Cyclic%20Partition%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/

import "math"

func maximumScore(nums []int, k int) int64 {
	n := len(nums)
	limit := min(k, n>>1)
	if limit == 0 {
		return 0
	}

	const negInf = int64(math.MinInt64 / 4)
	solve := func(base int) int64 {
		dp := make([]int64, n+1)
		newDp := make([]int64, n+1)
		var result int64
		for i := 0; i < limit; i++ {
			for idx := range newDp {
				newDp[idx] = negInf
			}
			x, y := negInf, negInf
			for j := i; j < n; j++ {
				v := int64(nums[(base+j)%n])
				d := dp[j]
				if d-v > x {
					x = d - v
				}
				if d+v > y {
					y = d + v
				}
				best := newDp[j]
				if x+v > best {
					best = x + v
				}
				if y-v > best {
					best = y - v
				}
				newDp[j+1] = best
			}
			dp, newDp = newDp, dp
			if dp[n] > result {
				result = dp[n]
			}
		}
		return result
	}

	minIdx := 0
	for i := 1; i < n; i++ {
		if nums[i] < nums[minIdx] {
			minIdx = i
		}
	}
	return max(solve(minIdx), solve((minIdx+1)%n))
}
```

### Rust

> 源码：[3743 Maximize Cyclic Partition Score.rs](./3743%20Maximize%20Cyclic%20Partition%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let limit = (k as usize).min(n / 2);
        if limit == 0 {
            return 0;
        }

        const NEG_INF: i64 = i64::MIN / 4;
        let solve = |base: usize| -> i64 {
            let mut dp = vec![0i64; n + 1];
            let mut new_dp = vec![0i64; n + 1];
            let mut result = 0i64;
            for i in 0..limit {
                new_dp.fill(NEG_INF);
                let mut x = NEG_INF;
                let mut y = NEG_INF;
                for j in i..n {
                    let v = nums[(base + j) % n] as i64;
                    let d = dp[j];
                    x = x.max(d - v);
                    y = y.max(d + v);
                    new_dp[j + 1] = new_dp[j].max(x + v).max(y - v);
                }
                std::mem::swap(&mut dp, &mut new_dp);
                result = result.max(dp[n]);
            }
            result
        };

        let mut min_idx = 0;
        for i in 1..n {
            if nums[i] < nums[min_idx] {
                min_idx = i;
            }
        }
        solve(min_idx).max(solve((min_idx + 1) % n))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3743](https://leetcode.cn/problems/maximize-cyclic-partition-score/description/) · [LeetCode #3743](https://leetcode.com/problems/maximize-cyclic-partition-score/description/)。
