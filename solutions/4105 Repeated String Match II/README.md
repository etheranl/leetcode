# [4105. 重复字符串匹配 II (Repeated String Match II)](https://leetcode.cn/problems/repeated-string-match-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`数论`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/repeated-string-match-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/repeated-string-match-ii/description/) | 源码：[JavaScript](./4105%20Repeated%20String%20Match%20II.js) · [Go](./4105%20Repeated%20String%20Match%20II.go) · [Rust](./4105%20Repeated%20String%20Match%20II.rs)

## 题目描述

<p>给你两个由小写英文字母组成的字符串 <code>a</code> 和 <code>b</code>，以及两个整数 <code>x</code> 和 <code>y</code>。</p>

<p>如果将 <code>b</code> <strong>重复恰好</strong> <code>y</code> 次得到的字符串 (<code>b * y</code>) 是将 <code>a</code> <strong>重复恰好</strong> <code>x</code> 次得到的字符串 (<code>a * x</code>) 的&nbsp;<strong><span data-keyword="substring-nonempty">子串</span>&nbsp;</strong>，返回 <code>true</code>。否则，返回 <code>false</code>。</p>
<strong>子串&nbsp;</strong>是字符串内连续的&nbsp;<strong>非空&nbsp;</strong>字符序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "ab", b = "abab", x = 2, y = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "ab" * 2 = "abab"</code></li>
	<li><code>b * y = "abab" * 1 = "abab"</code></li>
	<li>它们完全相同，因此 <code>b * y</code> 是 <code>a * x</code> 的子串。所以，答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "abc", b = "bc", x = 2, y = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "abc" * 2 = "abcabc"</code></li>
	<li><code>b * y = "bc" * 3 = "bcbcbc"</code></li>
	<li>答案是 <code>false</code>，因为 <code>b * y = "bcbcbc"</code> 不是 <code>a * x = "abcabc"</code> 的子串。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "abcd", b = "cdab", x = 2, y = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "abcd" * 2 = "abcdabcd"</code></li>
	<li><code>b * y = "cdab"</code> 出现在 <code>a * x = "abcdabcd"</code> 的下标 <code>[2..5]</code> 处。因此，答案是 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length &lt;= 100</code></li>
	<li><code>1 &lt;= b.length &lt;= 100</code></li>
	<li><code>1 &lt;= x &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= y &lt;= 10<sup>9</sup></code></li>
	<li><code>a</code> 和 <code>b</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：周期引理 + KMP 算法

> **思考**
>
> $x, y$ 高达 $10^9$，显然不能把 $a \times x$ 与 $b \times y$ 真正拼出来，但 $|a|, |b| \le 100$，两个超长字符串分别具有很短的周期 $n$ 与 $m$。
>
> 根据 Fine–Wilf 周期引理，若长度为 $n + m - \gcd(n, m)$ 的串同时具有周期 $n$ 与 $m$，则它必然具有周期 $g = \gcd(n, m)$。这意味着只要模式串前 $l = \min(my, n + m - g)$ 个字符在文本串中匹配成功，后续无论重复多少次都必然自动对齐。
>
> 同理，合法的匹配起点只需在首个周期内寻找，从而把问题压缩为长度不超过 $O(n + m)$ 的标准 KMP 字符串匹配。

记 $n = |a|$，$m = |b|$，$g = \gcd(n, m)$，$\textit{totalA} = n x$，$\textit{totalB} = m y$。

首先若 $\textit{totalA} < \textit{totalB}$，长度不足，直接返回 `false`。否则，合法的匹配起点 $s$ 需满足 $0 \le s \le \textit{totalA} - \textit{totalB}$。

1. **截断模式串长度**：令 $l = \min(\textit{totalB}, n + m - g)$，取模式串 $\textit{pat}[i] = b[i \bmod m]$（$0 \le i < l$）。
   - 若 $\textit{totalB} \le n + m - g$，则 $\textit{pat}$ 就是完整的 $b \times y$；
   - 若 $\textit{totalB} > n + m - g$，则 $l = n + m - g \ge \max(n, m)$。若 $\textit{pat}$ 在起点 $s$ 处与 $a \times x$ 匹配，则这段长为 $l$ 的公共子串同时拥有周期 $n$ 和 $m$，由 Fine–Wilf 周期引理可知它具有周期 $g$；又因其长度不小于 $n$ 和 $m$，说明 $a$ 和 $b$ 本身均以 $g$ 为周期且对应循环节完全一致，因此从 $s$ 开始的所有后续位置都会继续匹配直至 $\textit{totalB}$。

