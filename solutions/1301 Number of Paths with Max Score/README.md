# [1301. 最大得分的路径数目 (Number of Paths with Max Score)](https://leetcode.cn/problems/number-of-paths-with-max-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-paths-with-max-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-paths-with-max-score/description/) | 源码：[JavaScript](./1301%20Number%20of%20Paths%20with%20Max%20Score.js) · [Go](./1301%20Number%20of%20Paths%20with%20Max%20Score.go) · [Rust](./1301%20Number%20of%20Paths%20with%20Max%20Score.rs)

## 题目描述

<p>给你一个正方形字符数组&nbsp;<code>board</code>&nbsp;，你从数组最右下方的字符&nbsp;<code>&#39;S&#39;</code>&nbsp;出发。</p>

<p>你的目标是到达数组最左上角的字符&nbsp;<code>&#39;E&#39;</code> ，数组剩余的部分为数字字符&nbsp;<code>1, 2, ..., 9</code>&nbsp;或者障碍 <code>&#39;X&#39;</code>。在每一步移动中，你可以向上、向左或者左上方移动，可以移动的前提是到达的格子没有障碍。</p>

<p>一条路径的 「得分」 定义为：路径上所有数字的和。</p>

<p>请你返回一个列表，包含两个整数：第一个整数是 「得分」 的最大值，第二个整数是得到最大得分的方案数，请把结果对&nbsp;<strong><code>10^9 + 7</code></strong> <strong>取余</strong>。</p>

