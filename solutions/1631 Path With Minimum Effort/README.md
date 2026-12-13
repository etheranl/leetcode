# [1631. 最小体力消耗路径 (Path With Minimum Effort)](https://leetcode.cn/problems/path-with-minimum-effort/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`二分查找`、`矩阵`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/path-with-minimum-effort/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-with-minimum-effort/description/) | 源码：[JavaScript](./1631%20Path%20With%20Minimum%20Effort.js) · [Go](./1631%20Path%20With%20Minimum%20Effort.go) · [Rust](./1631%20Path%20With%20Minimum%20Effort.rs)

## 题目描述

<p>你准备参加一场远足活动。给你一个二维 <code>rows x columns</code> 的地图 <code>heights</code> ，其中 <code>heights[row][col]</code> 表示格子 <code>(row, col)</code> 的高度。一开始你在最左上角的格子 <code>(0, 0)</code> ，且你希望去最右下角的格子 <code>(rows-1, columns-1)</code> （注意下标从 <strong>0</strong> 开始编号）。你每次可以往 <strong>上</strong>，<strong>下</strong>，<strong>左</strong>，<strong>右</strong> 四个方向之一移动，你想要找到耗费 <strong>体力</strong> 最小的一条路径。</p>

<p>一条路径耗费的 <strong>体力值</strong> 是路径上相邻格子之间 <strong>高度差绝对值</strong> 的 <strong>最大值</strong> 决定的。</p>

<p>请你返回从左上角走到右下角的最小<strong> 体力消耗值</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 300px; height: 300px;" /></p>

<pre>
<b>输入：</b>heights = [[1,2,2],[3,8,2],[5,3,5]]
<b>输出：</b>2
<b>解释：</b>路径 [1,3,5,3,5] 连续格子的差值绝对值最大为 2 。
这条路径比路径 [1,2,2,2,5] 更优，因为另一条路径差值最大值为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.png" style="width: 300px; height: 300px;" /></p>

<pre>
<b>输入：</b>heights = [[1,2,3],[3,8,4],[5,3,5]]
<b>输出：</b>1
<b>解释：</b>路径 [1,2,3,4,5] 的相邻格子差值绝对值最大为 1 ，比路径 [1,3,5,3,5] 更优。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/ex3.png" style="width: 300px; height: 300px;" />
<pre>
<b>输入：</b>heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]
<b>输出：</b>0
<b>解释：</b>上图所示路径不需要消耗任何体力。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>rows == heights.length</code></li>
	<li><code>columns == heights[i].length</code></li>
	<li><code>1 <= rows, columns <= 100</code></li>
	<li><code>1 <= heights[i][j] <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 路径代价是相邻高度差的最大值，求左上到右下的最小可能代价。若二分答案，每次还要搜连通性；也可以把格子当点、高度差当边权，按权从小到大连边。
>
> 并查集按边权升序合并，一旦起点与终点连通，当前边权即为最小瓶颈。
>
> 先收集四连通边并排序，再依次 $\texttt{union}$，用 $\texttt{connected}(0,mn-1)$ 作为停止条件。

对于本题，我们可以把每个格子当做图的一个节点，把相邻两个格子的高度差绝对值当做边的权重，因此本题是求解从最左上角的节点到最右下角的节点的连通性问题。

我们先构建一个边集，然后按照边的权重从小到大进行排序，逐个添加边，直到最左上角的节点和最右下角的节点连通为止，此时的边的权重就是题目的最小体力消耗值。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是二维数组的行数和列数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> A path's cost is the maximum adjacent height difference; we want the minimum such bottleneck. Binary search would still need a connectivity check; equivalently, treat cells as vertices and differences as edge weights and add edges in increasing order.
>
> A disjoint-set unions edges by weight; the first time start and end meet, that weight is the min-max effort.
>
> Collect 4-neighbor edges, sort them, and $\texttt{union}$ until $\texttt{connected}(0,mn-1)$.

For this problem, we can treat each cell as a node in a graph, and the absolute difference in height between two adjacent cells as the weight of the edge. Therefore, this problem is to solve the connectivity problem from the top-left node to the bottom-right node.

We first construct a set of edges, then sort them in ascending order of edge weight, and add edges one by one until the top-left node and the bottom-right node are connected. At this point, the weight of the edge is the minimum physical consumption value required by the problem.

