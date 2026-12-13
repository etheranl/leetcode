# [4081. 选择质数子集 II (Prime Subset Selection II)](https://leetcode.cn/problems/prime-subset-selection-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`数论`、`筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-subset-selection-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-subset-selection-ii/description/) | 源码：[JavaScript](./4081%20Prime%20Subset%20Selection%20II.js) · [Go](./4081%20Prime%20Subset%20Selection%20II.go) · [Rust](./4081%20Prime%20Subset%20Selection%20II.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>s</code>。</p>

<p>考虑所有小于等于 <code>n</code> 的<strong>&nbsp;质数&nbsp;</strong>。从这些质数中选择一个&nbsp;<strong>子集&nbsp;</strong>，并满足以下条件：</p>

<ul>
	<li>每个质数&nbsp;<strong>最多只能选择一次</strong>。</li>
	<li>在所选质数的<strong>&nbsp;总和</strong>&nbsp;不超过 <code>s</code> 的前提下，使总和&nbsp;<strong>尽可能大</strong>。</li>
	<li>在总和达到<strong>&nbsp;最大值</strong>&nbsp;的所有子集中，选择包含质数数量&nbsp;<strong>最少&nbsp;</strong>的子集。</li>
	<li>如果仍有多个子集满足条件，则将各子集中的元素按递增顺序排列，并选择&nbsp;<strong>字典序最小&nbsp;</strong>的数组。</li>
</ul>

<p>返回一个包含所选质数的整数数组，并按<strong>&nbsp;递增&nbsp;</strong>顺序排列。如果不存在合法的&nbsp;<strong>非空</strong>&nbsp;子集，则返回空数组。</p>

<p><strong>质数&nbsp;</strong>是大于 1 且只有 1 和它本身两个因数的自然数。</p>

<p><strong>子集&nbsp;</strong>是从一个集合中选择零个或多个不同元素得到的集合。</p>

<p>如果数组 <code>a</code> 和数组 <code>b</code> 在第一个不同的位置上，<code>a</code> 中的元素更小，则称 <code>a</code> 的&nbsp;<strong>字典序更小</strong>。如果在较短数组的长度范围内所有元素都相同，则较短的数组字典序更小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7, s = 20</span></p>

<p><strong>输出：</strong> <span class="example-io">[2, 3, 5, 7]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>小于等于 <code>n = 7</code> 的质数为 2、3、5 和 7。</li>
	<li>这些质数的总和为 <code>2 + 3 + 5 + 7 = 17</code>，小于等于 <code>s = 20</code>。</li>
	<li>因此，答案为 <code>[2, 3, 5, 7]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 15, s = 18</span></p>

<p><strong>输出：</strong> <span class="example-io">[5,13]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>小于等于 15 的质数为 2、3、5、7、11 和 13。</li>
	<li>总和为 18 的子集包括 <code>[5, 13]</code>、<code>[7, 11]</code>、<code>[2, 3, 13]</code> 和 <code>[2, 5, 11]</code>。由于该总和恰好等于 <code>s</code>，因此 18 是可能达到的最大总和。</li>
	<li>在这些子集中，<code>[5, 13]</code> 和 <code>[7, 11]</code> 包含的质数最少，均为两个。</li>
	<li>在这两个子集中，<code>[5, 13]</code> 的字典序更小，因为它的第一个元素 5 小于 7。因此，答案为 <code>[5, 13]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, s = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最小的质数是 2，大于 <code>s = 1</code>。</li>
	<li>因此，无法选择任何质数，答案为空数组。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= s &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：线性筛 + 倒序 0-1 背包

> **思考**
>
> 题目有三个优先级依次递减的目标：① 总和 $\le s$ 且尽可能大；② 所选质数个数尽可能少；③ 升序排列后字典序最小。
>
> $n, s \le 1000$，不超过 $n$ 的质数个数 $m \le 168$，可以做标准的 0-1 背包统计「凑出每个和所需的最少质数个数」。
>
> 为了在还原方案时保证升序字典序最小，应当从小质数到大质数依次贪心决定「能选就选」。这要求我们在决定是否选取第 $i$ 个质数 $p_i$ 时，能够立即查询后缀 $p_{i+1..m-1}$ 是否能以最优个数凑出剩余和 $\textit{target} - p_i$——因此直接**倒序**做 0-1 背包 DP 即可。

算法分为三步：

