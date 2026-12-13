# [2328. 网格图中递增路径的数目 (Number of Increasing Paths in a Grid)](https://leetcode.cn/problems/number-of-increasing-paths-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`记忆化`、`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-increasing-paths-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/description/) | 源码：[JavaScript](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.js) · [Go](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.go) · [Rust](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的整数网格图&nbsp;<code>grid</code>&nbsp;，你可以从一个格子移动到&nbsp;<code>4</code>&nbsp;个方向相邻的任意一个格子。</p>

<p>请你返回在网格图中从 <strong>任意</strong>&nbsp;格子出发，达到 <strong>任意</strong>&nbsp;格子，且路径中的数字是 <strong>严格递增</strong>&nbsp;的路径数目。由于答案可能会很大，请将结果对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>如果两条路径中访问过的格子不是完全相同的，那么它们视为两条不同的路径。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/griddrawio-4.png" style="width: 181px; height: 121px;"></p>

<pre><b>输入：</b>grid = [[1,1],[3,4]]
<b>输出：</b>8
<b>解释：</b>严格递增路径包括：
- 长度为 1 的路径：[1]，[1]，[3]，[4] 。
- 长度为 2 的路径：[1 -&gt; 3]，[1 -&gt; 4]，[3 -&gt; 4] 。
- 长度为 3 的路径：[1 -&gt; 3 -&gt; 4] 。
路径数目为 4 + 3 + 1 = 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>grid = [[1],[2]]
<b>输出：</b>3
<b>解释：</b>严格递增路径包括：
- 长度为 1 的路径：[1]，[2] 。
- 长度为 2 的路径：[1 -&gt; 2] 。
路径数目为 2 + 1 = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 严格递增路径可从任意格出发、任意长度。网格至多 $10^5$ 格，枚举路径不可行。从一格出发的路径数只取决于能走到的更大邻居。
>
> 记忆化 $\textit{dfs}(i,j)$：自身一条，加上四个严格更大邻居的方案。每个格子计算一次，总和即为全部路径数。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从网格图中的第 $i$ 行第 $j$ 列的格子出发，能够到达任意格子的严格递增路径数目。那么答案就是 $\sum_{i=0}^{m-1} \sum_{j=0}^{n-1} \textit{dfs}(i, j)$。搜索过程中，我们可以用一个二维数组 $f$ 记录已经计算过的结果，避免重复计算。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $f[i][j]$ 不为 $0$，说明已经计算过，直接返回 $f[i][j]$；
- 否则，我们初始化 $f[i][j] = 1$，然后枚举 $(i, j)$ 的四个方向，如果某个方向的格子 $(x, y)$ 满足 $0 \leq x \lt m$, $0 \leq y \lt n$ 且 $\textit{grid}[i][j] \lt \textit{grid}[x][y]$，我们就可以从格子 $(i, j)$ 出发，到达格子 $(x, y)$，且路径上的数字是严格递增的，因此有 $f[i][j] += \textit{dfs}(x, y)$。

最后，我们返回 $f[i][j]$。

答案为 $\sum_{i=0}^{m-1} \sum_{j=0}^{n-1} \textit{dfs}(i, j)$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格图的行数和列数。

相似题目：

- [329. 矩阵中的最长递增路径](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0329.Longest%20Increasing%20Path%20in%20a%20Matrix/README.md)。

## Solution Explanation (English)

### Solution 1: DFS + Memoization

> **Thinking**
>
> Strictly increasing paths may start anywhere and have any length. Up to $10^5$ cells makes enumeration impossible. Paths from a cell depend only on strictly larger neighbors.
>
> Memoize $\textit{dfs}(i,j)$ as one (the cell itself) plus the four larger neighbors. Each cell is solved once; the sum over the grid is the answer.

We design a function $\textit{dfs}(i, j)$, which represents the number of strictly increasing paths that can be reached from the grid graph starting at the $i$-th row and $j$-th column. Then the answer is $\sum_{i=0}^{m-1} \sum_{j=0}^{n-1} \textit{dfs}(i, j)$. In the search process, we can use a two-dimensional array $f$ to record the calculated results to avoid repeated calculation.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

- If $f[i][j]$ is not $0$, it means that it has been calculated, and $f[i][j]$ is returned directly;
- Otherwise, we initialize $f[i][j] = 1$, and then enumerate the four directions of $(i, j)$. If the grid $(x, y)$ in a certain direction satisfies $0 \leq x \lt m$, $0 \leq y \lt n$, and $\textit{grid}[i][j] \lt \textit{grid}[x][y]$, we can start from the grid $(i, j)$ to the grid $(x, y)$, and the number on the path is strictly increasing, so $f[i][j] += \textit{dfs}(x, y)$.

Finally, we return $f[i][j]$.

