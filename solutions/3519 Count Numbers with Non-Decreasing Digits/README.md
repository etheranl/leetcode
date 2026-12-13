# [3519. 统计逐位非递减的整数 (Count Numbers with Non-Decreasing Digits )](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/) | 源码：[JavaScript](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.js) · [Go](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.go) · [Rust](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.rs)

## 题目描述

<p>给你两个以字符串形式表示的整数 <code>l</code> 和 <code>r</code>，以及一个整数 <code>b</code>。返回在区间 <code>[l, r]</code> （闭区间）内，以 <code>b</code> 进制表示时，其每一位数字为&nbsp;<strong>非递减&nbsp;</strong>顺序的整数个数。</p>

<p>整数逐位&nbsp;<strong>非递减</strong> 需要满足：当按从左到右（从最高有效位到最低有效位）读取时，每一位数字都大于或等于前一位数字。</p>

<p>由于答案可能非常大，请返回对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "23", r = "28", b = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 23 到 28 的数字在 8 进制下为：27、30、31、32、33 和 34。</li>
	<li>其中，27、33 和 34 的数字是非递减的。因此，输出为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "2", r = "7", b = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 2 到 7 的数字在 2 进制下为：10、11、100、101、110 和 111。</li>
	<li>其中，11 和 111 的数字是非递减的。因此，输出为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code><font face="monospace">1 &lt;= l.length &lt;= r.length &lt;= 100</font></code></li>
	<li><code>2 &lt;= b &lt;= 10</code></li>
	<li><code>l</code> 和 <code>r</code> 仅由数字（<code>0-9</code>）组成。</li>
	<li><code>l</code> 表示的值小于或等于 <code>r</code> 表示的值。</li>
	<li><code>l</code> 和 <code>r</code> 不包含前导零。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $l$、 $r$ 长达 $100$ 位，不能枚举区间内每个数。所求为 $b$ 进制下数位非降的个数，可转化为 $f(r) - f(l-1)$。
>
> $f(x)$ 用数位 DP 计算：从高到低填写，当前位不小于上一位，并处理是否贴上界。模 $10^9+7$ 即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $l$ and $r$ have up to $100$ digits, so walking the interval is impossible. Count integers whose base-$b$ digits are non-decreasing via $f(r) - f(l-1)$.
>
> $f(x)$ is a digit DP: fill from the high digit, never decrease, and track the upper-bound flag. Reduce modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大整数串 l、r 与进制 b"]) --> A["将 r 与 l - 1 转为 b 进制数字串"]
    A --> B["数位 DP 计算非降数个数 f(x)"]
    B --> C["状态记录当前位、前一位及上界贴合"]
    C --> D["分别求 f(r) 与 f(l - 1)"]
    D --> E["计算差值并对 10^9 + 7 取模"]
    E --> Z(["返回合法整数数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3519 Count Numbers with Non-Decreasing Digits.js](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/
 */

/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function(l, r, b) {
  const MOD = 1000000007n;
  const rVal = BigInt(r);
  const lVal = BigInt(l) - 1n;
  const rStr = rVal.toString(b);
  const maxN = rStr.length + b + 2;

  const fact = new Array(maxN + 1);
  const invFact = new Array(maxN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  }

  const modPow = (base, exp) => {
    let res = 1n;
    let a = base % MOD;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * a) % MOD;
      a = (a * a) % MOD;
      e >>= 1n;
    }
    return res;
  };

  invFact[maxN] = modPow(fact[maxN], MOD - 2n);
  for (let i = maxN; i >= 1; i--) {
    invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
  }

  const nCr = (n, k) => {
    if (k < 0 || k > n) return 0n;
    return (((fact[n] * invFact[k]) % MOD) * invFact[n - k]) % MOD;
  };

  const countStr = (s) => {
    const len = s.length;
    let res = 0n;
    let prev = 0;
    let ok = true;
    for (let i = 0; i < len; i++) {
      const d = s.charCodeAt(i) - 48;
      if (prev > d) {
        ok = false;
        break;
      }
      const rem = len - 1 - i;
      for (let j = prev; j < d; j++) {
        res = (res + nCr(b - j + rem - 1, rem)) % MOD;
      }
      prev = d;
    }
    if (ok) res = (res + 1n) % MOD;
    return res;
  };

  const ans = (countStr(rStr) - countStr(lVal.toString(b)) + MOD) % MOD;
  return Number(ans);
};
```

### Go

> 源码：[3519 Count Numbers with Non-Decreasing Digits.go](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/

import (
	"math"
	"strconv"
	"strings"
)
func countGoodIntegersOnPath1(l, r int64, directions string) int64 {
	lowS := strconv.FormatInt(l, 10)
	highS := strconv.FormatInt(r, 10)
	n := len(highS)

	inPath := make([]bool, n)
	pos := n - 16 // 右下角是下标 n-1，那么左上角是下标 n-16
	for _, d := range directions {
		if pos >= 0 { // 只需要对网格图中的后 n 个格子做标记
			inPath[pos] = true // 标记在路径中的格子
		}
		if d == 'R' { // 往右
			pos++
		} else { // 往下
			pos += 4 // 相当于往右数 4 个位置
		}
	}
	inPath[n-1] = true // 终点一定在路径中

	diffLH := n - len(lowS)
	memo := make([][10]int64, n)
	for i := range memo {
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}

	var dfs func(int, int, bool, bool) int64
	dfs = func(i, pre int, limitLow, limitHigh bool) (res int64) {
		if i == n { // 成功到达终点
			return 1 // 找到了一个好整数
		}

		if !limitLow && !limitHigh {
			p := &memo[i][pre]
			if *p >= 0 {
				return *p
			}
			defer func() { *p = res }()
		}

		lo := 0
		if limitLow && i >= diffLH {
			lo = int(lowS[i-diffLH] - '0')
		}
		hi := 9
		if limitHigh {
			hi = int(highS[i] - '0')
		}

		d := lo
		if inPath[i] { // 当前位置在路径中
			d = max(d, pre) // 当前位置填的数必须 >= pre
		}
		for ; d <= hi; d++ {
			p := pre
			if inPath[i] {
				p = d
			}
			res += dfs(i+1, p, limitLow && d == lo, limitHigh && d == hi)
		}
		return
	}

	return dfs(0, 0, true, true)
}

const maxM = 7

var comb [maxM + 10][maxM + 1]int

func init() {
	// 预处理组合数
	for i := range comb {
		comb[i][0] = 1
		for j := 1; j < min(i+1, len(comb[i])); j++ {
			comb[i][j] = comb[i-1][j-1] + comb[i-1][j]
		}
	}
}

func countGoodIntegersOnPath(l, r int64, directions string) int64 {
	highS := strconv.FormatInt(r+1, 10) // 注意这里加一了
	n := len(highS)
	lowS := strconv.FormatInt(l, 10)
	lowS = strings.Repeat("0", n-len(lowS)) + lowS

	inPath := make([]bool, n)
	pos := n - 16 // 右下角是下标 n-1，那么左上角是下标 n-16
	for _, d := range directions {
		if pos >= 0 { // 只需要对网格图中的后 n 个格子做标记
			inPath[pos] = true // 标记在路径中的格子
		}
		if d == 'R' { // 往右
			pos++
		} else { // 往下
			pos += 4 // 相当于往右数 4 个位置
		}
	}
	inPath[n-1] = true // 终点一定在路径中

	// suf[i] 表示后缀 [i, n-1] 在路径中的下标个数
	suf := make([]int, n+1)
	for i := n - 1; i >= 0; i-- {
		suf[i] = suf[i+1]
		if inPath[i] {
			suf[i]++
		}
	}

	// 计算小于 r 的合法整数个数
	solve := func(r string) (res int) {
		pre := 0
		for i, ch := range r {
			hi := int(ch - '0')
			m := suf[i+1]
			if !inPath[i] {
				res += hi * comb[m+9-pre][m] * int(math.Pow10(n-1-i-m))
				continue
			}
			if hi < pre {
				break
			}
			res += (comb[m+10-pre][m+1] - comb[m+10-hi][m+1]) * int(math.Pow10(n-1-i-m))
			pre = hi // 这一位填 hi，继续计算剩余数位的方案数
		}
		return res
	}

	return int64(solve(highS) - solve(lowS))
}
```

