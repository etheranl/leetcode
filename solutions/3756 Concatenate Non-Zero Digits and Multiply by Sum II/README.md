# [3756. 连接非零数字并乘以其数字和 II (Concatenate Non-Zero Digits and Multiply by Sum II)](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/) | 源码：[JavaScript](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.js) · [Go](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.go) · [Rust](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.rs)

## 题目描述

<p>给你一个长度为 <code>m</code> 的字符串 <code>s</code>，其中仅包含数字。另给你一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每个 <code>queries[i]</code>，提取&nbsp;<strong>子串</strong> <code>s[l<sub>i</sub>..r<sub>i</sub>]</code>，然后执行以下操作：</p>

<ul>
	<li>将子串中所有&nbsp;<strong>非零数字&nbsp;</strong>按照原始顺序连接起来，形成一个新的整数 <code>x</code>。如果没有非零数字，则 <code>x = 0</code>。</li>
	<li>令 <code>sum</code> 为 <code>x</code> 中所有数字的&nbsp;<strong>数字和&nbsp;</strong>。答案为 <code>x * sum</code>。</li>
</ul>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p>由于答案可能非常大，请返回其对 <code>10<sup>9</sup> + 7</code> 取余数的结果。</p>

<p><strong>子串&nbsp;</strong>是字符串中的一个连续、<strong>非空&nbsp;</strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "10203004", queries = [[0,7],[1,3],[4,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[12340, 4, 9]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s[0..7] = "10203004"</code>
	<ul>
		<li><code>x = 1234</code></li>
		<li><code>sum = 1 + 2 + 3 + 4 = 10</code></li>
		<li>因此，答案是 <code>1234 * 10 = 12340</code>。</li>
	</ul>
	</li>
	<li><code>s[1..3] = "020"</code>
	<ul>
		<li><code>x = 2</code></li>
		<li><code>sum = 2</code></li>
		<li>因此，答案是 <code>2 * 2 = 4</code>。</li>
	</ul>
	</li>
	<li><code>s[4..6] = "300"</code>
	<ul>
		<li><code>x = 3</code></li>
		<li><code>sum = 3</code></li>
		<li>因此，答案是 <code>3 * 3 = 9</code>。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000", queries = [[0,3],[1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1, 0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s[0..3] = "1000"</code>
	<ul>
		<li><code>x = 1</code></li>
		<li><code>sum = 1</code></li>
		<li>因此，答案是 <code>1 * 1 = 1</code>。</li>
	</ul>
	</li>
	<li><code>s[1..1] = "0"</code>
	<ul>
		<li><code>x = 0</code></li>
		<li><code>sum = 0</code></li>
		<li>因此，答案是 <code>0 * 0 = 0</code>。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "9876543210", queries = [[0,9]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[444444137]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s[0..9] = "9876543210"</code>
	<ul>
		<li><code>x = 987654321</code></li>
		<li><code>sum = 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45</code></li>
		<li>因此，答案是 <code>987654321 * 45 = 44444444445</code>。</li>
		<li>返回结果为 <code>44444444445 mod (10<sup>9</sup> + 7) = 444444137</code>。</li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由数字组成。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; m</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 询问多达 $10^5$，不能对每个区间重做拼接。预计算数字和、非零个数以及把非零数字连成的前缀整数；区间 $[l,r]$ 的 $x$ 可由两端前缀与 $10^{n_0}$ 相减得到，再乘区间数字和。

我们预处理三个前缀数组：

- `sum_d[i]` 表示字符串前 $i$ 个字符的数字和；
- `cnt_n0[i]` 表示字符串前 $i$ 个字符中非零数字的个数；
- `p[i]` 表示将前 $i$ 个字符中的所有非零数字按顺序连接后得到的数，对 $10^9 + 7$ 取模。

对于查询 $[l, r]$，子串中非零数字个数为 $n_0 = \textit{cnt\_n0}[r + 1] - \textit{cnt\_n0}[l]$，数字和为 $sd = \textit{sum\_d}[r + 1] - \textit{sum\_d}[l]$。由于 $p[r + 1] = p[l] \cdot 10^{n_0} + x$，可得 $x = p[r + 1] - p[l] \cdot 10^{n_0}$，答案为 $x \cdot sd$。

预处理 $10$ 的幂次，对每个查询 $O(1)$ 回答。

时间复杂度 $O(n + q)$，空间复杂度 $O(n)$。其中 $n$ 为字符串长度， $q$ 为查询次数。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> There are up to $10^5$ queries, so we cannot rebuild each substring. We precompute digit sums, nonzero counts, and the integer formed by concatenating nonzero digits; $x$ on $[l,r]$ follows from the two prefixes and a power of ten, then multiply by the range digit sum.

We preprocess three prefix arrays:

- `sumD[i]` is the sum of digits in the first $i$ characters of the string;
- `cntN0[i]` is the count of non-zero digits in the first $i$ characters;
- `p[i]` is the number formed by concatenating all non-zero digits in the first $i$ characters, modulo $10^9 + 7$.

For a query $[l, r]$, the number of non-zero digits in the substring is $n_0 = \textit{cntN0}[r + 1] - \textit{cntN0}[l]$, and the digit sum is $sd = \textit{sumD}[r + 1] - \textit{sumD}[l]$. Since $p[r + 1] = p[l] \cdot 10^{n_0} + x$, we have $x = p[r + 1] - p[l] \cdot 10^{n_0}$, and the answer is $x \cdot sd$.

We precompute powers of $10$ and answer each query in $O(1)$.

The time complexity is $O(n + q)$, and the space complexity is $O(n)$, where $n$ is the string length and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s 与查询 queries"]) --> A["预处理 10 的幂次表 pow10（模 10^9+7）"]
    A --> B["预处理前缀数字和 sumD、非零个数 cntN0 与拼接模值 p"]
    B --> C{"遍历每个查询 [l, r]?"}
    C -->|"是"| D["算区间非零个数 c = cntN0[r+1] - cntN0[l]"]
    D --> E["求区间拼接值 x = (p[r+1] - p[l] * pow10[c]) % MOD"]
    E --> F["乘以区间数字和 (sumD[r+1] - sumD[l]) 存入结果"]
    F --> C
    C -->|"否"| Z(["返回全部查询答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3756 Concatenate Non-Zero Digits and Multiply by Sum II.js](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/
 */

const MX = 100001;
const MOD = 1000000007n;
const pow10 = Array(MX).fill(1n);
for(let i = 1; i < MX; i++){
    pow10[i] = pow10[i - 1] * 10n % MOD;
}
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
function sumAndMultiply(s, queries) {
    const n = s.length;
    const sumD = Array(n + 1).fill(0);
    const cntN0 = Array(n + 1).fill(0);
    const p = Array(n + 1).fill(0n);
    for(let i = 1; i <= n; i++){
        const d = s.charCodeAt(i - 1) - 48;
        sumD[i] = sumD[i - 1] + d;
        cntN0[i] = cntN0[i - 1] + (d > 0 ? 1 : 0);
        p[i] = d > 0 ? (p[i - 1] * 10n + BigInt(d)) % MOD : p[i - 1];
    }
    const ans = [];
    for (const [l, r] of queries){
        const n0 = cntN0[r + 1] - cntN0[l];
        const sd = BigInt(sumD[r + 1] - sumD[l]);
        const x = (p[r + 1] - p[l] * pow10[n0] % MOD + MOD) % MOD;
        ans.push(Number(x * sd % MOD));
    }
    return ans;
}
```

### Go

> 源码：[3756 Concatenate Non-Zero Digits and Multiply by Sum II.go](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/

const (
	mx        = 100001
	mod int64 = 1000000007
)

var pow10 = func() []int64 {
	p := make([]int64, mx)
	p[0] = 1
	for i := 1; i < mx; i++ {
		p[i] = p[i-1] * 10 % mod
	}
	return p
}()

func sumAndMultiply(s string, queries [][]int) []int {
	n := len(s)
	sumD := make([]int, n+1)
	cntN0 := make([]int, n+1)
	p := make([]int64, n+1)

	for i := 1; i <= n; i++ {
		d := int64(s[i-1] - '0')
		sumD[i] = sumD[i-1] + int(d)
		cntN0[i] = cntN0[i-1]
		if d > 0 {
			cntN0[i]++
			p[i] = (p[i-1]*10 + d) % mod
		} else {
			p[i] = p[i-1]
		}
	}

	ans := make([]int, len(queries))
	for i, q := range queries {
		l, r := q[0], q[1]
		n0 := cntN0[r+1] - cntN0[l]
		sd := int64(sumD[r+1] - sumD[l])
		x := (p[r+1] - p[l]*pow10[n0]%mod + mod) % mod
		ans[i] = int(x * sd % mod)
	}
	return ans
}
```

### Rust

> 源码：[3756 Concatenate Non-Zero Digits and Multiply by Sum II.rs](./3756%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/

impl Solution {
    pub fn sum_and_multiply(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;
        let bytes = s.as_bytes();
        let n = bytes.len();

        let mut pow10 = vec![1i64; n + 1];
        for i in 1..=n {
            pow10[i] = pow10[i - 1] * 10 % MOD;
        }

        let mut sum_d = vec![0i64; n + 1];
        let mut cnt_n0 = vec![0usize; n + 1];
        let mut p = vec![0i64; n + 1];

        for i in 1..=n {
            let d = (bytes[i - 1] - b'0') as i64;
            sum_d[i] = sum_d[i - 1] + d;
            cnt_n0[i] = cnt_n0[i - 1];
            if d > 0 {
                cnt_n0[i] += 1;
                p[i] = (p[i - 1] * 10 + d) % MOD;
            } else {
                p[i] = p[i - 1];
            }
        }

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                let n0 = cnt_n0[r + 1] - cnt_n0[l];
                let sd = sum_d[r + 1] - sum_d[l];
                let x = (p[r + 1] - p[l] * pow10[n0] % MOD + MOD) % MOD;
                ((x * sd) % MOD) as i32
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3756](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/) · [LeetCode #3756](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/)。
