# [4115. 区间内的兼容数字之和 II (Sum of Compatible Numbers in Range II) 🔒](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/) | 源码：[JavaScript](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.js) · [Go](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.go) · [Rust](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>如果一个<strong>&nbsp;正&nbsp;</strong>整数 <code>x</code> 同时满足以下两个条件，则称其为&nbsp;<strong>兼容</strong>：</p>

<ul>
	<li><code>abs(n - x) &lt;= k</code></li>
	<li><code>(n &amp; x) == 0</code></li>
</ul>

<p>返回所有&nbsp;<strong>兼容&nbsp;</strong>整数 <code>x</code> 的总和。</p>

<p>由于答案可能很大，请返回其对 <code>10<sup>9</sup> + 7</code> 取模后的结果。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>这里，<code>&amp;</code> 表示&nbsp;<strong>按位与</strong>&nbsp;运算符。</li>
	<li>整数 <code>i</code> 和 <code>j</code> 之间的&nbsp;<strong>绝对&nbsp;</strong>差定义为 <code>abs(i - j)</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>兼容整数为：</p>

<ul>
	<li><code>x = 1</code>，因为 <code>abs(2 - 1) = 1</code> 且 <code>2 &amp; 1 = 0</code>。</li>
	<li><code>x = 4</code>，因为 <code>abs(2 - 4) = 2</code> 且 <code>2 &amp; 4 = 0</code>。</li>
	<li><code>x = 5</code>，因为 <code>abs(2 - 5) = 3</code> 且 <code>2 &amp; 5 = 0</code>。</li>
</ul>

<p>因此，答案为 <code>1 + 4 + 5 = 10</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[4, 6]</code> 中没有兼容整数。因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 兼容数都落在 $[\max(1, n-k), n+k]$ 中，区间最长可达 $2\times 10^{15}$，逐个检查无法通过。
>
> 按位与为 $0$ 只约束二进制位： $n$ 中为 $1$ 的位， $x$ 上必须为 $0$。这个限制与 $x$ 的大小无关。
>
> 区间内的和等于不超过上界的和，减去不超过下界减一的和。从高位往低位填二进制时，剩余部分是否仍然贴着上界，只取决于已经确定的前缀。
>
> 于是按二进制做数位 DP，状态只保留当前位以及是否贴着上界。当前位在 $n$ 中为 $1$ 时不能填 $1$。某一位填 $1$ 的贡献是该位权重乘以后续方案数，因此每个状态同时记录方案数和这些整数的和。

我们令 $lo=\max(1, n-k)$， $hi=n+k$。答案为 $\textit{calc}(hi)-\textit{calc}(lo-1)$ 对 $10^9+7$ 取模后的结果。 $\textit{calc}(x)$ 表示 $[0, x]$ 中与 $n$ 按位与为 $0$ 的整数之和， $0$ 的贡献为 $0$。

从高位到低位做记忆化搜索。 $\textit{dfs}(i, \textit{lim})$ 表示正在确定第 $i$ 位（从 $0$ 编号）， $\textit{lim}$ 表示是否仍然贴着上界。它返回这一位及更低位能组成的方案数，以及这些位组成的数值之和。

贴着上界时，当前位不能超过上界的对应位，否则可以填 $0$ 或 $1$。若 $n$ 的第 $i$ 位为 $1$，则不能填 $1$。当前位取 $\textit{cur}$ 后，向第 $i-1$ 位递归，得到方案数 $\textit{cnt1}$ 与低位和 $\textit{s1}$。方案数加上 $\textit{cnt1}$，和加上 $\textit{s1}+\textit{cnt1}\cdot\textit{cur}\cdot 2^i$，并在累加时对 $10^9+7$ 取模。

位数取 $hi$ 的二进制长度。计算 $\textit{calc}(lo-1)$ 时从同一高位开始：较小上界的这些高位是 $0$，贴着上界就只能填 $0$。两次调用的上界不同，所以计算前要清空记忆化。

