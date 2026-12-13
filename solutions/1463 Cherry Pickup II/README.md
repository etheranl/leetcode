# [1463. 摘樱桃 II (Cherry Pickup II)](https://leetcode.cn/problems/cherry-pickup-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/cherry-pickup-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cherry-pickup-ii/description/) | 源码：[JavaScript](./1463%20Cherry%20Pickup%20II.js) · [Go](./1463%20Cherry%20Pickup%20II.go) · [Rust](./1463%20Cherry%20Pickup%20II.rs)

## 题目描述

<p>给你一个&nbsp;<code>rows x cols</code> 的矩阵&nbsp;<code>grid</code>&nbsp;来表示一块樱桃地。 <code>grid</code>&nbsp;中每个格子的数字表示你能获得的樱桃数目。</p>

<p>你有两个机器人帮你收集樱桃，机器人 1 从左上角格子 <code>(0,0)</code> 出发，机器人 2 从右上角格子 <code>(0, cols-1)</code> 出发。</p>

<p>请你按照如下规则，返回两个机器人能收集的最多樱桃数目：</p>

<ul>
	<li>从格子&nbsp;<code>(i,j)</code> 出发，机器人可以移动到格子&nbsp;<code>(i+1, j-1)</code>，<code>(i+1, j)</code> 或者&nbsp;<code>(i+1, j+1)</code>&nbsp;。</li>
	<li>当一个机器人经过某个格子时，它会把该格子内所有的樱桃都摘走，然后这个位置会变成空格子，即没有樱桃的格子。</li>
	<li>当两个机器人同时到达同一个格子时，它们中只有一个可以摘到樱桃。</li>
	<li>两个机器人在任意时刻都不能移动到 <code>grid</code>&nbsp;外面。</li>
	<li>两个机器人最后都要到达&nbsp;<code>grid</code>&nbsp;最底下一行。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1802.png" style="height: 182px; width: 139px;"></strong></p>

<pre><strong>输入：</strong>grid = [[3,1,1],[2,5,1],[1,5,5],[2,1,1]]
<strong>输出：</strong>24
<strong>解释：</strong>机器人 1 和机器人 2 的路径在上图中分别用绿色和蓝色表示。
机器人 1 摘的樱桃数目为 (3 + 2 + 5 + 2) = 12 。
机器人 2 摘的樱桃数目为 (1 + 5 + 5 + 1) = 12 。
樱桃总数为： 12 + 12 = 24 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1802.png" style="height: 257px; width: 284px;"></strong></p>

<pre><strong>输入：</strong>grid = [[1,0,0,0,0,0,1],[2,0,0,0,0,3,0],[2,0,9,0,0,0,0],[0,3,0,5,4,0,0],[1,0,2,3,0,0,6]]
<strong>输出：</strong>28
<strong>解释：</strong>机器人 1 和机器人 2 的路径在上图中分别用绿色和蓝色表示。
机器人 1 摘的樱桃数目为 (1 + 9 + 5 + 2) = 17 。
机器人 2 摘的樱桃数目为 (1 + 3 + 4 + 3) = 11 。
樱桃总数为： 17 + 11 = 28 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>grid = [[1,0,0,3],[0,0,0,3],[0,0,3,3],[9,0,3,3]]
<strong>输出：</strong>22
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>grid = [[1,1],[1,1]]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>rows == grid.length</code></li>
	<li><code>cols == grid[i].length</code></li>
	<li><code>2 &lt;= rows, cols &lt;= 70</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 100&nbsp;</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 两个机器人同行向下，各可左/中/右一列。 $\textit{rows},\textit{cols}\le 70$，分别搜索路径会重复计算。同行同步后状态只需「行、两人列号」。
>
> $f[i][j_1][j_2]$ 为两人在第 $i$ 行处于 $j_1,j_2$ 时的最大樱桃；同格只计一次。由上一行九种相邻列转移。答案取最后一行最大值。

我们定义 $f[i][j_1][j_2]$ 表示两个机器人分别在第 $i$ 行的位置 $j_1$ 和 $j_2$ 时能够摘到的最多樱桃数目。初始时 $f[0][0][n-1] = \textit{grid}[0][0] + \textit{grid}[0][n-1]$，其余值均为 $-1$。答案为 $\max_{0 \leq j_1, j_2 < n} f[m-1][j_1][j_2]$。

