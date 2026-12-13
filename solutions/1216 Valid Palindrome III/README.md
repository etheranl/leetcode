# [1216. 验证回文串 III (Valid Palindrome III) 🔒](https://leetcode.cn/problems/valid-palindrome-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-palindrome-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-palindrome-iii/description/) | 源码：[JavaScript](./1216%20Valid%20Palindrome%20III.js) · [Go](./1216%20Valid%20Palindrome%20III.go) · [Rust](./1216%20Valid%20Palindrome%20III.rs)

## 题目描述

<p>给出一个字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>，若这个字符串是一个「k&nbsp;<strong>回文</strong>&nbsp;」，则返回 <code>true</code> 。</p>

<p>如果可以通过从字符串中删去最多 <code>k</code> 个字符将其转换为回文，那么这个字符串就是一个「<strong>k</strong>&nbsp;<strong>回文</strong>&nbsp;」。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdeca", k = 2
<strong>输</strong><strong>出：</strong>true
<strong>解释：</strong>删去字符 “b” 和 “e”。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>s = "abbababa", k = 1
<strong>输</strong><strong>出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;中只含有小写英文字母</li>
	<li><code>1 &lt;= k&nbsp;&lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 枚举删除哪 $k$ 个字符后再判回文， $n \le 1000$ 时组合数过大。删至多 $k$ 个后能成回文，等价于最长回文子序列长度至少为 $n-k$。
>
> 区间 DP： $f[i][j]$ 为 $s[i..j]$ 的 LPS。两端相等则内缩加 $2$，否则取去掉一端后的较大值。一旦 $f[i][j]+k \ge n$ 即可提前返回。
>
> 按区间长度从短到长（实现上外层 $i$ 递减）填表，使转移所需的更短区间已经算完。

题目要求删去最多 $k$ 个字符，使得剩余的字符串是回文串。可以转换为求最长回文子序列的问题。

我们定义 $f[i][j]$ 表示字符串 $s$ 中下标范围 $[i, j]$ 内的最长回文子序列的长度。初始时 $f[i][i] = 1$，即每个单独的字符都是一个回文子序列。

当 $s[i] = s[j]$ 时，有 $f[i][j] = f[i + 1][j - 1] + 2$，即去掉 $s[i]$ 和 $s[j]$ 后，剩余的字符串的最长回文子序列长度加 $2$。

当 $s[i] \neq s[j]$ 时，有 $f[i][j] = \max(f[i + 1][j], f[i][j - 1])$，即去掉 $s[i]$ 或 $s[j]$ 后，剩余的字符串的最长回文子序列长度。

然后是否存在 $f[i][j] + k \geq n$，如果存在，说明可以通过删去 $k$ 个字符，使得剩余的字符串是回文串。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Trying every way to delete $k$ characters is intractable for $n \le 1000$. Being a palindrome after at most $k$ deletions is equivalent to an LPS of length at least $n-k$.
>
> Interval DP: $f[i][j]$ is the LPS of $s[i..j]$. Equal ends add $2$ after shrinking; otherwise take the better one-end deletion. We may return as soon as $f[i][j]+k \ge n$.
>
> Filling by increasing interval length (here, decreasing $i$) makes shorter intervals ready for the transition.

The problem requires us to remove at most $k$ characters to make the remaining string a palindrome. This can be transformed into finding the longest palindromic subsequence.

We define $f[i][j]$ as the length of the longest palindromic subsequence in the substring $s[i..j]$. Initially, we have $f[i][i] = 1$ for all $i$, since each single character is a palindrome.

If $s[i] = s[j]$, then we have $f[i][j] = f[i+1][j-1] + 2$, since we can add both $s[i]$ and $s[j]$ to the longest palindromic subsequence of $s[i+1..j-1]$.

If $s[i] \neq s[j]$, then we have $f[i][j] = \max(f[i+1][j], f[i][j-1])$, since we need to remove either $s[i]$ or $s[j]$ to make the remaining substring a palindrome.

Finally, we check whether there exists $f[i][j] + k \geq n$, where $n$ is the length of the string $s$. If so, it means that we can remove at most $k$ characters to make the remaining string a palindrome.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与删除上限 k"]) --> A["初始化区间 DP 表 f[i][i] = 1"]
    A --> B["逆序枚举左端 i，顺序枚举右端 j"]
    B --> C{"s[i] 等于 s[j]?"}
    C -->|"是"| D["转移 f[i][j] = f[i+1][j-1] + 2"]
    C -->|"否"| E["转移取 max(f[i+1][j], f[i][j-1])"]
    D --> F{"f[i][j] + k ≥ n?"}
    E --> F
    F -->|"是"| G(["提前返回 true"])
    F -->|"否"| Z(["填表结束后返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1216 Valid Palindrome III.js](./1216%20Valid%20Palindrome%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-palindrome-iii/description/
 */

function isValidPalindrome(s, k) {
    const n = s.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < n; ++i){
        f[i][i] = 1;
    }
    for(let i = n - 2; ~i; --i){
        for(let j = i + 1; j < n; ++j){
            if (s[i] === s[j]) {
                f[i][j] = f[i + 1][j - 1] + 2;
            } else {
                f[i][j] = Math.max(f[i + 1][j], f[i][j - 1]);
            }
            if (f[i][j] + k >= n) {
                return true;
            }
        }
    }
    return false;
}
```

### Go

> 源码：[1216 Valid Palindrome III.go](./1216%20Valid%20Palindrome%20III.go)

```go
// @desc see:https://leetcode.com/problems/valid-palindrome-iii/description/

func isValidPalindrome(s string, k int) bool {
	n := len(s)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		f[i][i] = 1
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				f[i][j] = f[i+1][j-1] + 2
			} else {
				f[i][j] = max(f[i+1][j], f[i][j-1])
			}
			if f[i][j]+k >= n {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[1216 Valid Palindrome III.rs](./1216%20Valid%20Palindrome%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-palindrome-iii/description/

impl Solution {
    pub fn is_valid_palindrome(s: String, k: i32) -> bool {
        let s = s.as_bytes();
        let n = s.len();
        let mut f = vec![vec![0; n]; n];

        for i in 0..n {
            f[i][i] = 1;
        }

        for i in (0..n - 2).rev() {
            for j in i + 1..n {
                if s[i] == s[j] {
                    f[i][j] = f[i + 1][j - 1] + 2;
                } else {
                    f[i][j] = std::cmp::max(f[i + 1][j], f[i][j - 1]);
                }

                if f[i][j] + k >= (n as i32) {
                    return true;
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1216](https://leetcode.cn/problems/valid-palindrome-iii/description/) · [LeetCode #1216](https://leetcode.com/problems/valid-palindrome-iii/description/)。