时间复杂度 $O(\log (n+k))$，空间复杂度 $O(\log (n+k))$。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Every compatible integer lies in $[\max(1, n-k), n+k]$. The interval can hold up to $2\times 10^{15}$ integers, so checking them one by one does not fit.
>
> A bitwise AND of $0$ only constrains bits: wherever $n$ has a $1$, $x$ must have a $0$. That restriction does not depend on the size of $x$.
>
> The sum over an interval is the sum of integers up to the right endpoint, minus the sum of integers up to one less than the left endpoint. While filling bits from high to low, whether the rest stays tight against the upper bound is decided by the prefix already written.
>
> Binary digit DP therefore keeps only the current bit and whether the number is still tight. A bit that is $1$ in $n$ cannot be filled with $1$. Placing a $1$ contributes that bit's weight times the number of ways to finish the suffix, so each state records both the count and the sum of those integers.

Let $lo=\max(1, n-k)$ and $hi=n+k$. The answer is $\textit{calc}(hi)-\textit{calc}(lo-1)$ modulo $10^9+7$. $\textit{calc}(x)$ is the sum of integers in $[0, x]$ whose bitwise AND with $n$ is $0$. The value $0$ contributes nothing.

Search from the high bit downward, with memoization. $\textit{dfs}(i, \textit{lim})$ is choosing bit $i$, numbered from $0$. $\textit{lim}$ means the prefix is still tight against the upper bound. The call returns how many values the current bit and the lower bits can form, and the sum of those values.

When the prefix is tight, the current bit cannot exceed the same bit of the upper bound; otherwise it may be $0$ or $1$. If bit $i$ of $n$ is $1$, the choice $1$ is forbidden. After placing $\textit{cur}$, recurse to bit $i-1$ and obtain the count $\textit{cnt1}$ and the lower sum $\textit{s1}$. Add $\textit{cnt1}$ to the count and add $\textit{s1}+\textit{cnt1}\cdot\textit{cur}\cdot 2^i$ to the sum, reducing modulo $10^9+7$ while accumulating.

The bit length is that of $hi$. The call $\textit{calc}(lo-1)$ starts at the same high bit: those higher bits of the smaller bound are $0$, so a tight prefix can place only $0$. The two upper bounds differ, so the memoization is cleared before each call.

