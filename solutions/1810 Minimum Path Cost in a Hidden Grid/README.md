# [1810. 隐藏网格下的最小消耗路径 (Minimum Path Cost in a Hidden Grid) 🔒](https://leetcode.cn/problems/minimum-path-cost-in-a-hidden-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`数组`、`交互`、`矩阵`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-path-cost-in-a-hidden-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/) | 源码：[JavaScript](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.js) · [Go](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.go) · [Rust](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.rs)

## 题目描述

<p>这是一个交互问题。</p>

<p>有一个机器人存在于网格中，你需要通过不断尝试使他从初始单元到达目标单元。网格的规格为m x n，并且每个单元的属性值要不为空，要不已被占用。题目<strong>保证</strong>初始网格和目标网格不同且均为空。</p>

<p>每个单元格都有<b>消耗</b>值，你需要在每次<strong>移动</strong>至此单元格后支付该费用。在机器人启动前，初始单元的费用不被计算在内。</p>

<p>你需要找到机器人移动至目标网格的最小总消耗。但可惜的是你并<strong>不知道</strong>网格的尺寸、初始单元和目标单元。你只允许通过询问<code>GridMaster</code>类获得信息。</p>

<p><code>GridMaster</code>类存在以下功能：</p>

<ul>
	<li><code>boolean canMove(char direction)</code> 当机器人可以向这个方向移动时，返回<code>true</code>；反之返回<code>false</code>。</li>
	<li><code>int move(char direction)</code> 沿该方向移动机器人，并返回移动到该单元的消耗值。如果此移动将机器人移动到被占有的单元格或离开网格，则移动将被<strong>忽略</strong>，机器人将保持在相同的位置，函数将返回<code>-1</code>。</li>
	<li><code>boolean isTarget()</code> ：如果机器人当前位于目标单元格上，则返回<code>true</code>；<span style="">反之返回</span> <code>false</code> 。</li>
</ul>

<p>请注意，上述函数中的方向应该是<code>{ 'U'、'D'、'L'、'R' }</code>中的字符，分别表示向上、向下、左和右方向。</p>

<p>返回使机器人从其初始起始单元到目标单元的<strong>最小总消耗</strong>。如果单元格之间不存在有效路径，则返回<code>-1</code>。</p>

<p><strong>测试实例:</strong></p>

<p>测试输入一个大小为<code>m x n</code>的二维数组 <code>grid</code> 和四个<code>int</code>型参数 <code>r1</code>, <code>c1</code>, <code>r2</code>, 和 <code><font face="monospace">c2</font></code> :</p>

<ul>
	<li><code>grid[i][j] == 0</code> 表示网格 <code>(i, j)</code> 已被占用。</li>
	<li><code>grid[i][j] >= 1</code> 表示网格单元 <code>(i, j)</code> 为空并且 <code>grid[i][j]</code> 的值为移动至此网格的成本值。</li>
	<li><code>(r1, c1)</code> 为初始单元。</li>
	<li><code>(r2, c2)</code> 为目标单元。</li>
</ul>

<p>请注意，你将无法在你的代码中获知这些信息。</p>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> grid = [[2,3],[1,1]], r1 = 0, c1 = 1, r2 = 1, c2 = 0
<strong>输出:</strong> 2
<strong>解释:</strong> 其中一种可能路径描述如下：
机器人最开始站在单元格 (0, 1) ，用 3 表示
- master.canMove('U') 返回 false
- master.canMove('D') 返回 true
- master.canMove('L') 返回 true
- master.canMove('R') 返回 false
- master.move('L') 机器人移动到单元格 (0, 0) 并返回 2
- master.isTarget() 返回 false
- master.canMove('U') 返回 false
- master.canMove('D') 返回 true
- master.canMove('L') 返回 false
- master.canMove('R') 返回 true
- master.move('D') 机器人移动到单元格 (1, 0) 并返回 1
- master.isTarget() 返回 true
- master.move('L') 机器人不移动并返回 -1
- master.move('R') 机器人移动到单元格 (1, 1) 并返回 1
现在我们知道了机器人达到目标单元(1, 0)的最小消耗成本为2。 </pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[0,3,1],[3,4,2],[1,2,0]], r1 = 2, c1 = 0, r2 = 0, c2 = 2
<strong>输出:</strong> 9
<strong>解释:</strong> 最小消耗路径为 (2,0) -> (2,1) -> (1,1) -> (1,2) -> (0,2).
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,0],[0,1]], r1 = 0, c1 = 0, r2 = 1, c2 = 1
<strong>输出:</strong> -1
<strong>解释:</strong> 不存在可使机器人到达目标单元的路径。
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 <= n, m <= 100</code></li>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>0 <= grid[i][j] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS 建图 + 堆优化版 Dijkstra 算法

