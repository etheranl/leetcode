# [474. 一和零 (Ones and Zeroes)](https://leetcode.cn/problems/ones-and-zeroes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/ones-and-zeroes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ones-and-zeroes/description/) | 源码：[JavaScript](./474%20Ones%20and%20Zeroes.js) · [Go](./474%20Ones%20and%20Zeroes.go) · [Rust](./474%20Ones%20and%20Zeroes.rs)

## 题目描述

<p>给你一个二进制字符串数组 <code>strs</code> 和两个整数 <code>m</code> 和 <code>n</code> 。</p>

<div class="MachineTrans-Lines">
<p class="MachineTrans-lang-zh-CN">请你找出并返回 <code>strs</code> 的最大子集的长度，该子集中 <strong>最多</strong> 有 <code>m</code> 个 <code>0</code> 和 <code>n</code> 个 <code>1</code> 。</p>

<p class="MachineTrans-lang-zh-CN">如果 <code>x</code> 的所有元素也是 <code>y</code> 的元素，集合 <code>x</code> 是集合 <code>y</code> 的 <strong>子集</strong> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["10", "0001", "111001", "1", "0"], m = 5, n = 3
<strong>输出：</strong>4
<strong>解释：</strong>最多有 5 个 0 和 3 个 1 的最大子集是 {"10","0001","1","0"} ，因此答案是 4 。
其他满足题意但较小的子集包括 {"0001","1"} 和 {"10","1","0"} 。{"111001"} 不满足题意，因为它含 4 个 1 ，大于 n 的值 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>strs = ["10", "0", "1"], m = 1, n = 1
<strong>输出：</strong>2
<strong>解释：</strong>最大的子集是 {"0", "1"} ，所以答案是 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 600</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 100</code></li>
	<li><code>strs[i]</code>&nbsp;仅由&nbsp;<code>'0'</code> 和&nbsp;<code>'1'</code> 组成</li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 在 $0$、 $1$ 个数受限下选最多字符串，是二维费用的 $0$-$1$ 背包。子集枚举不可行。
>
> $f[i][j][k]$：前 $i$ 个串、至多 $j$ 个 $0$、 $k$ 个 $1$ 的最大个数。不选抄上一行，选则加上 $1$（费用够时）。
>
> 先统计当前串的 $0/1$ 个数再填表，保证转移用的是这一件物品的费用。

我们定义 $f[i][j][k]$ 表示在前 $i$ 个字符串中，使用 $j$ 个 0 和 $k$ 个 1 的情况下最多可以得到的字符串数量。初始时 $f[i][j][k]=0$，答案为 $f[sz][m][n]$，其中 $sz$ 是数组 $\textit{strs}$ 的长度。

对于 $f[i][j][k]$，我们有两种决策：

- 不选第 $i$ 个字符串，此时 $f[i][j][k]=f[i-1][j][k]$；
- 选第 $i$ 个字符串，此时 $f[i][j][k]=f[i-1][j-a][k-b]+1$，其中 $a$ 和 $b$ 分别是第 $i$ 个字符串中 $0$ 和 $1$ 的数量。

我们取两种决策中的最大值，即可得到 $f[i][j][k]$ 的值。

最终的答案即为 $f[sz][m][n]$。

时间复杂度 $O(sz mn)$，空间复杂度 $O(sz mn)$。其中 $sz$ 是数组 $\textit{strs}$ 的长度；而 $m$ 和 $n$ 分别是字符串中 $0$ 和 $1$ 的数量上限。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Selecting the most strings under budgets of zeros and ones is $0$-$1$ knapsack with two weights. Subset search is too large.
>
> $f[i][j][k]$ is the best count using the first $i$ strings, at most $j$ zeros and $k$ ones. Skip copies the previous row; take adds $1$ when the budgets allow.
>
> Count $0/1$ in the current string before filling the row so the transition uses that item's cost.

We define $f[i][j][k]$ as the maximum number of strings that can be obtained from the first $i$ strings using $j$ zeros and $k$ ones. Initially, $f[i][j][k]=0$, and the answer is $f[sz][m][n]$, where $sz$ is the length of the array $\textit{strs}$.

