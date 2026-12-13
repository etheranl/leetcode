# [1632. 矩阵转换后的排名 (Rank Transform of a Matrix)](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`拓扑排序`、`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rank-transform-of-a-matrix/description/) | 源码：[JavaScript](./1632%20Rank%20Transform%20of%20a%20Matrix.js) · [Go](./1632%20Rank%20Transform%20of%20a%20Matrix.go) · [Rust](./1632%20Rank%20Transform%20of%20a%20Matrix.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵 <code>matrix</code>&nbsp;，请你返回一个新的矩阵<em>&nbsp;</em><code>answer</code>&nbsp;，其中<em>&nbsp;</em><code>answer[row][col]</code>&nbsp;是&nbsp;<code>matrix[row][col]</code>&nbsp;的排名。</p>

<p>每个元素的&nbsp;<b>排名</b>&nbsp;是一个整数，表示这个元素相对于其他元素的大小关系，它按照如下规则计算：</p>

<ul>
	<li>排名是从 1 开始的一个整数。</li>
	<li>如果两个元素&nbsp;<code>p</code> 和&nbsp;<code>q</code>&nbsp;在 <strong>同一行</strong>&nbsp;或者 <strong>同一列</strong>&nbsp;，那么：
	<ul>
		<li>如果&nbsp;<code>p &lt; q</code> ，那么&nbsp;<code>rank(p) &lt; rank(q)</code></li>
		<li>如果&nbsp;<code>p == q</code>&nbsp;，那么&nbsp;<code>rank(p) == rank(q)</code></li>
		<li>如果&nbsp;<code>p &gt; q</code>&nbsp;，那么&nbsp;<code>rank(p) &gt; rank(q)</code></li>
	</ul>
	</li>
	<li><b>排名</b>&nbsp;需要越 <strong>小</strong>&nbsp;越好。</li>
</ul>