1. **线性筛求质数**：利用最小质因数数组 $\textit{spf}$ 在 $O(n)$ 时间内筛出所有不超过 $n$ 的质数，按升序存入 $\textit{primes}$，设其长度为 $m$。
2. **倒序 0-1 背包**：定义 $\textit{dp}[i][j]$（代码中使用步长为 $s + 1$ 的一维 `Int16Array` 平铺存储）表示从后缀 $\textit{primes}[i..m-1]$ 中选出若干质数，恰好凑出总和 $j$ 所需的最少质数个数；不可达时记为 $\textit{INF} = 10000$。初始 $\textit{dp}[m][0] = 0$，其余为 $\textit{INF}$。倒序枚举 $i = m - 1, \ldots, 0$，对每个 $j \in [0, s]$ 转移：
   $$\textit{dp}[i][j] = \min\big(\textit{dp}[i + 1][j],\ \textit{dp}[i + 1][j - p] + 1\big) \quad (j \ge p = \textit{primes}[i])$$
3. **确定最大可达和并贪心还原字典序最小方案**：从 $j = s$ 向下找到第一个满足 $\textit{dp}[0][j] < \textit{INF}$ 的值作为最大总和 $\textit{target}$。随后正序枚举 $i = 0, \ldots, m - 1$：若 $\textit{target} < \textit{primes}[i]$，后续质数更大，直接终止；否则只要满足 $\textit{dp}[i + 1][\textit{target} - p] = \textit{dp}[i][\textit{target}] - 1$，说明选取当前更小的质数 $p$ 仍能达成最少个数，且字典序必然优于不选 $p$，因此将 $p$ 加入答案并更新 $\textit{target} \leftarrow \textit{target} - p$。

时间复杂度 $O(n + m s)$，空间复杂度 $O(n + m s)$。其中 $m = \pi(n) = O(n / \log n)$ 是不超过 $n$ 的质数个数。

## Solution Explanation (English)

### Solution 1: Linear Sieve + Reverse 0-1 Knapsack

> **Thinking**
>
> The problem specifies three objectives in decreasing order of priority: (1) the sum is $\le s$ and as large as possible; (2) the number of chosen primes is as small as possible; (3) the resulting ascending array is lexicographically smallest.
>
> Since $n, s \le 1000$, the number of primes not exceeding $n$ is $m \le 168$, so we can run a standard 0-1 knapsack to compute the "minimum number of primes needed to form each sum."
>
> To guarantee the lexicographically smallest ascending solution during reconstruction, we should greedily consider primes from smallest to largest and "pick whenever possible." This requires checking immediately, when deciding whether to pick the $i$-th prime $p_i$, whether the suffix $p_{i+1..m-1}$ can form the remaining sum $\textit{target} - p_i$ with the optimal count—hence we simply run the 0-1 knapsack DP in **reverse** order.

The algorithm has three steps:

1. **Linear Sieve for Primes**: Use a smallest-prime-factor array $\textit{spf}$ to sieve all primes not exceeding $n$ in $O(n)$ time, storing them in ascending order in $\textit{primes}$ of length $m$.
2. **Reverse 0-1 Knapsack**: Define $\textit{dp}[i][j]$ (flattened in a 1D `Int16Array` with stride $s + 1$ in the code) as the minimum number of primes from the suffix $\textit{primes}[i..m-1]$ needed to sum to exactly $j$, using $\textit{INF} = 10000$ for unreachable states. Initialize $\textit{dp}[m][0] = 0$ and all other entries to $\textit{INF}$. Iterate in reverse for $i = m - 1, \ldots, 0$, transitioning for each $j \in [0, s]$:
   $$\textit{dp}[i][j] = \min\big(\textit{dp}[i + 1][j],\ \textit{dp}[i + 1][j - p] + 1\big) \quad (j \ge p = \textit{primes}[i])$$
3. **Find the Maximum Reachable Sum and Greedily Reconstruct the Lexicographically Smallest Subset**: Scan down from $j = s$ to find the first value satisfying $\textit{dp}[0][j] < \textit{INF}$ as the maximum sum $\textit{target}$. Then iterate forward for $i = 0, \ldots, m - 1$: if $\textit{target} < \textit{primes}[i]$, all subsequent primes are larger so terminate immediately; otherwise, whenever $\textit{dp}[i + 1][\textit{target} - p] = \textit{dp}[i][\textit{target}] - 1$, picking the smaller prime $p$ still achieves the minimum count and is strictly lexicographically better than skipping $p$, so append $p$ to the answer and update $\textit{target} \leftarrow \textit{target} - p$.

