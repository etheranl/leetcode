# [115. 不同的子序列 (Distinct Subsequences)](https://leetcode.cn/problems/distinct-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-subsequences/description/) | 源码：[JavaScript](./115%20Distinct%20Subsequences.js) · [Go](./115%20Distinct%20Subsequences.go) · [Rust](./115%20Distinct%20Subsequences.rs)

## 题目描述

<p>给你两个字符串 <code>s</code><strong> </strong>和 <code>t</code> ，统计并返回在 <code>s</code> 的 <strong>子序列</strong> 中 <code>t</code> 出现的个数。</p>

<p>测试用例保证结果在 32 位有符号整数范围内。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>s = "rabbbit", t = "rabbit"<code>
<strong>输出</strong></code><strong>：</strong><code>3
</code><strong>解释：</strong>
如下所示, 有 3 种可以从 s 中得到 <code>"rabbit" 的方案</code>。
<code><strong><u>rabb</u></strong>b<strong><u>it</u></strong></code>
<code><strong><u>ra</u></strong>b<strong><u>bbit</u></strong></code>
<code><strong><u>rab</u></strong>b<strong><u>bit</u></strong></code></pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>s = "babgbag", t = "bag"
<code><strong>输出</strong></code><strong>：</strong><code>5
</code><strong>解释：</strong>
如下所示, 有 5 种可以从 s 中得到 <code>"bag" 的方案</code>。 
<code><strong><u>ba</u></strong>b<u><strong>g</strong></u>bag</code>
<code><strong><u>ba</u></strong>bgba<strong><u>g</u></strong></code>
<code><u><strong>b</strong></u>abgb<strong><u>ag</u></strong></code>
<code>ba<u><strong>b</strong></u>gb<u><strong>ag</strong></u></code>
<code>babg<strong><u>bag</u></strong></code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 1000</code></li>
	<li><code>s</code> 和 <code>t</code> 由英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 统计 $s$ 中有多少子序列等于 $t$。对每个位置选或不选， $s$ 与 $t$ 长度可达 $1000$，朴素递归会重复计算同一后缀对。
>
> 子问题只依赖「 $s$ 用了多长、 $t$ 匹配了多长」。 $f[i][j]$ 表示 $s$ 前 $i$ 个字符形成 $t$ 前 $j$ 个字符的方案数； $s$ 当前字符与 $t$ 对齐时可以多一条「用掉这对字符」的转移。空 $t$ 有且仅有一种空子序列。

我们定义 $f[i][j]$ 表示字符串 $s$ 的前 $i$ 个字符中，子序列构成字符串 $t$ 的前 $j$ 个字符的方案数。初始时 $f[i][0]=1$，其中 $i \in [0,m]$。

当 $i \gt 0$ 时，考虑 $f[i][j]$ 的计算：

- 当 $s[i-1] \ne t[j-1]$ 时，不能选取 $s[i-1]$，因此 $f[i][j]=f[i-1][j]$；
- 否则，可以选取 $s[i-1]$，此时 $f[i][j]=f[i-1][j-1]$。

因此我们有如下的状态转移方程：

$$
f[i][j]=\left\{
\begin{aligned}
&f[i-1][j], &s[i-1] \ne t[j-1] \\
&f[i-1][j-1]+f[i-1][j], &s[i-1]=t[j-1]
\end{aligned}
\right.
$$

最终的答案即为 $f[m][n]$，其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count subsequences of $s$ that equal $t$. Choosing to take or skip each character of $s$ explodes when both lengths reach $1000$; naive recursion repeats the same suffix pairs.
>
> The state is how much of $s$ and $t$ we have used. $f[i][j]$ is the number of ways the first $i$ characters of $s$ form the first $j$ of $t$. When the current characters match, we add the transition that consumes both. The empty $t$ has exactly one empty subsequence.

We define $f[i][j]$ as the number of schemes where the first $i$ characters of string $s$ form the first $j$ characters of string $t$. Initially, $f[i][0]=1$ for all $i \in [0,m]$.

When $i > 0$, we consider the calculation of $f[i][j]$:

- When $s[i-1] \ne t[j-1]$, we cannot select $s[i-1]$, so $f[i][j]=f[i-1][j]$;
- Otherwise, we can select $s[i-1]$, so $f[i][j]=f[i-1][j-1]$.

Therefore, we have the following state transition equation:

$$
f[i][j]=\left\{
\begin{aligned}
&f[i-1][j], &s[i-1] \ne t[j-1] \\
&f[i-1][j-1]+f[i-1][j], &s[i-1]=t[j-1]
\end{aligned}
\right.
$$

The final answer is $f[m][n]$, where $m$ and $n$ are the lengths of strings $s$ and $t$ respectively.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s 与 t"]) --> A["初始化 dp[0] = 1 其余 dp[1..m] = 0"]
    A --> B{"遍历 s 中每个字符 ch"}
    B -->|"遍历结束"| Z(["返回 dp[m]"])
    B -->|"存在"| C["倒序遍历 j 从 m 到 1"]
    C --> D{"t[j-1] 等于 ch?"}
    D -->|"是"| E["累加方案 dp[j] += dp[j-1]"]
    D -->|"否"| C
    E --> C
    C -->|"内层结束"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[115 Distinct Subsequences.js](./115%20Distinct%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-subsequences/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var numDistinct = function (s, t) {
  const dp = new Array(t.length + 1).fill(0);
  dp[0] = 1;
  for (const ch of s) {
    for (let j = t.length; j >= 1; j--) if (t[j - 1] === ch) dp[j] += dp[j - 1];
  }
  return dp[t.length];
};
```

### Go

> 源码：[115 Distinct Subsequences.go](./115%20Distinct%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/distinct-subsequences/description/

func numDistinct(s string, t string) int {
	m, n := len(s), len(t)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 0; i <= m; i++ {
		f[i][0] = 1
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if s[i-1] == t[j-1] {
				f[i][j] += f[i-1][j-1]
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[115 Distinct Subsequences.rs](./115%20Distinct%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-subsequences/description/

impl Solution {
    #[allow(dead_code)]
    pub fn num_distinct(s: String, t: String) -> i32 {
        let n = s.len();
        let m = t.len();
        let mut dp: Vec<Vec<u64>> = vec![vec![0; m + 1]; n + 1];

        // Initialize the dp vector
        for i in 0..=n {
            dp[i][0] = 1;
        }

        // Begin the actual dp process
        for i in 1..=n {
            for j in 1..=m {
                dp[i][j] = if s.as_bytes()[i - 1] == t.as_bytes()[j - 1] {
                    dp[i - 1][j] + dp[i - 1][j - 1]
                } else {
                    dp[i - 1][j]
                };
            }
        }

        dp[n][m] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #115](https://leetcode.cn/problems/distinct-subsequences/description/) · [LeetCode #115](https://leetcode.com/problems/distinct-subsequences/description/)。
