# [4079. 选择质数子集 I (Prime Subset Selection I)](https://leetcode.cn/problems/prime-subset-selection-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-subset-selection-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-subset-selection-i/description/) | 源码：[JavaScript](./4079%20Prime%20Subset%20Selection%20I.js) · [Go](./4079%20Prime%20Subset%20Selection%20I.go) · [Rust](./4079%20Prime%20Subset%20Selection%20I.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>s</code>。</p>

<p>考虑所有小于等于 <code>n</code> 的<strong>&nbsp;质数</strong>。从中选择一些质数，并满足以下条件：</p>

<ul>
	<li>所选质数的&nbsp;<strong>总和&nbsp;</strong>小于等于 <code>s</code>。</li>
	<li>所选质数的数量<strong>&nbsp;最多</strong>&nbsp;。</li>
	<li>每个质数&nbsp;<strong>最多只能选择一次</strong>&nbsp;。</li>
</ul>

<p>返回一个包含所选质数的整数数组，并按&nbsp;<strong>递增&nbsp;</strong>顺序排列。如果存在多个最优选择，返回其中&nbsp;<strong>任意一个</strong>&nbsp;即可。</p>

<p>如果无法选择任何质数，则返回一个<strong>&nbsp;空&nbsp;</strong>数组。</p>

<p><strong>质数&nbsp;</strong>是大于 1 且只有 1 和它本身两个因数的自然数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7, s = 20</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3,5,7]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>小于等于 <code>n = 7</code> 的质数为 2、3、5 和 7。</li>
	<li>这些质数的总和为 <code>2 + 3 + 5 + 7 = 17</code>，小于等于 <code>s = 20</code>。</li>
	<li>因此，答案为 <code>[2, 3, 5, 7]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 15, s = 15</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,5,7]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>小于等于 <code>n = 15</code> 的质数为 2、3、5、7、11 和 13。</li>
	<li>一种可行的选择是 <code>[3, 5, 7]</code>，其总和为 <code>3 + 5 + 7 = 15</code>。</li>
	<li>最小的四个可选质数之和为 <code>2 + 3 + 5 + 7 = 17</code>，大于 <code>s = 15</code>。因此，不可能选择四个或更多质数，最多只能选择三个质数。</li>
	<li>所以，<code>[3, 5, 7]</code> 是一种可行答案。其他合法答案还包括 <code>[2, 3, 5]</code>、<code>[2, 3, 7]</code> 和 <code>[2, 5, 7]</code>。</li>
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
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= s &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：埃氏筛 + 贪心

> **思考**
>
> 要在总和不超过 $s$ 的前提下让质数个数最多。 $n$ 到 $10^6$、 $s$ 到 $10^9$，按背包枚举子集放不下这个范围。
>
> 个数相同的子集里，和最小的选法由最小的那些质数组成。能达到的最大个数，就是从小到大累加后仍不超过 $s$ 的最长前缀。
>
> 先筛出不超过 $10^6$ 的质数。查询时按升序选取，直到下一个质数大于 $n$，或者大于剩下的预算。

用埃氏筛预处理所有不超过 $10^6$ 的质数，并按升序保存。给定 $n$ 和 $s$ 后，从小到大扫描这张表。当前质数 $p$ 大于 $n$，或者大于剩余预算 $s$ 时停止；否则把 $p$ 放入答案，并从 $s$ 中减去 $p$。

这样得到的是不超过 $n$ 的最小若干个质数。在个数相同的子集中它们的和最小，因此个数已经最大。题目允许返回任意一个最优子集。

筛法的时间复杂度为 $O(M \log \log M)$，空间复杂度为 $O(M)$，其中 $M=10^6$。单次查询的时间复杂度为 $O(\pi(n))$， $\pi(n)$ 表示不超过 $n$ 的质数个数。

## Solution Explanation (English)

### Solution 1: Sieve and Greedy Selection

