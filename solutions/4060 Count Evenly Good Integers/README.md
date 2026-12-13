# [4060. 统计偶好数 (Count Evenly Good Integers) 🔒](https://leetcode.cn/problems/count-evenly-good-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-evenly-good-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-evenly-good-integers/description/) | 源码：[JavaScript](./4060%20Count%20Evenly%20Good%20Integers.js) · [Go](./4060%20Count%20Evenly%20Good%20Integers.go) · [Rust](./4060%20Count%20Evenly%20Good%20Integers.rs)

## 题目描述

<p>给你两个整数 <code>l</code> 和 <code>r</code>。</p>

<p>如果一个整数包含偶数个偶数数字，则称这个整数为&nbsp;<strong>偶好数</strong>。</p>

<p>返回闭区间 <code>[l, r]</code> 中偶好数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 18, r = 22</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[18, 22]</code> 中的偶好数为：</p>

<ul>
	<li>19，因为它包含 0 个偶数数字。</li>
	<li>20，因为它包含 2 个偶数数字。</li>
	<li>22，因为它包含 2 个偶数数字。</li>
</ul>

<p>因此，答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 98, r = 101</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[98, 101]</code> 中的偶好数为：</p>

<ul>
	<li>99，因为它包含 0 个偶数数字。</li>
	<li>100，因为它包含 2 个偶数数字。</li>
</ul>

<p>因此，答案为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 1, r = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[1, 10]</code> 中的偶好数为 1、3、5、7 和 9，因为它们都包含 0 个偶数数字。因此，答案为 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= l &lt;= r &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> $r$ 可以到 $10^{15}$，逐个检查 $[l, r]$ 中每个整数含有多少个偶数数字，无法在时限内完成。把区间计数写成 $F(r)-F(l-1)$ 之后，剩下的是对单个上界计数。
>
> 偶好数只由偶数数字个数的奇偶性决定，可以从高位到低位填每一位。
>
> $x$ 有 $d$ 位时，位数更少的整数会带上前导零，而这些零本身是偶数数字。区间 $[0, 10^{d-1}-1]$ 在计入前导零和按真实写法两种统计下个数相同，已经写满 $d$ 位的整数则没有前导零，所以两种统计在 $[0, x]$ 上给出同一个数。
>
> 搜索状态于是取三个量：当前位置、偶数数字个数模 $2$、是否贴着上界。每一位在 $0$ 到当前上界之间枚举，偶数数字翻转奇偶性，填完且奇偶性为偶时记入答案。

我们用 $F(x)$ 表示区间 $[0, x]$ 中偶好数的个数，答案是 $F(r)-F(l-1)$。 $0$ 的十进制是单个数字 $0$，偶数数字的个数为奇数，因此 $F(0)=0$。

把 $x$ 写成十进制字符串 $s$，从高位往低位做记忆化搜索。 $\textit{dfs}(\textit{pos}, st, \textit{lim})$ 表示正在填第 $\textit{pos}$ 位，已经放入的偶数数字个数模 $2$ 等于 $st$，并且 $\textit{lim}$ 标记当前前缀是否贴着 $x$。

搜索走到末尾时，若 $st=0$ 则返回 $1$，否则返回 $0$。当前数位的上界 $up$ 在贴着上界时等于 $s[\textit{pos}]$，否则等于 $9$。数字 $i$ 从 $0$ 枚举到 $up$：它是偶数时，下一位的奇偶性取 $(st+1)\bmod 2$，它是奇数时奇偶性仍为 $st$。只有 $\textit{lim}$ 为真且 $i=up$ 时，下一位继续贴着上界。

$0$ 到 $9$ 中偶数数字、奇数数字各五个，自由数位上两种奇偶性的方案数相同。 $x$ 有 $d$ 位且 $d\ge 2$ 时，位数更少的整数都会带着前导零出现在这次搜索里，它们正好覆盖 $[0, 10^{d-1}-1]$。补足到 $d$ 位以后最高位是偶数数字 $0$，其余位自由，偶数数字个数为偶数的字符串有 $10^{d-1}/2$ 个。按真实十进制写法，一位偶好数有 $5$ 个，位数 $k\ge 2$ 的整数中偶好数恰好占一半。从 $1$ 位累加到 $d-1$ 位，得到

$$
5+\sum_{k=2}^{d-1}\frac{9}{2}\times 10^{k-1}=\frac{10^{d-1}}{2}.
$$

已经写满 $d$ 位且不超过 $x$ 的整数没有前导零，两种写法完全一致。因此这次搜索数出的就是 $F(x)$。

时间复杂度 $O(\log r)$，空间复杂度 $O(\log r)$。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> $r$ can be as large as $10^{15}$, so checking every integer in $[l, r]$ does not finish in time. The range count equals $F(r)-F(l-1)$, so it is enough to count integers up to one upper bound.
>
> An integer is evenly good exactly when its number of even digits is even, so the digits can be filled from high to low.
>
> When $x$ has $d$ digits, every shorter integer shows up with leading zeros, and those zeros are even digits. On $[0, 10^{d-1}-1]$ the count that includes those zeros equals the count from the ordinary decimal form, and a full $d$-digit integer has no leading zero, so the two counts agree on $[0, x]$.
>
> The search state is then the position, the even-digit count modulo $2$, and whether the prefix is tight. Each digit is chosen from $0$ through the current limit, an even digit flips the parity, and a finished number is counted when the parity is even.

Let $F(x)$ be the number of evenly good integers in $[0, x]$. The answer is $F(r)-F(l-1)$. The decimal form of $0$ is the single digit $0$, which has an odd number of even digits, so $F(0)=0$.

