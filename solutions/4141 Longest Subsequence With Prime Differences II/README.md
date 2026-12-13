# [4141. 质数差的最长子序列 II (Longest Subsequence With Prime Differences II)](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`数学`、`数论`、`素性测试`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/) | 源码：[JavaScript](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.js) · [Go](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.go) · [Rust](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong>子序列&nbsp;</strong>中每一对&nbsp;<strong>相邻&nbsp;</strong>元素之间的&nbsp;<strong>绝对&nbsp;</strong>差值都是一个&nbsp;<strong>质数 </strong>，那么称它为 <strong>好的&nbsp;</strong>。</p>

<p>换句话说，如果一个子序列是 <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>，其中 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>，那么对于每个 <code>2 &lt;= j &lt;= k</code>，<code>abs(nums[i<sub>j</sub>] - nums[i<sub>j-1</sub>])</code> 必须是质数。</p>


<p>仅包含单个元素的子序列总是被认为是好子序列。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长好子序列&nbsp;</strong>的长度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。</li>
	<li><strong>质数&nbsp;</strong>是指大于 1 的自然数，且只有 1 和它自身两个因数。</li>
	<li>这里，<code>abs(x - y)</code> 表示 <code>x</code> 与 <code>y</code> 之间的绝对差值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,6,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code> 和 <code>abs(6 - 4) = 2</code>。3 和 2 都是质数。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,10,9,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[1, 4, 9, 6]</code>。</li>
	<li>相邻元素之间的绝对差值分别为 <code>abs(4 - 1) = 3</code>、<code>abs(9 - 4) = 5</code> 和 <code>abs(6 - 9) = 3</code>。它们全部都是质数。</li>
	<li>因此，答案为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：按长度分桶的动态规划 + 确定性 Miller–Rabin 素性测试

> **思考**
>
> 数组长度 $n \le 1000$，适合采用 $O(n^2)$ 级别的 LIS 风格动态规划；但元素值高达 $10^7$，若对 $10^7$ 做全局埃氏筛，时间和空间开销偏大。
>
> 实际上最多只会检验 $\binom{n}{2} \le 5 \times 10^5$ 对差值是否为质数。用「前 10 个小质数试除 + 底数为 `{2, 7, 61}` 的确定性 Miller–Rabin 素性测试」，无需开大筛表就能对 $10^7$ 以内的差值做 $O(\log U)$ 精确判质。
>
> 同时把已处理的数按其最长好子序列长度分桶存放，查询时从当前最大长度 `maxLen` 往下找，一旦找到合法前驱即可立即剪枝退出。

#### 1. 确定性素性测试 `isPrime(x)`

差值 $\textit{diff} = |x - y| < 10^7$：

- 先特判 $< 2$ 与前 $10$ 个质数 $\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\}$ 的整除性，快速排除绝大多数合数；若通过且 $x < 31^2 = 961$，则必为质数。
- 对更大的奇数 $x$，分解 $x - 1 = d \cdot 2^s$（$d$ 为奇数），用底数 `bases = [2, 7, 61]` 执行 Miller–Rabin 测试（该底数组对所有 $32$ 位整数均 100% 确定正确）。因 $x < 10^7$，平方取模中间结果不超过 $10^{14} < 2^{53}$，普通 `Number` 运算即可精确完成，无需 `BigInt`。

#### 2. 按长度分桶 DP

维护 `buckets[len]` 存储所有以该值为结尾的最长好子序列长度恰好为 `len` 的元素，以及当前全局最大长度 `maxLen`。

从左到右遍历 $x = \textit{nums}[i]$：

- 初始令 `best = 1`，从 `len = maxLen` 递减枚举到 `1`；
- 遍历 `buckets[len]` 中的元素 $y$，若 `isPrime(|x - y|)` 成立，则 `best = len + 1` 即为以 $x$ 结尾的最优长度，立刻跳出两层循环；
- 更新 `maxLen = max(maxLen, best)`，并将 $x$ 加入 `buckets[best]`。

遍历结束后 `maxLen` 即为答案。

时间复杂度 $O(n^2 \log U)$（最坏情况下检验 $O(n^2)$ 对差值，每次素性测试 $O(\log U)$，分桶倒序剪枝使实际运行远快于最坏情况），空间复杂度 $O(n)$。其中 $n$ 是数组 `nums` 的长度，$U = \max(\textit{nums})$。

## Solution Explanation (English)

### Solution 1: Length-Bucketed Dynamic Programming + Deterministic Miller–Rabin Primality Test

