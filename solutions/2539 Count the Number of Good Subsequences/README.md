# [2539. 好子序列的个数 (Count the Number of Good Subsequences) 🔒](https://leetcode.cn/problems/count-the-number-of-good-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`组合数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-good-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-good-subsequences/description/) | 源码：[JavaScript](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.js) · [Go](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.go) · [Rust](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.rs)

## 题目描述

<p>如果字符串的某个 <strong>子序列</strong> 不为空，且其中每一个字符出现的频率都相同，就认为该子序列是一个好子序列。</p>

<p>给你一个字符串&nbsp;<code>s</code> ，请你统计并返回它的好子序列的个数。由于答案的值可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> 取余的结果作为答案。</p>

<p>字符串的 <strong>子序列</strong> 是指，通过删除一些（也可以不删除）字符且不改变剩余字符相对位置所组成的新字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aabb"
<strong>输出：</strong>11
<strong>解释：</strong>s 的子序列的总数为 <code>2<sup>4 </sup>= 16 。其中，有 5 个子序列不是好子序列，分别是 </code>"<em><strong>aab</strong></em>b"，"a<em><strong>abb</strong></em>"，"<strong><em>a</em></strong>a<em><strong>bb</strong></em>"，"<em><strong>aa</strong></em>b<em><strong>b</strong></em>" 以及空字符串。因此，好子序列的个数为 16 <code>- 5 = 11</code> 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "leet"
<strong>输出：</strong>12
<strong>解释：</strong>s 的子序列的总数为 <code>2<sup>4 </sup>= 16 。</code>其中，<code>有 4 个子序列不是好子序列，分别是 </code>"<em><strong>lee</strong></em>t"，"l<em><strong>eet</strong></em>"，"<em><strong>leet</strong></em>" 以及空字符串。因此，好子序列的个数为 16 <code>- 4 = 12</code> 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd"
<strong>输出：</strong>15
<strong>解释：</strong>s 所有非空子序列均为好子序列。因此，好子序列的个数为 16<code> - 1 = 15</code> 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 组合计数

> **思考**
>
> 好子序列要求其中出现过的每种字母次数相同且非空。子序列个数为 $2^n$，不能枚举；字母只有 $26$ 种，真正约束的是各字母频次。
>
> 枚举公共次数 $i=1,\ldots,mx$。对频次 $v\ge i$ 的字母，可选 $\binom{v}{i}$ 种取法或完全不取，方案数为 $\binom{v}{i}+1$；频次不足 $i$ 的字母必须不出现。各字母方案相乘后减去全不选，再对 $i$ 求和。阶乘与逆元预处理组合数。

由于题目说的是子序列中字母出现的次数，因此，我们可以先用一个数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字母出现的次数，记最大的次数为 $mx$。

接下来，我们在 $[1,2..mx]$ 范围内枚举子序列中字母出现的次数 $i$，然后枚举所有出现过的字母，如果该字母 $c$ 的出现次数 $\textit{cnt}[c]$ 大于等于 $i$，那么我们可以从这 $\textit{cnt}[c]$ 个相同字母中选择其中 $i$ 个，也可以一个都不选，那么当前字母的可选方案数就是 $\textit{comb}(\textit{cnt}[c], i) + 1$，将所有可选方案数相乘，可以得到当前次数的所有子序列次数，将次数减去 $1$ 累加到答案中。

那么问题的关键在于如何快速求出 $\textit{comb}(n, k)$，我们可以用逆元来求解，具体实现见代码。

