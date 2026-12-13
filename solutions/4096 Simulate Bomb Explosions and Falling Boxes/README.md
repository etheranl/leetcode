# [4096. 模拟炸弹爆炸和掉落箱子 (Simulate Bomb Explosions and Falling Boxes) 🔒](https://leetcode.cn/problems/simulate-bomb-explosions-and-falling-boxes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/simulate-bomb-explosions-and-falling-boxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/) | 源码：[JavaScript](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.js) · [Go](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.go) · [Rust](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.rs)

## 题目描述

<p>给定一个大小为 <code>m x n</code> 的二维字符数组 <code>grid</code>，其中每个单元格包含以下符号之一：</p>

<ul>
	<li><code>'#'</code>：一个箱子。</li>
	<li><code>'-'</code>：一个空单元格。</li>
	<li><code>'*'</code>：一颗炸弹。</li>
</ul>

<p>每一秒，以下事件会<strong>按顺序</strong>发生：</p>

<ul>
	<li><strong>爆炸：</strong>如果一颗炸弹与至少一个箱子&nbsp;<strong>上下左右相邻</strong>（即共用一条边），则该炸弹会爆炸。爆炸的炸弹会摧毁其&nbsp;<strong>周围 8 个相邻单元格&nbsp;</strong>中的所有箱子，包括对角线方向相邻的箱子，并将这些单元格变为空单元格。所有爆炸&nbsp;<strong>同时发生</strong>，并且均基于该秒开始时的网格状态。空单元格和炸弹保持不变。</li>
	<li><strong>重力：</strong>爆炸结束后，所有&nbsp;<strong>非静止&nbsp;</strong>的箱子会&nbsp;<strong>同时&nbsp;</strong>向下移动恰好一行。如果一个箱子位于&nbsp;<strong>最下一行</strong>、紧挨着一颗炸弹的正上方，或者紧挨着另一个&nbsp;<strong>静止&nbsp;</strong>箱子的正上方，则该箱子是&nbsp;<strong>静止&nbsp;</strong>的。</li>
</ul>

<p>炸弹永远不会移动或消失，同一颗炸弹可以多次爆炸。位于非静止箱子上方的箱子可以与其一起下落。</p>