<p>如果没有任何路径可以到达终点，请返回&nbsp;<code>[0, 0]</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>board = [&quot;E23&quot;,&quot;2X2&quot;,&quot;12S&quot;]
<strong>输出：</strong>[7,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>board = [&quot;E12&quot;,&quot;1X1&quot;,&quot;21S&quot;]
<strong>输出：</strong>[4,2]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>board = [&quot;E11&quot;,&quot;XXX&quot;,&quot;11S&quot;]
<strong>输出：</strong>[0,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= board.length == board[i].length &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从右下走到左上，每步只能向左、向上或左上。若枚举全部路径再比较得分， $n \le 100$，路径条数随格子增长而迅速增加，无法完成。同一格子会被多条路径到达，且题目同时要求最大得分及其方案数。
>
> 因此从终点倒推：记 $f[i][j]$ 为到达 $(i,j)$ 的最大得分， $g[i][j]$ 为取得该得分的方案数。格子 $(i,j)$ 只可能来自 $(i+1,j)$、 $(i,j+1)$、 $(i+1,j+1)$ 三者中可达且得分最优的前驱；得分严格更优则覆盖方案数，得分相同则累加。障碍与起点不计入数字，最后对方案数取模。

我们定义 $f[i][j]$ 表示从起点 $(n - 1, n - 1)$ 到达 $(i, j)$ 的最大得分，定义 $g[i][j]$ 表示从起点 $(n - 1, n - 1)$ 到达 $(i, j)$ 的最大得分的方案数。初始时 $f[n - 1][n - 1] = 0$，并且 $g[n - 1][n - 1] = 1$。其它位置的 $f[i][j]$ 均为 $-1$，而 $g[i][j]$ 均为 $0$。

对于当前位置 $(i, j)$，它可以由 $(i + 1, j)$, $(i, j + 1)$, $(i + 1, j + 1)$ 三个位置转移而来，因此我们可以枚举这三个位置，更新 $f[i][j]$ 和 $g[i][j]$ 的值。如果当前位置 $(i, j)$ 有障碍，或者当前位置是起点，或者其它位置越界，则不进行更新。否则，如果其它位置 $(x, y)$ 满足 $f[x][y] \gt f[i][j]$，那么我们更新 $f[i][j] = f[x][y]$，并且 $g[i][j] = g[x][y]$。如果 $f[x][y] = f[i][j]$，那么我们更新 $g[i][j] = g[i][j] + g[x][y]$。最后，如果当前位置 $(i, j)$ 可达并且是数字，我们更新 $f[i][j] = f[i][j] + \textit{board}[i][j]$。

最后，如果 $f[0][0] \lt 0$，说明没有路径可以到达终点，返回 $[0, 0]$。否则，返回 $[f[0][0], g[0][0]]$。注意，返回结果需要对 $10^9 + 7$ 取余。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组的边长。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> From the bottom-right corner we may move left, up, or diagonally left-up. Enumerating every path to compare scores is infeasible for $n \le 100$. Cells are shared by many paths, and we need both the maximum score and the number of ways to achieve it.
>
> We therefore work backwards. Let $f[i][j]$ be the best score to reach $(i,j)$ and $g[i][j]$ the number of such paths. Cell $(i,j)$ comes from $(i+1,j)$, $(i,j+1)$, or $(i+1,j+1)$: a strictly better predecessor replaces the count, an equal score adds to it. Obstacles and the start square contribute no digit; the way-count is taken modulo $10^9+7$.

We define $f[i][j]$ to represent the maximum score from the starting point $(n - 1, n - 1)$ to $(i, j)$, and $g[i][j]$ to represent the number of ways to achieve the maximum score from the starting point $(n - 1, n - 1)$ to $(i, j)$. Initially, $f[n - 1][n - 1] = 0$ and $g[n - 1][n - 1] = 1$. The other positions of $f[i][j]$ are all $-1$, and $g[i][j]$ are all $0$.

For the current position $(i, j)$, it can be transferred from three positions: $(i + 1, j)$, $(i, j + 1)$, and $(i + 1, j + 1)$. Therefore, we can enumerate these three positions to update the values of $f[i][j]$ and $g[i][j]$. If the current position $(i, j)$ has an obstacle, or the current position is the starting point, or other positions are out of bounds, no update is performed. Otherwise, if another position $(x, y)$ satisfies $f[x][y] \gt f[i][j]$, then we update $f[i][j] = f[x][y]$ and $g[i][j] = g[x][y]$. If $f[x][y] = f[i][j]$, then we update $g[i][j] = g[i][j] + g[x][y]$. Finally, if the current position $(i, j)$ is reachable and is a number, we update $f[i][j] = f[i][j] + \textit{board}[i][j]$.

Finally, if $f[0][0] \lt 0$, it means there is no path to reach the endpoint, return $[0, 0]$. Otherwise, return $[f[0][0], g[0][0]]$. Note that the result needs to be taken modulo $10^9 + 7$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符棋盘 board"]) --> A["初始化 dp[n-1][n-1] = (0, 1)"]
    A --> B["倒序遍历每个非障碍格子 (r, c)"]
    B --> C["从下、右、右下三个前驱中选最大得分"]
    C --> D["若得分更优则覆盖方案数, 相等则累加取模"]
    D --> E["加上当前格数字并写回 dp[r][c]"]
    E --> Z(["若起点可达返回 dp[0][0], 否则 [0, 0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1301 Number of Paths with Max Score.js](./1301%20Number%20of%20Paths%20with%20Max%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-paths-with-max-score/description/
 */

/**
 * @param {string[]} board
 * @return {number[]}
 */
var pathsWithMaxScore = function(board) {
  const n = board.length;
  const mod = 1000000007;
  const dp = Array.from({ length: n }, () =>
    new Array(n).fill([-Infinity, 0])
  );

  dp[n-1][n-1] = [0, 1];

  for (let row = n-1; row >= 0; row--) {
    for (let col = n-1; col >= 0; col--) {
      if (board[row][col] === 'X') {
        dp[row][col] = [-Infinity, 0];
        continue;
      }

      if (row === n-1 && col === n-1) continue;

      const value = board[row][col] === 'E' ? 0 : Number(board[row][col]);
      const directions = [[0, 1], [1, 0], [1, 1]];

      for (const [dr, dc] of directions) {
        const nextRow = row + dr;
        const nextCol = col + dc;

        if (nextRow >= n || nextCol >= n) continue;
        if (dp[nextRow][nextCol][1] === 0) continue;

        const score = dp[nextRow][nextCol][0] + value;
        if (score > dp[row][col][0]) {
          dp[row][col] = [score, dp[nextRow][nextCol][1]];
        } else if (score === dp[row][col][0]) {
          dp[row][col][1] = (dp[row][col][1] + dp[nextRow][nextCol][1]) % mod;
        }
      }
    }
  }

  return dp[0][0][1] === 0 ? [0, 0] : dp[0][0];
};
```

### Go

> 源码：[1301 Number of Paths with Max Score.go](./1301%20Number%20of%20Paths%20with%20Max%20Score.go)

```go
// @desc see:https://leetcode.com/problems/number-of-paths-with-max-score/description/

func pathsWithMaxScore(board []string) []int {
	n := len(board)
	f := make([][]int, n)
	g := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		g[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	f[n-1][n-1] = 0
	g[n-1][n-1] = 1
	const mod = 1e9 + 7

	update := func(i, j, x, y int) {
		if x >= n || y >= n || f[x][y] == -1 || board[i][j] == 'X' || board[i][j] == 'S' {
			return
		}
		if f[x][y] > f[i][j] {
			f[i][j] = f[x][y]
			g[i][j] = g[x][y]
		} else if f[x][y] == f[i][j] {
			g[i][j] = (g[i][j] + g[x][y]) % mod
		}
	}
	for i := n - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			update(i, j, i+1, j)
			update(i, j, i, j+1)
			update(i, j, i+1, j+1)
			if f[i][j] != -1 && board[i][j] >= '0' && board[i][j] <= '9' {
				f[i][j] += int(board[i][j] - '0')
			}
		}
	}
	ans := make([]int, 2)
	if f[0][0] != -1 {
		ans[0], ans[1] = f[0][0], g[0][0]
	}
	return ans
}
```

### Rust

> 源码：[1301 Number of Paths with Max Score.rs](./1301%20Number%20of%20Paths%20with%20Max%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-paths-with-max-score/description/

use std::cmp::Ordering;

impl Solution {
    pub fn paths_with_max_score(board: Vec<String>) -> Vec<i32> {
        let rows = board.len();
        let columns = board.first().map_or(0, String::len);
        let mut cache = vec![(0_u32, 0_u32); columns * rows];

        cache[0] = (0, 1);

        for (y, row) in board.into_iter().enumerate() {
            for (x, c) in row.into_bytes().into_iter().enumerate() {
                let digit = match c {
                    b'S' => 0,
                    b'E' | b'X' => continue,
                    _ => c - b'0',
                };

                let mut result = (0, 0);

                for (prev_y, prev_x) in [
                    (y.wrapping_sub(1), x.wrapping_sub(1)),
                    (y.wrapping_sub(1), x),
                    (y, x.wrapping_sub(1)),
                ] {
                    if prev_y < rows && prev_x < columns {
                        let (prev_max_sum, prev_paths) = cache[columns * prev_y + prev_x];

                        match prev_max_sum.cmp(&result.0) {
                            Ordering::Less => {}
                            Ordering::Equal => {
                                let paths = result.1 + prev_paths;

                                result.1 = paths.checked_sub(1_000_000_007).unwrap_or(paths);
                            }
                            Ordering::Greater => result = (prev_max_sum, prev_paths),
                        }
                    }
                }

                result.0 += u32::from(digit);

                cache[columns * y + x] = result;
            }
        }

        let mut result = *cache.last().unwrap();

        if result.1 == 0 {
            result.0 = 0;
        }

        vec![result.0 as _, result.1 as _]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1301](https://leetcode.cn/problems/number-of-paths-with-max-score/description/) · [LeetCode #1301](https://leetcode.com/problems/number-of-paths-with-max-score/description/)。
