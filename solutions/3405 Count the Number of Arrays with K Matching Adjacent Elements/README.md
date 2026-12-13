# [3405. 统计恰好有 K 个相等相邻元素的数组数目 (Count the Number of Arrays with K Matching Adjacent Elements)](https://leetcode.cn/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/) | 源码：[JavaScript](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.js) · [Go](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.go) · [Rust](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.rs)

## 题目描述

<p>给你三个整数&nbsp;<code>n</code>&nbsp;，<code>m</code>&nbsp;，<code>k</code>&nbsp;。长度为&nbsp;<code>n</code>&nbsp;的&nbsp;<strong>好数组</strong>&nbsp;<code>arr</code>&nbsp;定义如下：</p>

<ul>
	<li><code>arr</code>&nbsp;中每个元素都在 <strong>闭 区间</strong>&nbsp;<code>[1, m]</code>&nbsp;中。</li>
	<li><strong>恰好</strong>&nbsp;有&nbsp;<code>k</code>&nbsp;个下标&nbsp;<code>i</code>&nbsp;（其中&nbsp;<code>1 &lt;= i &lt; n</code>）满足&nbsp;<code>arr[i - 1] == arr[i]</code>&nbsp;。</li>
</ul>

<p>请你返回可以构造出的 <strong>好数组</strong>&nbsp;数目。</p>

<p>由于答案可能会很大，请你将它对<strong>&nbsp;</strong><code>10<sup>9 </sup>+ 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, m = 2, k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>总共有 4 个好数组，分别是&nbsp;<code>[1, 1, 2]</code>&nbsp;，<code>[1, 2, 2]</code>&nbsp;，<code>[2, 1, 1]</code>&nbsp;和&nbsp;<code>[2, 2, 1]</code>&nbsp;。</li>
	<li>所以答案为 4 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, m = 2, k = 2</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>好数组包括&nbsp;<code>[1, 1, 1, 2]</code>&nbsp;，<code>[1, 1, 2, 2]</code>&nbsp;，<code>[1, 2, 2, 2]</code>&nbsp;，<code>[2, 1, 1, 1]</code>&nbsp;，<code>[2, 2, 1, 1]</code>&nbsp;和&nbsp;<code>[2, 2, 2, 1]</code>&nbsp;。</li>
	<li>所以答案为 6 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, m = 2, k = 0</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<ul>
	<li>好数组包括&nbsp;<code>[1, 2, 1, 2, 1]</code> 和&nbsp;<code>[2, 1, 2, 1, 2]</code>&nbsp;。</li>
	<li>所以答案为 2 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 快速幂

> **思考**
>
> $n,m\le 10^5$，无法枚举数组。长度为 $n$ 的数组有 $n-1$ 个相邻位置，其中恰好 $k$ 处相等，其余必须相异。
>
> 相等位置把数组分成 $n-k$ 段常值块。块的划分相当于从 $n-1$ 个缝中选 $k$ 个「不切开」的位置，方案数为 $C_{n-1}^{k}$。
>
> 第一段有 $m$ 种取值，其后每段只需与前一段不同，各有 $m-1$ 种。答案因此为 $C_{n-1}^{k}\cdot m\cdot(m-1)^{n-k-1}$。阶乘与逆元预处理后，组合数与快速幂即可在对数时间内求出。

长度为 $n$ 的数组，一共有 $n - 1$ 个相邻元素对。我们需要从这 $n - 1$ 个相邻元素对中选出 $k$ 个，使得这 $k$ 个相邻元素对的两个元素相等，那么剩下的 $n - 1 - k$ 个相邻元素对的两个元素不相等。

这相当于我们对数组进行 $n - 1 - k$ 次分割，得到 $n - k$ 个分段，每个分段子数组中的元素都相等，分割方案为 $C_{n - 1}^{n - 1 - k} = C_{n - 1}^{k}$。

第一段，我们可以任意选择一个元素，即在 $[1, m]$ 中选择一个元素，剩下的 $n - k - 1$ 个分段，只要确保每个分段的元素都不等于前一个分段的元素即可，因此剩下的每个分段都有 $m - 1$ 种选择，一共有 $m \times (m - 1)^{n - k - 1}$ 种选择。

将上述两部分结合起来，我们可以得到答案为：

$$
C_{n - 1}^{k} \times m \times (m - 1)^{n - k - 1} \bmod (10^9 + 7)
$$

在代码实现上，我们可以预处理阶乘和逆元，使用快速幂计算组合数。

忽略预处理的时间和空间，时间复杂度 $O(\log (n - k))$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Combinatorics + Fast Power

> **Thinking**
>
> With $n,m\le 10^5$ we cannot enumerate arrays. An array of length $n$ has $n-1$ adjacent pairs; exactly $k$ of them are equal and the rest must differ.
>
> The equal pairs split the array into $n-k$ constant blocks. Choosing which $k$ of the $n-1$ joints stay uncut is $C_{n-1}^{k}$.
>
> The first block has $m$ choices; each later block only needs to differ from the previous one, hence $m-1$ choices. The answer is $C_{n-1}^{k}\cdot m\cdot(m-1)^{n-k-1}$. After factorial and inverse tables, a combination and a modular power suffice.

