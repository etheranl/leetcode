# [1000. 合并石头的最低成本 (Minimum Cost to Merge Stones)](https://leetcode.cn/problems/minimum-cost-to-merge-stones/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-merge-stones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-merge-stones/description/) | 源码：[JavaScript](./1000%20Minimum%20Cost%20to%20Merge%20Stones.js) · [Go](./1000%20Minimum%20Cost%20to%20Merge%20Stones.go) · [Rust](./1000%20Minimum%20Cost%20to%20Merge%20Stones.rs)

## 题目描述

<p>有 <code>n</code> 堆石头排成一排，第 <code>i</code> 堆中有&nbsp;<code>stones[i]</code>&nbsp;块石头。</p>

<p>每次 <strong>移动</strong> 需要将 <strong>连续的</strong> <code>k</code> 堆石头合并为一堆，而这次移动的成本为这 <code>k</code> 堆中石头的总数。</p>

<p>返回把所有石头合并成一堆的最低成本。如果无法合并成一堆，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stones = [3,2,4,1], K = 2
<strong>输出：</strong>20
<strong>解释：</strong>
从 [3, 2, 4, 1] 开始。
合并 [3, 2]，成本为 5，剩下 [5, 4, 1]。
合并 [4, 1]，成本为 5，剩下 [5, 5]。
合并 [5, 5]，成本为 10，剩下 [10]。
总成本 20，这是可能的最小值。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stones = [3,2,4,1], K = 3
<strong>输出：</strong>-1
<strong>解释：</strong>任何合并操作后，都会剩下 2 堆，我们无法再进行合并。所以这项任务是不可能完成的。.
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>stones = [3,5,1,2,6], K = 3
<strong>输出：</strong>25
<strong>解释：</strong>
从 [3, 5, 1, 2, 6] 开始。
合并 [5, 1, 2]，成本为 8，剩下 [3, 8, 6]。
合并 [3, 8, 6]，成本为 17，剩下 [17]。
总成本 25，这是可能的最小值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == stones.length</code></li>
	<li><code>1 &lt;= n &lt;= 30</code></li>
	<li><code>1 &lt;= stones[i] &lt;= 100</code></li>
	<li><code>2 &lt;= k &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（区间 DP）+ 前缀和

> **思考**
>
> 枚举所有合并顺序可以给出答案，但 $n \le 30$ 时合法划分的数量随区间长度迅速增长，无法在时限内穷尽。任意一次操作只作用于连续 $K$ 堆，因此真正决定代价的是「某一段最终并成若干堆」这一子问题，而同一区间会被许多顺序重复计算。
>
> 注意到每次把 $K$ 堆合成一堆，堆数减少 $K-1$，故仅当 $(n-1)\bmod (K-1)=0$ 时才能并成一堆，否则直接返回 $-1$。可行时，将 $[i,j]$ 并成 $k$ 堆，等价于先把某一前缀并成 $1$ 堆、后缀并成 $k-1$ 堆；若要并成 $1$ 堆，则须先得到 $K$ 堆再付出该区间石子总和。
>
> 为此按区间长度递推 $f[i][j][k]$，并用前缀和 $s$ 在 $O(1)$ 内取出区间和。枚举断点 $h$ 时只取左段的 $f[i][h][1]$，与「一次只能合并连续堆」的约束一致，最终答案为 $f[1][n][1]$。

我们不妨记题目中的 $k$ 为 $K$，石头的堆数为 $n$。

定义 $f[i][j][k]$ 表示将区间 $[i, j]$ 中的石头合并成 $k$ 堆的最小成本。初始时 $f[i][i][1] = 0$，其他位置的值均为 $\infty$。

注意到 $k$ 的取值范围为 $[1, K]$，因此我们需要枚举 $k$ 的值。

对于 $f[i][j][k]$，我们可以枚举 $i \leq h \lt j$，将区间 $[i, j]$ 拆分成两个区间 $[i, h]$ 和 $[h + 1, j]$，然后将 $[i, h]$ 中的石头合并成 $1$ 堆，将 $[h + 1, j]$ 中的石头合并成 $k - 1$ 堆，最后将这两堆石头合并成一堆，这样就可以将区间 $[i, j]$ 中的石头合并成 $k$ 堆。因此，我们可以得到状态转移方程：

$$
f[i][j][k] = \min_{i \leq h < j} \{f[i][h][1] + f[h + 1][j][k - 1]\}
$$

我们将区间 $[i, j]$ 的 $K$ 堆石头合并成一堆，因此 $f[i][j][1] = f[i][j][K] + \sum_{t = i}^j \textit{stones}[t]$，其中 $\sum_{t = i}^j \textit{stones}[t]$ 表示区间 $[i, j]$ 中石头的总数。

最后答案即为 $f[1][n][1]$，其中 $n$ 为石头的堆数。