> **思考**
>
> 网格不可见，只能通过 $\textit{canMove}$、 $\textit{move}$ 与 $\textit{isTarget}$ 探路，且移动具有花费。在未知图上直接边走边求最短路，无法保证回退与重复访问的代价被正确计入。
>
> 网格不超过 $100\times 100$，把起点放在 $(100,100)$，用 DFS 配合反向移动完整建图，记录每条边进入格子的花费，并记下终点。图已知后，边权非负，再用堆优化 Dijkstra 从起点计算到终点的最小花费；若 DFS 未发现终点则返回 $-1$。

我们注意到，网格的大小为 $m \times n$，其中 $m, n \leq 100$。因此，我们可以初始化起点坐标 $(sx, sy) = (100, 100)$，并假设网格的大小为 $200 \times 200$。然后，我们可以使用深度优先搜索（DFS）来探索整个网格，并构建一个表示网格的二维数组 $g$，其中 $g[i][j]$ 表示从起点 $(sx, sy)$ 到坐标 $(i, j)$ 的移动消耗。如果某个单元格不可达，则将其值设为 $-1$。我们将终点坐标存储在 $\textit{target}$ 中，如果无法到达终点，则 $\textit{target} = (-1, -1)$。

接下来，我们可以使用堆优化版的 Dijkstra 算法来计算从起点 $(sx, sy)$ 到终点 $\textit{target}$ 的最小消耗路径。我们使用一个优先队列来存储当前的路径消耗和坐标，并使用一个二维数组 $\textit{dist}$ 来记录从起点到每个单元格的最小消耗。当我们从优先队列中取出一个节点时，如果该节点是终点，则返回当前的路径消耗作为答案。如果该节点的路径消耗大于 $\textit{dist}$ 中记录的值，则跳过该节点。否则，我们遍历该节点的四个邻居，如果邻居可达且通过该节点到达邻居的路径消耗更小，则更新邻居的路径消耗并将其加入优先队列。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS Graph Construction + Heap-Optimized Dijkstra Algorithm

> **Thinking**
>
> The grid is hidden; we may only probe with $\textit{canMove}$, $\textit{move}$, and $\textit{isTarget}$, and each step has a cost. Searching for a shortest path while exploring would mix exploration cost with true path cost.
>
> The grid is at most $100\times 100$, so place the start at $(100,100)$, DFS with reverse moves to reconstruct the graph, store the enter-cost of each cell, and record the target. Edge weights are non-negative, so Dijkstra from the start yields the minimum cost; if DFS never sees the target, return $-1$.

We observe that the grid size is $m \times n$, where $m, n \leq 100$. Therefore, we can initialize the starting coordinates as $(sx, sy) = (100, 100)$ and assume the grid size is $200 \times 200$. Then, we can use depth-first search (DFS) to explore the entire grid and construct a 2D array $g$ representing the grid, where $g[i][j]$ represents the movement cost from the starting point $(sx, sy)$ to coordinates $(i, j)$. If a cell is unreachable, we set its value to $-1$. We store the target coordinates in $\textit{target}$, and if the target cannot be reached, then $\textit{target} = (-1, -1)$.

