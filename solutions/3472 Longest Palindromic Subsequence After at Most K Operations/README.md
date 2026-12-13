# [3472. 至多 K 次操作后的最长回文子序列 (Longest Palindromic Subsequence After at Most K Operations)](https://leetcode.cn/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/) | 源码：[JavaScript](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.js) · [Go](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.go) · [Rust](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>在一次操作中，你可以将任意位置的字符替换为字母表中相邻的字符（字母表是循环的，因此&nbsp;<code>'z'</code>&nbsp;的下一个字母是&nbsp;<code>'a'</code>）。例如，将 <code>'a'</code> 替换为下一个字母结果是 <code>'b'</code>，将 <code>'a'</code> 替换为上一个字母结果是 <code>'z'</code>；同样，将 <code>'z'</code> 替换为下一个字母结果是 <code>'a'</code>，替换为上一个字母结果是 <code>'y'</code>。</p>

<p>返回在进行&nbsp;<strong>最多</strong> <code>k</code> 次操作后，<code>s</code> 的&nbsp;<strong>最长回文子序列&nbsp;</strong>的长度。</p>

<p><strong>子序列&nbsp;</strong>是一个&nbsp;<strong>非空&nbsp;</strong>字符串，可以通过删除原字符串中的某些字符（或不删除任何字符）并保持剩余字符的相对顺序得到。</p>

<p><strong>回文&nbsp;</strong>是正着读和反着读都相同的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abced", k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>将 <code>s[1]</code> 替换为下一个字母，得到 <code>"acced"</code>。</li>
	<li>将 <code>s[4]</code> 替换为上一个字母，得到 <code>"accec"</code>。</li>
</ul>

<p>子序列 <code>"ccc"</code> 形成一个长度为 3 的回文，这是最长的回文子序列。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "aaazzz", k = 4</span></p>

<p><strong>输出:</strong> 6</p>

<p><strong>解释:</strong></p>

<ul>
	<li>将 <code>s[0]</code> 替换为上一个字母，得到 <code>"zaazzz"</code>。</li>
	<li>将 <code>s[4]</code> 替换为下一个字母，得到 <code>"zaazaz"</code>。</li>
	<li>将 <code>s[3]</code> 替换为下一个字母，得到 <code>"zaaaaz"</code>。</li>
</ul>

<p>整个字符串形成一个长度为 6 的回文。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 200</code></li>
	<li><code>1 &lt;= k &lt;= 200</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 操作把一个字母改成相邻字母（可绕 $z\leftrightarrow a$），最多 $k$ 次，求最长回文子序列。两端配对的代价是环形字母距离。
>
> 经典 LPS 再加一维剩余次数。状态 $(i,j,k)$ 数量为 $n^2(k+1)$，在约束内可记忆化。
>
> 转移：丢掉左或右，或花 $t=\min(|s_i-s_j|,26-|s_i-s_j|)$ 把两端配成一对。区间空或单字符为边界。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示在字符串 $s[i..j]$ 中最多可以进行 $k$ 次操作，得到的最长回文子序列的长度。那么答案为 $\textit{dfs}(0, n - 1, k)$。

函数 $\textit{dfs}(i, j, k)$ 的计算过程如下：

- 如果 $i > j$，返回 $0$；
- 如果 $i = j$，返回 $1$；
- 否则，我们可以忽略 $s[i]$ 或 $s[j]$，分别计算 $\textit{dfs}(i + 1, j, k)$ 和 $\textit{dfs}(i, j - 1, k)$；或者我们可以将 $s[i]$ 和 $s[j]$ 变成相同的字符，计算 $\textit{dfs}(i + 1, j - 1, k - t) + 2$，其中 $t$ 是 $s[i]$ 和 $s[j]$ 的 ASCII 码差值。
- 返回上述三种情况的最大值。

为了避免重复计算，我们使用记忆化搜索的方法。

时间复杂度 $O(n^2k)$，空间复杂度 $O(n^2k)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> An operation moves a letter to an adjacent letter on the cycle, at most $k$ times; we want the longest palindromic subsequence. Pairing the two ends costs the circular alphabet distance.
>
> Classic LPS plus a remaining-budget dimension. State $(i,j,k)$ has size $n^2(k+1)$ and memoizes well.
>
> Transitions drop the left or right character, or spend $t=\min(|s_i-s_j|,26-|s_i-s_j|)$ to pair them. Empty and singleton intervals are the base.

