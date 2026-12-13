# [1735. 生成乘积数组的方案数 (Count Ways to Make Array With Product)](https://leetcode.cn/problems/count-ways-to-make-array-with-product/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`数论`、`质因数分解`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-make-array-with-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-make-array-with-product/description/) | 源码：[JavaScript](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.js) · [Go](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.go) · [Rust](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.rs)

## 题目描述

<p>给你一个二维整数数组 <code>queries</code> ，其中 <code>queries[i] = [n<sub>i</sub>, k<sub>i</sub>]</code> 。第 <code>i</code> 个查询 <code>queries[i]</code> 要求构造长度为 <code>n<sub>i</sub></code> 、每个元素都是正整数的数组，且满足所有元素的乘积为 <code>k<sub>i</sub></code><sub> </sub>，请你找出有多少种可行的方案。由于答案可能会很大，方案数需要对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 。</p>

<p>请你返回一个整数数组<em> </em><code>answer</code>，满足<em> </em><code>answer.length == queries.length</code> ，其中<em> </em><code>answer[i]</code>是第<em> </em><code>i</code> 个查询的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>queries = [[2,6],[5,1],[73,660]]
<b>输出：</b>[4,1,50734910]
<b>解释：</b>每个查询之间彼此独立。
[2,6]：总共有 4 种方案得到长度为 2 且乘积为 6 的数组：[1,6]，[2,3]，[3,2]，[6,1]。
[5,1]：总共有 1 种方案得到长度为 5 且乘积为 1 的数组：[1,1,1,1,1]。
[73,660]：总共有 1050734917 种方案得到长度为 73 且乘积为 660 的数组。1050734917 对 10<sup>9</sup> + 7 取余得到 50734910 。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<b>输入：</b>queries = [[1,1],[2,2],[3,3],[4,4],[5,5]]
<b>输出：</b>[1,2,3,10,5]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= queries.length <= 10<sup>4</sup> </code></li>
	<li><code>1 <= n<sub>i</sub>, k<sub>i</sub> <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：质因数分解 + 组合数学

> **思考**
>
> 每个询问要把乘积 $k$ 拆成 $n$ 个正整数。枚举因子分配在 $k\le 10^4$ 且询问多时过慢。
>
> 将 $k$ 质因数分解后，各质数指数独立：把 $x$ 个相同质因子放入 $n$ 个可空位置，方案为 $C_{x+n-1}^{n-1}$。
>
> 预处理阶乘、逆元与每个 $k$ 的指数表，询问时把各指数的组合数相乘取模。

我们可以对 $k$ 进行质因数分解，即 $k = p_1^{x_1} \times p_2^{x_2} \times \cdots \times p_m^{x_m}$，其中 $p_i$ 为质数，而 $x_i$ 为 $p_i$ 的指数。那么题目实际上等价于：把 $x_1$ 个 $p_1$, $x_2$ 个 $p_2$, $\cdots$, $x_m$ 个 $p_m$ 分别放到 $n$ 个位置上，单个位置可以为空，问有多少种方案。

根据组合数学的知识，我们把 $x$ 个球放入 $n$ 个盒子中，有两种情况：

如果盒子不能为空，那么方案数为 $C_{x-1}^{n-1}$，这里是利用隔板法，即一共 $x$ 个球，我们在其中 $x-1$ 个位置插入 $n-1$ 个隔板，从而将 $x$ 个球分成 $n$ 组。

如果盒子可以为空，那么我们可以再增加 $n$ 个虚拟球，然后再利用隔板法，即一共 $x+n$ 个球，我们在其中 $x+n-1$ 个位置插入 $n-1$ 个隔板，从而将实际的 $x$ 个球分成 $n$ 组，并且允许盒子为空，因此方案数为 $C_{x+n-1}^{n-1}$。

因此，对于每个查询 $\textit{queries}[i]$，我们可以先对 $k$ 进行质因数分解，得到指数 $x_1, x_2, \cdots, x_m$，然后计算 $C_{x_1+n-1}^{n-1}, C_{x_2+n-1}^{n-1}, \cdots, C_{x_m+n-1}^{n-1}$，最后将所有的方案数相乘即可。

所以，问题转化为如何快速计算 $C_m^n$，根据公式 $C_m^n = \frac{m!}{n!(m-n)!}$，我们可以先预处理出 $m!$，然后利用逆元快速计算 $C_m^n$。