Write $x$ as a decimal string $s$ and search from high digits to low digits with memoization. $\textit{dfs}(\textit{pos}, st, \textit{lim})$ is the number of ways to fill position $\textit{pos}$ when the even digits placed so far number $st$ modulo $2$, and $\textit{lim}$ says whether the prefix is tight against $x$.

At the end of the string, return $1$ when $st=0$ and return $0$ otherwise. The upper digit $up$ equals $s[\textit{pos}]$ when the prefix is tight, and equals $9$ otherwise. For a digit $i$ from $0$ to $up$, the next parity is $(st+1)\bmod 2$ when $i$ is even and stays $st$ when $i$ is odd. The next position stays tight only when $\textit{lim}$ is true and $i=up$.

Among $0$ through $9$, five digits are even and five are odd, so a free run of digits splits evenly between the two parities. When $x$ has $d\ge 2$ digits, every integer with fewer digits appears in this search with leading zeros, and those integers are exactly $[0, 10^{d-1}-1]$. After padding to $d$ digits the leading digit is the even digit $0$ and the rest are free, which gives $10^{d-1}/2$ strings with an even number of even digits. In the ordinary decimal form there are $5$ one-digit evenly good integers, and a length $k\ge 2$ contributes exactly half of its integers. Summing lengths $1$ through $d-1$ gives

$$
5+\sum_{k=2}^{d-1}\frac{9}{2}\times 10^{k-1}=\frac{10^{d-1}}{2}.
$$

An integer that already has $d$ digits and does not exceed $x$ has no leading zero, so the two writings match. The search therefore returns $F(x)$.

The time complexity is $O(\log r)$, and the space complexity is $O(\log r)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [l, r]"]) --> A["转化为前缀差计算 calc(r) - calc(l - 1)"]
    A --> B["将上界 x 转为十进制字符串准备数位 DP"]
    B --> C["定义记忆化 dfs(pos, 偶数奇偶状态 st, 上界受限 lim)"]
    C --> D["从高位到低位枚举数字, 偶数位翻转状态 st"]
    D --> E["抵达末位且 st 为偶数时返回 1, 否则 0"]
    E --> Z(["返回区间内偶好数总个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4060 Count Evenly Good Integers.js](./4060%20Count%20Evenly%20Good%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-evenly-good-integers/description/
 */

function countEvenlyGoodIntegers(l, r) {
    let s;
    let f;
    const calc = (x)=>{
        s = String(x);
        f = Array.from({
            length: s.length
        }, ()=>Array.from({
                length: 2
            }, ()=>Array(2).fill(-1)));
        const dfs = (pos, st, lim)=>{
            if (pos >= s.length) {
                return st ^ 1;
            }
            const k = lim ? 1 : 0;
            if (f[pos][st][k] !== -1) {
                return f[pos][st][k];
            }
            const up = lim ? Number(s[pos]) : 9;
            let res = 0;
            for(let i = 0; i <= up; ++i){
                res += dfs(pos + 1, (st + (i & 1 ^ 1)) % 2, lim && i === up);
            }
            return f[pos][st][k] = res;
        };
        return dfs(0, 0, true);
    };
    return calc(r) - calc(l - 1);
}
```

### Go

> 源码：[4060 Count Evenly Good Integers.go](./4060%20Count%20Evenly%20Good%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-evenly-good-integers/description/

func countEvenlyGoodIntegers(l int64, r int64) int64 {
	var s string
	var f [20][2][2]int64

	calc := func(x int64) int64 {
		s = strconv.FormatInt(x, 10)
		for i := range f {
			for j := range f[i] {
				for k := range f[i][j] {
					f[i][j][k] = -1
				}
			}
		}

		var dfs func(pos, st int, lim bool) int64
		dfs = func(pos, st int, lim bool) int64 {
			if pos >= len(s) {
				return int64(st ^ 1)
			}
			k := 0
			if lim {
				k = 1
			}
			if f[pos][st][k] != -1 {
				return f[pos][st][k]
			}
			up := 9
			if lim {
				up = int(s[pos] - '0')
			}
			var res int64
			for i := 0; i <= up; i++ {
				res += dfs(pos+1, (st+(i&1^1))%2, lim && i == up)
			}
			f[pos][st][k] = res
			return res
		}

		return dfs(0, 0, true)
	}

	return calc(r) - calc(l-1)
}
```

### Rust

> 源码：[4060 Count Evenly Good Integers.rs](./4060%20Count%20Evenly%20Good%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-evenly-good-integers/description/

impl Solution {
    fn dfs(pos: usize, st: usize, lim: bool, s: &[u8], f: &mut [[[i64; 2]; 2]; 20]) -> i64 {
        if pos >= s.len() {
            return (st ^ 1) as i64;
        }
        let k = usize::from(lim);
        if f[pos][st][k] != -1 {
            return f[pos][st][k];
        }
        let up = if lim { (s[pos] - b'0') as usize } else { 9 };
        let mut res = 0_i64;
        for d in 0..=up {
            res += Self::dfs(pos + 1, (st + ((d & 1) ^ 1)) % 2, lim && d == up, s, f);
        }
        f[pos][st][k] = res;
        res
    }

    fn calc(x: i64) -> i64 {
        if x < 0 {
            return 0;
        }
        let s = x.to_string();
        let mut f = [[[-1_i64; 2]; 2]; 20];
        Self::dfs(0, 0, true, s.as_bytes(), &mut f)
    }

    pub fn count_evenly_good_integers(l: i64, r: i64) -> i64 {
        Self::calc(r) - Self::calc(l - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4060](https://leetcode.cn/problems/count-evenly-good-integers/description/) · [LeetCode #4060](https://leetcode.com/problems/count-evenly-good-integers/description/)。