We design a function $\textit{dfs}(i, j, k)$, which represents the length of the longest palindromic subsequence that can be obtained in the substring $s[i..j]$ with at most $k$ operations. The answer is $\textit{dfs}(0, n - 1, k)$.

The calculation process of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $i > j$, return $0$;
- If $i = j$, return $1$;
- Otherwise, we can ignore $s[i]$ or $s[j]$ and calculate $\textit{dfs}(i + 1, j, k)$ and $\textit{dfs}(i, j - 1, k)$ respectively; or we can change $s[i]$ and $s[j]$ to the same character and calculate $\textit{dfs}(i + 1, j - 1, k - t) + 2$, where $t$ is the ASCII code difference between $s[i]$ and $s[j]$.
- Return the maximum value of the above three cases.

To avoid repeated calculations, we use memoized search.

The time complexity is $O(n^2k)$, and the space complexity is $O(n^2k)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["定义记忆化 dfs(i, j, k) 求 s[i..j] 最长回文"]
    A --> B{"i 大于 j 或 i == j?"}
    B -->|"是"| C(["分别返回 0 或 1"])
    B -->|"否"| D["取丢弃左端与丢弃右端的较大值"]
    D --> E["算环形字符距离 t，若 t ≤ k 尝试两端配对转移 +2"]
    E --> F["缓存并返回当前状态最优解"]
    F --> Z(["返回 dfs(0, n-1, k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3472 Longest Palindromic Subsequence After at Most K Operations.js](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function longestPalindromicSubsequence(s, k) {
    const n = s.length;
    const sCodes = s.split('').map((c)=>c.charCodeAt(0));
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>Array(k + 1).fill(-1)));
    function dfs(i, j, k) {
        if (i > j) {
            return 0;
        }
        if (i === j) {
            return 1;
        }
        if (f[i][j][k] !== -1) {
            return f[i][j][k];
        }
        let res = Math.max(dfs(i + 1, j, k), dfs(i, j - 1, k));
        const d = Math.abs(sCodes[i] - sCodes[j]);
        const t = Math.min(d, 26 - d);
        if (t <= k) {
            res = Math.max(res, 2 + dfs(i + 1, j - 1, k - t));
        }
        return f[i][j][k] = res;
    }
    return dfs(0, n - 1, k);
}
```

### Go

> 源码：[3472 Longest Palindromic Subsequence After at Most K Operations.go](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/

func longestPalindromicSubsequence(s string, k int) int {
	n := len(s)
	f := make([][][]int, n)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, k+1)
			for l := range f[i][j] {
				f[i][j][l] = -1
			}
		}
	}
	var dfs func(int, int, int) int
	dfs = func(i, j, k int) int {
		if i > j {
			return 0
		}
		if i == j {
			return 1
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		res := max(dfs(i+1, j, k), dfs(i, j-1, k))
		d := abs(int(s[i]) - int(s[j]))
		t := min(d, 26-d)
		if t <= k {
			res = max(res, 2+dfs(i+1, j-1, k-t))
		}
		f[i][j][k] = res
		return res
	}
	return dfs(0, n-1, k)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3472 Longest Palindromic Subsequence After at Most K Operations.rs](./3472%20Longest%20Palindromic%20Subsequence%20After%20at%20Most%20K%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/

impl Solution {
    pub fn longest_palindromic_subsequence(s: String, k: i32) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        let k = k as usize;
        let mut f = vec![vec![vec![-1i32; k + 1]; n]; n];

        fn dfs(i: usize, j: usize, k: usize, b: &[u8], f: &mut [Vec<Vec<i32>>]) -> i32 {
            if i > j {
                return 0;
            }
            if i == j {
                return 1;
            }
            if f[i][j][k] != -1 {
                return f[i][j][k];
            }
            let mut res = dfs(i + 1, j, k, b, f).max(dfs(i, j - 1, k, b, f));
            let d = (b[i] as i32 - b[j] as i32).abs() as usize;
            let t = d.min(26 - d);
            if t <= k {
                res = res.max(2 + dfs(i + 1, j - 1, k - t, b, f));
            }
            f[i][j][k] = res;
            res
        }

        dfs(0, n - 1, k, b, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3472](https://leetcode.cn/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/) · [LeetCode #3472](https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/)。