The time complexity is $O(\log (n+k))$, and the space complexity is $O(\log (n+k))$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与偏移 k"]) --> A["将区间和拆分为 F(n + k) - F(max(1, n - k) - 1)"]
    A --> B["设计二进制数位 DP dfs(i, lim) 返回 [合法计数, 数值和]"]
    B --> C{"n 的第 i 位是否为 1?"}
    C -->|"是"| D["当前位只能填 0 以保证按位与为 0"]
    C -->|"否"| E["当前位在受限范围内可填 0 或 1"]
    D --> F["汇总低位返回计数与当前位贡献 2^i × count 模 10^9+7"]
    E --> F
    F --> Z(["返回区间兼容数字之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4115 Sum of Compatible Numbers in Range II.js](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/
 */

function sumOfGoodIntegers(n, k) {
    const MOD = 1000000007n;
    const N = BigInt(n), K = BigInt(k);
    let num;
    let memo;
    const calc = (x, m)=>{
        num = x;
        memo = Array.from({
            length: m
        }, ()=>Array.from({
                length: 2
            }, ()=>[
                    -1n,
                    -1n
                ]));
        const dfs = (i, lim)=>{
            if (i < 0) {
                return [
                    1n,
                    0n
                ];
            }
            const j = lim ? 1 : 0;
            if (memo[i][j][0] !== -1n) {
                return memo[i][j];
            }
            const up = lim ? Number(num >> BigInt(i) & 1n) : 1;
            let cnt = 0n, s = 0n;
            for(let cur = 0; cur <= up; cur++){
                if ((N >> BigInt(i) & 1n) === 1n && cur === 1) {
                    continue;
                }
                const [cnt1, s1] = dfs(i - 1, lim && cur === up);
                cnt = (cnt + cnt1) % MOD;
                s = (s + s1 + cnt1 * ((1n << BigInt(i)) % MOD) % MOD * BigInt(cur)) % MOD;
            }
            memo[i][j] = [
                cnt,
                s
            ];
            return [
                cnt,
                s
            ];
        };
        return dfs(m - 1, true)[1];
    };
    const lo = N - K > 1n ? N - K : 1n;
    const hi = N + K;
    const m = hi.toString(2).length;
    const right = calc(hi, m);
    const left = calc(lo - 1n, m);
    return Number((right - left + MOD) % MOD);
}
```

### Go

> 源码：[4115 Sum of Compatible Numbers in Range II.go](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/

func sumOfGoodIntegers(n int64, k int64) int {
	const MOD int64 = 1_000_000_007
	var num int64
	var memo [64][2][2]int64

	calc := func(x int64, m int) int64 {
		num = x
		for i := range memo {
			for j := range memo[i] {
				memo[i][j] = [2]int64{-1, -1}
			}
		}

		var dfs func(int, bool) (int64, int64)
		dfs = func(i int, lim bool) (int64, int64) {
			if i < 0 {
				return 1, 0
			}
			j := 0
			if lim {
				j = 1
			}
			if memo[i][j][0] != -1 {
				return memo[i][j][0], memo[i][j][1]
			}
			up := int64(1)
			if lim {
				up = num >> i & 1
			}
			var cnt, s int64
			for cur := int64(0); cur <= up; cur++ {
				if (n>>i&1) == 1 && cur == 1 {
					continue
				}
				cnt1, s1 := dfs(i-1, lim && cur == up)
				cnt = (cnt + cnt1) % MOD
				s = (s + s1 + cnt1*((1<<i)%MOD)%MOD*cur) % MOD
			}
			memo[i][j] = [2]int64{cnt, s}
			return cnt, s
		}

		_, s := dfs(m-1, true)
		return s
	}

	lo := max(int64(1), n-k)
	hi := n + k
	m := 64 - bits.LeadingZeros64(uint64(hi))
	right := calc(hi, m)
	left := calc(lo-1, m)
	return int((right - left + MOD) % MOD)
}
```

### Rust

> 源码：[4115 Sum of Compatible Numbers in Range II.rs](./4115%20Sum%20of%20Compatible%20Numbers%20in%20Range%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/

impl Solution {
    pub fn sum_of_good_integers(n: i64, k: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn dfs(
            i: isize,
            lim: bool,
            num: i64,
            n: i64,
            memo: &mut [[[i64; 2]; 2]; 64],
        ) -> (i64, i64) {
            if i < 0 {
                return (1, 0);
            }
            let idx = i as usize;
            let j = usize::from(lim);
            if memo[idx][j][0] != -1 {
                return (memo[idx][j][0], memo[idx][j][1]);
            }
            let up = if lim { (num >> idx) & 1 } else { 1 };
            let pow2 = ((1u64 << idx) % (MOD as u64)) as i64;
            let mut cnt = 0i64;
            let mut s = 0i64;
            for cur in 0..=up {
                if ((n >> idx) & 1) == 1 && cur == 1 {
                    continue;
                }
                let (cnt1, s1) = dfs(i - 1, lim && cur == up, num, n, memo);
                cnt = (cnt + cnt1) % MOD;
                s = (s + s1 + cnt1 * pow2 % MOD * cur) % MOD;
            }
            memo[idx][j] = [cnt, s];
            (cnt, s)
        }

        fn calc(x: i64, m: usize, n: i64) -> i64 {
            let mut memo = [[[-1i64; 2]; 2]; 64];
            dfs(m as isize - 1, true, x, n, &mut memo).1
        }

        let lo = 1i64.max(n - k);
        let hi = n + k;
        let m = 64 - (hi as u64).leading_zeros() as usize;
        let right = calc(hi, m, n);
        let left = calc(lo - 1, m, n);
        ((right - left + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4115](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-ii/description/) · [LeetCode #4115](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/)。