时间复杂度 $O(n^3k)$，空间复杂度 $O(n^2k)$。其中 $n$ 为石头的堆数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Enumerating every merge order is correct, but with $n \le 30$ the number of valid partitions grows too quickly to search. Each move only merges $K$ consecutive piles, so the cost is determined by subproblems of the form “turn a contiguous segment into a given number of piles,” and the same interval is reached by many orders.
>
> Each merge reduces the pile count by $K-1$, so a single pile exists only when $(n-1)\bmod (K-1)=0$; otherwise the answer is $-1$. When it is feasible, merging $[i,j]$ into $k$ piles means some prefix becomes $1$ pile and the suffix becomes $k-1$ piles; merging into $1$ pile means first obtaining $K$ piles and then paying the sum of that interval.
>
> We therefore fill $f[i][j][k]$ by increasing interval length and keep a prefix sum $s$ for $O(1)$ range sums. The split $h$ always uses $f[i][h][1]$ on the left, matching the consecutive-merge constraint. The answer is $f[1][n][1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 stones 与 k"]) --> A{"(n - 1) % (k - 1) 等于 0?"}
    A -->|"否"| B(["无法合并返回 -1"])
    A -->|"是"| C["计算前缀和 prefixSums"]
    C --> D["区间 DP 枚举区间 [i, j] 与步长 k-1 分割点 m"]
    D --> E["转移 dp[i][j] = min(dp[i][m] + dp[m+1][j])"]
    E --> F{"(j - i) % (k - 1) 等于 0?"}
    F -->|"是"| G["dp[i][j] 加上区间和 sum(i, j)"]
    F -->|"否"| D
    G --> Z(["返回 dp[0][n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1000 Minimum Cost to Merge Stones.js](./1000%20Minimum%20Cost%20to%20Merge%20Stones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-merge-stones/description/
 */

/**
 * @param {number[]} stones
 * @param {number} k
 * @return {number}
 */
var mergeStones = function(stones, k) {
  const n = stones.length;
  if ((n - 1) % (k - 1) !== 0) return -1;

  const prefixSums = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    prefixSums[i + 1] = prefixSums[i] + stones[i];
  }

  const dp = new Array(n).fill().map(() => new Array(n).fill(0));

  for (let len = k; len <= n; len++) {
    for (let start = 0; start + len <= n; start++) {
      const end = start + len - 1;
      dp[start][end] = Infinity;

      for (let mid = start; mid < end; mid += k - 1) {
        dp[start][end] = Math.min(
          dp[start][end],
          dp[start][mid] + dp[mid + 1][end]
        );
      }

      if ((len - 1) % (k - 1) === 0) {
        dp[start][end] += prefixSums[end + 1] - prefixSums[start];
      }
    }
  }

  return dp[0][n - 1];
};
```

### Go

> 源码：[1000 Minimum Cost to Merge Stones.go](./1000%20Minimum%20Cost%20to%20Merge%20Stones.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-merge-stones/description/

func mergeStones(stones []int, K int) int {
	n := len(stones)
	if (n-1)%(K-1) != 0 {
		return -1
	}
	s := make([]int, n+1)
	for i, x := range stones {
		s[i+1] = s[i] + x
	}
	f := make([][][]int, n+1)
	for i := range f {
		f[i] = make([][]int, n+1)
		for j := range f[i] {
			f[i][j] = make([]int, K+1)
			for k := range f[i][j] {
				f[i][j][k] = 1 << 20
			}
		}
	}
	for i := 1; i <= n; i++ {
		f[i][i][1] = 0
	}
	for l := 2; l <= n; l++ {
		for i := 1; i <= n-l+1; i++ {
			j := i + l - 1
			for k := 2; k <= K; k++ {
				for h := i; h < j; h++ {
					f[i][j][k] = min(f[i][j][k], f[i][h][k-1]+f[h+1][j][1])
				}
			}
			f[i][j][1] = f[i][j][K] + s[j] - s[i-1]
		}
	}
	return f[1][n][1]
}
```

### Rust

> 源码：[1000 Minimum Cost to Merge Stones.rs](./1000%20Minimum%20Cost%20to%20Merge%20Stones.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-merge-stones/description/

// See <https://leetcode.com/problems/minimum-cost-to-merge-stones/discuss/247567/JavaC%2B%2BPython-DP>.

use std::num::NonZeroUsize;

impl Solution {
    pub fn merge_stones(stones: Vec<i32>, k: i32) -> i32 {
        let n = stones.len();
        let k = k.cast_unsigned() as usize;
        let k_minus_1 = NonZeroUsize::new(k - 1).unwrap();

        if (n - 1) % k_minus_1 == 0 {
            let mut sums = stones;
            let mut sum = 0;

            for target in &mut sums {
                sum += *target;
                *target = sum;
            }

            let mut cache = vec![0; n * n];

            for length in k..=n {
                for start in 0..=n - length {
                    let mut result = u32::MAX;

                    for split in (1..length).step_by(k_minus_1.get()) {
                        result = result
                            .min(cache[n * (split - 1) + start] + cache[n * (length - split - 1) + start + split]);
                    }

                    if (length - 1) % k_minus_1 == 0 {
                        result += (sums[start + length - 1] - sums.get(start.wrapping_sub(1)).copied().unwrap_or(0))
                            .cast_unsigned();
                    }

                    cache[n * (length - 1) + start] = result;
                }
            }

            cache[n * (n - 1)] as _
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1000](https://leetcode.cn/problems/minimum-cost-to-merge-stones/description/) · [LeetCode #1000](https://leetcode.com/problems/minimum-cost-to-merge-stones/description/)。