<p>返回经过 10<sup>100</sup> 秒后的最终 <code>grid</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["#","#","#"],["-","-","*"],["-","-","-"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[["-","-","-"],["-","-","*"],["#","-","-"]]</span></p>

<p><strong>解释：</strong></p>

<p>用 <code>(r, c)</code> 表示从上往下第 <code>r</code> 行、从左往右第 <code>c</code> 列的单元格。例如，<code>(0, 0)</code> 表示左上角的单元格。</p>

<p>第 1 秒：</p>

<ul>
	<li>由于位于 <code>(1, 2)</code> 的炸弹与位于 <code>(0, 2)</code> 的箱子上下左右相邻，因此位于 <code>(0, 1)</code> 和 <code>(0, 2)</code> 的箱子被摧毁，变为空单元格。</li>
	<li>位于 <code>(0, 0)</code> 的箱子下落至 <code>(1, 0)</code>。</li>
</ul>

<p>第 2 秒：</p>

<ul>
	<li>位于 <code>(1, 2)</code> 的炸弹没有与任何箱子上下左右相邻，因此没有发生爆炸。</li>
	<li>位于 <code>(1, 0)</code> 的箱子下落至 <code>(2, 0)</code>。</li>
</ul>

<p>此后不再发生任何变化。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["-","*"],["#","-"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[["-","*"],["#","-"]]</span></p>

<p><strong>解释：</strong></p>
由于炸弹没有与任何箱子上下左右相邻，因此不会发生任何变化。</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["-","*","#"],["#","-","-"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[["-","*","-"],["-","-","-"]]</span></p>

<p><strong>解释：</strong></p>

<p>第 1 秒：</p>

<ul>
	<li>位于 <code>(0, 1)</code> 的炸弹与位于 <code>(0, 2)</code> 的箱子上下左右相邻。因此，位于 <code>(0, 2)</code> 和 <code>(1, 0)</code> 的箱子被摧毁，变为空单元格。</li>
</ul>

<p>此后不再发生任何变化。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["#","*","-","#"],["-","-","*","-"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[["-","*","-","-"],["-","-","*","-"]]</span></p>

<p><strong>解释：</strong></p>

<p>第 1 秒：</p>

<ul>
	<li>由于位于 <code>(0, 1)</code> 的炸弹与位于 <code>(0, 0)</code> 的箱子上下左右相邻，因此位于 <code>(0, 0)</code> 的箱子被摧毁，变为空单元格。另一颗位于 <code>(1, 2)</code> 的炸弹没有与任何箱子上下左右相邻。</li>
	<li>位于 <code>(0, 3)</code> 的箱子下落至 <code>(1, 3)</code>。</li>
</ul>

<p>第 2 秒：</p>

<ul>
	<li>由于位于 <code>(1, 2)</code> 的炸弹与位于 <code>(1, 3)</code> 的箱子上下左右相邻，因此位于 <code>(1, 3)</code> 的箱子被摧毁，变为空单元格。另一颗位于 <code>(0, 1)</code> 的炸弹没有与任何箱子上下左右相邻。</li>
</ul>

<p>此后不再发生任何变化。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 100</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 为 <code>'#'</code>、<code>'-'</code> 或 <code>'*'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $10^{100}$ 秒的本质是让网格演化到不再发生任何爆炸和箱子下落的稳态。由于炸弹永远不会移动或消失，我们可以预先收集所有炸弹坐标，按秒循环模拟「爆炸」和「重力」两个阶段，直到某一秒没有任何变化为止。
>
> 实现时有两个细节：第一，同一秒内的所有爆炸基于该秒开始时的网格状态**同时**触发，因此必须先扫描全部炸弹记下触发列表，再统一清除它们 $8$ 邻域内的箱子；第二，重力阶段要求所有非静止箱子同时下落一行，只要对每一列**自底向上**扫描相邻两行，就能在原地一次遍历精确实现整段非静止箱子同步下移一行。

预先遍历网格，将所有炸弹 `'*'` 的坐标存入数组 $\textit{bombs}$。随后进入循环，每轮模拟一秒，用布尔变量 $\textit{changed}$ 标记本秒是否发生了变化：

1. **爆炸阶段**：
   - 遍历 $\textit{bombs}$ 中每颗炸弹，检查其上下左右 $4$ 个方向是否有箱子 `'#'`；若有，则将该炸弹下标加入 $\textit{exploded}$。
   - 遍历 $\textit{exploded}$ 中所有引爆的炸弹，将其周围 $8$ 个相邻单元格内的 `'#'` 全部置为 `'-'`，并将 $\textit{changed}$ 置为 `true`。
2. **重力阶段**：
   - 枚举每一列 $c$，从 $r = m - 2$ 向上遍历到 $0$：若 $\textit{grid}[r][c]$ 为 `'#'` 且其正下方 $\textit{grid}[r + 1][c]$ 为 `'-'`，则将两者交换并置 $\textit{changed} = \text{true}$。
   - 因为是自底向上扫描：静止箱子下方不是 `'-'`，不会移动，其上方箱子也被阻挡保持静止；而一段位于空单元格上方的连续非静止箱子会从最底端开始依次下移一格，整体恰好下落一行，不会在一秒内连落多行。
3. 若本轮结束后 $\textit{changed}$ 仍为 `false`，说明网格已达稳态，跳出循环并返回 $\textit{grid}$。

由于静止箱子下方不存在空单元格，初始非静止箱子至多经过 $m - 1$ 秒落定；之后每摧毁一个箱子至多新增 $1$ 个空位，而网格中箱子总数不超过 $mn$，因此总模拟轮数 $T = O(mn)$。

时间复杂度 $O(T \cdot mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数，$T$ 是达到稳态所需的模拟秒数（最坏情况下 $T = O(mn)$，总时间复杂度最坏为 $O(m^2 n^2)$）。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Waiting $10^{100}$ seconds simply means letting the grid evolve to a steady state where no more explosions or falling boxes occur. Since bombs never move or disappear, we can pre-collect all bomb coordinates and simulate the "explosion" and "gravity" phases second by second until a second produces no changes.
>
> Two implementation details matter: first, all explosions within the same second trigger **simultaneously** based on the grid state at the start of that second, so we must scan all bombs to record the triggered list before clearing boxes in their $8$-neighborhoods; second, the gravity phase requires all unsupported boxes to drop by one row simultaneously, which can be done accurately in a single in-place pass per column by scanning adjacent pairs of rows **from bottom to top**.

Scan the grid beforehand and store the coordinates of all bombs `'*'` in an array $\textit{bombs}$. Then enter a loop where each iteration simulates one second, using a boolean flag $\textit{changed}$ to track whether anything changed in that second:

1. **Explosion phase**:
   - Iterate over every bomb in $\textit{bombs}$ and check its $4$ cardinal neighbors for a box `'#'`; if found, add that bomb's index to $\textit{exploded}$.
   - Iterate over all triggered bombs in $\textit{exploded}$, set every `'#'` in their $8$ surrounding cells to `'-'`, and set $\textit{changed}$ to `true`.
2. **Gravity phase**:
   - For each column $c$, iterate $r$ upward from $m - 2$ to $0$: if $\textit{grid}[r][c]$ is `'#'` and the cell directly below it $\textit{grid}[r + 1][c]$ is `'-'`, swap them and set $\textit{changed} = \text{true}$.
   - Because we scan from bottom to top, stationary boxes have no `'-'` below them and do not move (blocking boxes above them as well), while a contiguous vertical segment of unsupported boxes above an empty cell shifts down from the bottom up by one cell each, causing the entire segment to fall by exactly one row rather than multiple rows in a single second.
3. If $\textit{changed}$ remains `false` at the end of the round, the grid has reached a steady state; break out of the loop and return $\textit{grid}$.

Because no empty cell exists beneath a stationary box, initially unsupported boxes settle within at most $m - 1$ seconds; thereafter each destroyed box introduces at most $1$ new empty slot, and there are at most $mn$ boxes in total, so the total number of simulated rounds is $T = O(mn)$.

The time complexity is $O(T \cdot mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, and $T$ is the number of seconds needed to reach the steady state (in the worst case $T = O(mn)$, giving a worst-case time complexity of $O(m^2 n^2)$).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["预先扫描并收集所有固定炸弹坐标 bombs"]
    A --> B["进入每秒演化循环并标记本秒无变化 flag = false"]
    B --> C["爆炸阶段收集本秒触发的炸弹并统一清除 8 邻域箱子"]
    C --> D["重力阶段对每列自底向上扫描使非静止箱子同步下落一行"]
    D --> E{"本秒发生过爆炸或下落?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回稳态网格 grid"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4096 Simulate Bomb Explosions and Falling Boxes.js](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/
 */

var finalGrid = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const nbrs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const bombs = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === '*') bombs.push([r, c]);
    }
  }

  while (true) {
    let changed = false;
    const exploded = [];
    for (let i = 0; i < bombs.length; i++) {
      const r = bombs[i][0], c = bombs[i][1];
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0], nc = c + dirs[d][1];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === '#') {
          exploded.push(i);
          break;
        }
      }
    }
    for (let i = 0; i < exploded.length; i++) {
      const r = bombs[exploded[i]][0], c = bombs[exploded[i]][1];
      for (let d = 0; d < 8; d++) {
        const nr = r + nbrs[d][0], nc = c + nbrs[d][1];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === '#') {
          grid[nr][nc] = '-';
          changed = true;
        }
      }
    }
    for (let c = 0; c < n; c++) {
      for (let r = m - 2; r >= 0; r--) {
        if (grid[r][c] === '#' && grid[r + 1][c] === '-') {
          grid[r][c] = '-';
          grid[r + 1][c] = '#';
          changed = true;
        }
      }
    }
    if (!changed) break;
  }
  return grid;
};
```

### Go

> 源码：[4096 Simulate Bomb Explosions and Falling Boxes.go](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.go)

```go
// @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/

