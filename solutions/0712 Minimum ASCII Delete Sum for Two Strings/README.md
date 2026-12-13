# [712. 两个字符串的最小ASCII删除和 (Minimum ASCII Delete Sum for Two Strings)](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/description/) | 源码：[JavaScript](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.js) · [Go](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.go) · [Rust](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.rs)

## 题目描述

<p>给定两个字符串<code>s1</code>&nbsp;和&nbsp;<code>s2</code>，返回 <em>使两个字符串相等所需删除字符的&nbsp;<strong>ASCII&nbsp;</strong>值的最小和&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s1 = "sea", s2 = "eat"
<strong>输出:</strong> 231
<strong>解释:</strong> 在 "sea" 中删除 "s" 并将 "s" 的值(115)加入总和。
在 "eat" 中删除 "t" 并将 116 加入总和。
结束时，两个字符串相等，115 + 116 = 231 就是符合条件的最小和。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> s1 = "delete", s2 = "leet"
<strong>输出:</strong> 403
<strong>解释:</strong> 在 "delete" 中删除 "dee" 字符串变成 "let"，
将 100[d]+101[e]+101[e] 加入总和。在 "leet" 中删除 "e" 将 101[e] 加入总和。
结束时，两个字符串都等于 "let"，结果即为 100+101+101+101 = 403 。
如果改为将两个字符串转换为 "lee" 或 "eet"，我们会得到 433 或 417 的结果，比答案更大。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 1000</code></li>
	<li><code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 要使两串相等，只能删除字符，代价为被删字符的 ASCII 之和。长度至多 $1000$，若对每个对齐位置递归删除，子问题会大量重叠。
>
> 这与编辑距离同类：若末字符相同则不必删；否则必须删掉其中一侧的末字符，并累加其码值。空串对另一串的代价是该串全部码值之和。
>
> 令 $f[i][j]$ 为前缀 $s_1[:i]$ 与 $s_2[:j]$ 的最小删除和，按上述转移填表，答案为 $f[m][n]$。时间与空间均为 $O(mn)$。

我们定义 $f[i][j]$ 表示使得 $s_1$ 的前 $i$ 个字符和 $s_2$ 的前 $j$ 个字符相等所需删除字符的 ASCII 值的最小和。那么答案就是 $f[m][n]$。

如果 $s_1[i-1] = s_2[j-1]$，那么 $f[i][j] = f[i-1][j-1]$。否则，我们可以删除 $s_1[i-1]$ 或者 $s_2[j-1]$ 中的一个，使得 $f[i][j]$ 达到最小。因此，状态转移方程如下：

$$
f[i][j]=
\begin{cases}
f[i-1][j-1], & s_1[i-1] = s_2[j-1] \\
\min(f[i-1][j] + s_1[i-1], f[i][j-1] + s_2[j-1]), & s_1[i-1] \neq s_2[j-1]
\end{cases}
$$

初始状态为 $f[0][j] = f[0][j-1] + s_2[j-1]$, $f[i][0] = f[i-1][0] + s_1[i-1]$。

最后返回 $f[m][n]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是 $s_1$ 和 $s_2$ 的长度。

相似题目：

- [1143. 最长公共子序列](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Equalize two strings by deletions whose cost is the ASCII sum of removed characters. Lengths are $\le 1000$, so a naive recursion over alignments repeats work.
>
> This is edit distance with delete-only: matching last characters cost nothing; otherwise we must drop one side's last character and add its code. An empty prefix costs the whole other string.
>
> Let $f[i][j]$ be the min cost for the two prefixes. Fill by that transition; the answer is $f[m][n]$. Time and space $O(mn)$.

We define $f[i][j]$ as the minimum sum of ASCII values of deleted characters required to make the first $i$ characters of $s_1$ equal to the first $j$ characters of $s_2$. The answer is $f[m][n]$.

If $s_1[i-1] = s_2[j-1]$, then $f[i][j] = f[i-1][j-1]$. Otherwise, we can delete either $s_1[i-1]$ or $s_2[j-1]$ to minimize $f[i][j]$. Therefore, the state transition equation is as follows:

$$
f[i][j]=
\begin{cases}
f[i-1][j-1], & s_1[i-1] = s_2[j-1] \\
\min(f[i-1][j] + s_1[i-1], f[i][j-1] + s_2[j-1]), & s_1[i-1] \neq s_2[j-1]
\end{cases}
$$

The initial state is $f[0][j] = f[0][j-1] + s_2[j-1]$, $f[i][0] = f[i-1][0] + s_1[i-1]$.

Finally, return $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $s_1$ and $s_2$ respectively.

Similar problems:

- [1143. Longest Common Subsequence](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s1 与 s2"]) --> A["初始化 DP 表 f[0][j] 与 f[i][0] 为前缀 ASCII 和"]
    A --> B["双层遍历 i = 1..m, j = 1..n"]
    B --> C{"s1[i-1] 等于 s2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1]"]
    C -->|"否"| E["取删 s1 末位或删 s2 末位代价较小者"]
    D --> F["继续填表至末尾"]
    E --> F
    F --> Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[712 Minimum ASCII Delete Sum for Two Strings.js](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minimumDeleteSum = function (s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const f = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; ++i) {
        f[i][0] = f[i - 1][0] + s1[i - 1].charCodeAt(0);
    }
    for (let j = 1; j <= n; ++j) {
        f[0][j] = f[0][j - 1] + s2[j - 1].charCodeAt(0);
    }
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (s1[i - 1] === s2[j - 1]) {
                f[i][j] = f[i - 1][j - 1];
            } else {
                f[i][j] = Math.min(
                    f[i - 1][j] + s1[i - 1].charCodeAt(0),
                    f[i][j - 1] + s2[j - 1].charCodeAt(0),
                );
            }
        }
    }
    return f[m][n];
};
```

### Go

> 源码：[712 Minimum ASCII Delete Sum for Two Strings.go](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/description/

func minimumDeleteSum(s1 string, s2 string) int {
	m, n := len(s1), len(s2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i, c := range s1 {
		f[i+1][0] = f[i][0] + int(c)
	}
	for j, c := range s2 {
		f[0][j+1] = f[0][j] + int(c)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s1[i-1] == s2[j-1] {
				f[i][j] = f[i-1][j-1]
			} else {
				f[i][j] = min(f[i-1][j]+int(s1[i-1]), f[i][j-1]+int(s2[j-1]))
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[712 Minimum ASCII Delete Sum for Two Strings.rs](./712%20Minimum%20ASCII%20Delete%20Sum%20for%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/description/

impl Solution {
    pub fn minimum_delete_sum(s1: String, s2: String) -> i32 {
        let m: usize = s1.len();
        let n: usize = s2.len();
        let b1 = s1.as_bytes();
        let b2 = s2.as_bytes();

        let mut f: Vec<Vec<i32>> = vec![vec![0; n + 1]; m + 1];

        for i in 1..=m {
            f[i][0] = f[i - 1][0] + b1[i - 1] as i32;
        }
        for j in 1..=n {
            f[0][j] = f[0][j - 1] + b2[j - 1] as i32;
        }

        for i in 1..=m {
            for j in 1..=n {
                if b1[i - 1] == b2[j - 1] {
                    f[i][j] = f[i - 1][j - 1];
                } else {
                    f[i][j] = std::cmp::min(
                        f[i - 1][j] + b1[i - 1] as i32,
                        f[i][j - 1] + b2[j - 1] as i32,
                    );
                }
            }
        }

        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #712](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/description/) · [LeetCode #712](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/description/)。