For an array of length $n$, there are $n - 1$ pairs of adjacent elements. We need to select $k$ of these $n - 1$ adjacent pairs such that the two elements in each of these $k$ pairs are equal, and the remaining $n - 1 - k$ adjacent pairs have different elements.

This is equivalent to splitting the array $n - 1 - k$ times, resulting in $n - k$ segments, where all elements in each segment are equal. The number of ways to split is $C_{n - 1}^{n - 1 - k} = C_{n - 1}^{k}$.

For the first segment, we can choose any element from $[1, m]$. For the remaining $n - k - 1$ segments, we just need to ensure that the element in each segment is different from the previous segment, so each of these segments has $m - 1$ choices. In total, there are $m \times (m - 1)^{n - k - 1}$ ways to choose.

Combining the two parts above, we get the answer:

$$
C_{n - 1}^{k} \times m \times (m - 1)^{n - k - 1} \bmod (10^9 + 7)
$$

In the code implementation, we can precompute factorials and inverses, and use fast power to calculate combinations.

Ignoring the preprocessing time and space, the time complexity is $O(\log (n - k))$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入参数 n, m, k"]) --> A["预处理阶乘数组与逆元数组"]
    A --> B["利用费马小定理算组合数 C(n-1, k)"]
    B --> C["通过快速幂计算 (m-1) 的 n-k-1 次方"]
    C --> D["连乘 C(n-1, k) × m × 快速幂结果"]
    D --> E["全程对 1000000007 取模"]
    E --> Z(["返回合法数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3405 Count the Number of Arrays with K Matching Adjacent Elements.js](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/
 */

const MX = 1e5 + 10;
const MOD = BigInt(1e9 + 7);
const f = Array(MX).fill(1n);
const g = Array(MX).fill(1n);
function qpow(a, k) {
    let res = 1n;
    while(k !== 0){
        if ((k & 1) === 1) {
            res = res * a % MOD;
        }
        a = a * a % MOD;
        k >>= 1;
    }
    return res;
}
(function init() {
    for(let i = 1; i < MX; ++i){
        f[i] = f[i - 1] * BigInt(i) % MOD;
        g[i] = qpow(f[i], Number(MOD - 2n));
    }
})();
function comb(m, n) {
    return f[m] * g[n] % MOD * g[m - n] % MOD;
}
/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function countGoodArrays(n, m, k) {
    const ans = comb(n - 1, k) * BigInt(m) % MOD * qpow(BigInt(m - 1), n - k - 1) % MOD;
    return Number(ans);
}
```

### Go

> 源码：[3405 Count the Number of Arrays with K Matching Adjacent Elements.go](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/

const MX = 1e5 + 10
const MOD = 1e9 + 7

var f [MX]int64
var g [MX]int64

func qpow(a int64, k int) int64 {
	res := int64(1)
	for k != 0 {
		if k&1 == 1 {
			res = res * a % MOD
		}
		a = a * a % MOD
		k >>= 1
	}
	return res
}

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < MX; i++ {
		f[i] = f[i-1] * int64(i) % MOD
		g[i] = qpow(f[i], MOD-2)
	}
}

func comb(m, n int) int64 {
	return f[m] * g[n] % MOD * g[m-n] % MOD
}

func countGoodArrays(n int, m int, k int) int {
	ans := comb(n-1, k) * int64(m) % MOD * qpow(int64(m-1), n-k-1) % MOD
	return int(ans)
}
```

### Rust

> 源码：[3405 Count the Number of Arrays with K Matching Adjacent Elements.rs](./3405%20Count%20the%20Number%20of%20Arrays%20with%20K%20Matching%20Adjacent%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/

impl Solution {
    pub fn count_good_arrays(n: i32, m: i32, k: i32) -> i32 {
        const N: usize = 1e5 as usize + 10;
        const MOD: i64 = 1_000_000_007;
        use std::sync::OnceLock;

        static F: OnceLock<Vec<i64>> = OnceLock::new();
        static G: OnceLock<Vec<i64>> = OnceLock::new();

        fn qpow(mut a: i64, mut k: i64, m: i64) -> i64 {
            let mut res = 1;
            while k != 0 {
                if k & 1 == 1 {
                    res = res * a % m;
                }
                a = a * a % m;
                k >>= 1;
            }
            res
        }

        fn init() -> (&'static Vec<i64>, &'static Vec<i64>) {
            F.get_or_init(|| {
                let mut f = vec![1i64; N];
                for i in 1..N {
                    f[i] = f[i - 1] * i as i64 % MOD;
                }
                f
            });

            G.get_or_init(|| {
                let f = F.get().unwrap();
                let mut g = vec![1i64; N];
                for i in 1..N {
                    g[i] = qpow(f[i], MOD - 2, MOD);
                }
                g
            });

            (F.get().unwrap(), G.get().unwrap())
        }

        fn comb(f: &[i64], g: &[i64], m: usize, n: usize) -> i64 {
            f[m] * g[n] % MOD * g[m - n] % MOD
        }

        let (f, g) = init();
        let n = n as usize;
        let m = m as i64;
        let k = k as usize;

        let c = comb(f, g, n - 1, k);
        let pow = qpow(m - 1, (n - 1 - k) as i64, MOD);
        (c * m % MOD * pow % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3405](https://leetcode.cn/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/) · [LeetCode #3405](https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/description/)。
