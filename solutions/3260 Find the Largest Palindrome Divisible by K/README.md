# [3260. 找出最大的 N 位 K 回文数 (Find the Largest Palindrome Divisible by K)](https://leetcode.cn/problems/find-the-largest-palindrome-divisible-by-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`、`动态规划`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-largest-palindrome-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/) | 源码：[JavaScript](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.js) · [Go](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.go) · [Rust](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.rs)

## 题目描述

<p>给你两个 <strong>正整数</strong> <code>n</code> 和 <code>k</code>。</p>

<p>如果整数 <code>x</code> 满足以下全部条件，则该整数是一个 <strong>k 回文数</strong>：</p>

<ul>
	<li><code>x</code> 是一个 <span data-keyword="palindrome-integer">回文数</span>。</li>
	<li><code>x</code> 可以被 <code>k</code> 整除。</li>
</ul>

<p>以字符串形式返回 <strong>最大的&nbsp;</strong> <code>n</code> 位 <strong>k 回文数</strong>。</p>

<p><strong>注意</strong>，该整数 <strong>不 </strong>含前导零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">"595"</span></p>

<p><strong>解释：</strong></p>

<p>595 是最大的 3 位 k 回文数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1, k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">"8"</span></p>

<p><strong>解释：</strong></p>

<p>1 位 k 回文数只有 4 和 8。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">"89898"</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要构造长度为 $n$ 且能被 $k$ 整除的最大回文数， $n\le 10^5$、 $k\le 9$。从大到小枚举回文不可行；只需定前半，后半由镜像确定，并对 $k$ 取模。
>
> 按 $k$ 的因子分类（如 $1,2,4,5,8$ 只约束尾数， $3,9$ 约束数位和， $6,7$ 需同时照顾模），从高位贪心填 $9$ 并修正最低几位使整模为 $0$。题面暂无实现代码，思考依此「定前半、按 $k$ 修尾」的构造。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build the largest $n$-digit palindrome divisible by $k$, with $n\le 10^5$ and $k\le 9$. Listing palindromes downward is impossible; the first half determines the rest, and we only need the value modulo $k$.
>
> Case on $k$ (last digits for $2,4,5,8$, digit sum for $3,9$, both for $6,7$), greedily fill nines and fix the lowest positions so the whole number is $0\bmod k$. There is no implementation in the tree yet; the reasoning is “fix the first half, repair the tail for $k$”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 n 与整除因子 k"]) --> A{"k 为 1, 3 或 9?"}
    A -->|"是"| B(["全填 9 必可整除，直接返回 n 个 9"])
    A -->|"否"| C{"k 为 2, 4, 5, 8?"}
    C -->|"是"| D["固定首尾 1 至 3 位为 8 或 5，中间贪心填 9"]
    C -->|"否"| E["k 为 6 或 7：前半填 9 后结合取模调整中心位"]
    D --> Z(["镜像拼接并返回最大 K 回文串"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3260 Find the Largest Palindrome Divisible by K.js](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var largestPalindrome = function(n, k) {
  if (k === 1 || k === 3 || k === 9) {
    return '9'.repeat(n);
  }
  if (k === 2 || k === 4 || k === 8) {
    const m = k === 8 ? 6 : k;
    if (n <= m) return '8'.repeat(n);
    const l = m >> 1;
    return '8'.repeat(l) + '9'.repeat(n - m) + '8'.repeat(l);
  }
  if (k === 5) {
    if (n <= 2) return '5'.repeat(n);
    return '5' + '9'.repeat(n - 2) + '5';
  }
  if (k === 6) {
    if (n <= 2) return '6'.repeat(n);
    if (n & 1) {
      const l = (n >> 1) - 1;
      return '8' + '9'.repeat(l) + '8' + '9'.repeat(l) + '8';
    }
    const l = (n >> 1) - 2;
    return '8' + '9'.repeat(l) + '77' + '9'.repeat(l) + '8';
  }

  function powMod(a, b, mod) {
    let res = 1;
    a %= mod;
    while (b > 0) {
      if (b & 1) res = (res * a) % mod;
      a = (a * a) % mod;
      b >>= 1;
    }
    return res;
  }

  function buildMod7(len) {
    if (len === 0) return '';
    const p = 7;
    const arr = new Array(len).fill('9');
    let curr = 0;
    for (let j = 0; j < len; j++) {
      curr = (curr * 10 + 9) % p;
    }
    const isEven = (len & 1) === 0;
    const invCoeff = powMod(isEven ? 11 : 1, p - 2, p);
    const invPow = powMod(powMod(10, (len >> 1) - (isEven ? 1 : 0), p), p - 2, p);
    let digit = 9 - ((curr * invCoeff * invPow) % p);
    if (digit <= 2) digit += p;
    const ch = String(digit);
    arr[len >> 1] = ch;
    arr[(len >> 1) - (isEven ? 1 : 0)] = ch;
    return arr.join('');
  }

  const l = Math.floor(n / 12);
  const r = n % 12;
  const side = '9'.repeat(l * 6);
  return side + buildMod7(r) + side;
};
```

### Go

> 源码：[3260 Find the Largest Palindrome Divisible by K.go](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/

import (
	"bytes"
	"slices"
	"strings"
)
func smallestNumber(num string, t int64) string {
	tmp := int(t)
	for i := 9; i > 1; i-- {
		for tmp%i == 0 {
			tmp /= i
		}
	}
	if tmp > 1 { // t 包含大于 7 的质因子
		return "-1"
	}

	n := len(num)
	leftT := make([]int, n+1)
	leftT[0] = int(t)
	i0 := n - 1
	for i, c := range num {
		if c == '0' {
			i0 = i
			break
		}
		leftT[i+1] = leftT[i] / gcd(leftT[i], int(c-'0'))
	}
	if leftT[n] == 1 { // num 的数位之积已经是 t 的倍数
		return num
	}

	// 假设答案和 num 一样长
	s := []byte(num)
	for i := i0; i >= 0; i-- {
		for s[i]++; s[i] <= '9'; s[i]++ {
			tt := leftT[i] / gcd(leftT[i], int(s[i]-'0'))
			k := 9
			for j := n - 1; j > i; j-- {
				for tt%k > 0 {
					k--
				}
				tt /= k
				s[j] = '0' + byte(k)
			}
			if tt == 1 {
				return string(s)
			}
		}
	}

	// 答案一定比 num 长
	ans := []byte{}
	for i := int64(9); i > 1; i-- {
		for t%i == 0 {
			ans = append(ans, '0'+byte(i))
			t /= i
		}
	}
	for len(ans) <= n {
		ans = append(ans, '1')
	}
	slices.Reverse(ans)
	return string(ans)
}

func gcd(a, b int) int {
	for a != 0 {
		a, b = b%a, a
	}
	return b
}

func smallestNumber2(s string, t int64) string {
	tmp, cnt := int(t), 0
	for _, p := range []int{2, 3, 5, 7} {
		for tmp%p == 0 {
			tmp /= p
			cnt++
		}
	}
	if tmp > 1 { // t 包含其他质因子
		return "-1"
	}

	// 补前导零（至少一个）
	cnt = max(cnt-len(s)+1, 1)
	s = strings.Repeat("0", cnt) + s

	n := len(s)
	ans := bytes.Repeat([]byte{'0'}, n)
	type pair struct{ i, t int }
	vis := map[pair]bool{}

	var dfs func(int, int, bool) bool
	dfs = func(i, t int, isLimit bool) bool {
		if i == n {
			return t == 1
		}
		if !isLimit {
			p := pair{i, t}
			if vis[p] {
				return false
			}
			vis[p] = true
		}

		if isLimit && i < cnt && dfs(i+1, t, true) { // 填 0（跳过）
			return true
		}

		low := 0
		if isLimit {
			low = int(s[i] - '0')
		}
		for d := max(low, 1); d <= 9; d++ {
			if dfs(i+1, t/gcd(t, d), isLimit && d == low) {
				ans[i] = '0' + byte(d)
				return true
			}
		}
		return false
	}
	dfs(0, int(t), true)

	i := bytes.LastIndexByte(ans, '0')
	return string(ans[i+1:])
}
```

### Rust

> 源码：[3260 Find the Largest Palindrome Divisible by K.rs](./3260%20Find%20the%20Largest%20Palindrome%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/

impl Solution {
    pub fn largest_palindrome(n: i32, k: i32) -> String {
        let n = n as usize;
        let k = k as usize;
        let m = (n + 1) / 2;

        let mut pow10 = vec![0usize; n];
        pow10[0] = 1 % k;
        for i in 1..n {
            pow10[i] = (pow10[i - 1] * 10) % k;
        }

        let mut w = vec![0usize; m];
        for i in 0..m {
            let j = n - 1 - i;
            w[i] = if i == j {
                pow10[n - 1 - i]
            } else {
                (pow10[n - 1 - i] + pow10[i]) % k
            };
        }

        let mut can = vec![vec![false; k]; m + 1];
        can[m][0] = true;
        for i in (0..m).rev() {
            let lo = if i == 0 { 1 } else { 0 };
            for r in 0..k {
                for d in lo..=9 {
                    if can[i + 1][(r + w[i] * d) % k] {
                        can[i][r] = true;
                        break;
                    }
                }
            }
        }

        let mut ans = vec![b'0'; n];
        let mut r = 0;
        for i in 0..m {
            let lo = if i == 0 { 1 } else { 0 };
            for d in (lo..=9).rev() {
                let nr = (r + w[i] * d) % k;
                if can[i + 1][nr] {
                    let ch = b'0' + d as u8;
                    ans[i] = ch;
                    ans[n - 1 - i] = ch;
                    r = nr;
                    break;
                }
            }
        }
        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3260](https://leetcode.cn/problems/find-the-largest-palindrome-divisible-by-k/description/) · [LeetCode #3260](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/)。