> **Thinking**
>
> The goal is to take as many primes as possible without letting their sum exceed $s$. With $n$ up to $10^6$ and $s$ up to $10^9$, a knapsack over subsets does not fit.
>
> Among all subsets of a fixed size, the smallest sum comes from the smallest primes. The largest feasible size is therefore the longest prefix of the primes in increasing order whose sum is still at most $s$.
>
> Sieve the primes up to $10^6$ first. A query then takes them in order until the next prime is larger than $n$ or larger than the remaining budget.

Use the sieve of Eratosthenes to precompute every prime up to $10^6$ and store the primes in increasing order. For a query $(n,s)$, scan that list from small to large. Stop when the current prime $p$ is greater than $n$ or greater than the remaining budget $s$; otherwise append $p$ to the answer and subtract $p$ from $s$.

The selected primes are the smallest ones that do not exceed $n$. They have the minimum sum among all subsets of the same size, so the size is already maximum. Any optimal subset is acceptable.

The sieve takes $O(M \log \log M)$ time and $O(M)$ space, where $M=10^6$. Each query takes $O(\pi(n))$ time, where $\pi(n)$ is the number of primes not exceeding $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 n 与预算 s"]) --> A["埃氏筛预处理不超过 10^6 的有序质数表 primes"]
    A --> B["初始化已选个数 ans = 0 并从小到大遍历 primes"]
    B --> C{"当前质数 p ≤ n 且 p ≤ s?"}
    C -->|"是"| D["扣减预算 s -= p 且计数 ans 加 1"]
    D --> B
    C -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4079 Prime Subset Selection I.js](./4079%20Prime%20Subset%20Selection%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-subset-selection-i/description/
 */

const mx = 10 ** 6;
const primes = (()=>{
    const isPrime = new Uint8Array(mx + 1).fill(1);
    isPrime[0] = isPrime[1] = 0;
    const primes = [];
    for(let i = 2; i <= mx; i++){
        if (isPrime[i]) {
            primes.push(i);
            if (i <= mx / i) {
                for(let j = i * i; j <= mx; j += i){
                    isPrime[j] = 0;
                }
            }
        }
    }
    return primes;
})();
/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
function maxPrimes(n, s) {
    const ans = [];
    for (const p of primes){
        if (p > n || p > s) {
            break;
        }
        ans.push(p);
        s -= p;
    }
    return ans;
}
```

### Go

> 源码：[4079 Prime Subset Selection I.go](./4079%20Prime%20Subset%20Selection%20I.go)

```go
// @desc see:https://leetcode.com/problems/prime-subset-selection-i/description/

const mx = 1000000

var primes = func() []int {
	isPrime := make([]bool, mx+1)
	for i := 2; i <= mx; i++ {
		isPrime[i] = true
	}

	primes := make([]int, 0)
	for i := 2; i <= mx; i++ {
		if isPrime[i] {
			primes = append(primes, i)
			if i <= mx/i {
				for j := i * i; j <= mx; j += i {
					isPrime[j] = false
				}
			}
		}
	}
	return primes
}()

func maxPrimes(n int, s int) []int {
	ans := make([]int, 0)
	for _, p := range primes {
		if p > n || p > s {
			break
		}
		ans = append(ans, p)
		s -= p
	}
	return ans
}
```

### Rust

> 源码：[4079 Prime Subset Selection I.rs](./4079%20Prime%20Subset%20Selection%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-subset-selection-i/description/

use std::sync::OnceLock;

impl Solution {
    pub fn max_primes(n: i32, mut s: i32) -> Vec<i32> {
        static PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let primes = PRIMES.get_or_init(|| {
            const MX: usize = 1_000_000;
            let mut is_prime = vec![true; MX + 1];
            let mut ps = Vec::new();
            for i in 2..=MX {
                if is_prime[i] {
                    ps.push(i as i32);
                    if i <= MX / i {
                        let mut j = i * i;
                        while j <= MX {
                            is_prime[j] = false;
                            j += i;
                        }
                    }
                }
            }
            ps
        });

        let mut ans = Vec::new();
        for &p in primes {
            if p > n || p > s {
                break;
            }
            ans.push(p);
            s -= p;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4079](https://leetcode.cn/problems/prime-subset-selection-i/description/) · [LeetCode #4079](https://leetcode.com/problems/prime-subset-selection-i/description/)。
