# [72. 编辑距离 (Edit Distance)](https://leetcode.cn/problems/edit-distance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/edit-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/edit-distance/description/) | 源码：[JavaScript](./72%20Edit%20Distance.js) · [Go](./72%20Edit%20Distance.go) · [Rust](./72%20Edit%20Distance.rs)

## 题目描述

<p>给你两个单词&nbsp;<code>word1</code> 和&nbsp;<code>word2</code>， <em>请返回将&nbsp;<code>word1</code>&nbsp;转换成&nbsp;<code>word2</code> 所使用的最少操作数</em> &nbsp;。</p>

<p>你可以对一个单词进行如下三种操作：</p>

<ul>
	<li>插入一个字符</li>
	<li>删除一个字符</li>
	<li>替换一个字符</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>word1 = "horse", word2 = "ros"
<strong>输出：</strong>3
<strong>解释：</strong>
horse -&gt; rorse (将 'h' 替换为 'r')
rorse -&gt; rose (删除 'r')
rose -&gt; ros (删除 'e')
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>word1 = "intention", word2 = "execution"
<strong>输出：</strong>5
<strong>解释：</strong>
intention -&gt; inention (删除 't')
inention -&gt; enention (将 'i' 替换为 'e')
enention -&gt; exention (将 'n' 替换为 'x')
exention -&gt; exection (将 'n' 替换为 'c')
exection -&gt; execution (插入 'u')
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= word1.length, word2.length &lt;= 500</code></li>
	<li><code>word1</code> 和 <code>word2</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把 $\textit{word1}$ 变成 $\textit{word2}$，每次只能插入、删除或替换一个字符。若在每个位置尝试三种操作并递归处理剩余部分，同一对前缀会被不同路径反复求解， $m, n \le 500$ 时时间无法接受。
>
> 同一对前缀的最少操作数与到达路径无关，因此可以按前缀长度递推。定义 $f[i][j]$ 为将 $\textit{word1}$ 前 $i$ 个字符变成 $\textit{word2}$ 前 $j$ 个字符的最少操作数：末尾字符相同则无需改动；否则三种操作分别对应删除、插入与替换，取最小值即可。空串到另一串只能全部删除或全部插入。按 $i$、 $j$ 递增填表， $f[m][n]$ 即为答案。

我们定义 $f[i][j]$ 表示将 $\textit{word1}$ 的前 $i$ 个字符转换成 $\textit{word2}$ 的前 $j$ 个字符所使用的最少操作数。初始时 $f[i][0] = i$, $f[0][j] = j$。其中 $i \in [1, m], j \in [0, n]$。

考虑 $f[i][j]$：

- 如果 $\textit{word1}[i - 1] = \textit{word2}[j - 1]$，那么我们只需要考虑将 $\textit{word1}$ 的前 $i - 1$ 个字符转换成 $\textit{word2}$ 的前 $j - 1$ 个字符所使用的最少操作数，因此 $f[i][j] = f[i - 1][j - 1]$；
- 否则，我们可以考虑插入、删除、替换操作，那么 $f[i][j] = \min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1$。

综上，我们可以得到状态转移方程：

$$
f[i][j] = \begin{cases}
i, & \text{if } j = 0 \\
j, & \text{if } i = 0 \\
f[i - 1][j - 1], & \text{if } \textit{word1}[i - 1] = \textit{word2}[j - 1] \\
\min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1, & \text{otherwise}
\end{cases}
$$

最后，我们返回 $f[m][n]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是 $\textit{word1}$ 和 $\textit{word2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is recursion: at each position of $\textit{word1}$ try insert, delete, or replace, then take the best. Correct, but exponential. $m,n \le 500$ needs a polynomial.
>
> The bottleneck is overlapping subproblems — converting prefix $i$ into prefix $j$ is solved many times. Let $f[i][j]$ be that minimum. Equal last characters inherit the diagonal; otherwise the three operations map to three neighbors, take $\min$ plus one. Empty-string borders are delete-all / insert-all. The answer is $f[m][n]$.

We define $f[i][j]$ as the minimum number of operations to convert $\textit{word1}$ of length $i$ to $\textit{word2}$ of length $j$. $f[i][0] = i$, $f[0][j] = j$, $i \in [1, m], j \in [0, n]$.

We consider $f[i][j]$:

- If $\textit{word1}[i - 1] = \textit{word2}[j - 1]$, then we only need to consider the minimum number of operations to convert $\textit{word1}$ of length $i - 1$ to $\textit{word2}$ of length $j - 1$, so $f[i][j] = f[i - 1][j - 1]$;
- Otherwise, we can consider insert, delete, and replace operations, then $f[i][j] = \min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1$.

Finally, we can get the state transition equation:

$$
f[i][j] = \begin{cases}
i, & \text{if } j = 0 \\
j, & \text{if } i = 0 \\
f[i - 1][j - 1], & \text{if } \textit{word1}[i - 1] = \textit{word2}[j - 1] \\
\min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1, & \text{otherwise}
\end{cases}
$$

Finally, we return $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $\textit{word1}$ and $\textit{word2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A["初始化 DP 表 f[0..m][0..n]"]
    A --> B["双层循环遍历前缀 i 与 j"]
    B --> C{"word1[i-1] 等于 word2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1]"]
    C -->|"否"| E["取插删替最小值加 1 更新 f[i][j]"]
    D --> B
    E --> B
    B -->|"全部完成"| Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[72 Edit Distance.js](./72%20Edit%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/edit-distance/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  const m = word1.length, n = word2.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = word1[i - 1] === word2[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[n];
};
```

### Go

> 源码：[72 Edit Distance.go](./72%20Edit%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/edit-distance/description/

func minDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for j := 1; j <= n; j++ {
		f[0][j] = j
	}
	for i := 1; i <= m; i++ {
		f[i][0] = i
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				f[i][j] = f[i-1][j-1]
			} else {
				f[i][j] = min(f[i-1][j], min(f[i][j-1], f[i-1][j-1])) + 1
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[72 Edit Distance.rs](./72%20Edit%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/edit-distance/description/

impl Solution {
    pub fn min_distance(word1: String, word2: String) -> i32 {
        let (word1, word2) = if word2.len() < word1.len() {
            (word2.as_str(), word1.as_str())
        } else {
            (word1.as_str(), word2.as_str())
        };

        let mut cache = (1..=word1.len() as u16).collect::<Box<_>>();

        for (mut top_left, c1) in (0..).zip(word2.bytes()) {
            let mut left = top_left + 1;

            for (target, c2) in cache.iter_mut().zip(word1.bytes()) {
                let distance = if c1 == c2 {
                    top_left
                } else {
                    top_left.min(*target).min(left) + 1
                };

                top_left = *target;
                left = distance;
                *target = distance;
            }
        }

        cache.last().map_or(word2.len() as _, |&last| i32::from(last))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #72](https://leetcode.cn/problems/edit-distance/description/) · [LeetCode #72](https://leetcode.com/problems/edit-distance/description/)。