The time complexity is $O(mn \log(mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the two-dimensional array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度矩阵 heights"]) --> A["收集相邻格子的四连通边 (高度差, u, v)"]
    A --> B["将所有边按高度差权值升序排序"]
    B --> C["初始化并查集并按序取出边 (w, u, v)"]
    C --> D["合并 u 与 v 所在连通块"]
    D --> E{"起点 0 与终点 mn - 1 是否已连通?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回当前边权 w 即最小瓶颈"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1631 Path With Minimum Effort.js](./1631%20Path%20With%20Minimum%20Effort.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-with-minimum-effort/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array.from({
            length: n
        }, (_, i)=>i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
    connected(a, b) {
        return this.find(a) === this.find(b);
    }
}
/**
 * @param {number[][]} heights
 * @return {number}
 */
function minimumEffortPath(heights) {
    const m = heights.length;
    const n = heights[0].length;
    const uf = new UnionFind(m * n);
    const edges = [];
    const dirs = [
        1,
        0,
        1
    ];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            for(let k = 0; k < 2; ++k){
                const x = i + dirs[k];
                const y = j + dirs[k + 1];
                if (x >= 0 && x < m && y >= 0 && y < n) {
                    const d = Math.abs(heights[i][j] - heights[x][y]);
                    edges.push([
                        d,
                        i * n + j,
                        x * n + y
                    ]);
                }
            }
        }
    }
    edges.sort((a, b)=>a[0] - b[0]);
    for (const [h, a, b] of edges){
        uf.union(a, b);
        if (uf.connected(0, m * n - 1)) {
            return h;
        }
    }
    return 0;
}
```

### Go

> 源码：[1631 Path With Minimum Effort.go](./1631%20Path%20With%20Minimum%20Effort.go)

```go
// @desc see:https://leetcode.com/problems/path-with-minimum-effort/description/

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

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func (uf *unionFind) connected(a, b int) bool {
	return uf.find(a) == uf.find(b)
}

func minimumEffortPath(heights [][]int) int {
	m, n := len(heights), len(heights[0])
	edges := make([][3]int, 0, m*n*2)
	dirs := [3]int{0, 1, 0}
	for i, row := range heights {
		for j, h := range row {
			for k := 0; k < 2; k++ {
				x, y := i+dirs[k], j+dirs[k+1]
				if x >= 0 && x < m && y >= 0 && y < n {
					edges = append(edges, [3]int{abs(h - heights[x][y]), i*n + j, x*n + y})
				}
			}
		}
	}
	sort.Slice(edges, func(i, j int) bool { return edges[i][0] < edges[j][0] })
	uf := newUnionFind(m * n)
	for _, e := range edges {
		uf.union(e[1], e[2])
		if uf.connected(0, m*n-1) {
			return e[0]
		}
	}
	return 0
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1631 Path With Minimum Effort.rs](./1631%20Path%20With%20Minimum%20Effort.rs)

```rust
// @desc see:https://leetcode.com/problems/path-with-minimum-effort/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    distance: u32,
    node: (u16, u16),
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    pub fn minimum_effort_path(heights: Vec<Vec<i32>>) -> i32 {
        let rows = heights.len();
        let columns = heights.first().map_or(0, Vec::len);
        let target = (rows as u16 - 1, columns as u16 - 1);
        let mut distances = vec![u32::MAX; columns * rows].into_boxed_slice();

        distances[0] = 0;

        let mut item = Item {
            distance: 0,
            node: (0_u16, 0_u16),
        };

        let mut queue = BinaryHeap::new();

        loop {
            if item.node == target {
                return item.distance as _;
            }

            let node_height = heights[usize::from(item.node.0)][usize::from(item.node.1)].cast_unsigned();

            for neighbor in [
                (item.node.0.wrapping_sub(1), item.node.1),
                (item.node.0, item.node.1.wrapping_sub(1)),
                (item.node.0, item.node.1 + 1),
                (item.node.0 + 1, item.node.1),
            ] {
                if let Some(&neighbor_height) = heights
                    .get(usize::from(neighbor.0))
                    .and_then(|row| row.get(usize::from(neighbor.1)))
                {
                    let neighbor_height = neighbor_height.cast_unsigned();

                    let height_diff = node_height.abs_diff(neighbor_height);

                    let candidate_distance = item.distance.max(height_diff);
                    let distance = &mut distances[columns * usize::from(neighbor.0) + usize::from(neighbor.1)];

                    if candidate_distance < *distance {
                        *distance = candidate_distance;

                        queue.push(Item {
                            distance: candidate_distance,
                            node: neighbor,
                        });
                    }
                }
            }

            loop {
                let next_item = queue.pop().unwrap();

                if next_item.distance
                    == distances[columns * usize::from(next_item.node.0) + usize::from(next_item.node.1)]
                {
                    item = next_item;

                    break;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1631](https://leetcode.cn/problems/path-with-minimum-effort/description/) · [LeetCode #1631](https://leetcode.com/problems/path-with-minimum-effort/description/)。
