# [1391. 检查网格中是否存在有效路径 (Check if There is a Valid Path in a Grid)](https://leetcode.cn/problems/check-if-there-is-a-valid-path-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-there-is-a-valid-path-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/description/) | 源码：[JavaScript](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.js) · [Go](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.go) · [Rust](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个 <em>m</em> x <em>n</em> 的网格 <code>grid</code>。网格里的每个单元都代表一条街道。<code>grid[i][j]</code> 的街道可以是：</p>

<ul>
	<li><strong>1</strong> 表示连接左单元格和右单元格的街道。</li>
	<li><strong>2</strong> 表示连接上单元格和下单元格的街道。</li>
	<li><strong>3</strong>&nbsp;表示连接左单元格和下单元格的街道。</li>
	<li><strong>4</strong> 表示连接右单元格和下单元格的街道。</li>
	<li><strong>5</strong> 表示连接左单元格和上单元格的街道。</li>
	<li><strong>6</strong> 表示连接右单元格和上单元格的街道。</li>
</ul>

<p><img alt="" src="./images/main.png" style="height: 708px; width: 450px;"></p>

<p>你最开始从左上角的单元格 <code>(0,0)</code> 开始出发，网格中的「有效路径」是指从左上方的单元格 <code>(0,0)</code> 开始、一直到右下方的 <code>(m-1,n-1)</code> 结束的路径。<strong>该路径必须只沿着街道走</strong>。</p>

<p><strong>注意：</strong>你 <strong>不能</strong> 变更街道。</p>

<p>如果网格中存在有效的路径，则返回 <code>true</code>，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="height: 311px; width: 455px;"></p>

<pre><strong>输入：</strong>grid = [[2,4,3],[6,5,2]]
<strong>输出：</strong>true
<strong>解释：</strong>如图所示，你可以从 (0, 0) 开始，访问网格中的所有单元格并到达 (m - 1, n - 1) 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.png" style="height: 293px; width: 455px;"></p>

