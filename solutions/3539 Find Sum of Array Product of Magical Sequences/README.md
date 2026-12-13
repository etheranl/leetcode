# [3539. 魔法序列的数组乘积之和 (Find Sum of Array Product of Magical Sequences)](https://leetcode.cn/problems/find-sum-of-array-product-of-magical-sequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`位掩码`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-sum-of-array-product-of-magical-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/) | 源码：[JavaScript](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.js) · [Go](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.go) · [Rust](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>m</code> 和 <code>k</code>，和一个整数数组 <code>nums</code>。</p>
 一个整数序列 <code>seq</code>&nbsp;如果满足以下条件，被称为&nbsp;<strong>魔法</strong>&nbsp;序列：

<ul>
	<li><code>seq</code> 的序列长度为 <code>m</code>。</li>
	<li><code>0 &lt;= seq[i] &lt; nums.length</code></li>
	<li><code>2<sup>seq[0]</sup> + 2<sup>seq[1]</sup> + ... + 2<sup>seq[m - 1]</sup></code>&nbsp;的 <strong>二进制形式</strong> 有 <code>k</code> 个&nbsp;<strong>置位</strong>。</li>
</ul>

<p>这个序列的 <strong>数组乘积</strong> 定义为 <code>prod(seq) = (nums[seq[0]] * nums[seq[1]] * ... * nums[seq[m - 1]])</code>。</p>

<p>返回所有有效&nbsp;<strong>魔法&nbsp;</strong>序列的&nbsp;<strong>数组乘积&nbsp;</strong>的&nbsp;<strong>总和&nbsp;</strong>。</p>

<p>由于答案可能很大，返回结果对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong>。</p>

<p><strong>置位&nbsp;</strong>是指一个数字的二进制表示中值为 1 的位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">m = 5, k = 5, nums = [1,10,100,10000,1000000]</span></p>

<p><strong>输出:</strong> <span class="example-io">991600007</span></p>

<p><strong>解释:</strong></p>

<p>所有 <code>[0, 1, 2, 3, 4]</code> 的排列都是魔法序列，每个序列的数组乘积是 10<sup>13</sup>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">m = 2, k = 2, nums = [5,4,3,2,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">170</span></p>

<p><strong>解释:</strong></p>

<p>魔法序列有 <code>[0, 1]</code>，<code>[0, 2]</code>，<code>[0, 3]</code>，<code>[0, 4]</code>，<code>[1, 0]</code>，<code>[1, 2]</code>，<code>[1, 3]</code>，<code>[1, 4]</code>，<code>[2, 0]</code>，<code>[2, 1]</code>，<code>[2, 3]</code>，<code>[2, 4]</code>，<code>[3, 0]</code>，<code>[3, 1]</code>，<code>[3, 2]</code>，<code>[3, 4]</code>，<code>[4, 0]</code>，<code>[4, 1]</code>，<code>[4, 2]</code> 和 <code>[4, 3]</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">m = 1, k = 1, nums = [28]</span></p>

<p><strong>输出:</strong> <span class="example-io">28</span></p>

<p><strong>解释:</strong></p>