<p>题目保证按照上面规则&nbsp;<code>answer</code>&nbsp;数组是唯一的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rank1.jpg" style="width: 442px; height: 162px;" />
<pre>
<b>输入：</b>matrix = [[1,2],[3,4]]
<b>输出：</b>[[1,2],[2,3]]
<strong>解释：</strong>
matrix[0][0] 的排名为 1 ，因为它是所在行和列的最小整数。
matrix[0][1] 的排名为 2 ，因为 matrix[0][1] &gt; matrix[0][0] 且 matrix[0][0] 的排名为 1 。
matrix[1][0] 的排名为 2 ，因为 matrix[1][0] &gt; matrix[0][0] 且 matrix[0][0] 的排名为 1 。
matrix[1][1] 的排名为 3 ，因为 matrix[1][1] &gt; matrix[0][1]， matrix[1][1] &gt; matrix[1][0] 且 matrix[0][1] 和 matrix[1][0] 的排名都为 2 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/rank2.jpg" style="width: 442px; height: 162px;" />
<pre>
<b>输入：</b>matrix = [[7,7],[7,7]]
<b>输出：</b>[[1,1],[1,1]]
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/rank3.jpg" style="width: 601px; height: 322px;" />
<pre>
<b>输入：</b>matrix = [[20,-21,14],[-19,4,19],[22,-47,24],[-19,4,19]]
<b>输出：</b>[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>-10<sup>9</sup> &lt;= matrix[row][col] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 秩由同行同列中更小的值决定，相同值还必须同秩。若无重复，按值从小到大扫描、取所在行与列已有最大秩加一即可； $m,n \le 500$ 且存在重复时，同值可能通过「同行/同列」连锁。
>
> 把同一数值的格子按行、列并查（列编号平移 $m$），每个连通块共享「块内行、列最大秩加一」。
>
> 按值排序处理，用行、列最大秩数组更新答案后重置并查集，以免不同数值互相粘连。

我们先考虑简化情形：没有相同的元素。那么显然最小的元素的秩为 $1$，第二小的元素则要考虑是否和最小元素同行或同列。于是得到贪心解法：从小到大遍历元素，并维护每行、每列的最大秩，该元素的秩即为同行、同列的最大秩加 $1$。见题目：[2371. 最小化网格中的最大值](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2371.Minimize%20Maximum%20Value%20in%20a%20Grid/README.md)。

存在相同元素时则较为复杂，假设两个相同元素同行（或同列），那么就要考虑到两个元素分别对应的行（或列）的最大秩。同时还可能出现联动，比如元素 `a` 和 `b` 同行，`b` 和 `c` 同列，那么要同时考虑这三个元素。

这种联动容易想到并查集，于是我们用并查集将元素分为几个连通块，对于每个连通块，里面所有元素对应的行或列的最大秩加 $1$，即为该连通块内所有元素的秩。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A rank is one more than the largest rank already used in its row or column, and equal values must share a rank. Without ties, scan values in order. With ties and $m,n \le 500$, equal cells can chain through shared rows or columns.
>
> Union those cells by row and by column (shift column ids by $m$); each component gets one plus the max row/column rank inside it.
>
> Process values in sorted order, write ranks, then reset the disjoint-set so later values do not stick to earlier ones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix"]) --> A["按数值升序收集坐标并初始化行列最大秩"]
    A --> B["取出同一数值的全部格子"]
    B --> C["用并查集把同值格的行 r 与列 c+m 合并"]
    C --> D["每个连通块取块内已有行列最大秩加 1"]
    D --> E["写入结果矩阵并更新对应行与列的最大秩"]
    E --> F{"所有数值分组处理完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回秩矩阵 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1632 Rank Transform of a Matrix.js](./1632%20Rank%20Transform%20of%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rank-transform-of-a-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var matrixRankTransform = function(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = Array.from({ length: rows }, () => new Array(cols).fill(0));
  const parent = new Array(rows * cols).fill(-1);
  const elements = [];

  for (let row = 0; row < rows; row++) {
    const valueToCoords = new Map();
    for (let col = 0; col < cols; col++) {
      const value = matrix[row][col];
      if (!valueToCoords.has(value)) valueToCoords.set(value, []);
      valueToCoords.get(value).push([row, col]);
    }
    for (const coords of valueToCoords.values()) {
      for (let i = 1; i < coords.length; i++) {
        const [r1, c1] = coords[0];
        const [r2, c2] = coords[i];
        union(r1 * cols + c1, r2 * cols + c2);
      }
    }
  }

  for (let col = 0; col < cols; col++) {
    const valueToCoords = new Map();
    for (let row = 0; row < rows; row++) {
      const value = matrix[row][col];
      if (!valueToCoords.has(value)) valueToCoords.set(value, []);
      valueToCoords.get(value).push([row, col]);
    }
    for (const coords of valueToCoords.values()) {
      for (let i = 1; i < coords.length; i++) {
        const [r1, c1] = coords[0];
        const [r2, c2] = coords[i];
        union(r1 * cols + c1, r2 * cols + c2);
      }
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      elements.push([matrix[row][col], row, col]);
    }
  }
  elements.sort((a, b) => a[0] - b[0]);

  const rowMaxRank = new Array(rows).fill(0);
  const colMaxRank = new Array(cols).fill(0);
  const groups = new Map();

  for (let i = 0; i < elements.length; i++) {
    const [value, row, col] = elements[i];
    const root = find(row * cols + col);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push([row, col]);
  }

  let i = 0;
  while (i < elements.length) {
    const value = elements[i][0];
    const currentGroups = new Map();
    while (i < elements.length && elements[i][0] === value) {
      const [, row, col] = elements[i];
      const root = find(row * cols + col);
      if (!currentGroups.has(root)) currentGroups.set(root, []);
      currentGroups.get(root).push([row, col]);
      i++;
    }

    for (const [root, coords] of currentGroups) {
      let maxRank = 0;
      for (const [row, col] of coords) {
        maxRank = Math.max(maxRank, rowMaxRank[row], colMaxRank[col]);
      }
      const rank = maxRank + 1;
      for (const [row, col] of coords) {
        result[row][col] = rank;
        rowMaxRank[row] = rank;
        colMaxRank[col] = rank;
      }
    }
  }

  return result;

  function find(x) {
    if (parent[x] < 0) return x;
    return parent[x] = find(parent[x]);
  }

  function union(x, y) {
    const px = find(x);
    const py = find(y);

    if (px !== py) {
      if (parent[px] < parent[py]) {
        parent[px] += parent[py];
        parent[py] = px;
      } else {
        parent[py] += parent[px];
        parent[px] = py;
      }
    }
  }
};
```

### Go

> 源码：[1632 Rank Transform of a Matrix.go](./1632%20Rank%20Transform%20of%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/rank-transform-of-a-matrix/description/

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) {
	pa, pb := uf.find(a), uf.find(b)
	if pa != pb {
		if uf.size[pa] > uf.size[pb] {
			uf.p[pb] = pa
			uf.size[pa] += uf.size[pb]
		} else {
			uf.p[pa] = pb
			uf.size[pb] += uf.size[pa]
		}
	}
}

func (uf *unionFind) reset(x int) {
	uf.p[x] = x
	uf.size[x] = 1
}

func matrixRankTransform(matrix [][]int) [][]int {
	m, n := len(matrix), len(matrix[0])
	type pair struct{ i, j int }
	d := map[int][]pair{}
	for i, row := range matrix {
		for j, v := range row {
			d[v] = append(d[v], pair{i, j})
		}
	}
	rowMax := make([]int, m)
	colMax := make([]int, n)
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	vs := []int{}
	for v := range d {
		vs = append(vs, v)
	}
	sort.Ints(vs)
	uf := newUnionFind(m + n)
	rank := make([]int, m+n)
	for _, v := range vs {
		ps := d[v]
		for _, p := range ps {
			uf.union(p.i, p.j+m)
		}
		for _, p := range ps {
			i, j := p.i, p.j
			rank[uf.find(i)] = max(rank[uf.find(i)], max(rowMax[i], colMax[j]))
		}
		for _, p := range ps {
			i, j := p.i, p.j
			ans[i][j] = 1 + rank[uf.find(i)]
			rowMax[i], colMax[j] = ans[i][j], ans[i][j]
		}
		for _, p := range ps {
			uf.reset(p.i)
			uf.reset(p.j + m)
		}
	}
	return ans
}
```

### Rust

> 源码：[1632 Rank Transform of a Matrix.rs](./1632%20Rank%20Transform%20of%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/rank-transform-of-a-matrix/description/

use std::collections::HashMap;

// See <https://leetcode.com/problems/rank-transform-of-a-matrix/discuss/1391380/C%2B%2BPython-HashMap-and-Sorting-and-Union-Find-Clean-and-Concise>.

impl Solution {
    fn find_root(union_find: &mut [(u16, u16)], node: u16) -> (u16, u16) {
        let state = union_find[usize::from(node)];

        if state.0 == 0 {
            (node, state.1)
        } else {
            let result = Self::find_root(union_find, state.0 - 1);

            if state.0 != result.0 + 1 {
                union_find[usize::from(node)].0 = result.0 + 1;
            }

            result
        }
    }

    fn union(union_find: &mut [(u16, u16)], left: u16, right: u16) {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if left_root.0 != right_root.0 {
            let (child, parent) = if left_root.1 < right_root.1 {
                (left_root.0, right_root.0)
            } else {
                if left_root.1 == right_root.1 {
                    union_find[usize::from(left_root.0)].1 += 1;
                }

                (right_root.0, left_root.0)
            };

            union_find[usize::from(child)].0 = parent + 1;
        }
    }

    pub fn matrix_rank_transform(matrix: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut matrix = matrix;
        let rows = matrix.len();
        let columns = matrix.first().map_or(0, Vec::len);

        // Group cells by values.

        let mut cells_by_values = HashMap::<_, Vec<(u16, u16)>>::new();

        for (y, row) in (0..).zip(&matrix) {
            for (x, &value) in (0..).zip(row) {
                cells_by_values
                    .entry(value)
                    .and_modify(|coordinates| coordinates.push((y, x)))
                    .or_insert_with(|| vec![(y, x)]);
            }
        }

        // Sort cells by values.

        let mut sorted_cells = Vec::from_iter(cells_by_values);

        sorted_cells.sort_unstable_by_key(|&(key, _)| key);

        // Assign ranks.

        let column_start = rows as u16;
        let line_count = rows + columns;
        let mut ranks = vec![0; line_count].into_boxed_slice();
        let mut union_find = vec![(0, 0); line_count].into_boxed_slice();
        let mut max_ranks = vec![0; line_count].into_boxed_slice();

        for (_, cells) in sorted_cells {
            // Group lines.

            for &(y, x) in &cells {
                Self::union(&mut union_find, y, column_start + x);
            }

            // Find maximum rank of each group.

            for &(y, x) in &cells {
                let max_rank = &mut max_ranks[usize::from(Self::find_root(&mut union_find, y).0)];

                for line in [y, column_start + x] {
                    *max_rank = (*max_rank).max(ranks[usize::from(line)]);
                }
            }

            // Assign new ranks.

            for &(y, x) in &cells {
                let new_rank = max_ranks[usize::from(Self::find_root(&mut union_find, y).0)] + 1;

                for line in [y, column_start + x] {
                    ranks[usize::from(line)] = new_rank;
                }
            }

            // Update matrix.

            for &(y, x) in &cells {
                matrix[usize::from(y)][usize::from(x)] = ranks[usize::from(y)];
            }

            // Reset caches.

            for &(y, x) in &cells {
                for line in [y, column_start + x] {
                    let line = usize::from(line);

                    union_find[line] = (0, 0);
                    max_ranks[line] = 0;
                }
            }
        }

        matrix
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1632](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/) · [LeetCode #1632](https://leetcode.com/problems/rank-transform-of-a-matrix/description/)。