时间复杂度 $O(K \log \log K + N + m \log K)$，空间复杂度 $O(N)$。

## Solution Explanation (English)

### Solution 1: Prime Factorization + Combinatorial Mathematics

> **Thinking**
>
> Each query writes $k$ as a product of $n$ positive integers. Enumerating factorizations is too slow for many queries with $k\le 10^4$.
>
> After factoring $k$, exponents are independent: placing $x$ copies of a prime into $n$ possibly empty slots is $C_{x+n-1}^{n-1}$.
>
> Precompute factorials, inverse factorials, and exponent lists. Multiply the combinations for each exponent modulo $10^9+7$.

We can perform prime factorization on $k$, i.e., $k = p_1^{x_1} \times p_2^{x_2} \times \cdots \times p_m^{x_m}$, where $p_i$ is a prime number, and $x_i$ is the exponent of $p_i$. The problem is equivalent to: placing $x_1$ $p_1$s, $x_2$ $p_2$s, $\cdots$, $x_m$ $p_m$s into $n$ positions respectively, where a single position can be empty. The question is how many schemes are there.

According to combinatorial mathematics, there are two cases when we put $x$ balls into $n$ boxes:

If the box cannot be empty, the number of schemes is $C_{x-1}^{n-1}$. This is using the partition method, i.e., there are a total of $x$ balls, and we insert $n-1$ partitions at $x-1$ positions, thereby dividing the $x$ balls into $n$ groups.

If the box can be empty, we can add $n$ virtual balls, and then use the partition method, i.e., there are a total of $x+n$ balls, and we insert $n-1$ partitions at $x+n-1$ positions, thereby dividing the actual $x$ balls into $n$ groups and allowing the box to be empty. Therefore, the number of schemes is $C_{x+n-1}^{n-1}$.

Therefore, for each query $\textit{queries}[i]$, we can first perform prime factorization on $k$ to get the exponents $x_1, x_2, \cdots, x_m$, then calculate $C_{x_1+n-1}^{n-1}, C_{x_2+n-1}^{n-1}, \cdots, C_{x_m+n-1}^{n-1}$, and finally multiply all the scheme numbers.

So, the problem is transformed into how to quickly calculate $C_m^n$. According to the formula $C_m^n = \frac{m!}{n!(m-n)!}$, we can pre-process $m!$, and then use the inverse element to quickly calculate $C_m^n$.

