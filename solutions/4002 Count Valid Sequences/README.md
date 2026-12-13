# [4002. 统计有效序列数目 (Count Valid Sequences)](https://leetcode.cn/problems/count-valid-sequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-sequences/description/) | 源码：[JavaScript](./4002%20Count%20Valid%20Sequences.js) · [Go](./4002%20Count%20Valid%20Sequences.go) · [Rust](./4002%20Count%20Valid%20Sequences.rs)

## 题目描述

<p>给你两个<strong>正</strong>整数 <code>n</code> 和 <code>k</code>。</p>

<p>一个&nbsp;<strong>有效序列&nbsp;</strong>是一个由 <code>k</code> 个正整数组成的序列，满足以下条件：</p>

<ul>
	<li>序列中所有整数的&nbsp;<strong>和&nbsp;</strong>等于 <code>n</code>。</li>
	<li>序列中所有整数的&nbsp;<strong>乘积&nbsp;</strong>是&nbsp;<strong>偶数&nbsp;</strong>。</li>
</ul>

<p>返回有效序列的数量。由于答案可能很大，请将其对 <code>10<sup>9</sup> + 7</code> <strong>取余&nbsp;</strong>后返回。</p>

<p>如果两个序列在任何下标处不同，则认为它们是&nbsp;<strong>不同&nbsp;</strong>的序列。例如，<code>[1, 1, 2]</code> 和 <code>[1, 2, 1]</code> 被认为是不同的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>长度为 <code>k = 3</code> 且和为 5 的序列有：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">序列</th>
			<th style="border: 1px solid black;">乘积</th>
			<th style="border: 1px solid black;">奇偶性</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 1, 3]</code></td>
			<td style="border: 1px solid black;"><code>1 * 1 * 3 = 3</code></td>
			<td style="border: 1px solid black;">奇数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2, 2]</code></td>
			<td style="border: 1px solid black;"><code>1 * 2 * 2 = 4</code></td>
			<td style="border: 1px solid black;">偶数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 1, 2]</code></td>
			<td style="border: 1px solid black;"><code>2 * 1 * 2 = 4</code></td>
			<td style="border: 1px solid black;">偶数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 2, 1]</code></td>
			<td style="border: 1px solid black;"><code>2 * 2 * 1 = 4</code></td>
			<td style="border: 1px solid black;">偶数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 3, 1]</code></td>
			<td style="border: 1px solid black;"><code>1 * 3 * 1 = 3</code></td>
			<td style="border: 1px solid black;">奇数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[3, 1, 1]</code></td>
			<td style="border: 1px solid black;"><code>3 * 1 * 1 = 3</code></td>
			<td style="border: 1px solid black;">奇数</td>
		</tr>
	</tbody>
</table>

<p>有 3 个序列的乘积是偶数，因此答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>长度为 <code>k = 2</code> 且和为 3 的序列有：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">序列</th>
			<th style="border: 1px solid black;">乘积</th>
			<th style="border: 1px solid black;">奇偶性</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;"><code>1 * 2 = 2</code></td>
			<td style="border: 1px solid black;">偶数</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 1]</code></td>
			<td style="border: 1px solid black;"><code>2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">偶数</td>
		</tr>
	</tbody>
</table>

<p>有 2 个序列的乘积是偶数，因此答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>长度为 <code>k = 5</code> 且和为 5 的唯一可能序列是 <code>[1, 1, 1, 1, 1]</code>，它的乘积是奇数。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学

> **思考**
>
> 把 $n$ 拆成 $k$ 个正整数的方案数为 $\binom{n-1}{k-1}$。乘积为偶数当且仅当至少一份为偶数，因而答案等于总方案数减去「全部为奇数」的方案数。
>
> 全部为奇数当且仅当 $n$ 与 $k$ 同奇偶：令每份 $2a_i+1$，条件化为 $\sum a_i=(n-k)/2$，对应组合数 $\binom{(n+k)/2-1}{k-1}$；否则该项为 $0$。
>
> $n$ 与 $k$ 可达 $5\times 10^5$，单次求组合数必须依赖阶乘与逆元。为此预处理到上限，每次询问 $O(1)$ 取模相减。

将 $n$ 拆成 $k$ 个正整数（有序）的方案数为 $\binom{n-1}{k-1}$。乘积为偶数，等价于「至少一个偶数」；其补集是「全部为奇数」。

因此答案为：

$$
\binom{n-1}{k-1} - \text{（全奇数方案数）}
$$

若每个数均为奇数，令第 $i$ 个数为 $2a_i + 1$（ $a_i \ge 0$），则：

$$
\sum_{i=1}^{k}(2a_i + 1) = n \implies \sum_{i=1}^{k} a_i = \frac{n-k}{2}
$$

仅当 $n$ 与 $k$ 同奇偶（即 $n + k$ 为偶数）时全奇数方案才存在，方案数为 $\binom{\frac{n+k}{2}-1}{k-1}$；否则全奇数方案数为 $0$。

预处理阶乘与逆元后， $O(1)$ 计算组合数。答案对 $10^9+7$ 取模。

时间复杂度 $O(N + \log M)$（预处理阶乘与逆元），空间复杂度 $O(N)$。其中 $N = 5 \times 10^5$， $M = 10^9+7$。单次询问为 $O(1)$。

## Solution Explanation (English)

### Solution 1: Combinatorics

> **Thinking**
>
> The number of compositions of $n$ into $k$ positive parts is $\binom{n-1}{k-1}$. The product is even if and only if at least one part is even, so we subtract the all-odd compositions from the total.
>
> All-odd compositions exist only when $n$ and $k$ have the same parity. Substituting $2a_i+1$ yields $\sum a_i=(n-k)/2$, i.e. $\binom{(n+k)/2-1}{k-1}$; otherwise that term is $0$.
>
> With $n$ and $k$ up to $5\times 10^5$, each binomial coefficient needs precomputed factorials and inverse factorials. Queries then subtract modulo $10^9+7$ in $O(1)$.