> **Thinking**
>
> With array length $n \le 1000$, an $O(n^2)$ LIS-style dynamic programming approach is appropriate; however, values can be up to $10^7$, so building a global Sieve of Eratosthenes up to $10^7$ would incur noticeable time and space overhead.
>
> In fact, we test at most $\binom{n}{2} \le 5 \times 10^5$ differences for primality. Using trial division by the first 10 small primes together with deterministic Miller–Rabin primality testing using bases `{2, 7, 61}` accurately tests differences up to $10^7$ in $O(\log U)$ time without allocating a large sieve table.
>
> Meanwhile, grouping processed elements into buckets by the length of the longest good subsequence ending at them lets us search downward from the current `maxLen` and prune immediately once a valid predecessor is found.

#### 1. Deterministic Primality Test `isPrime(x)`

The difference satisfies $\textit{diff} = |x - y| < 10^7$:

- First handle $< 2$ and divisibility by the first $10$ primes $\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\}$ to quickly filter out most composite numbers; if $x$ passes and $x < 31^2 = 961$, it must be prime.
- For larger odd $x$, factor $x - 1 = d \cdot 2^s$ ($d$ odd) and run Miller–Rabin with bases `bases = [2, 7, 61]` (which is 100% deterministic for all $32$-bit integers). Since $x < 10^7$, intermediate squared-modulo values do not exceed $10^{14} < 2^{53}$, so standard `Number` arithmetic is exact without `BigInt`.

#### 2. Length-Bucketed DP

Maintain `buckets[len]` storing all processed elements whose longest good subsequence length is `len`, along with the current global maximum `maxLen`.

Iterate $x = \textit{nums}[i]$ from left to right:

- Initialize `best = 1`, and iterate `len` downward from `maxLen` to `1`;
- Check each element $y$ in `buckets[len]`: if `isPrime(|x - y|)` holds, then `best = len + 1` is the optimal length ending at $x$, so break out of both loops immediately;
- Update `maxLen = max(maxLen, best)` and append $x$ to `buckets[best]`.

After the loop, `maxLen` is the answer.

The time complexity is $O(n^2 \log U)$ (at most $O(n^2)$ difference checks in the worst case, each taking $O(\log U)$ for primality testing, while downward bucket pruning makes it much faster in practice), and the space complexity is $O(n)$, where $n$ is the length of `nums` and $U = \max(\textit{nums})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["构造前 10 个质数试除加底数 2、7、61 的 Miller-Rabin 判素函数"]
    A --> B["初始化按长度分桶或位置 DP 数组记录最长子序列长度"]
    B --> C["枚举前驱 j 小于 i 判断绝对差 |nums[i] - nums[j]| 是否为质数"]
    C --> D{"差值为质数?"}
    D -->|"是"| E["用 dp[j] + 1 转移更新 dp[i] 与全局最大值"]
    D -->|"否"| C
    E --> C
    C -->|"枚举完成"| Z(["返回最长子序列长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4141 Longest Subsequence With Prime Differences II.js](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function(nums) {
  function modPow(base, exp, mod) {
    let res = 1;
    base %= mod;
    while (exp > 0) {
      if (exp & 1) res = (res * base) % mod;
      base = (base * base) % mod;
      exp >>>= 1;
    }
    return res;
  }

  function isPrime(x) {
    if (x < 2) return false;
    if (x === 2 || x === 3 || x === 5 || x === 7 || x === 11 || x === 13 || x === 17 || x === 19 || x === 23 || x === 29) return true;
    if (x % 2 === 0 || x % 3 === 0 || x % 5 === 0 || x % 7 === 0 || x % 11 === 0 || x % 13 === 0 || x % 17 === 0 || x % 19 === 0 || x % 23 === 0 || x % 29 === 0) return false;
    if (x < 961) return true;
    let d = x - 1, s = 0;
    while ((d & 1) === 0) {
      d >>>= 1;
      s++;
    }
    const bases = [2, 7, 61];
    for (let i = 0; i < 3; i++) {
      let v = modPow(bases[i], d, x);
      if (v === 1 || v === x - 1) continue;
      let comp = true;
      for (let r = 1; r < s; r++) {
        v = (v * v) % x;
        if (v === x - 1) {
          comp = false;
          break;
        }
      }
      if (comp) return false;
    }
    return true;
  }

  const n = nums.length;
  const buckets = [[], []];
  let maxLen = 0;

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    let best = 1;
    for (let len = maxLen; len >= 1; len--) {
      const bucket = buckets[len];
      let found = false;
      for (let j = 0; j < bucket.length; j++) {
        const y = bucket[j];
        const diff = x >= y ? x - y : y - x;
        if (isPrime(diff)) {
          best = len + 1;
          found = true;
          break;
        }
      }
      if (found) break;
    }
    if (best > maxLen) {
      maxLen = best;
      if (!buckets[best]) buckets[best] = [];
    }
    buckets[best].push(x);
  }
  return maxLen;
};
```

### Go

> 源码：[4141 Longest Subsequence With Prime Differences II.go](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/

func longestGoodSubsequence(nums []int) int {
	modPow := func(base, exp, mod int64) int64 {
		var res int64 = 1
		base %= mod
		for exp > 0 {
			if exp&1 == 1 {
				res = (res * base) % mod
			}
			base = (base * base) % mod
			exp >>= 1
		}
		return res
	}

	isPrime := func(x int) bool {
		if x < 2 {
			return false
		}
		if x == 2 || x == 3 || x == 5 || x == 7 || x == 11 || x == 13 || x == 17 || x == 19 || x == 23 || x == 29 {
			return true
		}
		if x%2 == 0 || x%3 == 0 || x%5 == 0 || x%7 == 0 || x%11 == 0 || x%13 == 0 || x%17 == 0 || x%19 == 0 || x%23 == 0 || x%29 == 0 {
			return false
		}
		if x < 961 {
			return true
		}
		d := int64(x - 1)
		s := 0
		for d&1 == 0 {
			d >>= 1
			s++
		}
		x64 := int64(x)
		bases := [3]int64{2, 7, 61}
		for _, a := range bases {
			v := modPow(a, d, x64)
			if v == 1 || v == x64-1 {
				continue
			}
			comp := true
			for r := 1; r < s; r++ {
				v = (v * v) % x64
				if v == x64-1 {
					comp = false
					break
				}
			}
			if comp {
				return false
			}
		}
		return true
	}

	buckets := make([][]int, 2)
	maxLen := 0

	for _, x := range nums {
		best := 1
		for length := maxLen; length >= 1; length-- {
			bucket := buckets[length]
			found := false
			for _, y := range bucket {
				diff := x - y
				if diff < 0 {
					diff = -diff
				}
				if isPrime(diff) {
					best = length + 1
					found = true
					break
				}
			}
			if found {
				break
			}
		}
		if best > maxLen {
			maxLen = best
			for len(buckets) <= best {
				buckets = append(buckets, nil)
			}
		}
		buckets[best] = append(buckets[best], x)
	}
	return maxLen
}
```