Next, we can use the heap-optimized Dijkstra algorithm to calculate the minimum cost path from the starting point $(sx, sy)$ to the target $\textit{target}$. We use a priority queue to store the current path cost and coordinates, and use a 2D array $\textit{dist}$ to record the minimum cost from the starting point to each cell. When we pop a node from the priority queue, if that node is the target, we return the current path cost as the answer. If the path cost of that node is greater than the value recorded in $\textit{dist}$, we skip that node. Otherwise, we traverse the four neighbors of that node. If a neighbor is reachable and the path cost to reach the neighbor through this node is smaller, we update the neighbor's path cost and add it to the priority queue.

The time complexity is $O(mn \log(mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["起点置于 (100, 100)"]) --> A["DFS 四向试探 canMove，记录进入花费并反向回溯"]
    A --> B["构建已知网格边权图并标记 isTarget 终点"]
    B --> C{"是否找到终点?"}
    C -->|"否"| Z(["不可达，返回 -1"])
    C -->|"是"| D["以起点运行堆优化 Dijkstra 算法"]
    D --> E["每次弹出累计花费最小格，松弛四邻域边权"]
    E --> F(["返回抵达终点的最小总消耗"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1810 Minimum Path Cost in a Hidden Grid.js](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/
 */

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * function GridMaster() {
 *
 *     @param {character} direction
 *     @return {boolean}
 *     this.canMove = function(direction) {
 *         ...
 *     };
 *     @param {character} direction
 *     @return {integer}
 *     this.move = function(direction) {
 *         ...
 *     };
 *     @return {boolean}
 *     this.isTarget = function() {
 *         ...
 *     };
 * };
 */
var findShortestPath = function (master) {
    const [m, n] = [200, 200];
    const [sx, sy] = [100, 100];
    const inf = Number.MAX_SAFE_INTEGER;
    const dirs = [-1, 0, 1, 0, -1];
    const s = ['U', 'R', 'D', 'L'];
    const g = Array.from({ length: m }, () => Array(n).fill(-1));
    let target = [-1, -1];
    const dfs = (x, y) => {
        if (master.isTarget()) {
            target = [x, y];
        }
        for (let k = 0; k < 4; ++k) {
            const dx = dirs[k],
                dy = dirs[k + 1];
            const nx = x + dx,
                ny = y + dy;
            if (
                0 <= nx &&
                nx < m &&
                0 <= ny &&
                ny < n &&
                g[nx][ny] === -1 &&
                master.canMove(s[k])
            ) {
                g[nx][ny] = master.move(s[k]);
                dfs(nx, ny);
                master.move(s[(k + 2) % 4]);
            }
        }
    };
    g[sx][sy] = 0;
    dfs(sx, sy);
    if (target[0] === -1 && target[1] === -1) {
        return -1;
    }
    const dist = Array.from({ length: m }, () => Array(n).fill(inf));
    dist[sx][sy] = 0;
    const pq = _minPQ(node => node[0]);
    pq.enqueue([0, sx, sy]);
    while (!pq.isEmpty()) {
        const [w, x, y] = pq.dequeue();
        if (x === target[0] && y === target[1]) {
            return w;
        }
        if (w > dist[x][y]) {
            continue;
        }
        for (let k = 0; k < 4; ++k) {
            const nx = x + dirs[k],
                ny = y + dirs[k + 1];
            if (0 <= nx && nx < m && 0 <= ny && ny < n && g[nx][ny] !== -1) {
                const nd = w + g[nx][ny];
                if (nd < dist[nx][ny]) {
                    dist[nx][ny] = nd;
                    pq.enqueue([nd, nx, ny]);
                }
            }
        }
    }
    return -1;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
function _minPQ(fn) { return new _PQ((a, b) => fn(a) - fn(b)); }
```

### Go

> 源码：[1810 Minimum Path Cost in a Hidden Grid.go](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/

import (
	"container/heap"
	"math"
)

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * type GridMaster interface {
 *     CanMove(direction byte) bool
 *     Move(direction byte) int
 *     IsTarget() bool
 * }
 */

type gridState struct {
	w, x, y int
}

type gridMinHeap []gridState

func (h gridMinHeap) Len() int            { return len(h) }
func (h gridMinHeap) Less(i, j int) bool  { return h[i].w < h[j].w }
func (h gridMinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *gridMinHeap) Push(x interface{}) { *h = append(*h, x.(gridState)) }
func (h *gridMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func findShortestPath(master GridMaster) int {
	const m, n = 200, 200
	const sx, sy = 100, 100
	dirs := [5]int{-1, 0, 1, 0, -1}
	moveChar := [4]byte{'U', 'R', 'D', 'L'}

	var g [m][n]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			g[i][j] = -1
		}
	}

	tx, ty := -1, -1
	var dfs func(x, y int)
	dfs = func(x, y int) {
		if master.IsTarget() {
			tx, ty = x, y
		}
		for k := 0; k < 4; k++ {
			nx, ny := x+dirs[k], y+dirs[k+1]
			if 0 <= nx && nx < m && 0 <= ny && ny < n && g[nx][ny] == -1 && master.CanMove(moveChar[k]) {
				g[nx][ny] = master.Move(moveChar[k])
				dfs(nx, ny)
				master.Move(moveChar[(k+2)%4])
			}
		}
	}

	g[sx][sy] = 0
	dfs(sx, sy)
	if tx == -1 {
		return -1
	}

	var dist [m][n]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			dist[i][j] = math.MaxInt
		}
	}
	dist[sx][sy] = 0

	pq := &gridMinHeap{{0, sx, sy}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(gridState)
		if cur.x == tx && cur.y == ty {
			return cur.w
		}
		if cur.w > dist[cur.x][cur.y] {
			continue
		}
		for k := 0; k < 4; k++ {
			nx, ny := cur.x+dirs[k], cur.y+dirs[k+1]
			if 0 <= nx && nx < m && 0 <= ny && ny < n && g[nx][ny] != -1 {
				nd := cur.w + g[nx][ny]
				if nd < dist[nx][ny] {
					dist[nx][ny] = nd
					heap.Push(pq, gridState{nd, nx, ny})
				}
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[1810 Minimum Path Cost in a Hidden Grid.rs](./1810%20Minimum%20Path%20Cost%20in%20a%20Hidden%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

pub struct GridMaster;

impl GridMaster {
    pub fn can_move(&self, _direction: char) -> bool {
        false
    }
    pub fn r#move(&self, _direction: char) -> i32 {
        0
    }
    pub fn is_target(&self) -> bool {
        false
    }
}

impl Solution {
    pub fn find_shortest_path(master: &GridMaster) -> i32 {
        const DIRS: [(char, char, i32, i32); 4] = [
            ('U', 'D', -1, 0),
            ('R', 'L', 0, 1),
            ('D', 'U', 1, 0),
            ('L', 'R', 0, -1),
        ];

        fn dfs(
            master: &GridMaster,
            x: i32,
            y: i32,
            costs: &mut HashMap<(i32, i32), i32>,
            target: &mut Option<(i32, i32)>,
        ) {
            if master.is_target() {
                *target = Some((x, y));
            }
            for &(mv, back, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if !costs.contains_key(&(nx, ny)) && master.can_move(mv) {
                    let cost = master.r#move(mv);
                    costs.insert((nx, ny), cost);
                    dfs(master, nx, ny, costs, target);
                    master.r#move(back);
                }
            }
        }

        let mut costs = HashMap::new();
        costs.insert((0, 0), 0);
        let mut target = None;
        dfs(master, 0, 0, &mut costs, &mut target);

        let Some(goal) = target else {
            return -1;
        };

        let mut dist: HashMap<(i32, i32), i32> = HashMap::new();
        dist.insert((0, 0), 0);
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0, 0)));

        while let Some(Reverse((w, x, y))) = pq.pop() {
            if (x, y) == goal {
                return w;
            }
            if w > *dist.get(&(x, y)).unwrap_or(&i32::MAX) {
                continue;
            }
            for &(_, _, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if let Some(&c) = costs.get(&(nx, ny)) {
                    let nd = w + c;
                    if nd < *dist.get(&(nx, ny)).unwrap_or(&i32::MAX) {
                        dist.insert((nx, ny), nd);
                        pq.push(Reverse((nd, nx, ny)));
                    }
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1810](https://leetcode.cn/problems/minimum-path-cost-in-a-hidden-grid/description/) · [LeetCode #1810](https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/)。
