# [3735. 反转后字典序最小的字符串 II (Lexicographically Smallest String After Reverse II) 🔒](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/) | 源码：[JavaScript](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.js) · [Go](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.go) · [Rust](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.rs)

## 题目描述

<p>给你一个由小写英文字母组成的、长度为 <code>n</code> 的字符串 <code>s</code>。</p>

<p>你 必须执行 <strong>恰好&nbsp;</strong>一次操作：选择一个整数 <code>k</code>，满足 <code>1 &lt;= k &lt;= n</code>，然后执行以下两个选项之一：</p>

<ul>
	<li>反转 <code>s</code> 的 <strong>前</strong>&nbsp;<code>k</code> 个字符，或</li>
	<li>反转 <code>s</code> 的&nbsp;<strong>后</strong>&nbsp;<code>k</code> 个字符。</li>
</ul>

<p>返回在 <strong>恰好</strong>&nbsp;执行一次此类操作后可以获得的 <strong>字典序最小&nbsp;</strong>的字符串。</p>

<p>如果字符串 <code>a</code> 和字符串 <code>b</code> 在第一个不同的位置上，<code>a</code> 中的字母在字母表中比 <code>b</code> 中对应的字母出现得更早，则称字符串 <code>a</code>&nbsp;<strong>字典序小于&nbsp;</strong>字符串 <code>b</code>。如果前 <code>min(a.length, b.length)</code> 个字符都相同，则较短的字符串字典序较小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "dcab"</span></p>

<p><strong>输出:</strong> <span class="example-io">"acdb"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 3</code>，反转前 3 个字符。</li>
	<li>将 <code>"dca"</code> 反转为 <code>"acd"</code>，得到的字符串 <code>s = "acdb"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abba"</span></p>

<p><strong>输出:</strong> <span class="example-io">"aabb"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 3</code>，反转后 3 个字符。</li>
	<li>将 <code>"bba"</code> 反转为 <code>"abb"</code>，得到的字符串是 <code>"aabb"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "zxy"</span></p>

