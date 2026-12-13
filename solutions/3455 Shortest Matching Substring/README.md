# [3455. 最短匹配子字符串 (Shortest Matching Substring)](https://leetcode.cn/problems/shortest-matching-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`二分查找`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-matching-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-matching-substring/description/) | 源码：[JavaScript](./3455%20Shortest%20Matching%20Substring.js) · [Go](./3455%20Shortest%20Matching%20Substring.go) · [Rust](./3455%20Shortest%20Matching%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个模式字符串 <code>p</code>，其中 <code>p</code>&nbsp;<strong>恰好</strong> 包含 <strong>两个</strong> <code>'*'</code>&nbsp; 字符。</p>

<p><code>p</code> 中的 <code>'*'</code> 匹配零个或多个字符的任何序列。</p>

<p>返回 <code>s</code> 中与 <code>p</code> 匹配的&nbsp;<strong>最短&nbsp;</strong>子字符串的长度。如果没有这样的子字符串，返回 -1。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列（空子字符串也被认为是合法字符串）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abaacbaecebce", p = "ba*c*ce"</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>在 <code>s</code> 中，<code>p</code> 的最短匹配子字符串是 <code>"<u><strong>ba</strong></u>e<u><strong>c</strong></u>eb<u><strong>ce</strong></u>"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "baccbaadbc", p = "cc*baa*adb"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>在 <code>s</code> 中没有匹配的子字符串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "a", p = "**"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>空子字符串是最短的匹配子字符串。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "madlogic", p = "*adlogi*"</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>在 <code>s</code> 中，<code>p</code> 的最短匹配子字符串是 <code>"<strong><u>adlogi</u></strong>"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= p.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
	<li><code>p</code> 仅包含小写英文字母，并且恰好包含两个 <code>'*'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $p$ 恰含两个 $*$，把模式拆成三段字面量 $a$、 $b$、 $c$。 $|s|,|p|\le 10^5$，不能对每个起点做朴素匹配。
>
> 最短匹配由三段在 $s$ 中的出现位置决定：找到 $a$ 的一次出现后，在其右侧找最早的 $b$，再找最早的 $c$。
>
> 用 KMP 或 Z 函数预处理三段的全部出现下标，再对 $a$ 的每个出现做双指针推进 $b$、 $c$。长度取 $c$ 的右端减 $a$ 的左端，没有则返回 $-1$。

按两个 $*$ 把模式拆成三段字面量 $a$、 $b$、 $c$，三段都可以为空。用 KMP 求出每一段在 $s$ 中的全部起始下标。空串在 $0,1,\ldots,n$ 每个位置都能匹配。

对 $a$ 的每个起点 $i$，用双指针取不早于 $i+|a|$ 的最早 $b$ 起点 $j$，再取不早于 $j+|b|$ 的最早 $c$ 起点 $k$。这次匹配的长度是 $k+|c|-i$。所有起点里的最小值就是答案；一次都配不上则返回 $-1$。

更靠后的 $b$ 只会把 $c$ 推向右边，所以对固定的 $i$，最早的 $b$ 配上最早的 $c$ 就是最短的。

