# [3770. 可表示为连续质数和的最大质数 (Largest Prime from Consecutive Prime Sum)](https://leetcode.cn/problems/largest-prime-from-consecutive-prime-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-prime-from-consecutive-prime-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/) | 源码：[JavaScript](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.js) · [Go](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.go) · [Rust](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>返回小于或等于 <code>n</code> 的<strong>最大质数</strong>，该质数可以表示为从 2 开始的一个或多个&nbsp;<strong>连续质数&nbsp;</strong>之和。如果不存在这样的质数，则返回 0。</p>

<p>质数是大于 1 的自然数，且只有两个因数：1 和它本身。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 20</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>

<p>小于或等于 <code>n = 20</code>，且是连续质数和的质数有：</p>

<ul>
	<li>
	<p><code>2 = 2</code></p>
	</li>
	<li>
	<p><code>5 = 2 + 3</code></p>
	</li>
	<li>
	<p><code>17 = 2 + 3 + 5 + 7</code></p>
	</li>
</ul>

<p>其中最大的质数是 17，因此答案是 17。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>唯一小于或等于 2 的连续质数和是 2 本身。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> $n\le 5\times 10^5$，且必须从 $2$ 开始的连续质数之和。筛出上限内全部质数后，累加前缀和并保留其中仍为质数的值；询问时在该递增序列上二分不超过 $n$ 的最大值。

我们可以预处理出所有小于等于 $5 \times 10^5$ 的质数列表，然后计算从 2 开始的连续质数和，并将这些和中是质数的数存储在一个数组中 $s$ 中。

对于每个查询，我们只需要在数组 $s$ 中使用二分查找找到小于等于 $n$ 的最大值即可。

时间复杂度方面，预处理质数的时间复杂度为 $O(M \log \log M)$，每次查询的时间复杂度为 $O(\log k)$，其中 $M$ 是预处理的上限，而 $k$ 是数组 $s$ 的长度，本题中 $k \leq 40$。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> $n\le 5\times 10^5$ and the sum must start from $2$. After sieving primes up to the limit, we accumulate prefix sums and keep those that remain prime; a query is a binary search for the largest such sum that does not exceed $n$.

We can preprocess a list of all prime numbers less than or equal to $5 \times 10^5$, then calculate the consecutive prime sums starting from 2, and store those sums that are prime numbers in an array $s$.

For each query, we simply need to use binary search in array $s$ to find the maximum value less than or equal to $n$.

In terms of time complexity, preprocessing the primes takes $O(M \log \log M)$ time, and each query takes $O(\log k)$ time, where $M$ is the upper limit of preprocessing, and $k$ is the length of array $s$. In this problem, $k \leq 40$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上限 n"]) --> A["埃氏筛求 5e5 内质数表 primes"]
    A --> B["从 2 起累加连续质数和 t，若 t 仍为质数则存入序列 s"]
    B --> C["在递增序列 s 中二分查找 ≤ n 的最大位置"]
    C --> Z(["返回对应的最大质数 s[pos]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3770 Largest Prime from Consecutive Prime Sum.js](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/
 */

const MX = 500000;
const isPrime = Array(MX + 1).fill(true);
isPrime[0] = false;
isPrime[1] = false;
const primes = [];
const s = [];
(function init() {
    for(let i = 2; i <= MX; i++){
        if (isPrime[i]) {
            primes.push(i);
            if (i * i <= MX) {
                for(let j = i * i; j <= MX; j += i){
                    isPrime[j] = false;
                }
            }
        }
    }
    s.push(0);
    let t = 0;
    for (const x of primes){
        t += x;
        if (t > MX) break;
        if (isPrime[t]) {
            s.push(t);
        }
    }
})();
/**
 * @param {number} n
 * @return {number}
 */
function largestPrime(n) {
    const i = _sortedIndex(s, n + 1) - 1;
    return s[i];
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3770 Largest Prime from Consecutive Prime Sum.go](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/

const MX = 500000

var (
	isPrime = make([]bool, MX+1)
	primes  []int
	S       []int
)

func init() {
	for i := range isPrime {
		isPrime[i] = true
	}
	isPrime[0] = false
	isPrime[1] = false

	for i := 2; i <= MX; i++ {
		if isPrime[i] {
			primes = append(primes, i)
			if i*i <= MX {
				for j := i * i; j <= MX; j += i {
					isPrime[j] = false
				}
			}
		}
	}

	S = append(S, 0)
	t := 0
	for _, x := range primes {
		t += x
		if t > MX {
			break
		}
		if isPrime[t] {
			S = append(S, t)
		}
	}
}

func largestPrime(n int) int {
	i := sort.SearchInts(S, n+1)
	return S[i-1]
}
```

### Rust

> 源码：[3770 Largest Prime from Consecutive Prime Sum.rs](./3770%20Largest%20Prime%20from%20Consecutive%20Prime%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/

impl Solution {
    pub fn largest_prime(n: i32) -> i32 {
        use std::sync::OnceLock;
        static CONSEC_PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let s = CONSEC_PRIMES.get_or_init(|| {
            const MX: usize = 500_000;
            let mut is_prime = vec![true; MX + 1];
            is_prime[0] = false;
            is_prime[1] = false;
            let mut primes = Vec::new();
            for i in 2..=MX {
                if is_prime[i] {
                    primes.push(i);
                    if i * i <= MX {
                        let mut j = i * i;
                        while j <= MX {
                            is_prime[j] = false;
                            j += i;
                        }
                    }
                }
            }
            let mut res = vec![0i32];
            let mut t = 0usize;
            for p in primes {
                t += p;
                if t > MX {
                    break;
                }
                if is_prime[t] {
                    res.push(t as i32);
                }
            }
            res
        });

        let idx = s.partition_point(|&x| x <= n);
        s[idx - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3770](https://leetcode.cn/problems/largest-prime-from-consecutive-prime-sum/description/) · [LeetCode #3770](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/)。