<p><strong>输出:</strong> <span class="example-io">"xzy"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 2</code>，反转前 2 个字符。</li>
	<li>将 <code>"zx"</code> 反转为 <code>"xz"</code>，得到的字符串是 <code>"xzy"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与仅反转一段前缀或后缀的题目相同：必须恰好操作一次， $k$ 的取值只有 $n$ 种。枚举每个 $k$，比较反转前 $k$ 位与反转后 $k$ 位两种结果，取字典序最小者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> As in the one-reverse-prefix-or-suffix problem, we perform exactly one operation and $k$ has only $n$ values. For each $k$ we compare reversing the first $k$ characters with reversing the last $k$, and keep the lexicographically smallest string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["预处理正串与反串的双模数滚动哈希"]
    A --> B{"枚举反转长度 k = 1..n?"}
    B -->|"是"| C["哈希 + 二分 LCP 比较反转前 k 位与当前最优"]
    C --> D["同理比较反转后 k 位与当前最优并更新答案"]
    D --> B
    B -->|"否"| Z(["构造并输出字典序最小字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3735 Lexicographically Smallest String After Reverse II.js](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/
 */

var lexSmallest = function(s) {
    const n = s.length;
    const MOD1 = 67108859, B1 = 31;
    const MOD2 = 67108837, B2 = 37;

    const p1 = new Int32Array(n + 1);
    const s1 = new Int32Array(n + 1);
    const b1 = new Int32Array(n + 1);
    const p2 = new Int32Array(n + 1);
    const s2 = new Int32Array(n + 1);
    const b2 = new Int32Array(n + 1);
    b1[0] = 1;
    b2[0] = 1;

    let mnCode = 123;
    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i);
        if (code < mnCode) mnCode = code;
        const v = code - 96;
        p1[i + 1] = (p1[i] * B1 + v) % MOD1;
        p2[i + 1] = (p2[i] * B2 + v) % MOD2;
        b1[i + 1] = (b1[i] * B1) % MOD1;
        b2[i + 1] = (b2[i] * B2) % MOD2;
    }
    for (let i = n - 1; i >= 0; i--) {
        const v = s.charCodeAt(i) - 96;
        s1[i] = (s1[i + 1] * B1 + v) % MOD1;
        s2[i] = (s2[i + 1] * B2 + v) % MOD2;
    }

    const prefHash1 = (l, r) => {
        if (l > r) return 0;
        let h = p1[r + 1] - (p1[l] * b1[r - l + 1]) % MOD1;
        return h < 0 ? h + MOD1 : h;
    };
    const sufHash1 = (l, r) => {
        if (l > r) return 0;
        let h = s1[l] - (s1[r + 1] * b1[r - l + 1]) % MOD1;
        return h < 0 ? h + MOD1 : h;
    };
    const prefHash2 = (l, r) => {
        if (l > r) return 0;
        let h = p2[r + 1] - (p2[l] * b2[r - l + 1]) % MOD2;
        return h < 0 ? h + MOD2 : h;
    };
    const sufHash2 = (l, r) => {
        if (l > r) return 0;
        let h = s2[l] - (s2[r + 1] * b2[r - l + 1]) % MOD2;
        return h < 0 ? h + MOD2 : h;
    };

    const totalHash1 = (k, t, l) => {
        if (t === 0) {
            return l <= k
                ? sufHash1(k - l, k - 1)
                : (sufHash1(0, k - 1) * b1[l - k] + prefHash1(k, l - 1)) % MOD1;
        }
        const nk = n - k;
        return l <= nk
            ? prefHash1(0, l - 1)
            : (prefHash1(0, nk - 1) * b1[l - nk] + sufHash1(n - (l - nk), n - 1)) % MOD1;
    };

    const totalHash2 = (k, t, l) => {
        if (t === 0) {
            return l <= k
                ? sufHash2(k - l, k - 1)
                : (sufHash2(0, k - 1) * b2[l - k] + prefHash2(k, l - 1)) % MOD2;
        }
        const nk = n - k;
        return l <= nk
            ? prefHash2(0, l - 1)
            : (prefHash2(0, nk - 1) * b2[l - nk] + sufHash2(n - (l - nk), n - 1)) % MOD2;
    };

    const getCharCode = (k, t, idx) => {
        if (t === 0) {
            return s.charCodeAt(idx < k ? k - 1 - idx : idx);
        }
        const nk = n - k;
        return s.charCodeAt(idx < nk ? idx : n - 1 - (idx - nk));
    };

    let bestK = 1, bestT = 0;
    const isLess = (k, t) => {
        let left = 0, right = n - 1;
        while (left <= right) {
            const mid = (left + right) >> 1;
            const l = mid + 1;
            if (
                totalHash1(k, t, l) !== totalHash1(bestK, bestT, l) ||
                totalHash2(k, t, l) !== totalHash2(bestK, bestT, l)
            ) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return left < n && getCharCode(k, t, left) < getCharCode(bestK, bestT, left);
    };

    for (let k = 1; k <= n; k++) {
        if (s.charCodeAt(k - 1) !== mnCode) continue;
        if (isLess(k, 0)) {
            bestK = k;
            bestT = 0;
        }
    }
    const lastCode = s.charCodeAt(n - 1);
    for (let k = 1; k <= n; k++) {
        if (s.charCodeAt(n - k) < lastCode) continue;
        if (isLess(k, 1)) {
            bestK = k;
            bestT = 1;
        }
    }

    if (bestT === 0) {
        return s.slice(0, bestK).split('').reverse().join('') + s.slice(bestK);
    }
    return s.slice(0, n - bestK) + s.slice(n - bestK).split('').reverse().join('');
};
```

### Go

> 源码：[3735 Lexicographically Smallest String After Reverse II.go](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/

func lexSmallest(s string) string {
	n := len(s)
	const mod1 int64 = 67108859
	const b1Val int64 = 31
	const mod2 int64 = 67108837
	const b2Val int64 = 37

	p1 := make([]int64, n+1)
	s1 := make([]int64, n+1)
	b1 := make([]int64, n+1)
	p2 := make([]int64, n+1)
	s2 := make([]int64, n+1)
	b2 := make([]int64, n+1)
	b1[0] = 1
	b2[0] = 1

	mnCode := byte(123)
	for i := 0; i < n; i++ {
		code := s[i]
		if code < mnCode {
			mnCode = code
		}
		v := int64(code - 96)
		p1[i+1] = (p1[i]*b1Val + v) % mod1
		p2[i+1] = (p2[i]*b2Val + v) % mod2
		b1[i+1] = (b1[i] * b1Val) % mod1
		b2[i+1] = (b2[i] * b2Val) % mod2
	}
	for i := n - 1; i >= 0; i-- {
		v := int64(s[i] - 96)
		s1[i] = (s1[i+1]*b1Val + v) % mod1
		s2[i] = (s2[i+1]*b2Val + v) % mod2
	}

	prefHash1 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := p1[r+1] - (p1[l]*b1[r-l+1])%mod1
		if h < 0 {
			h += mod1
		}
		return h
	}
	sufHash1 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := s1[l] - (s1[r+1]*b1[r-l+1])%mod1
		if h < 0 {
			h += mod1
		}
		return h
	}
	prefHash2 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := p2[r+1] - (p2[l]*b2[r-l+1])%mod2
		if h < 0 {
			h += mod2
		}
		return h
	}
	sufHash2 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := s2[l] - (s2[r+1]*b2[r-l+1])%mod2
		if h < 0 {
			h += mod2
		}
		return h
	}

	totalHash1 := func(k, t, l int) int64 {
		if t == 0 {
			if l <= k {
				return sufHash1(k-l, k-1)
			}
			return (sufHash1(0, k-1)*b1[l-k] + prefHash1(k, l-1)) % mod1
		}
		nk := n - k
		if l <= nk {
			return prefHash1(0, l-1)
		}
		return (prefHash1(0, nk-1)*b1[l-nk] + sufHash1(n-(l-nk), n-1)) % mod1
	}

	totalHash2 := func(k, t, l int) int64 {
		if t == 0 {
			if l <= k {
				return sufHash2(k-l, k-1)
			}
			return (sufHash2(0, k-1)*b2[l-k] + prefHash2(k, l-1)) % mod2
		}
		nk := n - k
		if l <= nk {
			return prefHash2(0, l-1)
		}
		return (prefHash2(0, nk-1)*b2[l-nk] + sufHash2(n-(l-nk), n-1)) % mod2
	}

	getCharCode := func(k, t, idx int) byte {
		if t == 0 {
			if idx < k {
				return s[k-1-idx]
			}
			return s[idx]
		}
		nk := n - k
		if idx < nk {
			return s[idx]
		}
		return s[n-1-(idx-nk)]
	}

	bestK, bestT := 1, 0
	isLess := func(k, t int) bool {
		left, right := 0, n-1
		for left <= right {
			mid := (left + right) >> 1
			l := mid + 1
			if totalHash1(k, t, l) != totalHash1(bestK, bestT, l) ||
				totalHash2(k, t, l) != totalHash2(bestK, bestT, l) {
				right = mid - 1
			} else {
				left = mid + 1
			}
		}
		return left < n && getCharCode(k, t, left) < getCharCode(bestK, bestT, left)
	}

	for k := 1; k <= n; k++ {
		if s[k-1] != mnCode {
			continue
		}
		if isLess(k, 0) {
			bestK = k
			bestT = 0
		}
	}
	lastCode := s[n-1]
	for k := 1; k <= n; k++ {
		if s[n-k] < lastCode {
			continue
		}
		if isLess(k, 1) {
			bestK = k
			bestT = 1
		}
	}

	buf := []byte(s)
	if bestT == 0 {
		for l, r := 0, bestK-1; l < r; l, r = l+1, r-1 {
			buf[l], buf[r] = buf[r], buf[l]
		}
	} else {
		for l, r := n-bestK, n-1; l < r; l, r = l+1, r-1 {
			buf[l], buf[r] = buf[r], buf[l]
		}
	}
	return string(buf)
}
```

### Rust

> 源码：[3735 Lexicographically Smallest String After Reverse II.rs](./3735%20Lexicographically%20Smallest%20String%20After%20Reverse%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/

impl Solution {
    pub fn lex_smallest(s: String) -> String {
        let bytes = s.as_bytes();
        let n = bytes.len();
        const MOD1: i64 = 67_108_859;
        const B1: i64 = 31;
        const MOD2: i64 = 67_108_837;
        const B2: i64 = 37;

        let mut p1 = vec![0i64; n + 1];
        let mut s1 = vec![0i64; n + 1];
        let mut b1 = vec![0i64; n + 1];
        let mut p2 = vec![0i64; n + 1];
        let mut s2 = vec![0i64; n + 1];
        let mut b2 = vec![0i64; n + 1];
        b1[0] = 1;
        b2[0] = 1;

        let mut mn_code = u8::MAX;
        for i in 0..n {
            let code = bytes[i];
            if code < mn_code {
                mn_code = code;
            }
            let v = (code - b'a' + 1) as i64;
            p1[i + 1] = (p1[i] * B1 + v) % MOD1;
            p2[i + 1] = (p2[i] * B2 + v) % MOD2;
            b1[i + 1] = (b1[i] * B1) % MOD1;
            b2[i + 1] = (b2[i] * B2) % MOD2;
        }
        for i in (0..n).rev() {
            let v = (bytes[i] - b'a' + 1) as i64;
            s1[i] = (s1[i + 1] * B1 + v) % MOD1;
            s2[i] = (s2[i + 1] * B2 + v) % MOD2;
        }

        let pref_hash1 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = p1[r + 1] - (p1[l] * b1[r - l + 1]) % MOD1;
            if h < 0 { h + MOD1 } else { h }
        };
        let suf_hash1 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = s1[l] - (s1[r + 1] * b1[r - l + 1]) % MOD1;
            if h < 0 { h + MOD1 } else { h }
        };
        let pref_hash2 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = p2[r + 1] - (p2[l] * b2[r - l + 1]) % MOD2;
            if h < 0 { h + MOD2 } else { h }
        };
        let suf_hash2 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = s2[l] - (s2[r + 1] * b2[r - l + 1]) % MOD2;
            if h < 0 { h + MOD2 } else { h }
        };

        let total_hash = |k: usize, t: u8, l: usize| -> (i64, i64) {
            if t == 0 {
                if l <= k {
                    (suf_hash1(k - l, k - 1), suf_hash2(k - l, k - 1))
                } else {
                    let h1 = (suf_hash1(0, k - 1) * b1[l - k] + pref_hash1(k, l - 1)) % MOD1;
                    let h2 = (suf_hash2(0, k - 1) * b2[l - k] + pref_hash2(k, l - 1)) % MOD2;
                    (h1, h2)
                }
            } else {
                let nk = n - k;
                if l <= nk {
                    (pref_hash1(0, l - 1), pref_hash2(0, l - 1))
                } else {
                    let h1 = (pref_hash1(0, nk - 1) * b1[l - nk]
                        + suf_hash1(n - (l - nk), n - 1))
                        % MOD1;
                    let h2 = (pref_hash2(0, nk - 1) * b2[l - nk]
                        + suf_hash2(n - (l - nk), n - 1))
                        % MOD2;
                    (h1, h2)
                }
            }
        };

        let get_char = |k: usize, t: u8, idx: usize| -> u8 {
            if t == 0 {
                bytes[if idx < k { k - 1 - idx } else { idx }]
            } else {
                let nk = n - k;
                bytes[if idx < nk { idx } else { n - 1 - (idx - nk) }]
            }
        };

        let mut best_k = 1usize;
        let mut best_t = 0u8;

        let is_less = |k: usize, t: u8, best_k: usize, best_t: u8| -> bool {
            let mut left = 0isize;
            let mut right = (n as isize) - 1;
            while left <= right {
                let mid = (left + right) >> 1;
                let l = (mid + 1) as usize;
                if total_hash(k, t, l) != total_hash(best_k, best_t, l) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            let pos = left as usize;
            pos < n && get_char(k, t, pos) < get_char(best_k, best_t, pos)
        };

        for k in 1..=n {
            if bytes[k - 1] != mn_code {
                continue;
            }
            if is_less(k, 0, best_k, best_t) {
                best_k = k;
                best_t = 0;
            }
        }
        let last_code = bytes[n - 1];
        for k in 1..=n {
            if bytes[n - k] < last_code {
                continue;
            }
            if is_less(k, 1, best_k, best_t) {
                best_k = k;
                best_t = 1;
            }
        }

        let mut out = Vec::with_capacity(n);
        if best_t == 0 {
            out.extend(bytes[..best_k].iter().rev().copied());
            out.extend_from_slice(&bytes[best_k..]);
        } else {
            out.extend_from_slice(&bytes[..n - best_k]);
            out.extend(bytes[n - best_k..].iter().rev().copied());
        }
        String::from_utf8(out).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3735](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse-ii/description/) · [LeetCode #3735](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/)。