func finalGrid(grid [][]byte) [][]byte {
	m, n := len(grid), len(grid[0])
	dirs := [4][2]int{{1, 0}, {0, 1}, {-1, 0}, {0, -1}}
	nbrs := [8][2]int{{-1, -1}, {-1, 0}, {-1, 1}, {0, -1}, {0, 1}, {1, -1}, {1, 0}, {1, 1}}
	var bombs [][2]int
	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if grid[r][c] == '*' {
				bombs = append(bombs, [2]int{r, c})
			}
		}
	}

	for {
		changed := false
		var exploded []int
		for i, b := range bombs {
			r, c := b[0], b[1]
			for _, d := range dirs {
				nr, nc := r+d[0], c+d[1]
				if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '#' {
					exploded = append(exploded, i)
					break
				}
			}
		}
		for _, idx := range exploded {
			r, c := bombs[idx][0], bombs[idx][1]
			for _, d := range nbrs {
				nr, nc := r+d[0], c+d[1]
				if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '#' {
					grid[nr][nc] = '-'
					changed = true
				}
			}
		}
		for c := 0; c < n; c++ {
			for r := m - 2; r >= 0; r-- {
				if grid[r][c] == '#' && grid[r+1][c] == '-' {
					grid[r][c] = '-'
					grid[r+1][c] = '#'
					changed = true
				}
			}
		}
		if !changed {
			break
		}
	}
	return grid
}
```

### Rust

> 源码：[4096 Simulate Bomb Explosions and Falling Boxes.rs](./4096%20Simulate%20Bomb%20Explosions%20and%20Falling%20Boxes.rs)

```rust
// @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/

