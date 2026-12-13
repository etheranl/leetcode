# [3610. 目标和所需的最小质数个数 (Minimum Number of Primes to Sum to Target) 🔒](https://leetcode.cn/problems/minimum-number-of-primes-to-sum-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-primes-to-sum-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/) | 源码：[JavaScript](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.js) · [Go](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.go) · [Rust](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.rs)

## 题目描述

<p>给定两个整数&nbsp;<code>n</code> 和&nbsp;<code>m</code>。</p>

<p>你必须从 <strong>前</strong> <code>m</code> 个 <strong><span data-keyword="prime-number">质数</span></strong> 中选择一个多重集合，使得所选质数的和 <strong>恰好</strong> 为 <code>n</code>。你可以 <strong>多次</strong> 使用每个质数。</p>

<p>返回组成 <code>n</code> 所需的最小质数个数，如果不可能，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 10, m = 2</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>前 2 个质数是&nbsp;[2, 3]。总和 10 可以通过&nbsp;2 + 2 + 3 + 3 构造，需要 4 个质数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 15, m = 5</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>前 5 个质数是 [2, 3, 5, 7, 11]。总和 15 可以通过 5 + 5 + 5 构造，需要 3 个质数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 7, m = 6</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>前 6 个质数是 [2, 3, 5, 7, 11, 13]。总和 7 可以直接通过质数 7 构造，只需要 1 个质数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= m &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 动态规划

> **思考**
>
> 用前 $m$ 个素数（可重复）凑出 $n$，是完全背包。 $n,m\le 1000$，枚举组合不可行，但 $O(mn)$ 的递推可接受。
>
> 先线性筛出前 $1000$ 个素数。令 $f[i]$ 为和为 $i$ 的最少个数，初值 $f[0]=0$，其余为 $\infty$。
>
> 对每个素数 $p$ 按 $i$ 从小到大更新 $f[i]=\min(f[i],f[i-p]+1)$，允许同一素数使用多次。若 $f[n]$ 仍为 $\infty$ 则返回 $-1$。

我们可以先预处理得到前 $1000$ 个素数，然后使用动态规划来求解。

定义 $f[i]$ 为和为 $i$ 的最小素数个数，初始时 $f[0] = 0$，其他 $f[i] = \infty$。对于每个素数 $p$，我们可以从 $f[i - p]$ 更新到 $f[i]$，即

$$
f[i] = \min(f[i], f[i - p] + 1)
$$

如果 $f[n]$ 仍然为 $\infty$，则说明无法用前 $m$ 个素数的和得到 $n$，返回 -1；否则返回 $f[n]$。

时间复杂度 $O(mn)$，空间复杂度 $O(n + M)$。其中 $M$ 为预处理的素数个数（这里为 $1000$）。

## Solution Explanation (English)

### Solution 1: Preprocessing + Dynamic Programming

> **Thinking**
>
> Forming $n$ from the first $m$ primes with repetition is an unbounded knapsack. Combinatorial search is unnecessary: $n,m\le 1000$ admits an $O(mn)$ recurrence.
>
> Sieve the first $1000$ primes. Let $f[i]$ be the fewest primes that sum to $i$, with $f[0]=0$ and the rest $\infty$.
>
> For each prime $p$, scan $i$ upward and set $f[i]=\min(f[i],f[i-p]+1)$ so the same prime may be reused. If $f[n]$ stays $\infty$, return $-1$.

We can first preprocess to obtain the first $1000$ prime numbers, and then use dynamic programming to solve the problem.

Define $f[i]$ as the minimum number of primes needed to sum up to $i$. Initially, set $f[0] = 0$ and all other $f[i] = \infty$. For each prime $p$, we can update $f[i]$ from $f[i - p]$ as follows:

$$
f[i] = \min(f[i], f[i - p] + 1)
$$

If $f[n]$ is still $\infty$, it means it is impossible to obtain $n$ as the sum of the first $m$ primes, so return -1; otherwise, return $f[n]$.

The time complexity is $O(mn)$, and the space complexity is $O(n + M)$, where $M$ is the number of preprocessed primes (here it is $1000$).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标和 n 与质数上限 m"]) --> A["线性筛预处理前 m 个质数"]
    A --> B["初始化完全背包 f[0] = 0 其余为无穷大"]
    B --> C["遍历每个质数 p"]
    C --> D["从 i = p 到 n 顺序枚举目标和"]
    D --> E["状态转移 f[i] = min(f[i], f[i - p] + 1)"]
    E --> F{"完成全部质数转移?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 f[n] 若仍为无穷大则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3610 Minimum Number of Primes to Sum to Target.js](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/
 */

const primes = [];
let x = 2;
const M = 1000;
while(primes.length < M){
    let is_prime = true;
    for (const p of primes){
        if (p * p > x) break;
        if (x % p === 0) {
            is_prime = false;
            break;
        }
    }
    if (is_prime) primes.push(x);
    x++;
}
function minNumberOfPrimes(n, m) {
    const inf = 1e9;
    const f = Array(n + 1).fill(inf);
    f[0] = 0;
    for (const x of primes.slice(0, m)){
        for(let i = x; i <= n; i++){
            if (f[i - x] < inf) {
                f[i] = Math.min(f[i], f[i - x] + 1);
            }
        }
    }
    return f[n] < inf ? f[n] : -1;
}
```

### Go

> 源码：[3610 Minimum Number of Primes to Sum to Target.go](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/

var primes []int

func init() {
	x := 2
	M := 1000
	for len(primes) < M {
		is_prime := true
		for _, p := range primes {
			if p*p > x {
				break
			}
			if x%p == 0 {
				is_prime = false
				break
			}
		}
		if is_prime {
			primes = append(primes, x)
		}
		x++
	}
}

func minNumberOfPrimes(n int, m int) int {
	const inf = int(1e9)
	f := make([]int, n+1)
	for i := 1; i <= n; i++ {
		f[i] = inf
	}
	f[0] = 0

	for _, x := range primes[:m] {
		for i := x; i <= n; i++ {
			if f[i-x] < inf && f[i-x]+1 < f[i] {
				f[i] = f[i-x] + 1
			}
		}
	}

	if f[n] < inf {
		return f[n]
	}
	return -1
}
```

### Rust

> 源码：[3610 Minimum Number of Primes to Sum to Target.rs](./3610%20Minimum%20Number%20of%20Primes%20to%20Sum%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/

impl Solution {
    pub fn min_number_of_primes(n: i32, m: i32) -> i32 {
        let n = n as usize;
        let m = m as usize;
        let mut primes = Vec::with_capacity(m);
        let mut x = 2usize;
        while primes.len() < m {
            let mut is_prime = true;
            for &p in &primes {
                if p * p > x {
                    break;
                }
                if x % p == 0 {
                    is_prime = false;
                    break;
                }
            }
            if is_prime {
                primes.push(x);
            }
            x += 1;
        }

        const INF: i32 = 1_000_000_000;
        let mut f = vec![INF; n + 1];
        f[0] = 0;

        for &p in &primes {
            for i in p..=n {
                if f[i - p] < INF && f[i - p] + 1 < f[i] {
                    f[i] = f[i - p] + 1;
                }
            }
        }

        if f[n] < INF { f[n] } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3610](https://leetcode.cn/problems/minimum-number-of-primes-to-sum-to-target/description/) · [LeetCode #3610](https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/)。
