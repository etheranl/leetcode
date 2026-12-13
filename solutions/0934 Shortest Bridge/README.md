# [934. 最短的桥 (Shortest Bridge)](https://leetcode.cn/problems/shortest-bridge/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-bridge/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-bridge/description/) | 源码：[JavaScript](./934%20Shortest%20Bridge.js) · [Go](./934%20Shortest%20Bridge.go) · [Rust](./934%20Shortest%20Bridge.rs)

## 题目描述

<p>给你一个大小为 <code>n x n</code> 的二元矩阵 <code>grid</code> ，其中 <code>1</code> 表示陆地，<code>0</code> 表示水域。</p>

<p><strong>岛</strong> 是由四面相连的 <code>1</code> 形成的一个最大组，即不会与非组内的任何其他 <code>1</code> 相连。<code>grid</code> 中 <strong>恰好存在两座岛</strong> 。</p>

<div class="original__bRMd">
<div>
<p>你可以将任意数量的 <code>0</code> 变为 <code>1</code> ，以使两座岛连接起来，变成 <strong>一座岛</strong> 。</p>

<p>返回必须翻转的 <code>0</code> 的最小数目。</p>
</div>
</div>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0,1],[1,0]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0,1,0],[0,0,0],[0,0,1]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,0,1],[1,1,1,1,1]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>grid</code> 中恰有两个岛</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + BFS

> **思考**
>
> 恰有两座岛，最少翻转次数等于两岛之间的最短距离。先 DFS 把其中一座岛全部入队并标成已访，再从这圈陆地向外 BFS 扩张水域；第一次碰到另一座岛时的层数即为答案。

题目求解的是最小翻转次数，使得两个岛屿相连，实际上等价于求解两个岛屿之间的最短距离。

因此，我们可以先通过 DFS 将其中一个岛屿的所有点找出来，放到一个队列 $q$ 中。然后通过 BFS 一层层向外扩展，直至碰到另一个岛屿，此时将当前扩展的层数作为答案返回即可。

在 DFS 和 BFS 搜索的过程中，我们直接将已经访问过的点标记为 $2$，这样就不会重复访问。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为矩阵的行数或列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are exactly two islands; the fewest flips equal the shortest distance between them. DFS dumps one island into a queue and marks it visited, then BFS expands over water. The first time the other island is reached, the layer count is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二值矩阵 grid"]) --> A["遍历网格找到首个陆地格"]
    A --> B["DFS 标记第一座岛全部格子为 2 并入队"]
    B --> C["BFS 按层向外扩展四邻域"]
    C --> D{"扩展到值为 1 的另一座岛?"}
    D -->|"是"| Z(["返回当前扩展层数 ans"])
    D -->|"否"| E["将未访问水域 0 标为 2 并入队, 层数加 1"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[934 Shortest Bridge.js](./934%20Shortest%20Bridge.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-bridge/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestBridge = function(grid) {
  const n = grid.length;
  const queue = [];
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  outer: for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        findFirstIsland(i, j);
        break outer;
      }
    }
  }

  let distance = 0;
  while (queue.length) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const [row, col] = queue.shift();
      for (const [dx, dy] of directions) {
        const newRow = row + dx;
        const newCol = col + dy;
        if (newRow < 0 || newRow >= n || newCol < 0 || newCol >= n
            || grid[newRow][newCol] === 2) continue;
        if (grid[newRow][newCol] === 1) return distance;
        grid[newRow][newCol] = 2;
        queue.push([newRow, newCol]);
      }
    }
    distance++;
  }

  return distance;

  function findFirstIsland(row, col) {
    if (row < 0 || row >= n || col < 0 || col >= n || grid[row][col] !== 1) return;
    grid[row][col] = 2;
    queue.push([row, col]);
    for (const [dx, dy] of directions) {
      findFirstIsland(row + dx, col + dy);
    }
  }
};
```

### Go

> 源码：[934 Shortest Bridge.go](./934%20Shortest%20Bridge.go)

```go
// @desc see:https://leetcode.com/problems/shortest-bridge/description/

func shortestBridge(grid [][]int) (ans int) {
	n := len(grid)
	dirs := []int{-1, 0, 1, 0, -1}
	type pair struct{ i, j int }
	q := []pair{}
	var dfs func(int, int)
	dfs = func(i, j int) {
		grid[i][j] = 2
		q = append(q, pair{i, j})
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n && grid[x][y] == 1 {
				dfs(x, y)
			}
		}
	}
	for i, x := 0, 1; i < n && x == 1; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				dfs(i, j)
				x = 0
				break
			}
		}
	}
	for {
		for i := len(q); i > 0; i-- {
			p := q[0]
			q = q[1:]
			for k := 0; k < 4; k++ {
				x, y := p.i+dirs[k], p.j+dirs[k+1]
				if x >= 0 && x < n && y >= 0 && y < n {
					if grid[x][y] == 1 {
						return
					}
					if grid[x][y] == 0 {
						grid[x][y] = 2
						q = append(q, pair{x, y})
					}
				}
			}
		}
		ans++
	}
}
```

### Rust

> 源码：[934 Shortest Bridge.rs](./934%20Shortest%20Bridge.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-bridge/description/

use std::collections::VecDeque;

impl Solution {
    fn mark_first_island(grid: &mut [Vec<i32>]) -> VecDeque<(usize, usize)> {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut result = VecDeque::new();

        'outer: for y in 0..rows {
            for x in 0..columns {
                if let state @ 1 = &mut grid[y][x] {
                    *state = 2;

                    let mut position = (y, x);
                    let mut queue = VecDeque::new();

                    loop {
                        let (y, x) = position;

                        for &(next_y, next_x) in
                            &[(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)]
                        {
                            match grid.get_mut(next_y).and_then(|row| row.get_mut(next_x)) {
                                Some(state @ 0) => {
                                    *state = 3;

                                    result.push_back((next_y, next_x));
                                }
                                Some(state @ 1) => {
                                    *state = 2;

                                    queue.push_back((next_y, next_x));
                                }
                                _ => {}
                            }
                        }

                        if let Some(next_position) = queue.pop_front() {
                            position = next_position;
                        } else {
                            break 'outer;
                        }
                    }
                }
            }
        }

        result
    }

    pub fn shortest_bridge(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let mut queue = Self::mark_first_island(&mut grid);

        loop {
            let (y, x) = queue.pop_front().unwrap();
            let current_state = grid[y][x];

            for (next_y, next_x) in [(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)] {
                match grid.get_mut(next_y).and_then(|row| row.get_mut(next_x)) {
                    Some(state @ 0) => {
                        *state = current_state + 1;

                        queue.push_back((next_y, next_x));
                    }
                    Some(1) => return current_state - 2,
                    _ => {}
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #934](https://leetcode.cn/problems/shortest-bridge/description/) · [LeetCode #934](https://leetcode.com/problems/shortest-bridge/description/)。
