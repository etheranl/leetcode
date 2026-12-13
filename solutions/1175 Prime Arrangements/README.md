# [1175. 质数排列 (Prime Arrangements)](https://leetcode.cn/problems/prime-arrangements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`素性测试`、`筛法`、`素数筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-arrangements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-arrangements/description/) | 源码：[JavaScript](./1175%20Prime%20Arrangements.js) · [Go](./1175%20Prime%20Arrangements.go) · [Rust](./1175%20Prime%20Arrangements.rs)

## 题目描述

<p>请你帮忙给从 <code>1</code> 到 <code>n</code>&nbsp;的数设计排列方案，使得所有的「质数」都应该被放在「质数索引」（索引从 1 开始）上；你需要返回可能的方案总数。</p>

<p>让我们一起来回顾一下「质数」：质数一定是大于 1 的，并且不能用两个小于它的正整数的乘积来表示。</p>

<p>由于答案可能会很大，所以请你返回答案 <strong>模 mod&nbsp;<code>10^9 + 7</code></strong>&nbsp;之后的结果即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 5
<strong>输出：</strong>12
<strong>解释：</strong>举个例子，[1,2,5,4,3] 是一个有效的排列，但 [5,2,3,4,1] 不是，因为在第二种情况里质数 5 被错误地放在索引为 1 的位置上。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 100
<strong>输出：</strong>682289015
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 质数只能放在质数下标，合数只能放在合数下标，方案数为 $\textit{cnt}!\times(n-\textit{cnt})!$。 $n\le 100$，用埃氏筛一次得到 $[1,n]$ 内质数个数，再算两个阶乘并取模。

先统计 $[1,n]$ 范围内的质数个数，我们记为 $\textit{cnt}$。然后求 $\textit{cnt}$ 以及 $n-\textit{cnt}$ 阶乘的乘积得到答案，注意取模操作。

这里我们用“埃氏筛”统计质数。

如果 $x$ 是质数，那么大于 $x$ 的 $x$ 的倍数 $2x$,$3x$,… 一定不是质数，因此我们可以从这里入手。

设 $\textit{primes}[i]$ 表示数 $i$ 是不是质数，如果是质数则为 $\textit{true}$，否则为 $\textit{false}$。

我们在 $[2,n]$ 范围内顺序遍历每个数 $i$，如果这个数为质数，质数个数增 $1$，然后将其所有的倍数 $j$ 都标记为合数（除了该质数本身），即 $\textit{primes}[j]=\textit{false}$，这样在运行结束的时候我们即能知道质数的个数。

时间复杂度 $O(n \log \log n)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Primes may occupy only prime indices and composites only composite indices, so the count is $\textit{cnt}!\times(n-\textit{cnt})!$. With $n\le 100$, a sieve yields the prime count on $[1,n]$; multiply the two factorials modulo $10^9+7$.

First, count the number of prime numbers within the range $[1,n]$, which we denote as $\textit{cnt}$. Then, calculate the product of the factorial of $\textit{cnt}$ and $n-\textit{cnt}$ to get the answer, remember to perform the modulo operation.

Here, we use the "Sieve of Eratosthenes" to count prime numbers.

If $x$ is a prime number, then multiples of $x$ greater than $x$, such as $2x$, $3x$, ... are definitely not prime numbers, so we can start from here.

Let $\textit{primes}[i]$ indicate whether the number $i$ is a prime number. If it is a prime number, it is $\textit{true}$, otherwise it is $\textit{false}$.

We sequentially traverse each number $i$ in the range $[2,n]$. If this number is a prime number, the number of prime numbers increases by $1$, and then all its multiples $j$ are marked as composite numbers (except for the prime number itself), that is, $\textit{primes}[j]=\textit{false}$. In this way, at the end of the run, we can know the number of prime numbers.

The time complexity is $O(n \log \log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["筛选统计 [1, n] 内的质数个数 cnt"]
    A --> B["计算合数个数 n - cnt"]
    B --> C["计算质数全排列阶乘 cnt! 并取模"]
    C --> D["计算合数全排列阶乘 (n-cnt)! 并取模"]
    D --> E["两阶乘结果相乘并对 1e9+7 取模"]
    E --> Z(["返回有效排列方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1175 Prime Arrangements.js](./1175%20Prime%20Arrangements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-arrangements/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var numPrimeArrangements = function(n) {
  let primeCount = 0;
  for (let i = 1; i <= n; i++) {
    if (isPrime(i)) primeCount++;
  }

  const MOD = 1000000007n;
  const nonPrimeCount = n - primeCount;
  const primePermutations = factorial(primeCount);
  const nonPrimePermutations = factorial(nonPrimeCount);

  return Number((primePermutations * nonPrimePermutations) % MOD);

  function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function factorial(n) {
    let product = 1n;
    for (let i = 2; i <= n; i++) {
      product *= BigInt(i);
    }
    return product;
  }
};
```

### Go

> 源码：[1175 Prime Arrangements.go](./1175%20Prime%20Arrangements.go)

```go
// @desc see:https://leetcode.com/problems/prime-arrangements/description/

func numPrimeArrangements(n int) int {
	count := func(n int) int {
		cnt := 0
		primes := make([]bool, n+1)
		for i := range primes {
			primes[i] = true
		}
		for i := 2; i <= n; i++ {
			if primes[i] {
				cnt++
				for j := i + i; j <= n; j += i {
					primes[j] = false
				}
			}
		}
		return cnt
	}

	mod := int(1e9) + 7
	f := func(n int) int {
		ans := 1
		for i := 2; i <= n; i++ {
			ans = (ans * i) % mod
		}
		return ans
	}

	cnt := count(n)
	ans := f(cnt) * f(n-cnt)
	return ans % mod
}
```

### Rust

> 源码：[1175 Prime Arrangements.rs](./1175%20Prime%20Arrangements.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-arrangements/description/

// See: <https://leetcode.com/problems/prime-arrangements/discuss/439131/on-the-fly>.

impl Solution {
    pub fn num_prime_arrangements(n: i32) -> i32 {
        let n = n as usize;
        let mut is_composite = vec![false; n + 1];
        let mut primes = 0_u64;
        let mut composites = 1_u64;
        let mut result = 1_u64;

        for i in 2..=n {
            let value = if is_composite[i] {
                composites += 1;

                composites
            } else {
                let mut j = i * i;

                while let Some(value) = is_composite.get_mut(j) {
                    *value = true;

                    j += i;
                }

                primes += 1;

                primes
            };

            result = (result * value) % 1_000_000_007;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1175](https://leetcode.cn/problems/prime-arrangements/description/) · [LeetCode #1175](https://leetcode.com/problems/prime-arrangements/description/)。