For $f[i][j][k]$, we have two choices:

- Do not select the $i$-th string, in which case $f[i][j][k]=f[i-1][j][k]$;
- Select the $i$-th string, in which case $f[i][j][k]=f[i-1][j-a][k-b]+1$, where $a$ and $b$ are the number of zeros and ones in the $i$-th string, respectively.

We take the maximum of these two choices to obtain the value of $f[i][j][k]$.

The final answer is $f[sz][m][n]$.

The time complexity is $O(sz mn)$, and the space complexity is $O(sz mn)$, where $sz$ is the length of the array $\textit{strs}$, and $m$ and $n$ are the upper limits on the number of zeros and ones, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串数组 strs 与限额 m n"]) --> A["初始化二维背包数组 dp[m+1][n+1] = 0"]
    A --> B["遍历每个字符串统计其中 0 与 1 的个数"]
    B --> C["从大到小倒序枚举剩余容量 j ≥ zeros 与 k ≥ ones"]
    C --> D["状态转移 dp[j][k] = max(dp[j][k], dp[j-zeros][k-ones] + 1)"]
    D --> B
    B -->|"全部字符串处理完"| Z(["返回最大子集大小 dp[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[474 Ones and Zeroes.js](./474%20Ones%20and%20Zeroes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ones-and-zeroes/description/
 */

/**
 * @param {string[]} strs
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var findMaxForm = function (strs, m, n) {
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (const str of strs) {
    let zeros = 0;
    for (const ch of str) if (ch === '0') zeros++;
    const ones = str.length - zeros;
    for (let i = m; i >= zeros; i--) {
      for (let j = n; j >= ones; j--) dp[i][j] = Math.max(dp[i][j], dp[i - zeros][j - ones] + 1);
    }
  }
  return dp[m][n];
};
```

### Go

> 源码：[474 Ones and Zeroes.go](./474%20Ones%20and%20Zeroes.go)

```go
// @desc see:https://leetcode.com/problems/ones-and-zeroes/description/

func findMaxForm(strs []string, m int, n int) int {
	sz := len(strs)
	f := make([][][]int, sz+1)
	for i := range f {
		f[i] = make([][]int, m+1)
		for j := range f[i] {
			f[i][j] = make([]int, n+1)
		}
	}
	for i := 1; i <= sz; i++ {
		a, b := count(strs[i-1])
		for j := 0; j <= m; j++ {
			for k := 0; k <= n; k++ {
				f[i][j][k] = f[i-1][j][k]
				if j >= a && k >= b {
					f[i][j][k] = max(f[i][j][k], f[i-1][j-a][k-b]+1)
				}
			}
		}
	}
	return f[sz][m][n]
}

func count(s string) (int, int) {
	a := strings.Count(s, "0")
	return a, len(s) - a
}
```

### Rust

> 源码：[474 Ones and Zeroes.rs](./474%20Ones%20and%20Zeroes.rs)

```rust
// @desc see:https://leetcode.com/problems/ones-and-zeroes/description/

impl Solution {
    pub fn find_max_form(strs: Vec<String>, m: i32, n: i32) -> i32 {
        let sz = strs.len();
        let m = m as usize;
        let n = n as usize;
        let mut f = vec![vec![vec![0; n + 1]; m + 1]; sz + 1];
        for i in 1..=sz {
            let a = strs[i - 1].chars().filter(|&c| c == '0').count();
            let b = strs[i - 1].len() - a;
            for j in 0..=m {
                for k in 0..=n {
                    f[i][j][k] = f[i - 1][j][k];
                    if j >= a && k >= b {
                        f[i][j][k] = f[i][j][k].max(f[i - 1][j - a][k - b] + 1);
                    }
                }
            }
        }
        f[sz][m][n] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #474](https://leetcode.cn/problems/ones-and-zeroes/description/) · [LeetCode #474](https://leetcode.com/problems/ones-and-zeroes/description/)。
