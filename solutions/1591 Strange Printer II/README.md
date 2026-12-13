# [1591. 奇怪的打印机 II (Strange Printer II)](https://leetcode.cn/problems/strange-printer-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`有向无环图`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/strange-printer-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strange-printer-ii/description/) | 源码：[JavaScript](./1591%20Strange%20Printer%20II.js) · [Go](./1591%20Strange%20Printer%20II.go) · [Rust](./1591%20Strange%20Printer%20II.rs)

## 题目描述

<p>给你一个奇怪的打印机，它有如下两个特殊的打印规则：</p>

<ul>
	<li>每一次操作时，打印机会用同一种颜色打印一个矩形的形状，每次打印会覆盖矩形对应格子里原本的颜色。</li>
	<li>一旦矩形根据上面的规则使用了一种颜色，那么 <strong>相同的颜色不能再被使用&nbsp;</strong>。</li>
</ul>

<p>给你一个初始没有颜色的&nbsp;<code>m x n</code>&nbsp;的矩形&nbsp;<code>targetGrid</code>&nbsp;，其中&nbsp;<code>targetGrid[row][col]</code>&nbsp;是位置&nbsp;<code>(row, col)</code>&nbsp;的颜色。</p>

<p>如果你能按照上述规则打印出矩形<em>&nbsp;</em><code>targetGrid</code>&nbsp;，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_1_1929.png" style="height: 138px; width: 483px;"></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1,1],[1,2,2,1],[1,2,2,1],[1,1,1,1]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1929.png" style="height: 290px; width: 483px;"></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1,1],[1,1,3,3],[1,1,3,4],[5,5,1,4]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>targetGrid = [[1,2,1],[2,1,2],[1,2,1]]
<strong>输出：</strong>false
<strong>解释：</strong>没有办法得到 targetGrid ，因为每一轮操作使用的颜色互不相同。</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1],[3,1,3]]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == targetGrid.length</code></li>
	<li><code>n == targetGrid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 60</code></li>
	<li><code>1 &lt;= targetGrid[row][col] &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次用一种新颜色打印一个矩形，且该颜色不能再用。要判断给定网格是否可由这种过程得到。同一颜色必须落在其最小包围矩形内，且该矩形里后打印的颜色会覆盖它。
>
> 对每种颜色求出行、列范围；范围内若出现其它颜色 $c'$，则 $c'$ 必须晚于 $c$ 打印，于是连一条 $c\to c'$ 的约束边。约束图无环当且仅当存在合法打印顺序，可用拓扑排序判定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each print lays down a fresh color as a rectangle that cannot be reused. The same color must occupy its bounding box, and later colors overwrite cells inside that box.
>
> For every color take the min/max row and column. Any other color $c'$ inside that rectangle must have been printed later, so we add an edge $c\to c'$. The instance is printable iff this constraint graph is acyclic, which a topological sort decides.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色网格 targetGrid"]) --> A["扫描网格确定每种颜色的最小包围矩形边界"]
    A --> B["遍历颜色 c 的包围矩形，若含异色 c' 则连边 c → c'"]
    B --> C["统计各颜色入度，将入度为 0 的颜色入队"]
    C --> D["BFS 拓扑排序，弹出节点并扣减邻接颜色入度"]
    D --> E{"所有出现过的颜色均成功出队（无环）?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["存在打印顺序冲突，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1591 Strange Printer II.js](./1591%20Strange%20Printer%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strange-printer-ii/description/
 */

/**
 * @param {number[][]} targetGrid
 * @return {boolean}
 */
var isPrintable = function(targetGrid) {
  const rows = targetGrid.length;
  const cols = targetGrid[0].length;
  const colorBounds = new Map();

  for (let color = 1; color <= 60; color++) {
    let minRow = rows;
    let maxRow = -1;
    let minCol = cols;
    let maxCol = -1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (targetGrid[r][c] === color) {
          minRow = Math.min(minRow, r);
          maxRow = Math.max(maxRow, r);
          minCol = Math.min(minCol, c);
          maxCol = Math.max(maxCol, c);
        }
      }
    }
    if (maxRow >= 0) {
      colorBounds.set(color, [minRow, maxRow, minCol, maxCol]);
    }
  }

  const dependencies = new Map();
  for (const [color, [minRow, maxRow, minCol, maxCol]] of colorBounds) {
    const deps = new Set();
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        if (targetGrid[r][c] !== color) {
          deps.add(targetGrid[r][c]);
        }
      }
    }
    dependencies.set(color, deps);
  }

  const visited = new Set();
  const recStack = new Set();

  function hasCycle(color) {
    if (recStack.has(color)) return true;
    if (visited.has(color)) return false;

    visited.add(color);
    recStack.add(color);

    for (const dep of dependencies.get(color) || []) {
      if (hasCycle(dep)) return true;
    }

    recStack.delete(color);
    return false;
  }

  for (const color of colorBounds.keys()) {
    if (hasCycle(color)) return false;
  }

  return true;
};
```

### Go

> 源码：[1591 Strange Printer II.go](./1591%20Strange%20Printer%20II.go)

```go
// @desc see:https://leetcode.com/problems/strange-printer-ii/description/