时间复杂度 $O(n \times C)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 是字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A good subsequence is nonempty and every letter that appears does so equally often. There are $2^n$ subsequences, but only $26$ letters, so frequencies decide everything.
>
> Enumerate the common frequency $i=1,\ldots,mx$. A letter with count $v\ge i$ may contribute $\binom{v}{i}$ choices or be omitted, i.e. $\binom{v}{i}+1$ options; letters with $v<i$ must stay out. Multiply over letters, subtract the empty choice, and sum over $i$. Factorials and inverses precompute the binomials.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计 26 个字母频次并预处理阶乘及逆元"]
    A --> B["枚举子序列中各字母的公共出现次数 i"]
    B --> C["初始化本轮乘积 prod=1，遍历 26 个字母"]
    C --> D{"字母频次 v ≥ i?"}
    D -->|"是"| E["prod 乘以 (C(v, i) + 1) 并取模"]
    D -->|"否"| C
    E --> F["ans 累加 prod - 1（排除空子序列）"]
    F --> B
    B --> Z(["全部公共频次枚举结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2539 Count the Number of Good Subsequences.js](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-good-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countGoodSubsequences = function(s) {
  const MOD = 1e9 + 7;
  const n = s.length;
  const factorial = new Array(n + 1);

  const frequency = new Array(26).fill(0);
  let maxFrequency = 0;

  for (let i = 0; i < n; i++) {
    frequency[s.charCodeAt(i) - 97]++;
  }

  for (let i = 0; i < 26; i++) {
    maxFrequency = Math.max(maxFrequency, frequency[i]);
  }

  let result = 0n;

  for (let k = 1; k <= maxFrequency; k++) {
    let current = 1n;
    for (let i = 0; i < 26; i++) {
      if (frequency[i] > 0) {
        current = (current * (1n + combination(frequency[i], k))) % BigInt(MOD);
      }
    }
    result = (result + current - 1n + BigInt(MOD)) % BigInt(MOD);
  }

  return Number(result);

  function computeFactorial(num) {
    if (factorial[num] !== undefined) return factorial[num];
    if (num === 0) {
      factorial[num] = 1n;
    } else {
      factorial[num] = (computeFactorial(num - 1) * BigInt(num)) % BigInt(MOD);
    }
    return factorial[num];
  }

  function modInverse(a) {
    let result = 1n;
    let base = a % BigInt(MOD);
    let exp = BigInt(MOD - 2);
    while (exp > 0n) {
      if (exp & 1n) result = (result * base) % BigInt(MOD);
      base = (base * base) % BigInt(MOD);
      exp >>= 1n;
    }
    return result;
  }

  function combination(n, k) {
    if (n < k) return 0n;
    if (n === k) return 1n;
    let result = computeFactorial(n);
    result = (result * modInverse(computeFactorial(k))) % BigInt(MOD);
    result = (result * modInverse(computeFactorial(n - k))) % BigInt(MOD);
    return result;
  }
};
```

### Go

> 源码：[2539 Count the Number of Good Subsequences.go](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-good-subsequences/description/

const n = 1e4 + 1
const mod = 1e9 + 7

var f = make([]int, n)
var g = make([]int, n)

func qmi(a, k, p int) int {
	res := 1
	for k != 0 {
		if k&1 == 1 {
			res = res * a % p
		}
		k >>= 1
		a = a * a % p
	}
	return res
}

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < n; i++ {
		f[i] = f[i-1] * i % mod
		g[i] = qmi(f[i], mod-2, mod)
	}
}

func comb(n, k int) int {
	return (f[n] * g[k] % mod) * g[n-k] % mod
}

func countGoodSubsequences(s string) (ans int) {
	cnt := [26]int{}
	mx := 1
	for _, c := range s {
		cnt[c-'a']++
		mx = max(mx, cnt[c-'a'])
	}
	for i := 1; i <= mx; i++ {
		x := 1
		for _, v := range cnt {
			if v >= i {
				x = (x * (comb(v, i) + 1)) % mod
			}
		}
		ans = (ans + x - 1) % mod
	}
	return
}
```

### Rust

> 源码：[2539 Count the Number of Good Subsequences.rs](./2539%20Count%20the%20Number%20of%20Good%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-good-subsequences/description/

impl Solution {
    pub fn count_good_subsequences(s: String) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn mod_pow(mut a: i64, mut e: i64) -> i64 {
            let mut res = 1;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        }

        let mut cnt = [0usize; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        let mx = *cnt.iter().max().unwrap_or(&0);
        if mx == 0 {
            return 0;
        }

        let mut fact = vec![1i64; mx + 1];
        for i in 1..=mx {
            fact[i] = fact[i - 1] * (i as i64) % MOD;
        }
        let mut inv_fact = vec![1i64; mx + 1];
        inv_fact[mx] = mod_pow(fact[mx], MOD - 2);
        for i in (1..=mx).rev() {
            inv_fact[i - 1] = inv_fact[i] * (i as i64) % MOD;
        }

        let comb = |n: usize, k: usize| -> i64 {
            fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD
        };

        let mut ans = 0i64;
        for i in 1..=mx {
            let mut x = 1i64;
            for &v in &cnt {
                if v >= i {
                    x = x * (comb(v, i) + 1) % MOD;
                }
            }
            ans = (ans + x - 1 + MOD) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2539](https://leetcode.cn/problems/count-the-number-of-good-subsequences/description/) · [LeetCode #2539](https://leetcode.com/problems/count-the-number-of-good-subsequences/description/)。