The answer is $\sum_{i=0}^{m-1} \sum_{j=0}^{n-1} \textit{dfs}(i, j)$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the grid graph, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["初始化记忆化数组 f 与总和 ans = 0"]
    A --> B["遍历每个起点 (i, j) 调用 dfs(i, j)"]
    B --> C{"f[i][j] 已计算?"}
    C -->|"是"| D["直接复用 f[i][j]"]
    C -->|"否"| E["以 1 为初值, 向四邻严格更大格子累加 dfs(x,y) 取模"]
    E --> F["存入 f[i][j] 并累加到 ans"]
    D --> F
    F -->|"仍有格子"| B
    F -->|"全部累加完毕"| Z(["返回总递增路径数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2328 Number of Increasing Paths in a Grid.js](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function countPaths(grid) {
    const mod = 1e9 + 7;
    const m = grid.length;
    const n = grid[0].length;
    const f = new Array(m).fill(0).map(()=>new Array(n).fill(0));
    const dfs = (i, j)=>{
        if (f[i][j]) {
            return f[i][j];
        }
        let ans = 1;
        const dirs = [
            -1,
            0,
            1,
            0,
            -1
        ];
        for(let k = 0; k < 4; ++k){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && grid[i][j] < grid[x][y]) {
                ans = (ans + dfs(x, y)) % mod;
            }
        }
        return f[i][j] = ans;
    };
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            ans = (ans + dfs(i, j)) % mod;
        }
    }
    return ans;
}
```

### Go

> 源码：[2328 Number of Increasing Paths in a Grid.go](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/description/

func countPaths(grid [][]int) (ans int) {
	const mod = 1e9 + 7
	m, n := len(grid), len(grid[0])
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if f[i][j] != 0 {
			return f[i][j]
		}
		f[i][j] = 1
		dirs := [5]int{-1, 0, 1, 0, -1}
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[i][j] < grid[x][y] {
				f[i][j] = (f[i][j] + dfs(x, y)) % mod
			}
		}
		return f[i][j]
	}
	for i, row := range grid {
		for j := range row {
			ans = (ans + dfs(i, j)) % mod
		}
	}
	return
}
```

### Rust

> 源码：[2328 Number of Increasing Paths in a Grid.rs](./2328%20Number%20of%20Increasing%20Paths%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/description/

use std::cmp::Ordering;
use std::collections::VecDeque;

impl Solution {
    fn assign_add(target: &mut u32, value: u32) {
        *target += value;
        *target = target.checked_sub(1_000_000_007).unwrap_or(*target);
    }

    pub fn count_paths(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut states = vec![0_u8; columns * rows].into_boxed_slice();
        let mut queue = VecDeque::new();

        grid.iter()
            .zip(states.chunks_exact_mut(columns))
            .enumerate()
            .for_each(|(y, (row, states))| {
                row.iter()
                    .zip(states)
                    .enumerate()
                    .for_each(|(x, (&value, target_state))| {
                        let mut state = 0;

                        for (neighbor, neighbor_y, neighbor_x) in [
                            (1 << 0, y.wrapping_sub(1), x),
                            (1 << 1, y, x.wrapping_sub(1)),
                            (1 << 2, y, x + 1),
                            (1 << 3, y + 1, x),
                        ] {
                            if let Some(&neighbor_value) = grid.get(neighbor_y).and_then(|row| row.get(neighbor_x)) {
                                match neighbor_value.cmp(&value) {
                                    Ordering::Less => state |= neighbor,
                                    Ordering::Equal => {}
                                    Ordering::Greater => state += 1 << 4,
                                }
                            }
                        }

                        *target_state = state;

                        if state < 0b_10000 {
                            queue.push_back(columns as u32 * y as u32 + x as u32);
                        }
                    });
            });

        drop(grid);

        let mut cache = vec![1_u32; columns * rows].into_boxed_slice();

        while let Some(node) = queue.pop_front() {
            let node = node as usize;
            let state = states[node];
            let count = cache[node];

            for (mask, offset) in [
                (1 << 0, columns.wrapping_neg()),
                (1 << 1, usize::MAX),
                (1 << 2, 1),
                (1 << 3, columns),
            ] {
                if state & mask != 0 {
                    let neighbor = node.wrapping_add(offset);
                    let neighbor_state = &mut states[neighbor];
                    let neighbor_count = &mut cache[neighbor];

                    *neighbor_state -= 1 << 4;

                    if *neighbor_state < 0b_10000 {
                        queue.push_back(neighbor as _);
                    }

                    Self::assign_add(neighbor_count, count);
                }
            }
        }

        let mut result = 0;

        for &count in &*cache {
            Self::assign_add(&mut result, count);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2328](https://leetcode.cn/problems/number-of-increasing-paths-in-a-grid/description/) · [LeetCode #2328](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/description/)。