func isPrintable(a [][]int) (ans bool) {
	var mix, miy, mxx, mxy [61]int
	for i := 1; i < 61; i++ {
		mix[i] = 99
		miy[i] = 99
	}
	for i, row := range a {
		for j, v := range row {
			mix[v] = min(mix[v], i)
			miy[v] = min(miy[v], j)
			mxx[v] = max(mxx[v], i)
			mxy[v] = max(mxy[v], j)
		}
	}
	g := [61][]int{}
	deg := [61]int{-1}
	for v := 1; v < 60; v++ {
		if mix[v] == 99 {
			continue
		}
		for w := v + 1; w < 61; w++ {
			if mix[w] == 99 {
				continue
			}
			up, down, l, r := max(mix[v], mix[w]), min(mxx[v], mxx[w]), max(miy[v], miy[w]), min(mxy[v], mxy[w])
			if up > down || l > r {
				continue
			}
			hasV, hasW := false, false
			for _, row := range a[up : down+1] {
				for _, x := range row[l : r+1] {
					if x == v {
						if hasW {
							return
						}
						hasV = true
					} else if x == w {
						if hasV {
							return
						}
						hasW = true
					}
				}
			}
			if hasV {
				g[w] = append(g[w], v)
				deg[v]++
			} else if hasW {
				g[v] = append(g[v], w)
				deg[w]++
			}
		}
	}
	q := []int{}
	for i, d := range deg[:] {
		if d == 0 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		v := q[0]
		q = q[1:]
		for _, w := range g[v] {
			if deg[w]--; deg[w] == 0 {
				q = append(q, w)
			}
		}
	}
	for _, d := range deg[1:] {
		if d > 0 {
			return
		}
	}
	return true
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

### Rust

> 源码：[1591 Strange Printer II.rs](./1591%20Strange%20Printer%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/strange-printer-ii/description/

struct Context {
    graph: [u64; 60],
    visited: u64,
    path: u64,
}

impl Solution {
    fn check_cycle(context: &mut Context, node: u8) -> bool {
        let mut nexts = context.graph[usize::from(node)] & !(1 << node);

        while nexts != 0 {
            let next = nexts.trailing_zeros() as u8;
            let next_probe = 1 << next;

            if context.visited & next_probe == 0 {
                context.visited |= next_probe;
                context.path |= next_probe;

                if Self::check_cycle(context, next) {
                    return true;
                }
            } else if context.path & next_probe != 0 {
                return true;
            }

            context.path &= !next_probe;
            nexts &= nexts - 1;
        }

        false
    }

    pub fn is_printable(target_grid: Vec<Vec<i32>>) -> bool {
        // Calculate color bounds.

        let mut bounds = [(u8::MAX, u8::MAX, 0, 0); 60];

        for (y, row) in (0..).zip(&target_grid) {
            for (x, &color) in (0..).zip(row) {
                let bound = &mut bounds[color.cast_unsigned() as usize - 1];

                *bound = (bound.0.min(y), bound.1.min(x), y, bound.3.max(x));
            }
        }

        let mut row_operations = [(0_u64, 0_u64); 61];
        let mut column_operations = [(0_u64, 0_u64); 61];

        for (color, bound) in (0..).zip(bounds) {
            if bound.0 != u8::MAX {
                let probe = 1 << color;

                row_operations[usize::from(bound.0)].0 |= probe;
                row_operations[usize::from(bound.2) + 1].1 |= probe;
                column_operations[usize::from(bound.1)].0 |= probe;
                column_operations[usize::from(bound.3) + 1].1 |= probe;
            }
        }

        // Generate dependency graph.

        let mut context = Context {
            graph: [0; 60],
            visited: 0,
            path: 0,
        };

        let mut row_colors = 0;
        let mut max_color = 0;

        for (row, row_operation) in target_grid.iter().zip(row_operations) {
            row_colors |= row_operation.0;
            row_colors &= !row_operation.1;

            let mut column_colors = 0;

            for (&color, column_operation) in row.iter().zip(column_operations) {
                let color = color.cast_unsigned() as usize - 1;

                column_colors |= column_operation.0;
                column_colors &= !column_operation.1;

                context.graph[color] |= row_colors & column_colors;
                max_color = max_color.max(color as u8);
            }
        }

        // Cycle detection.

        for node in 0..=max_color {
            let probe = 1 << node;

            if context.visited & probe == 0 {
                context.visited |= probe;
                context.path |= probe;

                if Self::check_cycle(&mut context, node) {
                    return false;
                }

                context.path &= !probe;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1591](https://leetcode.cn/problems/strange-printer-ii/description/) · [LeetCode #1591](https://leetcode.com/problems/strange-printer-ii/description/)。