### Rust

> 源码：[4141 Longest Subsequence With Prime Differences II.rs](./4141%20Longest%20Subsequence%20With%20Prime%20Differences%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/

impl Solution {
    pub fn longest_good_subsequence(nums: Vec<i32>) -> i32 {
        fn mod_pow(base: u64, mut exp: u64, m: u64) -> u64 {
            let mut res = 1u128;
            let m128 = m as u128;
            let mut b128 = (base % m) as u128;
            while exp > 0 {
                if exp & 1 == 1 {
                    res = (res * b128) % m128;
                }
                b128 = (b128 * b128) % m128;
                exp >>= 1;
            }
            res as u64
        }

        fn is_prime(x: u64) -> bool {
            if x < 2 {
                return false;
            }
            const SMALL: [u64; 10] = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
            for &p in &SMALL {
                if x == p {
                    return true;
                }
                if x % p == 0 {
                    return false;
                }
            }
            if x < 961 {
                return true;
            }
            let mut d = x - 1;
            let mut s = 0u32;
            while d & 1 == 0 {
                d >>= 1;
                s += 1;
            }
            for &a in &[2u64, 7, 61] {
                let mut v = mod_pow(a, d, x);
                if v == 1 || v == x - 1 {
                    continue;
                }
                let mut comp = true;
                for _ in 1..s {
                    v = ((v as u128 * v as u128) % x as u128) as u64;
                    if v == x - 1 {
                        comp = false;
                        break;
                    }
                }
                if comp {
                    return false;
                }
            }
            true
        }

        let mut buckets: Vec<Vec<i32>> = vec![Vec::new(), Vec::new()];
        let mut max_len = 0usize;

        for &x in &nums {
            let mut best = 1usize;
            for len in (1..=max_len).rev() {
                if buckets[len]
                    .iter()
                    .any(|&y| is_prime((x as i64 - y as i64).unsigned_abs()))
                {
                    best = len + 1;
                    break;
                }
            }
            if best > max_len {
                max_len = best;
                while buckets.len() <= best {
                    buckets.push(Vec::new());
                }
            }
            buckets[best].push(x);
        }

        max_len as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目来源：[力扣中文 #4141](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-ii/description/) · [LeetCode #4141](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/)。