2. **压缩起点范围**：文本串 $a \times x$ 以 $n$ 为周期，因此一般只需检查前 $n$ 个起点；且当 $l = n + m - g$ 时，若存在合法匹配，$a$ 本身必以 $g$ 为周期，此时只需检查前 $g$ 个起点。再结合合法起点总数 $\textit{totalA} - \textit{totalB} + 1$，需要检查的起点个数为：

$$
\textit{cnt} = \min\big(l = n + m - g \ ? \ g : n,\ \textit{totalA} - \textit{totalB} + 1\big)
$$

对应的文本扫描长度即为 $\textit{textLen} = l + \textit{cnt} - 1$。

3. **KMP 匹配**：对长度为 $l$ 的 $\textit{pat}$ 预处理前缀函数数组 `lps`（`lps[i]` 表示 $\textit{pat}[0..i]$ 最长相等真前后缀的结束下标，无匹配时为 $-1$），随后在线扫描虚拟文本 $a[i \bmod n]$（$0 \le i < \textit{textLen}$）。一旦匹配长度达到 $l$ 返回 `true`，否则返回 `false`。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是字符串 `a` 和 `b` 的长度（求 $\gcd(n, m)$ 的 $O(\log \min(n, m))$ 被 $O(n + m)$ 吸收）。

## Solution Explanation (English)

### Solution 1: Periodicity Lemma + KMP Algorithm

> **Thinking**
>
> With $x, y$ up to $10^9$, we clearly cannot explicitly construct $a \times x$ and $b \times y$. However, $|a|, |b| \le 100$, so these two huge strings have very short periods $n$ and $m$, respectively.
>
> By the Fine–Wilf periodicity lemma, if a string of length $n + m - \gcd(n, m)$ has both periods $n$ and $m$, then it must also have period $g = \gcd(n, m)$. This means that as long as the first $l = \min(my, n + m - g)$ characters of the pattern match in the text, all subsequent repetitions are guaranteed to align automatically.
>
> Likewise, valid starting positions only need to be searched within the first period, compressing the problem into standard KMP string matching of length at most $O(n + m)$.

Let $n = |a|$, $m = |b|$, $g = \gcd(n, m)$, $\textit{totalA} = n x$, and $\textit{totalB} = m y$.

First, if $\textit{totalA} < \textit{totalB}$, the text is too short, so return `false` directly. Otherwise, a valid matching start index $s$ must satisfy $0 \le s \le \textit{totalA} - \textit{totalB}$.

1. **Truncating the pattern length**: Let $l = \min(\textit{totalB}, n + m - g)$, and construct the pattern $\textit{pat}[i] = b[i \bmod m]$ ($0 \le i < l$).
   - If $\textit{totalB} \le n + m - g$, then $\textit{pat}$ is the full string $b \times y$;
   - If $\textit{totalB} > n + m - g$, then $l = n + m - g \ge \max(n, m)$. If $\textit{pat}$ matches $a \times x$ starting at $s$, then this common substring of length $l$ has both periods $n$ and $m$. By the Fine–Wilf periodicity lemma, it has period $g$; since its length is at least $\max(n, m)$, both $a$ and $b$ themselves have period $g$ with identical repeating blocks, so all subsequent positions starting from $s$ will continue to match up to $\textit{totalB}$.

2. **Compressing the starting range**: The text $a \times x$ has period $n$, so in general we only need to check the first $n$ starting positions. Moreover, when $l = n + m - g$, if a valid match exists, $a$ itself must have period $g$, so we only need to check the first $g$ starting positions. Combining this with the total number of valid starting positions $\textit{totalA} - \textit{totalB} + 1$, the number of start positions to check is:

$$
\textit{cnt} = \min\big(l = n + m - g \ ? \ g : n,\ \textit{totalA} - \textit{totalB} + 1\big)
$$

The corresponding text scan length is $\textit{textLen} = l + \textit{cnt} - 1$.

