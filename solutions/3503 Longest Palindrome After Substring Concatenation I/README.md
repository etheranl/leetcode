# [3503. 子字符串连接后的最长回文串 I (Longest Palindrome After Substring Concatenation I)](https://leetcode.cn/problems/longest-palindrome-after-substring-concatenation-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindrome-after-substring-concatenation-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/description/) | 源码：[JavaScript](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.js) · [Go](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.go) · [Rust](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>t</code>。</p>

<p>你可以从 <code>s</code> 中选择一个子串（可以为空）以及从 <code>t</code> 中选择一个子串（可以为空），然后将它们<strong> 按顺序 </strong>连接，得到一个新的字符串。</p>

<p>返回可以由上述方法构造出的<strong> 最长</strong> 回文串的长度。</p>

<p><strong>回文串</strong> 是指正着读和反着读都相同的字符串。</p>

<p><strong>子字符串 </strong>是指字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "a", t = "a"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>从 <code>s</code> 中选择 <code>"a"</code>，从 <code>t</code> 中选择 <code>"a"</code>，拼接得到 <code>"aa"</code>，这是一个长度为 2 的回文串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc", t = "def"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>由于两个字符串的所有字符都不同，最长的回文串只能是任意一个单独的字符，因此答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "b", t = "aaaa"</span></p>

<p><strong>输出：</strong> 4</p>

<p><strong>解释：</strong></p>

<p>可以选择 <code>"aaaa"</code> 作为回文串，其长度为 4。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcde", t = "ecdba"</span></p>

<p><strong>输出：</strong> 5</p>

<p><strong>解释：</strong></p>

<p>从 <code>s</code> 中选择 <code>"abc"</code>，从 <code>t</code> 中选择 <code>"ba"</code>，拼接得到 <code>"abcba"</code>，这是一个长度为 5 的回文串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 30</code></li>
	<li><code>s</code> 和 <code>t</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举回文中点 + 动态规划

> **思考**
>
> $s$ 与 $t$ 各自内部的最长回文可用中心扩展在多项式时间内求出，但拼接后的回文还可以左右各取一段，并在一侧再接一个回文核。
>
> 将 $t$ 反转后， $s$ 的前缀与反转 $t$ 的前缀相等，即对应原问题中 $s$ 的一段与 $t$ 的一段对称。 $f[i][j]$ 记录这对前缀的匹配长度，再接上从该位置出发的最长回文 $g_1[i]$ 或 $g_2[j]$，即可覆盖「只取一侧」与「两侧匹配后再延长」两类最优。

根据题目描述，连接后的回文串，可以只由字符串 $s$ 组成，也可以只由字符串 $t$ 组成，也可以由字符串 $s$ 和字符串 $t$ 组成，并且还可能在字符串 $s$ 或 $t$ 中多出一部分回文子串。

因此，我们先将字符串 $t$ 反转，然后预处理出数组 $\textit{g1}$ 和 $\textit{g2}$，其中 $\textit{g1}[i]$ 表示在字符串 $s$ 中以下标 $i$ 开始的最长回文子串长度，而 $\textit{g2}[i]$ 表示在字符串 $t$ 中以下标 $i$ 开始的最长回文子串长度。

那么我们可以初始化答案 $\textit{ans}$ 为 $\textit{g1}$ 和 $\textit{g2}$ 中的最大值。

接下来，我们定义 $f[i][j]$ 表示以字符串 $s$ 的第 $i$ 个字符结尾，以字符串 $t$ 的第 $j$ 个字符结尾的回文子串的长度。

对于 $f[i][j]$，如果 $s[i - 1]$ 等于 $t[j - 1]$，那么有 $f[i][j] = f[i - 1][j - 1] + 1$。然后，我们更新答案：

$$
\textit{ans} = \max(\textit{ans}, \textit{f}[i][j] \times 2 + (0 \text{ if } i \geq m \text{ else } \textit{g1}[i])) \\

\textit{ans} = \max(\textit{ans}, \textit{f}[i][j] \times 2 + (0 \text{ if } j \geq n \text{ else } \textit{g2}[j])) \
$$

最后，我们返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(m(m + n))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Palindrome Centers + Dynamic Programming

> **Thinking**
>
> The longest palindrome inside $s$ or $t$ alone can be found by expanding around centers, but a concatenation may take a piece from each string and then grow a palindromic core on one side.
>
> After reversing $t$, a common prefix of $s$ and the reversed $t$ is a symmetric pair from the two originals. $f[i][j]$ stores that matched length; appending the longest palindrome starting at $i$ in $s$ or at $j$ in the reversed $t$ covers both “one side only” and “match then extend”.

According to the problem description, the concatenated palindrome string can be composed entirely of string $s$, entirely of string $t$, or a combination of both strings $s$ and $t$. Additionally, there may be extra palindromic substrings in either string $s$ or $t$.

Therefore, we first reverse string $t$ and preprocess arrays $\textit{g1}$ and $\textit{g2}$, where $\textit{g1}[i]$ represents the length of the longest palindromic substring starting at index $i$ in string $s$, and $\textit{g2}[i]$ represents the length of the longest palindromic substring starting at index $i$ in string $t$.

We can initialize the answer $\textit{ans}$ as the maximum value in $\textit{g1}$ and $\textit{g2}$.