时间复杂度 $O(n+m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是 $s$ 和 $p$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $p$ contains exactly two stars and splits into three literals $a$, $b$, $c$. $|s|,|p|\le 10^5$ forbids a naive search from every start.
>
> The shortest match is determined by occurrence positions: after one $a$, take the earliest later $b$, then the earliest later $c$.
>
> KMP or Z-algorithm lists every occurrence of the three pieces. A two-pointer sweep over $a$'s starts advances $b$ and $c$. The length is the right end of $c$ minus the left end of $a$, or $-1$ if none exists.

Split the pattern on its two stars into literals $a$, $b$, and $c$. Any of them may be empty. KMP lists every starting index of each literal in $s$. An empty literal matches at every index $0,1,\ldots,n$.

For each start $i$ of $a$, advance a pointer to the earliest start $j$ of $b$ with $j\ge i+|a|$, then to the earliest start $k$ of $c$ with $k\ge j+|b|$. That match has length $k+|c|-i$. The minimum over all starts is the answer, or $-1$ when no match exists.

A later $b$ can only push $c$ further right, so the earliest $b$ and the earliest $c$ are optimal for a fixed $i$.

The time complexity is $O(n+m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of $s$ and $p$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与含两星号模式 p"]) --> A["按星号拆 p 为字面量三段 a、b、c"]
    A --> B["用 KMP 在 s 中求出 a、b、c 全部匹配下标"]
    B --> C{"枚举 a 的起始位置?"}
    C -->|"是"| D["双指针顺次推进找最早不重叠的 b 与 c"]
    D --> E["用 c 末尾减 a 起点更新最小长度 ans"]
    E --> C
    C -->|"否"| Z(["返回 ans，无合法匹配返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3455 Shortest Matching Substring.js](./3455%20Shortest%20Matching%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-matching-substring/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {number}
 */
var shortestMatchingSubstring = function(s, p) {
    const n = s.length;
    const starts = (pat) => {
        const m = pat.length;
        if (m === 0) {
            const res = new Int32Array(n + 1);
            for (let i = 0; i <= n; i++) res[i] = i;
            return res;
        }
        const lps = new Int32Array(m);
        let len = 0;
        for (let i = 1; i < m; ) {
            if (pat[i] === pat[len]) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1];
            } else {
                i++;
            }
        }
        const res = [];
        for (let i = 0, j = 0; i < n; ) {
            if (s[i] === pat[j]) {
                i++;
                j++;
                if (j === m) {
                    res.push(i - m);
                    j = lps[j - 1];
                }
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        return res;
    };

    const star1 = p.indexOf('*');
    const star2 = p.indexOf('*', star1 + 1);
    const a = p.slice(0, star1);
    const b = p.slice(star1 + 1, star2);
    const c = p.slice(star2 + 1);

    const A = starts(a);
    const B = starts(b);
    const C = starts(c);
    const la = a.length;
    const lb = b.length;
    const lc = c.length;

    let ans = n + 1;
    let j = 0;
    let k = 0;
    for (let idx = 0; idx < A.length; idx++) {
        const i = A[idx];
        while (j < B.length && B[j] < i + la) j++;
        if (j === B.length) break;
        while (k < C.length && C[k] < B[j] + lb) k++;
        if (k === C.length) break;
        const cand = C[k] + lc - i;
        if (cand < ans) ans = cand;
    }
    return ans > n ? -1 : ans;
};
```

### Go

> 源码：[3455 Shortest Matching Substring.go](./3455%20Shortest%20Matching%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/shortest-matching-substring/description/

func shortestMatchingSubstring(s string, p string) int {
	star := 0
	for p[star] != '*' {
		star++
	}
	star2 := star + 1
	for p[star2] != '*' {
		star2++
	}
	a, b, c := p[:star], p[star+1:star2], p[star2+1:]
	A, B, C := matchStarts(s, a), matchStarts(s, b), matchStarts(s, c)
	ans := len(s) + 1
	j, k := 0, 0
	for _, i := range A {
		for j < len(B) && B[j] < i+len(a) {
			j++
		}
		if j == len(B) {
			break
		}
		for k < len(C) && C[k] < B[j]+len(b) {
			k++
		}
		if k == len(C) {
			break
		}
		ans = min(ans, C[k]+len(c)-i)
	}
	if ans > len(s) {
		return -1
	}
	return ans
}

func matchStarts(s, pat string) []int {
	n := len(s)
	if pat == "" {
		res := make([]int, n+1)
		for i := 0; i <= n; i++ {
			res[i] = i
		}
		return res
	}
	m := len(pat)
	lps := make([]int, m)
	for i, length := 1, 0; i < m; {
		if pat[i] == pat[length] {
			length++
			lps[i] = length
			i++
		} else if length > 0 {
			length = lps[length-1]
		} else {
			i++
		}
	}
	res := make([]int, 0)
	for i, j := 0, 0; i < n; {
		if s[i] == pat[j] {
			i++
			j++
			if j == m {
				res = append(res, i-m)
				j = lps[j-1]
			}
		} else if j > 0 {
			j = lps[j-1]
		} else {
			i++
		}
	}
	return res
}
```

### Rust

> 源码：[3455 Shortest Matching Substring.rs](./3455%20Shortest%20Matching%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-matching-substring/description/

impl Solution {
    pub fn shortest_matching_substring(s: String, p: String) -> i32 {
        fn match_starts(s: &[u8], pat: &[u8]) -> Vec<usize> {
            let n = s.len();
            if pat.is_empty() {
                return (0..=n).collect();
            }
            let m = pat.len();
            let mut lps = vec![0usize; m];
            let (mut i, mut length) = (1usize, 0usize);
            while i < m {
                if pat[i] == pat[length] {
                    length += 1;
                    lps[i] = length;
                    i += 1;
                } else if length > 0 {
                    length = lps[length - 1];
                } else {
                    i += 1;
                }
            }

            let mut res = Vec::new();
            let (mut i, mut j) = (0usize, 0usize);
            while i < n {
                if s[i] == pat[j] {
                    i += 1;
                    j += 1;
                    if j == m {
                        res.push(i - m);
                        j = lps[j - 1];
                    }
                } else if j > 0 {
                    j = lps[j - 1];
                } else {
                    i += 1;
                }
            }
            res
        }

        let sb = s.as_bytes();
        let pb = p.as_bytes();
        let star = pb.iter().position(|&c| c == b'*').unwrap();
        let star2 = star + 1 + pb[star + 1..].iter().position(|&c| c == b'*').unwrap();
        let (a, b, c) = (&pb[..star], &pb[star + 1..star2], &pb[star2 + 1..]);

        let aa = match_starts(sb, a);
        let bb = match_starts(sb, b);
        let cc = match_starts(sb, c);

        let mut ans = sb.len() + 1;
        let (mut j, mut k) = (0usize, 0usize);
        for &i in &aa {
            while j < bb.len() && bb[j] < i + a.len() {
                j += 1;
            }
            if j == bb.len() {
                break;
            }
            while k < cc.len() && cc[k] < bb[j] + b.len() {
                k += 1;
            }
            if k == cc.len() {
                break;
            }
            ans = ans.min(cc[k] + c.len() - i);
        }

        if ans > sb.len() {
            -1
        } else {
            ans as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3455](https://leetcode.cn/problems/shortest-matching-substring/description/) · [LeetCode #3455](https://leetcode.com/problems/shortest-matching-substring/description/)。