3. **KMP matching**: Precompute the prefix function array `lps` for $\textit{pat}$ of length $l$ (where `lps[i]` denotes the ending index of the longest proper prefix of $\textit{pat}[0..i]$ that is also a suffix, or $-1$ if none exists), then scan the virtual text $a[i \bmod n]$ ($0 \le i < \textit{textLen}$) online. Return `true` as soon as the matched length reaches $l$; otherwise, return `false`.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of strings `a` and `b` (the $O(\log \min(n, m))$ time to compute $\gcd(n, m)$ is absorbed by $O(n + m)$).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 a、b、重复次数 x 与 y"]) --> A["计算周期最大公约数 g = gcd(|a|, |b|)"]
    A --> B["由周期引理计算有效检验长度 l = min(|b|×y, |a|+|b|-g)"]
    B --> C{"|a| × x 小于 l?"}
    C -->|"是"| D(["返回 false"])
    C -->|"否"| E["构造长度为 l 的模式串并重复 a 覆盖足够长度"]
    E --> F["运行 KMP 算法判断模式串是否匹配成功"]
    F --> Z(["返回匹配布尔结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4105 Repeated String Match II.js](./4105%20Repeated%20String%20Match%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function(a, b, x, y) {
  function gcd(p, q) {
    while (q !== 0) {
      const t = p % q;
      p = q;
      q = t;
    }
    return p;
  }

  const n = a.length, m = b.length;
  const g = gcd(n, m);
  const totalA = n * x;
  const totalB = m * y;
  if (totalA < totalB) return false;

  const l = Math.min(totalB, n + m - g);
  const cnt = Math.min(l === n + m - g ? g : n, totalA - totalB + 1);
  const textLen = l + cnt - 1;

  const pat = new Uint16Array(l);
  for (let i = 0; i < l; i++) pat[i] = b.charCodeAt(i % m);

  const lps = new Int32Array(l).fill(-1);
  for (let i = 1, j = -1; i < l; i++) {
    while (j >= 0 && pat[j + 1] !== pat[i]) j = lps[j];
    if (pat[j + 1] === pat[i]) j++;
    lps[i] = j;
  }

  for (let i = 0, j = -1; i < textLen; i++) {
    const ch = a.charCodeAt(i % n);
    while (j >= 0 && pat[j + 1] !== ch) j = lps[j];
    if (pat[j + 1] === ch) j++;
    if (j + 1 === l) return true;
  }
  return false;
};
```

### Go

> 源码：[4105 Repeated String Match II.go](./4105%20Repeated%20String%20Match%20II.go)

```go
// @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/

func repeatedStringMatch(a string, b string, x int, y int) bool {
	gcd := func(p, q int) int {
		for q != 0 {
			p, q = q, p%q
		}
		return p
	}

	n, m := len(a), len(b)
	g := gcd(n, m)
	totalA := int64(n) * int64(x)
	totalB := int64(m) * int64(y)
	if totalA < totalB {
		return false
	}

	l := int(min(totalB, int64(n+m-g)))
	limit := n
	if l == n+m-g {
		limit = g
	}
	cnt := int(min(int64(limit), totalA-totalB+1))
	textLen := l + cnt - 1

	pat := make([]byte, l)
	for i := 0; i < l; i++ {
		pat[i] = b[i%m]
	}

	lps := make([]int, l)
	for i := range lps {
		lps[i] = -1
	}
	for i, j := 1, -1; i < l; i++ {
		for j >= 0 && pat[j+1] != pat[i] {
			j = lps[j]
		}
		if pat[j+1] == pat[i] {
			j++
		}
		lps[i] = j
	}

	for i, j := 0, -1; i < textLen; i++ {
		ch := a[i%n]
		for j >= 0 && pat[j+1] != ch {
			j = lps[j]
		}
		if pat[j+1] == ch {
			j++
		}
		if j+1 == l {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[4105 Repeated String Match II.rs](./4105%20Repeated%20String%20Match%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/

impl Solution {
    pub fn repeated_string_match(a: String, b: String, x: i32, y: i32) -> bool {
        fn gcd(mut p: usize, mut q: usize) -> usize {
            while q != 0 {
                let t = p % q;
                p = q;
                q = t;
            }
            p
        }

        let ab = a.as_bytes();
        let bb = b.as_bytes();
        let (n, m) = (ab.len(), bb.len());
        let g = gcd(n, m);
        let total_a = n as i64 * x as i64;
        let total_b = m as i64 * y as i64;
        if total_a < total_b {
            return false;
        }

        let l = total_b.min((n + m - g) as i64) as usize;
        if l == 0 {
            return true;
        }
        let base_cnt = if l == n + m - g { g as i64 } else { n as i64 };
        let cnt = base_cnt.min(total_a - total_b + 1) as usize;
        let text_len = l + cnt - 1;

        let pat: Vec<u8> = (0..l).map(|i| bb[i % m]).collect();
        let mut lps = vec![-1isize; l];
        let mut j: isize = -1;
        for i in 1..l {
            while j >= 0 && pat[(j + 1) as usize] != pat[i] {
                j = lps[j as usize];
            }
            if pat[(j + 1) as usize] == pat[i] {
                j += 1;
            }
            lps[i] = j;
        }

        let mut j: isize = -1;
        for i in 0..text_len {
            let ch = ab[i % n];
            while j >= 0 && pat[(j + 1) as usize] != ch {
                j = lps[j as usize];
            }
            if pat[(j + 1) as usize] == ch {
                j += 1;
            }
            if (j + 1) as usize == l {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4105](https://leetcode.cn/problems/repeated-string-match-ii/description/) · [LeetCode #4105](https://leetcode.com/problems/repeated-string-match-ii/description/)。