Next, we define $f[i][j]$ as the length of the palindromic substring ending at the $i$-th character of string $s$ and the $j$-th character of string $t$.

For $f[i][j]$, if $s[i - 1]$ equals $t[j - 1]$, then $f[i][j] = f[i - 1][j - 1] + 1$. We then update the answer:

$$
\textit{ans} = \max(\textit{ans}, \textit{f}[i][j] \times 2 + (0 \text{ if } i \geq m \text{ else } \textit{g1}[i])) \\
\textit{ans} = \max(\textit{ans}, \textit{f}[i][j] \times 2 + (0 \text{ if } j \geq n \text{ else } \textit{g2}[j]))
$$

Finally, we return the answer $\textit{ans}$.

The time complexity is $O(m(m + n))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of strings $s$ and $t$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["中心扩展求 s 与反转 t 的回文数组"]
    A --> B["将字符串 t 反转记为 rt"]
    B --> C["DP 递推匹配长度 f[i][j]"]
    C --> D["尝试拼接剩余最长单串回文核"]
    D --> E["结合纯单串回文结果取最大值"]
    E --> Z(["返回最长拼接回文长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3503 Longest Palindrome After Substring Concatenation I.js](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
function longestPalindrome(s, t) {
    function expand(s, g, l, r) {
        while(l >= 0 && r < s.length && s[l] === s[r]){
            g[l] = Math.max(g[l], r - l + 1);
            l--;
            r++;
        }
    }
    function calc(s) {
        const n = s.length;
        const g = Array(n).fill(0);
        for(let i = 0; i < n; i++){
            expand(s, g, i, i);
            expand(s, g, i, i + 1);
        }
        return g;
    }
    const m = s.length, n = t.length;
    t = t.split('').reverse().join('');
    const g1 = calc(s);
    const g2 = calc(t);
    let ans = Math.max(...g1, ...g2);
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = 1; i <= m; i++){
        for(let j = 1; j <= n; j++){
            if (s[i - 1] === t[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
                ans = Math.max(ans, f[i][j] * 2 + (i >= m ? 0 : g1[i]));
                ans = Math.max(ans, f[i][j] * 2 + (j >= n ? 0 : g2[j]));
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3503 Longest Palindrome After Substring Concatenation I.go](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/description/

func longestPalindrome(s, t string) int {
	m, n := len(s), len(t)
	t = reverse(t)

	g1, g2 := calc(s), calc(t)
	ans := max(slices.Max(g1), slices.Max(g2))

	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s[i-1] == t[j-1] {
				f[i][j] = f[i-1][j-1] + 1
				a, b := 0, 0
				if i < m {
					a = g1[i]
				}
				if j < n {
					b = g2[j]
				}
				ans = max(ans, f[i][j]*2+a)
				ans = max(ans, f[i][j]*2+b)
			}
		}
	}
	return ans
}

func calc(s string) []int {
	n, g := len(s), make([]int, len(s))
	for i := 0; i < n; i++ {
		expand(s, g, i, i)
		expand(s, g, i, i+1)
	}
	return g
}

func expand(s string, g []int, l, r int) {
	for l >= 0 && r < len(s) && s[l] == s[r] {
		g[l] = max(g[l], r-l+1)
		l, r = l-1, r+1
	}
}

func reverse(s string) string {
	r := []rune(s)
	slices.Reverse(r)
	return string(r)
}
```

### Rust

> 源码：[3503 Longest Palindrome After Substring Concatenation I.rs](./3503%20Longest%20Palindrome%20After%20Substring%20Concatenation%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/description/

impl Solution {
    pub fn longest_palindrome(s: String, t: String) -> i32 {
        fn calc(bytes: &[u8]) -> Vec<usize> {
            let n = bytes.len();
            let mut g = vec![0usize; n];
            let expand = |g: &mut [usize], mut l: isize, mut r: usize| {
                while l >= 0 && r < n && bytes[l as usize] == bytes[r] {
                    let lu = l as usize;
                    g[lu] = g[lu].max(r - lu + 1);
                    l -= 1;
                    r += 1;
                }
            };
            for i in 0..n {
                expand(&mut g, i as isize, i);
                expand(&mut g, i as isize, i + 1);
            }
            g
        }

        let sb = s.as_bytes();
        let tb: Vec<u8> = t.bytes().rev().collect();
        let (m, n) = (sb.len(), tb.len());
        let g1 = calc(sb);
        let g2 = calc(&tb);

        let mut ans = g1
            .iter()
            .copied()
            .max()
            .unwrap_or(0)
            .max(g2.iter().copied().max().unwrap_or(0));

        let mut f = vec![vec![0usize; n + 1]; m + 1];
        for i in 1..=m {
            for j in 1..=n {
                if sb[i - 1] == tb[j - 1] {
                    f[i][j] = f[i - 1][j - 1] + 1;
                    let a = if i < m { g1[i] } else { 0 };
                    let b = if j < n { g2[j] } else { 0 };
                    ans = ans.max(f[i][j] * 2 + a.max(b));
                }
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3503](https://leetcode.cn/problems/longest-palindrome-after-substring-concatenation-i/description/) · [LeetCode #3503](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/description/)。