The time complexity is $O(K \log \log K + N + m \log K)$, and the space complexity is $O(N)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入询问列表 queries"]) --> A["预处理阶乘 factorial 与逆元 inverse 表"]
    A --> B["遍历询问 [n, k]"]
    B --> C["对 k 进行质因数分解得各质因子指数 x"]
    C --> D["独立计算每个因子的隔板组合数 C(x + n - 1, n - 1)"]
    D --> E["各因子组合数连乘并对 10^9+7 取模"]
    E --> B
    B --> Z(["返回各询问的方案数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1735 Count Ways to Make Array With Product.js](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-make-array-with-product/description/
 */

/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var waysToFillArray = function(queries) {
  const MOD = 1000000007n;
  const MAX_N = 20000;
  const factorial = new Array(MAX_N + 1).fill(1n);
  const inverse = new Array(MAX_N + 1).fill(1n);

  for (let i = 1; i <= MAX_N; i++) {
    factorial[i] = (factorial[i - 1] * BigInt(i)) % MOD;
  }
  inverse[MAX_N] = BigInt(modInverse(Number(factorial[MAX_N] % MOD), Number(MOD)));
  for (let i = MAX_N - 1; i >= 0; i--) {
    inverse[i] = (inverse[i + 1] * BigInt(i + 1)) % MOD;
  }

  const result = [];
  for (const [size, product] of queries) {
    if (product === 1) {
      result.push(1);
      continue;
    }
    const factors = getPrimeFactors(product);
    let ways = 1n;
    for (const count of factors.values()) {
      const n = size + count - 1;
      ways = (ways * BigInt(combinations(n, count))) % MOD;
    }
    result.push(Number(ways));
  }

  return result;

  function modInverse(a, m) {
    const m0 = m;
    let t;
    let q;
    let x0 = 0;
    let x1 = 1;
    while (a > 1) {
      q = Math.floor(a / m);
      t = m;
      m = a % m;
      a = t;
      t = x0;
      x0 = x1 - q * x0;
      x1 = t;
    }
    return x1 < 0 ? x1 + m0 : x1;
  }

  function combinations(n, k) {
    if (k < 0 || k > n || n < 0 || n > MAX_N || n - k < 0) return 0;
    const result = (factorial[n] * inverse[k] * inverse[n - k]) % MOD;
    return Number(result);
  }

  function getPrimeFactors(num) {
    const factors = new Map();
    for (let i = 2; i * i <= num; i++) {
      while (num % i === 0) {
        factors.set(i, (factors.get(i) || 0) + 1);
        num /= i;
      }
    }
    if (num > 1) {
      factors.set(num, (factors.get(num) || 0) + 1);
    }
    return factors;
  }
};
```

### Go

> 源码：[1735 Count Ways to Make Array With Product.go](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.go)

```go
// @desc see:https://leetcode.com/problems/count-ways-to-make-array-with-product/description/

const n = 1e4 + 20
const mod = 1e9 + 7

var f = make([]int, n)
var g = make([]int, n)
var p = make([][]int, n)

func qmi(a, k, p int) int {
	res := 1
	for k != 0 {
		if k&1 == 1 {
			res = res * a % p
		}
		k >>= 1
		a = a * a % p
	}
	return res
}

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < n; i++ {
		f[i] = f[i-1] * i % mod
		g[i] = qmi(f[i], mod-2, mod)
		x := i
		for j := 2; j <= x/j; j++ {
			if x%j == 0 {
				cnt := 0
				for x%j == 0 {
					cnt++
					x /= j
				}
				p[i] = append(p[i], cnt)
			}
		}
		if x > 1 {
			p[i] = append(p[i], 1)
		}
	}
}

func comb(n, k int) int {
	return (f[n] * g[k] % mod) * g[n-k] % mod
}

func waysToFillArray(queries [][]int) (ans []int) {
	for _, q := range queries {
		n, k := q[0], q[1]
		t := 1
		for _, x := range p[k] {
			t = t * comb(x+n-1, n-1) % mod
		}
		ans = append(ans, t)
	}
	return
}
```

### Rust

> 源码：[1735 Count Ways to Make Array With Product.rs](./1735%20Count%20Ways%20to%20Make%20Array%20With%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/count-ways-to-make-array-with-product/description/

use std::collections::HashMap;

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    fn add(lhs: u32, rhs: u32) -> u32 {
        let result = lhs + rhs;

        result.checked_sub(Self::MODULUS).unwrap_or(result)
    }

    fn combinations(cache: &mut HashMap<(u16, u16), u32>, mut state: (u16, u16)) -> u32 {
        state.1 = state.1.min(state.0 - state.1);

        if let Some(&result) = cache.get(&state) {
            result
        } else {
            let result = if state.1 == 0 {
                1
            } else if state.1 == 1 {
                u32::from(state.0)
            } else {
                Self::add(
                    Self::combinations(cache, (state.0 - 1, state.1 - 1)),
                    Self::combinations(cache, (state.0 - 1, state.1)),
                )
            };

            cache.insert(state, result);

            result
        }
    }

    fn query(cache: &mut HashMap<(u16, u16), u32>, n: u16, mut k: u16) -> u32 {
        const PRIMES: [u16; 25] = [
            2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97,
        ];

        let n_minus_1 = n - 1;
        let mut result = 1;

        for prime in PRIMES {
            if prime > k {
                break;
            }

            let mut count = 0;

            while k.is_multiple_of(prime) {
                k /= prime;
                count += 1;
            }

            result *= u64::from(Self::combinations(cache, (count + n_minus_1, n_minus_1)));
            result %= u64::from(Self::MODULUS);
        }

        if k != 1 {
            result *= u64::from(n);
            result %= u64::from(Self::MODULUS);
        }

        result as _
    }

    pub fn ways_to_fill_array(queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut cache = HashMap::default();

        queries
            .into_iter()
            .map(|query| {
                let [n, k] = query.try_into().ok().unwrap();

                Self::query(&mut cache, n as _, k as _) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1735](https://leetcode.cn/problems/count-ways-to-make-array-with-product/description/) · [LeetCode #1735](https://leetcode.com/problems/count-ways-to-make-array-with-product/description/)。
