# [62. 不同路径 (Unique Paths)](https://leetcode.cn/problems/unique-paths/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-paths/description/) | 源码：[JavaScript](./62%20Unique%20Paths.js) · [Go](./62%20Unique%20Paths.go) · [Rust](./62%20Unique%20Paths.rs)

## 题目描述

<p>一个机器人位于一个 <code>m x n</code><em>&nbsp;</em>网格的左上角 （起始点在下图中标记为 “Start” ）。</p>

<p>机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角（在下图中标记为 “Finish” ）。</p>

<p>问总共有多少条不同的路径？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/1697422740-adxmsI-image.png" style="width: 400px; height: 183px;" />
<pre>
<strong>输入：</strong>m = 3, n = 7
<strong>输出：</strong>28</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>m = 3, n = 2
<strong>输出：</strong>3
<strong>解释：</strong>
从左上角开始，总共有 3 条路径可以到达右下角。
1. 向右 -&gt; 向下 -&gt; 向下
2. 向下 -&gt; 向下 -&gt; 向右
3. 向下 -&gt; 向右 -&gt; 向下
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>m = 7, n = 3
<strong>输出：</strong>28
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>m = 3, n = 3
<strong>输出：</strong>6</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li>题目数据保证答案小于等于 <code>2 * 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 机器人每步只能向右或向下。若从起点直接搜索全部路径，格点规模 $m, n \le 100$，路径条数可达组合数级别，同一格子会被反复走到，时间无法接受。
>
> 注意到到达 $(i, j)$ 的路径只可能来自上方或左方，且两类来源互不重叠。因此可以用 $f[i][j]$ 记录走到该格的方案数，按行列顺序填表，保证转移所依赖的状态已经计算完毕。

我们定义 $f[i][j]$ 表示从左上角走到 $(i, j)$ 的路径数量，初始时 $f[0][0] = 1$，答案为 $f[m - 1][n - 1]$。

考虑 $f[i][j]$：

- 如果 $i \gt 0$，那么 $f[i][j]$ 可以从 $f[i - 1][j]$ 走一步到达，因此 $f[i][j] = f[i][j] + f[i - 1][j]$；
- 如果 $j \gt 0$，那么 $f[i][j]$ 可以从 $f[i][j - 1]$ 走一步到达，因此 $f[i][j] = f[i][j] + f[i][j - 1]$。

因此，我们有如下的状态转移方程：

$$
f[i][j] = \begin{cases}
1 & i = 0, j = 0 \\
f[i - 1][j] + f[i][j - 1] & \text{otherwise}
\end{cases}
$$

最终的答案即为 $f[m - 1][n - 1]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is to search: only right or down, enumerate every path. With $m, n \le 100$, the path count is combinatorial, so a raw search explodes.
>
> The bottleneck is revisiting the same cell. Paths into $(i, j)$ come only from above or the left and do not overlap, so the subproblems add.
>
> Store that count in $f[i][j]$ and fill in row-major order so the dependencies already exist. Start at $1$; the bottom-right cell is the answer.

We define $f[i][j]$ to represent the number of paths from the top left corner to $(i, j)$, initially $f[0][0] = 1$, and the answer is $f[m - 1][n - 1]$.

Consider $f[i][j]$:

- If $i > 0$, then $f[i][j]$ can be reached by taking one step from $f[i - 1][j]$, so $f[i][j] = f[i][j] + f[i - 1][j]$;
- If $j > 0$, then $f[i][j]$ can be reached by taking one step from $f[i][j - 1]$, so $f[i][j] = f[i][j] + f[i][j - 1]$.

Therefore, we have the following state transition equation:

$$
f[i][j] = \begin{cases}
1 & i = 0, j = 0 \\
f[i - 1][j] + f[i][j - 1] & \text{otherwise}
\end{cases}
$$

The final answer is $f[m - 1][n - 1]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格行数 m 与列数 n"]) --> A["初始化一维 dp 数组长度为 n, 全置为 1"]
    A --> B["按行从 i = 1 遍历至 m - 1"]
    B --> C["按列从 j = 1 遍历至 n - 1"]
    C --> D["状态转移 dp[j] += dp[j - 1] (上方加左方)"]
    D --> C
    C -->|"本行结束"| B
    B -->|"填表完成"| Z(["返回路径总数 dp[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[62 Unique Paths.js](./62%20Unique%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-paths/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  const dp = new Array(n).fill(1);
  for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) dp[j] += dp[j - 1];
  return dp[n - 1];
};
```

### Go

> 源码：[62 Unique Paths.go](./62%20Unique%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/unique-paths/description/

func uniquePaths(m int, n int) int {
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	f[0][0] = 1
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if i > 0 {
				f[i][j] += f[i-1][j]
			}
			if j > 0 {
				f[i][j] += f[i][j-1]
			}
		}
	}
	return f[m-1][n-1]
}
```

### Rust

> 源码：[62 Unique Paths.rs](./62%20Unique%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-paths/description/

impl Solution {
    pub fn unique_paths(m: i32, n: i32) -> i32 {
        let (m, n) = (m as usize, n as usize);
        let mut f = vec![1; n];
        for i in 1..m {
            for j in 1..n {
                f[j] += f[j - 1];
            }
        }
        f[n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #62](https://leetcode.cn/problems/unique-paths/description/) · [LeetCode #62](https://leetcode.com/problems/unique-paths/description/)。
