# [803. 打砖块 (Bricks Falling When Hit)](https://leetcode.cn/problems/bricks-falling-when-hit/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/bricks-falling-when-hit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bricks-falling-when-hit/description/) | 源码：[JavaScript](./803%20Bricks%20Falling%20When%20Hit.js) · [Go](./803%20Bricks%20Falling%20When%20Hit.go) · [Rust](./803%20Bricks%20Falling%20When%20Hit.rs)

## 题目描述

<p>有一个 <code>m x n</code> 的二元网格<meta charset="UTF-8" />&nbsp;<code>grid</code>&nbsp;，其中 <code>1</code> 表示砖块，<code>0</code> 表示空白。砖块 <strong>稳定</strong>（不会掉落）的前提是：</p>

<ul>
	<li>一块砖直接连接到网格的顶部，或者</li>
	<li>至少有一块相邻（4&nbsp;个方向之一）砖块<strong> 稳定 </strong>不会掉落时</li>
</ul>

<p>给你一个数组 <code>hits</code> ，这是需要依次消除砖块的位置。每当消除&nbsp;<code>hits[i] = (rowi, coli)</code> 位置上的砖块时，对应位置的砖块（若存在）会消失，然后其他的砖块可能因为这一消除操作而 <strong>掉落</strong> 。一旦砖块掉落，它会 <strong>立即</strong> 从网格&nbsp;<code>grid</code>&nbsp;中消失（即，它不会落在其他稳定的砖块上）。</p>

<p>返回一个数组 <code>result</code> ，其中 <code>result[i]</code> 表示第 <code>i</code> 次消除操作对应掉落的砖块数目。</p>

<p><strong>注意</strong>，消除可能指向是没有砖块的空白位置，如果发生这种情况，则没有砖块掉落。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0,0,0],[1,1,1,0]], hits = [[1,0]]
<strong>输出：</strong>[2]
<strong>解释：</strong>网格开始为：
[[1,0,0,0]，
 [<strong>1</strong>,1,1,0]]
消除 (1,0) 处加粗的砖块，得到网格：
[[1,0,0,0]
 [0,<strong>1</strong>,<strong>1</strong>,0]]
两个加粗的砖不再稳定，因为它们不再与顶部相连，也不再与另一个稳定的砖相邻，因此它们将掉落。得到网格：
[[1,0,0,0],
 [0,0,0,0]]
因此，结果为 [2] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0,0,0],[1,1,0,0]], hits = [[1,1],[1,0]]
<strong>输出：</strong>[0,0]
<strong>解释：</strong>网格开始为：
[[1,0,0,0],
 [1,<strong>1</strong>,0,0]]
消除 (1,1) 处加粗的砖块，得到网格：
[[1,0,0,0],
 [1,0,0,0]]
剩下的砖都很稳定，所以不会掉落。网格保持不变：
[[1,0,0,0], 
 [<strong>1</strong>,0,0,0]]
接下来消除 (1,0) 处加粗的砖块，得到网格：
[[1,0,0,0],
 [0,0,0,0]]