<pre><strong>输入：</strong>grid = [[1,2,1],[1,2,1]]
<strong>输出：</strong>false
<strong>解释：</strong>如图所示，单元格 (0, 0) 上的街道没有与任何其他单元格上的街道相连，你只会停在 (0, 0) 处。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>grid = [[1,1,2]]
<strong>输出：</strong>false
<strong>解释：</strong>你会停在 (0, 1)，而且无法到达 (0, 2) 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>grid = [[1,1,1,1,1,1,3]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>grid = [[2],[2],[2],[2],[2],[2],[6]]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 6</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 六种街道只连通指定的一对方向，问左上能否走到右下。把格子看成节点，仅当两侧街道的开口互相衔接才连边。并查集按街道类型把合法邻居合并，最后判断起点与终点是否同一分量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each of six street types links a specific pair of sides; we ask whether the top-left cell reaches the bottom-right. Cells are nodes, joined only when both streets open toward each other. Union-find merges those legal neighbors; the start and end must share a component.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入街道类型网格 grid"]) --> A["初始化大小 m*n 的并查集"]
    A --> B["遍历每个格子及其街道允许的两个开口方向"]
    B --> C{"相邻格子存在且其开口能互相衔接?"}
    C -->|"是"| D["在并查集中合并当前格与相邻格"]
    C -->|"否"| E["不连通, 跳过该方向"]
    D --> F{"起点 (0,0) 与终点 (m-1,n-1) 在同一集合?"}
    F -->|"是"| G(["存在有效路径, 返回 true"])
    F -->|"否"| H(["无法到达, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1391 Check if There is a Valid Path in a Grid.js](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var hasValidPath = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const directions = {
    1: [[0, -1, [1, 4, 6]], [0, 1, [1, 3, 5]]],
    2: [[-1, 0, [2, 3, 4]], [1, 0, [2, 5, 6]]],
    3: [[0, -1, [1, 4, 6]], [1, 0, [2, 5, 6]]],
    4: [[0, 1, [1, 3, 5]], [1, 0, [2, 5, 6]]],
    5: [[0, -1, [1, 4, 6]], [-1, 0, [2, 3, 4]]],
    6: [[0, 1, [1, 3, 5]], [-1, 0, [2, 3, 4]]]
  };

  return explorePath(0, 0);

  function isValid(x, y) {
    return x >= 0 && x < rows && y >= 0 && y < cols;
  }

  function explorePath(x, y, visited = new Set()) {
    if (!isValid(x, y) || visited.has(`${x},${y}`)) return false;
    if (x === rows - 1 && y === cols - 1) return true;

    visited.add(`${x},${y}`);
    const street = grid[x][y];

    for (const [dx, dy, validStreets] of directions[street]) {
      const newX = x + dx;
      const newY = y + dy;
      if (isValid(newX, newY) && validStreets.includes(grid[newX][newY])) {
        if (explorePath(newX, newY, visited)) return true;
      }
    }

    return false;
  }
};
```

### Go

> 源码：[1391 Check if There is a Valid Path in a Grid.go](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/description/

func hasValidPath(grid [][]int) bool {
	m, n := len(grid), len(grid[0])
	p := make([]int, m*n)
	for i := range p {
		p[i] = i
	}
	var find func(x int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	left := func(i, j int) {
		if j > 0 && (grid[i][j-1] == 1 || grid[i][j-1] == 4 || grid[i][j-1] == 6) {
			p[find(i*n+j)] = find(i*n + j - 1)
		}
	}
	right := func(i, j int) {
		if j < n-1 && (grid[i][j+1] == 1 || grid[i][j+1] == 3 || grid[i][j+1] == 5) {
			p[find(i*n+j)] = find(i*n + j + 1)
		}
	}
	up := func(i, j int) {
		if i > 0 && (grid[i-1][j] == 2 || grid[i-1][j] == 3 || grid[i-1][j] == 4) {
			p[find(i*n+j)] = find((i-1)*n + j)
		}
	}
	down := func(i, j int) {
		if i < m-1 && (grid[i+1][j] == 2 || grid[i+1][j] == 5 || grid[i+1][j] == 6) {
			p[find(i*n+j)] = find((i+1)*n + j)
		}
	}
	for i, row := range grid {
		for j, e := range row {
			if e == 1 {
				left(i, j)
				right(i, j)
			} else if e == 2 {
				up(i, j)
				down(i, j)
			} else if e == 3 {
				left(i, j)
				down(i, j)
			} else if e == 4 {
				right(i, j)
				down(i, j)
			} else if e == 5 {
				left(i, j)
				up(i, j)
			} else {
				right(i, j)
				up(i, j)
			}
		}
	}
	return find(0) == find(m*n-1)
}
```

### Rust

> 源码：[1391 Check if There is a Valid Path in a Grid.rs](./1391%20Check%20if%20There%20is%20a%20Valid%20Path%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/description/

impl Solution {
    pub fn has_valid_path(grid: Vec<Vec<i32>>) -> bool {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let target = (rows - 1, columns - 1);

        for mut direction in [(0, 1), (0, usize::MAX), (1, 0), (usize::MAX, 0)] {
            let mut current = (0, 0);

            while let Some(shape) = grid.get(current.0).and_then(|row| row.get(current.1)) {
                match shape {
                    1 => {
                        if direction.0 != 0 {
                            break;
                        }
                    }
                    2 => {
                        if direction.1 != 0 {
                            break;
                        }
                    }
                    3 => {
                        direction = if matches!(direction, (0, 1) | (usize::MAX, 0)) {
                            (direction.1, direction.0)
                        } else {
                            break;
                        }
                    }
                    4 => {
                        direction = if direction == (0, usize::MAX) {
                            (1, 0)
                        } else if direction == (usize::MAX, 0) {
                            (0, 1)
                        } else {
                            break;
                        }
                    }
                    5 => {
                        direction = if direction == (0, 1) {
                            (usize::MAX, 0)
                        } else if direction == (1, 0) {
                            (0, usize::MAX)
                        } else {
                            break;
                        }
                    }
                    _ => {
                        direction = if matches!(direction, (0, usize::MAX) | (1, 0)) {
                            (direction.1, direction.0)
                        } else {
                            break;
                        }
                    }
                }

                if current == target {
                    return true;
                }

                current.0 = current.0.wrapping_add(direction.0);
                current.1 = current.1.wrapping_add(direction.1);

                if current == (0, 0) {
                    return false;
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1391](https://leetcode.cn/problems/check-if-there-is-a-valid-path-in-a-grid/description/) · [LeetCode #1391](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/description/)。