The number of ordered ways to write $n$ as a sum of $k$ positive integers is $\binom{n-1}{k-1}$. An even product means "at least one even number"; the complement is "all odd".

Therefore the answer is:

$$
\binom{n-1}{k-1} - \text{(number of all-odd sequences)}
$$

If every number is odd, write the $i$-th number as $2a_i + 1$ ($a_i \ge 0$). Then:

$$
\sum_{i=1}^{k}(2a_i + 1) = n \implies \sum_{i=1}^{k} a_i = \frac{n-k}{2}
$$

All-odd sequences exist only when $n$ and $k$ have the same parity (i.e., $n + k$ is even), and their count is $\binom{\frac{n+k}{2}-1}{k-1}$; otherwise the count is $0$.

After precomputing factorials and modular inverses, each combination can be evaluated in $O(1)$. Return the answer modulo $10^9+7$.

The time complexity is $O(N + \log M)$ for preprocessing, and the space complexity is $O(N)$, where $N = 5 \times 10^5$ and $M = 10^9+7$. Each query is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A["预处理阶乘 f 与逆元 g 至上限"]
    A --> B["计算总拆分方案数 C(n-1, k-1)"]
    B --> C{"n ≥ k 且 n 与 k 同奇偶?"}
    C -->|"是"| D["减去全奇数方案 C((n+k)/2 - 1, k-1)"]
    C -->|"否"| E["全奇数方案为 0"]
    D --> Z(["对 10^9+7 取模返回结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4002 Count Valid Sequences.js](./4002%20Count%20Valid%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-sequences/description/
 */

const MX = 500001;
const MOD = 1000000007n;
const f = new Array(MX).fill(1n);
const g = new Array(MX).fill(1n);
function pow(a, b) {
    let res = 1n;
    while(b > 0n){
        if (b & 1n) {
            res = res * a % MOD;
        }
        a = a * a % MOD;
        b >>= 1n;
    }
    return res;
}
for(let i = 1; i < MX; i++){
    f[i] = f[i - 1] * BigInt(i) % MOD;
    g[i] = pow(f[i], MOD - 2n);
}
function comb(n, k) {
    return f[n] * g[k] % MOD * g[n - k] % MOD;
}
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function countValidSequences(n, k) {
    let ans = comb(n - 1, k - 1);
    if ((n + k) % 2 === 0) {
        ans = (ans - comb((n + k) / 2 - 1, k - 1) + MOD) % MOD;
    }
    return Number(ans);
}
```

### Go

> 源码：[4002 Count Valid Sequences.go](./4002%20Count%20Valid%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-sequences/description/

const MX = 500001
const MOD int64 = 1000000007

var f [MX]int64
var g [MX]int64

func init() {
	f[0] = 1
	g[0] = 1

	for i := 1; i < MX; i++ {
		f[i] = f[i-1] * int64(i) % MOD
		g[i] = pow(f[i], MOD-2)
	}
}

func pow(a, b int64) int64 {
	res := int64(1)
	for b > 0 {
		if b&1 == 1 {
			res = res * a % MOD
		}
		a = a * a % MOD
		b >>= 1
	}
	return res
}

func comb(n, k int) int64 {
	return f[n] * g[k] % MOD * g[n-k] % MOD
}

func countValidSequences(n int, k int) int {
	ans := comb(n-1, k-1)

	if (n+k)%2 == 0 {
		ans = (ans - comb((n+k)/2-1, k-1) + MOD) % MOD
	}

	return int(ans)
}
```

### Rust

> 源码：[4002 Count Valid Sequences.rs](./4002%20Count%20Valid%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-sequences/description/

use std::sync::OnceLock;

const MOD_4002: i64 = 1_000_000_007;
static FACT_INV: OnceLock<(Vec<i64>, Vec<i64>)> = OnceLock::new();

fn mod_pow_4002(mut a: i64, mut b: i64) -> i64 {
    let mut res = 1i64;
    while b > 0 {
        if b & 1 == 1 {
            res = res * a % MOD_4002;
        }
        a = a * a % MOD_4002;
        b >>= 1;
    }
    res
}

fn get_fact_inv() -> &'static (Vec<i64>, Vec<i64>) {
    FACT_INV.get_or_init(|| {
        const MX: usize = 500_001;
        let mut f = vec![1i64; MX];
        for i in 1..MX {
            f[i] = f[i - 1] * i as i64 % MOD_4002;
        }
        let mut g = vec![1i64; MX];
        g[MX - 1] = mod_pow_4002(f[MX - 1], MOD_4002 - 2);
        for i in (1..MX).rev() {
            g[i - 1] = g[i] * i as i64 % MOD_4002;
        }
        (f, g)
    })
}

impl Solution {
    pub fn count_valid_sequences(n: i32, k: i32) -> i32 {
        let (f, g) = get_fact_inv();
        let comb = |n: i32, k: i32| -> i64 {
            if k < 0 || k > n {
                return 0;
            }
            let (nu, ku) = (n as usize, k as usize);
            f[nu] * g[ku] % MOD_4002 * g[nu - ku] % MOD_4002
        };

        let mut ans = comb(n - 1, k - 1);
        if (n + k) % 2 == 0 {
            ans = (ans - comb((n + k) / 2 - 1, k - 1) + MOD_4002) % MOD_4002;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4002](https://leetcode.cn/problems/count-valid-sequences/description/) · [LeetCode #4002](https://leetcode.com/problems/count-valid-sequences/description/)。