The time complexity is $O(n + m s)$, and the space complexity is $O(n + m s)$, where $m = \pi(n) = O(n / \log n)$ is the number of primes not exceeding $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与总和上限 s"]) --> A["线性筛求出不超过 n 的升序质数表 primes"]
    A --> B["从大到小倒序做 0-1 背包记录凑出各和的最少个数"]
    B --> C["确定最大可达和 targetSum 与最少质数个数 minCnt"]
    C --> D["从小到大贪心枚举质数 p_i 判断能否入选"]
    D --> E{"后缀 DP 可用剩余个数凑出剩余和?"}
    E -->|"是"| F["选入 p_i 并扣减目标和与剩余个数"]
    E -->|"否"| D
    F --> D
    D -->|"构造完成"| Z(["返回字典序最小质数子集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4081 Prime Subset Selection II.js](./4081%20Prime%20Subset%20Selection%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-subset-selection-ii/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
var maxPrimeSubset = function(n, s) {
  const spf = new Int32Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > n || p > spf[i]) break;
      spf[i * p] = p;
    }
  }

  const m = primes.length;
  const stride = s + 1;
  const INF = 10000;
  const dp = new Int16Array((m + 1) * stride).fill(INF);
  dp[m * stride] = 0;

  for (let i = m - 1; i >= 0; i--) {
    const p = primes[i];
    const curOff = i * stride;
    const nxtOff = (i + 1) * stride;
    for (let j = 0; j <= s; j++) {
      let best = dp[nxtOff + j];
      if (j >= p) {
        const take = dp[nxtOff + j - p] + 1;
        if (take < best) best = take;
      }
      dp[curOff + j] = best;
    }
  }

  let target = 0;
  for (let j = s; j >= 0; j--) {
    if (dp[j] < INF) {
      target = j;
      break;
    }
  }

  const result = [];
  for (let i = 0; i < m; i++) {
    const p = primes[i];
    if (target < p) break;
    if (dp[(i + 1) * stride + target - p] === dp[i * stride + target] - 1) {
      result.push(p);
      target -= p;
    }
  }
  return result;
};
```

### Go

> 源码：[4081 Prime Subset Selection II.go](./4081%20Prime%20Subset%20Selection%20II.go)

```go
// @desc see:https://leetcode.com/problems/prime-subset-selection-ii/description/

import (
	"math"
	"sort"
)
const mx = 1001
var np = [mx]bool{}
var primes []int

func init() {
	for i := 2; i < mx; i++ {
		if !np[i] {
			primes = append(primes, i)
			for j := i * i; j < mx; j += i {
				np[j] = true
			}
		}
	}
}

func maxPrimeSubset(n int, s int) (ans []int) {
	m := sort.SearchInts(primes, n+1)

	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, s+1)
		for j := range f[i] {
			f[i][j] = math.MaxInt / 2 // 避免加法溢出
		}
	}
	f[m][0] = 0

	// 倒着 DP，这样可以正序输出方案，且保证越靠前的质数越小
	for i := m - 1; i >= 0; i-- {
		x := primes[i]
		for j := range s + 1 {
			if j < x {
				f[i][j] = f[i+1][j]
			} else {
				f[i][j] = min(f[i+1][j], f[i+1][j-x]+1)
			}
		}
	}

	j := s
	for j > 0 && f[0][j] == math.MaxInt/2 {
		j--
	}

	for i := 0; j > 0; i++ {
		x := primes[i]
		// 靠前的质数越小越好，f[i+1][j-x]+1 = f[i+1][j] 的时候要选
		if f[i+1][j-x]+1 <= f[i+1][j] {
			ans = append(ans, x)
			j -= x
		}
	}

	return
}
```

### Rust

> 源码：[4081 Prime Subset Selection II.rs](./4081%20Prime%20Subset%20Selection%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-subset-selection-ii/description/

use std::sync::OnceLock;

impl Solution {
    pub fn max_prime_subset(n: i32, s: i32) -> Vec<i32> {
        static PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let primes = PRIMES.get_or_init(|| {
            const MX: usize = 1001;
            let mut np = [false; MX];
            let mut ps = Vec::new();
            for i in 2..MX {
                if !np[i] {
                    ps.push(i as i32);
                    let mut j = i * i;
                    while j < MX {
                        np[j] = true;
                        j += i;
                    }
                }
            }
            ps
        });

        let m = primes.partition_point(|&p| p <= n);
        let s = s as usize;
        const INF: i32 = i32::MAX / 2;

        let mut f = vec![vec![INF; s + 1]; m + 1];
        f[m][0] = 0;

        for i in (0..m).rev() {
            let x = primes[i] as usize;
            for j in 0..=s {
                if j < x {
                    f[i][j] = f[i + 1][j];
                } else {
                    f[i][j] = f[i + 1][j].min(f[i + 1][j - x] + 1);
                }
            }
        }

        let mut j = s;
        while j > 0 && f[0][j] == INF {
            j -= 1;
        }

        let mut ans = Vec::new();
        let mut i = 0;
        while j > 0 {
            let x = primes[i] as usize;
            if j >= x && f[i + 1][j - x] + 1 <= f[i + 1][j] {
                ans.push(primes[i]);
                j -= x;
            }
            i += 1;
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
- 题目来源：[力扣中文 #4081](https://leetcode.cn/problems/prime-subset-selection-ii/description/) · [LeetCode #4081](https://leetcode.com/problems/prime-subset-selection-ii/description/)。