剩下的砖块仍然是稳定的，所以不会有砖块掉落。
因此，结果为 [0,0] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>1 &lt;= hits.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>hits[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i&nbsp;</sub>&lt;= m - 1</code></li>
	<li><code>0 &lt;=&nbsp;y<sub>i</sub> &lt;= n - 1</code></li>
	<li>所有 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 互不相同</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次打击后正向洪水填充统计掉落， $\textit{hits}$ 达 $4\cdot 10^4$、 $m,n\le 200$，重复搜索过慢。掉落的本质是「与顶行的连通被切断」。
>
> 为此先打掉全部打击位置，用并查集把剩余砖块连到一个虚拟屋顶，再按相反顺序补回砖块。补回后屋顶连通块的增量减一，即该次打击实际掉落的砖数；原先就是空格的打击贡献为零。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Flood-filling after every hit is too slow for $4\cdot 10^4$ hits on a $200\times 200$ grid. A brick falls exactly when it loses connectivity to the top row.
>
> Erase every hit first, union remaining bricks to a virtual roof, then restore hits in reverse. The increase in the roof component minus one is the number of bricks that would have fallen; a hit on an empty cell contributes zero.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与打击列表 hits"]) --> A["复制网格并先敲掉所有 hits 位置砖块"]
    A --> B["建并查集，将剩余砖块连向虚拟屋顶结点"]
    B --> C["从后往前逆序遍历每个打击位置 (x, y)"]
    C --> D{"原始网格该处存在砖块?"}
    D -->|"否"| E["该次打击掉落数为 0"]
    D -->|"是"| F["放回砖块并与四周砖块或屋顶连通"]
    F --> G["掉落数 = max(0, 合并后屋顶数 - 原屋顶数 - 1)"]
    E --> C
    G --> C
    C --> Z(["返回各次打击的掉落砖块数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[803 Bricks Falling When Hit.js](./803%20Bricks%20Falling%20When%20Hit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bricks-falling-when-hit/description/
 */

/**
 * @param {number[][]} grid
 * @param {number[][]} hits
 * @return {number[]}
 */
var hitBricks = function(grid, hits) {
  const rows = grid.length;
  const cols = grid[0].length;
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const fallenBricks = new Array(hits.length).fill(0);

  hits.forEach(([x, y]) => {
    if (grid[x][y] === 1) grid[x][y] = 2;
  });

  for (let col = 0; col < cols; col++) markStableBricks(0, col, grid);

  for (let i = hits.length - 1; i >= 0; i--) {
    const [x, y] = hits[i];
    if (grid[x][y] !== 2) continue;

    grid[x][y] = 1;
    if (hasStableNeighbor(x, y, grid)) {
      fallenBricks[i] = markStableBricks(x, y, grid) - 1;
    }
  }

  return fallenBricks;

  function markStableBricks(x, y, grid) {
    if (x < 0 || x >= rows || y < 0 || y >= cols || grid[x][y] !== 1) return 0;

    grid[x][y] = 3;
    return 1 + directions.reduce((count, [dx, dy]) => {
      return count + markStableBricks(x + dx, y + dy, grid);
    }, 0);
  }

  function hasStableNeighbor(x, y, grid) {
    if (x === 0) return true;

    return directions.some(([dx, dy]) => {
      const newX = x + dx;
      const newY = y + dy;
      return newX >= 0 && newX < rows && newY >= 0 && newY < cols && grid[newX][newY] === 3;
    });
  }
};
```

### Go

> 源码：[803 Bricks Falling When Hit.go](./803%20Bricks%20Falling%20When%20Hit.go)

```go
// @desc see:https://leetcode.com/problems/bricks-falling-when-hit/description/

func hitBricks(grid [][]int, hits [][]int) []int {
	m, n := len(grid), len(grid[0])
	p := make([]int, m*n+1)
	size := make([]int, len(p))
	for i := range p {
		p[i] = i
		size[i] = 1
	}

	var find func(x int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	union := func(a, b int) {
		pa, pb := find(a), find(b)
		if pa != pb {
			size[pb] += size[pa]
			p[pa] = pb
		}
	}

	g := make([][]int, m)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = grid[i][j]
		}
	}
	for _, h := range hits {
		g[h[0]][h[1]] = 0
	}
	for j, v := range g[0] {
		if v == 1 {
			union(j, m*n)
		}
	}
	for i := 1; i < m; i++ {
		for j := 0; j < n; j++ {
			if g[i][j] == 0 {
				continue
			}
			if g[i-1][j] == 1 {
				union(i*n+j, (i-1)*n+j)
			}
			if j > 0 && g[i][j-1] == 1 {
				union(i*n+j, i*n+j-1)
			}
		}
	}
	ans := make([]int, len(hits))
	dirs := []int{-1, 0, 1, 0, -1}
	for k := len(hits) - 1; k >= 0; k-- {
		i, j := hits[k][0], hits[k][1]
		if grid[i][j] == 0 {
			continue
		}
		g[i][j] = 1
		prev := size[find(m*n)]
		if i == 0 {
			union(j, m*n)
		}
		for l := 0; l < 4; l++ {
			x, y := i+dirs[l], j+dirs[l+1]
			if x >= 0 && x < m && y >= 0 && y < n && g[x][y] == 1 {
				union(i*n+j, x*n+y)
			}
		}
		curr := size[find(m*n)]
		ans[k] = max(0, curr-prev-1)
	}
	return ans
}
```

### Rust

> 源码：[803 Bricks Falling When Hit.rs](./803%20Bricks%20Falling%20When%20Hit.rs)

```rust
// @desc see:https://leetcode.com/problems/bricks-falling-when-hit/description/

use std::cmp::Ordering;
use std::mem;

struct Node {
    parent: u32,
    rank: u32,
    size: u32,
}

struct UnionFind {
    data: Vec<Node>,
}

impl UnionFind {
    fn new(length: u32) -> Self {
        Self {
            data: (0..length)
                .map(|_| Node {
                    parent: u32::MAX,
                    rank: 0,
                    size: 1,
                })
                .collect(),
        }
    }

    fn find_root(&mut self, x: u32) -> u32 {
        let parent = self.data[x as usize].parent;

        if parent == u32::MAX {
            x
        } else {
            let result = self.find_root(parent);

            self.data[x as usize].parent = result;

            result
        }
    }

    fn get_two_mut<T>(values: &mut [T], x: usize, y: usize) -> Option<(&mut T, &mut T)> {
        match x.cmp(&y) {
            Ordering::Less => {
                let (right, rest) = values[..=y].split_last_mut().unwrap();

                Some((&mut rest[x], right))
            }
            Ordering::Equal => None,
            Ordering::Greater => {
                let (right, rest) = values[..=x].split_last_mut().unwrap();

                Some((right, &mut rest[y]))
            }
        }
    }

    fn union(&mut self, left: u32, right: u32) {
        let left_root = self.find_root(left);
        let right_root = self.find_root(right);

        if let Some((left_root_node, right_root_node)) =
            Self::get_two_mut(&mut self.data, left_root as usize, right_root as usize)
        {
            if left_root_node.rank < right_root_node.rank {
                left_root_node.parent = right_root;
                right_root_node.size += left_root_node.size;
            } else {
                right_root_node.parent = left_root;
                left_root_node.size += right_root_node.size;

                if left_root_node.rank == right_root_node.rank {
                    left_root_node.rank += 1;
                }
            }
        }
    }

    fn get_root_size(&mut self) -> u32 {
        let root = self.find_root(0);

        self.data[root as usize].size
    }
}

impl Solution {
    pub fn hit_bricks(grid: Vec<Vec<i32>>, hits: Vec<Vec<i32>>) -> Vec<i32> {
        let mut grid = grid;
        let mut hits = hits;
        let rows = grid.len() as u32;
        let columns = grid.first().map_or(0, Vec::len) as u32;

        // Remove all bricks.

        for hit in &mut hits {
            let [y, x] = hit.as_slice().try_into().unwrap();

            if mem::replace(&mut grid[y as usize][x as usize], 0) == 0 {
                hit.clear();
            }
        }

        // Count groups.

        let mut union_find = UnionFind::new(1 + (columns * rows));
        let mut node = 1;

        // Union first row onto top.

        let (first_row, rest_rows) = grid.split_first().unwrap();

        for &value in first_row {
            if value != 0 {
                union_find.union(node, 0);
            }

            node += 1;
        }

        // Union rest rows

        for (prev_row, row) in grid.iter().zip(rest_rows) {
            let mut iter = prev_row.iter().copied().zip(row.iter().copied());

            let (top, value) = iter.next().unwrap();

            if value != 0 && top != 0 {
                union_find.union(node, node - columns);
            }

            node += 1;

            let mut prev = value;

            for (top, value) in iter {
                if value != 0 {
                    if prev != 0 {
                        union_find.union(node, node - 1);
                    }

                    if top != 0 {
                        union_find.union(node, node - columns);
                    }
                }

                prev = value;
                node += 1;
            }
        }

        // Union group back to original grid in reversed order.

        let mut result = vec![0; hits.len()];

        for (target, hit) in result.iter_mut().zip(&hits).rev() {
            let hit: Result<[_; 2], _> = hit.as_slice().try_into();

            if let Ok([y, x]) = hit {
                let (y, x) = (y as usize, x as usize);
                let node = columns * y as u32 + x as u32 + 1;
                let saved_stable = union_find.get_root_size();

                grid[y][x] = 1;

                if y == 0 {
                    union_find.union(node, 0);
                } else if grid[y - 1][x] != 0 {
                    union_find.union(node, node - columns);
                }

                if grid[y].get(x.wrapping_sub(1)).copied() == Some(1) {
                    union_find.union(node, node - 1);
                }

                if grid[y].get(x + 1).copied() == Some(1) {
                    union_find.union(node, node + 1);
                }

                if grid.get(y + 1).map(|row| row[x]) == Some(1) {
                    union_find.union(node, node + columns);
                }

                if let Some(value) = (union_find.get_root_size() - saved_stable).checked_sub(1) {
                    *target = value as _;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #803](https://leetcode.cn/problems/bricks-falling-when-hit/description/) · [LeetCode #803](https://leetcode.com/problems/bricks-falling-when-hit/description/)。