考虑 $f[i][j_1][j_2]$，如果 $j_1 \neq j_2$，那么机器人在第 $i$ 行能摘到的樱桃数目为 $\textit{grid}[i][j_1] + \textit{grid}[i][j_2]$；如果 $j_1 = j_2$，那么机器人在第 $i$ 行能摘到的樱桃数目为 $\textit{grid}[i][j_1]$。我们可以枚举两个机器人的上一个状态 $f[i-1][\textit{y1}][\textit{y2}]$，其中 $y_1, y_2$ 分别是两个机器人在第 $i-1$ 行的位置，那么有 $y_1 \in \{j_1-1, j_1, j_1+1\}$ 且 $y_2 \in \{j_2-1, j_2, j_2+1\}$。状态转移方程如下：

$$
f[i][j_1][j_2] = \max_{y_1 \in \{j_1-1, j_1, j_1+1\}, y_2 \in \{j_2-1, j_2, j_2+1\}} f[i-1][y_1][y_2] + \begin{cases} \textit{grid}[i][j_1] + \textit{grid}[i][j_2], & j_1 \neq j_2 \\ \textit{grid}[i][j_1], & j_1 = j_2 \end{cases}
$$

其中 $f[i-1][y_1][y_2]$ 为 $-1$ 时需要忽略。

最终的答案即为 $\max_{0 \leq j_1, j_2 < n} f[m-1][j_1][j_2]$。

时间复杂度 $O(mn^2)$，空间复杂度 $O(mn^2)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Two robots move down a row together, each stepping left/stay/right. $\textit{rows},\textit{cols}\le 70$. After synchronizing rows, the state is the row and the two columns.
>
> $f[i][j_1][j_2]$ is the best score with both robots on row $i$. A shared cell is counted once. Transition from the nine neighboring column pairs. Take the max on the last row.

We define $f[i][j_1][j_2]$ as the maximum number of cherries that can be picked when the two robots are at positions $j_1$ and $j_2$ in the $i$-th row. Initially, $f[0][0][n-1] = \textit{grid}[0][0] + \textit{grid}[0][n-1]$, and the other values are $-1$. The answer is $\max_{0 \leq j_1, j_2 < n} f[m-1][j_1][j_2]$.

Consider $f[i][j_1][j_2]$. If $j_1 \neq j_2$, then the number of cherries that the robots can pick in the $i$-th row is $\textit{grid}[i][j_1] + \textit{grid}[i][j_2]$. If $j_1 = j_2$, then the number of cherries that the robots can pick in the $i$-th row is $\textit{grid}[i][j_1]$. We can enumerate the previous state of the two robots $f[i-1][\textit{y1}][\textit{y2}]$, where $y_1, y_2$ are the positions of the two robots in the $(i-1)$-th row, then $y_1 \in \{j_1-1, j_1, j_1+1\}$ and $y_2 \in \{j_2-1, j_2, j_2+1\}$. The state transition equation is as follows:

$$
f[i][j_1][j_2] = \max_{y_1 \in \{j_1-1, j_1, j_1+1\}, y_2 \in \{j_2-1, j_2, j_2+1\}} f[i-1][y_1][y_2] + \begin{cases} \textit{grid}[i][j_1] + \textit{grid}[i][j_2], & j_1 \neq j_2 \\ \textit{grid}[i][j_1], & j_1 = j_2 \end{cases}
$$

Where $f[i-1][y_1][y_2]$ is ignored when it is $-1$.

The final answer is $\max_{0 \leq j_1, j_2 < n} f[m-1][j_1][j_2]$.