impl Solution {
    pub fn final_grid(mut grid: Vec<Vec<char>>) -> Vec<Vec<char>> {
        let m = grid.len();
        let n = grid[0].len();
        const DIRS: [(isize, isize); 4] = [(1, 0), (0, 1), (-1, 0), (0, -1)];
        const NBRS: [(isize, isize); 8] = [
            (-1, -1), (-1, 0), (-1, 1),
            (0, -1),           (0, 1),
            (1, -1),  (1, 0),  (1, 1),
        ];

        let mut bombs = Vec::new();
        for (r, row) in grid.iter().enumerate() {
            for (c, &ch) in row.iter().enumerate() {
                if ch == '*' {
                    bombs.push((r, c));
                }
            }
        }

        loop {
            let mut changed = false;
            let mut exploded = Vec::new();
            for &(r, c) in &bombs {
                for &(dr, dc) in &DIRS {
                    let nr = r as isize + dr;
                    let nc = c as isize + dc;
                    if nr >= 0
                        && nr < m as isize
                        && nc >= 0
                        && nc < n as isize
                        && grid[nr as usize][nc as usize] == '#'
                    {
                        exploded.push((r, c));
                        break;
                    }
                }
            }

            for (r, c) in exploded {
                for &(dr, dc) in &NBRS {
                    let nr = r as isize + dr;
                    let nc = c as isize + dc;
                    if nr >= 0
                        && nr < m as isize
                        && nc >= 0
                        && nc < n as isize
                        && grid[nr as usize][nc as usize] == '#'
                    {
                        grid[nr as usize][nc as usize] = '-';
                        changed = true;
                    }
                }
            }

            for c in 0..n {
                for r in (0..m.saturating_sub(1)).rev() {
                    if grid[r][c] == '#' && grid[r + 1][c] == '-' {
                        grid[r][c] = '-';
                        grid[r + 1][c] = '#';
                        changed = true;
                    }
                }
            }

            if !changed {
                break;
            }
        }

        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4096](https://leetcode.cn/problems/simulate-bomb-explosions-and-falling-boxes/description/) · [LeetCode #4096](https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/)。