### Rust

> 源码：[3519 Count Numbers with Non-Decreasing Digits.rs](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/

impl Solution {
    pub fn count_numbers(l: String, r: String, b: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn dec_sub_one(s: &str) -> String {
            if s == "0" {
                return "0".to_string();
            }
            let mut bytes = s.as_bytes().to_vec();
            for i in (0..bytes.len()).rev() {
                if bytes[i] > b'0' {
                    bytes[i] -= 1;
                    break;
                } else {
                    bytes[i] = b'9';
                }
            }
            let first = bytes.iter().position(|&c| c != b'0');
            match first {
                Some(idx) => String::from_utf8(bytes[idx..].to_vec()).unwrap(),
                None => "0".to_string(),
            }
        }

        fn to_base(s: &str, b: u32) -> Vec<usize> {
            let mut dec: Vec<u32> = s.bytes().map(|c| (c - b'0') as u32).collect();
            if dec == [0] {
                return vec![0];
            }
            let mut res = Vec::new();
            while !dec.is_empty() {
                let mut next = Vec::with_capacity(dec.len());
                let mut rem = 0u32;
                for d in dec {
                    let cur = rem * 10 + d;
                    let q = cur / b;
                    rem = cur % b;
                    if !next.is_empty() || q > 0 {
                        next.push(q);
                    }
                }
                res.push(rem as usize);
                dec = next;
            }
            res.reverse();
            res
        }

        fn dfs(
            pos: usize,
            prev: usize,
            tight: bool,
            digits: &[usize],
            b: usize,
            memo: &mut [Vec<i64>],
        ) -> i64 {
            if pos == digits.len() {
                return 1;
            }
            if !tight && memo[pos][prev] != -1 {
                return memo[pos][prev];
            }
            let hi = if tight { digits[pos] } else { b - 1 };
            let mut ans = 0i64;
            for d in prev..=hi {
                ans = (ans + dfs(pos + 1, d, tight && d == hi, digits, b, memo)) % MOD;
            }
            if !tight {
                memo[pos][prev] = ans;
            }
            ans
        }

        fn count_up_to(s: &str, b: usize) -> i64 {
            let digits = to_base(s, b as u32);
            let mut memo = vec![vec![-1i64; b]; digits.len()];
            dfs(0, 0, true, &digits, b, &mut memo)
        }

        let bu = b as usize;
        let hi = count_up_to(&r, bu);
        if l == "0" {
            return hi as i32;
        }
        let l_prev = dec_sub_one(&l);
        let lo = count_up_to(&l_prev, bu);
        (hi - lo).rem_euclid(MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3519](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/) · [LeetCode #3519](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/)。