The time complexity is $O(mn^2)$, and the space complexity is $O(mn^2)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid（m 行 n 列）"]) --> A["初始化第 0 行两机器人状态 f[0][0][n-1] = 首尾樱桃和"]
    A --> B["逐行 i = 1 到 m - 1 枚举两机器人列号 j1, j2"]
    B --> C["枚举上一行最多 9 种相邻列组合转移取最大前缀"]
    C --> D["累加当前行樱桃：若 j1 = j2 仅加一次，否则加两格之和"]
    D --> E{"是否推演至最后一行?"}
    E -->|"否"| B
    E -->|"是"| Z(["遍历末行所有列对 (j1, j2) 返回最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1463 Cherry Pickup II.js](./1463%20Cherry%20Pickup%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cherry-pickup-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function cherryPickup(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array.from({
                length: n
            }, ()=>-1)));
    f[0][0][n - 1] = grid[0][0] + grid[0][n - 1];
    for(let i = 1; i < m; ++i){
        for(let j1 = 0; j1 < n; ++j1){
            for(let j2 = 0; j2 < n; ++j2){
                const x = grid[i][j1] + (j1 === j2 ? 0 : grid[i][j2]);
                for(let y1 = j1 - 1; y1 <= j1 + 1; ++y1){
                    for(let y2 = j2 - 1; y2 <= j2 + 1; ++y2){
                        if (y1 >= 0 && y1 < n && y2 >= 0 && y2 < n && f[i - 1][y1][y2] !== -1) {
                            f[i][j1][j2] = Math.max(f[i][j1][j2], f[i - 1][y1][y2] + x);
                        }
                    }
                }
            }
        }
    }
    return Math.max(...f[m - 1].flat());
}
```

### Go

> 源码：[1463 Cherry Pickup II.go](./1463%20Cherry%20Pickup%20II.go)

```go
// @desc see:https://leetcode.com/problems/cherry-pickup-ii/description/

func cherryPickup(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	f := make([][][]int, m)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, n)
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	f[0][0][n-1] = grid[0][0] + grid[0][n-1]
	for i := 1; i < m; i++ {
		for j1 := 0; j1 < n; j1++ {
			for j2 := 0; j2 < n; j2++ {
				x := grid[i][j1]
				if j1 != j2 {
					x += grid[i][j2]
				}
				for y1 := j1 - 1; y1 <= j1+1; y1++ {
					for y2 := j2 - 1; y2 <= j2+1; y2++ {
						if y1 >= 0 && y1 < n && y2 >= 0 && y2 < n && f[i-1][y1][y2] != -1 {
							f[i][j1][j2] = max(f[i][j1][j2], f[i-1][y1][y2]+x)
						}
					}
				}
			}
		}
	}
	for j1 := 0; j1 < n; j1++ {
		ans = max(ans, slices.Max(f[m-1][j1]))
	}
	return
}
```

### Rust

> 源码：[1463 Cherry Pickup II.rs](./1463%20Cherry%20Pickup%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/cherry-pickup-ii/description/

use std::mem;

impl Solution {
    pub fn cherry_pickup(grid: Vec<Vec<i32>>) -> i32 {
        let columns = grid.first().map_or(0, Vec::len);
        let buffer_size = columns * (columns + 1);
        let mut buffer = vec![i32::MIN; buffer_size].into_boxed_slice();
        let (mut cache, mut temp) = buffer.split_at_mut(buffer_size / 2);
        let index = |i: usize, j: usize| i * (columns * 2 - i + 1) / 2 + j - i;
        let (first_row, rest_rows) = grid.split_first().unwrap();

        cache[columns - 1] = first_row.first().unwrap() + first_row.last().unwrap();

        for row in rest_rows.iter().map(Vec::as_slice) {
            let mut iter = row.iter().copied().enumerate();

            while let Some((i, i_count)) = iter.next() {
                // `j == i`.

                let mut count = i32::MIN;

                for top_i in i.saturating_sub(1)..(i + 2).min(columns) {
                    for top_j in top_i..(i + 2).min(columns) {
                        count = count.max(cache[index(top_i, top_j)]);
                    }
                }

                temp[index(i, i)] = count + i_count;

                // `j > i`.

                for (j, j_count) in iter.clone() {
                    let mut count = i32::MIN;

                    for top_i in i.saturating_sub(1)..(i + 2).min(columns) {
                        for top_j in j.saturating_sub(1).max(top_i)..(j + 2).min(columns) {
                            count = count.max(cache[index(top_i, top_j)]);
                        }
                    }

                    temp[index(i, j)] = count + i_count + j_count;
                }
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache.iter().copied().max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1463](https://leetcode.cn/problems/cherry-pickup-ii/description/) · [LeetCode #1463](https://leetcode.com/problems/cherry-pickup-ii/description/)。