<p>唯一的魔法序列是 <code>[0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= m &lt;= 30</code></li>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 记忆化搜索

> **思考**
>
> 长度为 $m$ 的序列每位取自 $\textit{nums}$，序列乘积再按出现次数的二进制进位统计置位数，直接枚举序列不可行。
>
> 按 $\textit{nums}$ 的下标分配出现次数 $t$，方案数为 $\binom{j}{t} \cdot \textit{nums}[i]^t$，进位与置位由 $t+st$ 的奇偶与右移更新。记忆化 $\textit{dfs}(i,j,k,st)$，并预处理阶乘逆元以算组合数。

我们设计一个函数 $\textit{dfs}(i, j, k, st)$，表示当前处理到数组 $\textit{nums}$ 的第 $i$ 个元素，当前还需要从剩余的 $j$ 个位置中选择数字填入魔法序列，当前还需要满足二进制形式有 $k$ 个置位，当前上一位的进位为 $st$ 的方案数。那么答案为 $\textit{dfs}(0, m, k, 0)$。

函数 $\textit{dfs}(i, j, k, st)$ 的执行流程如下：

如果 $k < 0$ 或者 $i = n$ 且 $j > 0$，说明当前方案不可行，返回 $0$。

如果 $i = n$，说明已经处理完数组 $\textit{nums}$，我们需要检查当前进位 $st$ 中是否还有置位，如果有则需要减少 $k$。如果此时 $k = 0$，说明当前方案可行，返回 $1$，否则返回 $0$。

否则，我们枚举在位置 $i$ 选择 $t$ 个数字填入魔法序列（ $0 \leq t \leq j$），将 $t$ 个数字填入魔法序列的方案数为 $\binom{j}{t}$，数组乘积为 $\textit{nums}[i]^t$，更新进位为 $(t + st) >> 1$，更新需要满足的置位数为 $k - ((t + st) \& 1)$，递归调用 $\textit{dfs}(i + 1, j - t, k - ((t + st) \& 1), (t + st) >> 1)$。将所有 $t$ 的方案数累加即为 $\textit{dfs}(i, j, k, st)$。

为了高效计算组合数 $\binom{m}{n}$，我们预处理阶乘数组 $f$ 和阶乘的逆元数组 $g$，其中 $f[i] = i! \mod (10^9 + 7)$， $g[i] = (i!)^{-1} \mod (10^9 + 7)$。则 $\binom{m}{n} = f[m] \cdot g[n] \cdot g[m - n] \mod (10^9 + 7)$。

时间复杂度 $O(nm^3k)$，空间复杂度 $O(nm^2k)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $m$ 和 $k$ 分别是题目中的参数。

## Solution Explanation (English)

### Solution 1: Combinatorics + Memoized Search

> **Thinking**
>
> A sequence of length $m$ draws from $\textit{nums}$; the product’s contribution depends on the popcount of the frequency vector after binary carrying. Enumerating sequences is impossible.
>
> Assign a multiplicity $t$ to $\textit{nums}[i]$ with weight $\binom{j}{t} \cdot \textit{nums}[i]^t$. The carry and remaining popcount update from $t+st$. Memoize $\textit{dfs}(i,j,k,st)$ and invert factorials for the binomials.

We design a function $\textit{dfs}(i, j, k, st)$, which represents the number of ways when we are currently processing the $i$-th element of array $\textit{nums}$, still need to select numbers from the remaining $j$ positions to fill into the magical sequence, still need to satisfy having $k$ set bits in binary form, and the current carry from the previous bit is $st$. Then the answer is $\textit{dfs}(0, m, k, 0)$.

The execution process of function $\textit{dfs}(i, j, k, st)$ is as follows:

If $k < 0$ or $i = n$ and $j > 0$, it means the current solution is not feasible, return $0$.

If $i = n$, it means we have finished processing array $\textit{nums}$. We need to check if there are still set bits in the current carry $st$, and if so, we need to decrease $k$. If $k = 0$ at this point, it means the current solution is feasible, return $1$, otherwise return $0$.

Otherwise, we enumerate selecting $t$ numbers at position $i$ to fill into the magical sequence ($0 \leq t \leq j$). The number of ways to fill $t$ numbers into the magical sequence is $\binom{j}{t}$, the array product is $\textit{nums}[i]^t$, the updated carry is $(t + st) >> 1$, the updated number of required set bits is $k - ((t + st) \& 1)$, and we recursively call $\textit{dfs}(i + 1, j - t, k - ((t + st) \& 1), (t + st) >> 1)$. The sum of all $t$ solutions is $\textit{dfs}(i, j, k, st)$.

To efficiently compute the binomial coefficient $\binom{m}{n}$, we preprocess the factorial array $f$ and the inverse factorial array $g$, where $f[i] = i! \mod (10^9 + 7)$ and $g[i] = (i!)^{-1} \mod (10^9 + 7)$. Then $\binom{m}{n} = f[m] \cdot g[n] \cdot g[m - n] \mod (10^9 + 7)$.

The time complexity is $O(nm^3k)$, and the space complexity is $O(nm^2k)$, where $n$ is the length of array $\textit{nums}$, and $m$ and $k$ are the parameters in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m、k 与数组 nums"]) --> A["预处理阶乘逆元用于组合数计算"]
    A --> B["记忆化搜索 dfs(i, j, k, st)"]
    B --> C["枚举第 i 个数在序列中出现次数 t"]
    C --> D["计算二进制进位 (t + st) 更新置位计数"]
    D --> E["累乘组合数与 nums[i]^t 并汇总转移"]
    E --> Z(["返回满足条件的魔法乘积和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3539 Find Sum of Array Product of Magical Sequences.js](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/
 */

/**
 * @param {number} m
 * @param {number} k
 * @param {number[]} nums
 * @return {number}
 */
var magicalSum = function(m, k, nums) {
  const MOD = 1000000007n;
  const map = new Map();
  const n = nums.length;

  function bitCount(num) {
    let count = 0;
    while (num > 0) {
      count += num & 1;
      num >>= 1;
    }
    return count;
  }

  function modPow(base, exp) {
    let result = 1n;
    base = BigInt(base) % MOD;
    let e = BigInt(exp);
    while (e > 0n) {
      if (e & 1n) result = (result * base) % MOD;
      base = (base * base) % MOD;
      e >>= 1n;
    }
    return result;
  }

  const factorialCache = [1n];
  function factorial(n) {
    while (factorialCache.length <= n) {
      factorialCache.push(
        factorialCache[factorialCache.length - 1] * BigInt(factorialCache.length)
      );
    }
    return factorialCache[n];
  }

  function comb(n, r) {
    if (r > n || r < 0) return 0n;
    if (r === 0 || r === n) return 1n;
    return factorial(n) / (factorial(r) * factorial(n - r));
  }

  function dfs(remaining, oddNeeded, index, carry) {
    if (remaining < 0 || oddNeeded < 0 || remaining + bitCount(carry) < oddNeeded) {
      return 0n;
    }
    if (remaining === 0) {
      return bitCount(carry) === oddNeeded ? 1n : 0n;
    }
    if (index >= n) {
      return 0n;
    }

    const key = `${remaining},${oddNeeded},${index},${carry}`;
    if (map.has(key)) return map.get(key);

    let result = 0n;
    for (let take = 0; take <= remaining; take++) {
      const ways = (comb(remaining, take) * modPow(nums[index], take)) % MOD;
      const newCarry = carry + take;
      const contribution = dfs(
        remaining - take, oddNeeded - (newCarry % 2),
        index + 1, Math.floor(newCarry / 2),
      );
      result = (result + ways * contribution) % MOD;
    }

    map.set(key, result);
    return result;
  }

  return Number(dfs(m, k, 0, 0));
};
```

### Go

> 源码：[3539 Find Sum of Array Product of Magical Sequences.go](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/

const N = 31
const MOD = 1_000_000_007

var f [N]int64
var g [N]int64

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < N; i++ {
		f[i] = f[i-1] * int64(i) % MOD
		g[i] = qpow(f[i], MOD-2)
	}
}

func qpow(a, k int64) int64 {
	res := int64(1)
	for k > 0 {
		if k&1 == 1 {
			res = res * a % MOD
		}
		a = a * a % MOD
		k >>= 1
	}
	return res
}

func comb(m, n int) int64 {
	if n < 0 || n > m {
		return 0
	}
	return f[m] * g[n] % MOD * g[m-n] % MOD
}

func magicalSum(m int, k int, nums []int) int {
	n := len(nums)
	dp := make([][][][]int64, n+1)
	for i := 0; i <= n; i++ {
		dp[i] = make([][][]int64, m+1)
		for j := 0; j <= m; j++ {
			dp[i][j] = make([][]int64, k+1)
			for l := 0; l <= k; l++ {
				dp[i][j][l] = make([]int64, N)
				for s := 0; s < N; s++ {
					dp[i][j][l][s] = -1
				}
			}
		}
	}

	var dfs func(i, j, k, st int) int64
	dfs = func(i, j, k, st int) int64 {
		if k < 0 || (i == n && j > 0) {
			return 0
		}
		if i == n {
			for st > 0 {
				k -= st & 1
				st >>= 1
			}
			if k == 0 {
				return 1
			}
			return 0
		}
		if dp[i][j][k][st] != -1 {
			return dp[i][j][k][st]
		}
		res := int64(0)
		for t := 0; t <= j; t++ {
			nt := t + st
			nk := k - (nt & 1)
			p := qpow(int64(nums[i]), int64(t))
			tmp := comb(j, t) * p % MOD * dfs(i+1, j-t, nk, nt>>1) % MOD
			res = (res + tmp) % MOD
		}
		dp[i][j][k][st] = res
		return res
	}

	return int(dfs(0, m, k, 0))
}
```

### Rust

> 源码：[3539 Find Sum of Array Product of Magical Sequences.rs](./3539%20Find%20Sum%20of%20Array%20Product%20of%20Magical%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/

impl Solution {
    pub fn magical_sum(m: i32, k: i32, nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const N: usize = 31;

        fn qpow(mut a: i64, mut k: i64) -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while k > 0 {
                if k & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                k >>= 1;
            }
            res
        }

        let mut fact = [1i64; N];
        let mut inv_fact = [1i64; N];
        for i in 1..N {
            fact[i] = fact[i - 1] * (i as i64) % MOD;
            inv_fact[i] = qpow(fact[i], MOD - 2);
        }

        let comb = |mm: usize, nn: usize| -> i64 {
            if nn > mm {
                0
            } else {
                fact[mm] * inv_fact[nn] % MOD * inv_fact[mm - nn] % MOD
            }
        };

        let n = nums.len();
        let mu = m as usize;
        let ku = k as usize;

        let mut pows = vec![vec![1i64; mu + 1]; n];
        for i in 0..n {
            let base = nums[i] as i64 % MOD;
            for t in 1..=mu {
                pows[i][t] = pows[i][t - 1] * base % MOD;
            }
        }

        let mut dp = vec![vec![vec![vec![-1i64; N]; ku + 1]; mu + 1]; n + 1];

        #[allow(clippy::too_many_arguments)]
        fn dfs(
            i: usize,
            j: usize,
            k_rem: i32,
            st: usize,
            n: usize,
            pows: &[Vec<i64>],
            comb: &dyn Fn(usize, usize) -> i64,
            dp: &mut [Vec<Vec<Vec<i64>>>],
        ) -> i64 {
            if k_rem < 0 || (i == n && j > 0) {
                return 0;
            }
            if i == n {
                return if k_rem == st.count_ones() as i32 {
                    1
                } else {
                    0
                };
            }
            let ku = k_rem as usize;
            if dp[i][j][ku][st] != -1 {
                return dp[i][j][ku][st];
            }
            let mut res = 0i64;
            for t in 0..=j {
                let nt = t + st;
                let nk = k_rem - ((nt & 1) as i32);
                let tmp = comb(j, t) * pows[i][t] % MOD
                    * dfs(i + 1, j - t, nk, nt >> 1, n, pows, comb, dp)
                    % MOD;
                res = (res + tmp) % MOD;
            }
            dp[i][j][ku][st] = res;
            res
        }

        dfs(0, mu, k, 0, n, &pows, &comb, &mut dp) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3539](https://leetcode.cn/problems/find-sum-of-array-product-of-magical-sequences/description/) · [LeetCode #3539](https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/)。
