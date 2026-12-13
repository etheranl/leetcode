# [1368. 使网格图至少有一条有效路径的最小代价 (Minimum Cost to Make at Least One Valid Path in a Grid)](https://leetcode.cn/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`、`矩阵`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/) | 源码：[JavaScript](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.js) · [Go](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.go) · [Rust](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个 m x n 的网格图&nbsp;<code>grid</code>&nbsp;。&nbsp;<code>grid</code>&nbsp;中每个格子都有一个数字，对应着从该格子出发下一步走的方向。&nbsp;<code>grid[i][j]</code>&nbsp;中的数字可能为以下几种情况：</p>

<ul>
	<li><strong>1</strong>&nbsp;，下一步往右走，也就是你会从 <code>grid[i][j]</code>&nbsp;走到 <code>grid[i][j + 1]</code></li>
	<li><strong>2</strong>&nbsp;，下一步往左走，也就是你会从 <code>grid[i][j]</code>&nbsp;走到 <code>grid[i][j - 1]</code></li>
	<li><strong>3</strong>&nbsp;，下一步往下走，也就是你会从 <code>grid[i][j]</code>&nbsp;走到 <code>grid[i + 1][j]</code></li>
	<li><strong>4</strong>&nbsp;，下一步往上走，也就是你会从 <code>grid[i][j]</code>&nbsp;走到 <code>grid[i - 1][j]</code></li>
</ul>

<p>注意网格图中可能会有&nbsp;<strong>无效数字</strong>&nbsp;，因为它们可能指向&nbsp;<code>grid</code>&nbsp;以外的区域。</p>

<p>一开始，你会从最左上角的格子&nbsp;<code>(0,0)</code>&nbsp;出发。我们定义一条&nbsp;<strong>有效路径</strong>&nbsp;为从格子&nbsp;<code>(0,0)</code>&nbsp;出发，每一步都顺着数字对应方向走，最终在最右下角的格子&nbsp;<code>(m - 1, n - 1)</code>&nbsp;结束的路径。有效路径&nbsp;<strong>不需要是最短路径</strong>&nbsp;。</p>

<p>你可以花费&nbsp;<code>cost = 1</code>&nbsp;的代价修改一个格子中的数字，但每个格子中的数字&nbsp;<strong>只能修改一次</strong>&nbsp;。</p>

<p>请你返回让网格图至少有一条有效路径的最小代价。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/grid1.png" style="height: 528px; width: 542px;"></p>

<pre><strong>输入：</strong>grid = [[1,1,1,1],[2,2,2,2],[1,1,1,1],[2,2,2,2]]
<strong>输出：</strong>3
<strong>解释：</strong>你将从点 (0, 0) 出发。
到达 (3, 3) 的路径为： (0, 0) --&gt; (0, 1) --&gt; (0, 2) --&gt; (0, 3) 花费代价 cost = 1 使方向向下 --&gt; (1, 3) --&gt; (1, 2) --&gt; (1, 1) --&gt; (1, 0) 花费代价 cost = 1 使方向向下 --&gt; (2, 0) --&gt; (2, 1) --&gt; (2, 2) --&gt; (2, 3) 花费代价 cost = 1 使方向向下 --&gt; (3, 3)
总花费为 cost = 3.
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/grid2.png" style="height: 408px; width: 419px;"></p>

<pre><strong>输入：</strong>grid = [[1,1,3],[3,2,2],[1,1,4]]
<strong>输出：</strong>0
<strong>解释：</strong>不修改任何数字你就可以从 (0, 0) 到达 (2, 2) 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/grid3.png" style="height: 302px; width: 314px;"></p>

<pre><strong>输入：</strong>grid = [[1,2],[4,3]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>grid = [[2,2,2],[2,2,2]]
<strong>输出：</strong>3
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>grid = [[4]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：双端队列 BFS

> **思考**
>
> 格子箭头指定下一步，改一个箭头代价为 $1$，求到右下的最少修改。普通最短路带堆是 $O(mn \log(mn))$。边权只有 $0$（沿箭头）和 $1$（改方向），可用 0-1 BFS：沿箭头的邻居插入队首且代价不变，改方向的插入队尾且代价加一。首次到达终点即为最少修改。

本题实际上也是最短路模型，只不过求解的是改变方向的最小次数。

在一个边权只有 0、1 的无向图中搜索最短路径可以使用双端队列进行 BFS。其原理是当前可以扩展到的点的权重为 0 时，将其加入队首；权重为 1 时，将其加入队尾。

> 如果某条边权值为 0，那么新拓展出的节点权值就和当前队首节点权值相同，显然可以作为下一次拓展的起点。

## Solution Explanation (English)

### Solution 1: Double-ended Queue BFS

> **Thinking**
>
> Each cell points to a neighbor; changing an arrow costs $1$. We want the fewest changes to the bottom-right. Dijkstra is $O(mn \log(mn))$. Weights are only $0$ (follow the arrow) and $1$ (change it), so 0-1 BFS applies: an aligned neighbor goes to the front at the same cost, a changed one to the back at cost plus one. The first visit to the target is optimal.

This problem is essentially a shortest path model, but what we are looking for is the minimum number of direction changes.

In an undirected graph where the edge weights are only 0 and 1, we can use a double-ended queue for BFS. The principle is that when the weight of the point that can be expanded currently is 0, it is added to the front of the queue; when the weight is 1, it is added to the end of the queue.

> If the weight of an edge is 0, then the weight of the newly expanded node is the same as the weight of the current queue head node. Obviously, it can be used as the starting point for the next expansion.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方向网格 grid"]) --> A["初始化距离矩阵 dist 为无穷大, dist[0][0]=0"]
    A --> B["起点 (0,0) 入双端队列 deque"]
    B --> C["出队队首坐标 (x,y), 枚举四个方向"]
    C --> D{"方向与 grid[x][y] 一致?"}
    D -->|"是"| E["边权 cost = 0, 若更新更优则入队首"]
    D -->|"否"| F["边权 cost = 1, 若更新更优则入队尾"]
    E --> C
    F --> C
    C -->|"到达终点"| Z(["返回 dist[m-1][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1368 Minimum Cost to Make at Least One Valid Path in a Grid.js](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minCost(grid) {
    const m = grid.length, n = grid[0].length;
    let ans = Array.from({
        length: m
    }, (v)=>new Array(n).fill(Infinity));
    ans[0][0] = 0;
    let queue = [
        [
            0,
            0
        ]
    ];
    const dirs = [
        [
            0,
            1
        ],
        [
            0,
            -1
        ],
        [
            1,
            0
        ],
        [
            -1,
            0
        ]
    ];
    while(queue.length){
        let [x, y] = queue.shift();
        for(let step = 1; step < 5; step++){
            let [dx, dy] = dirs[step - 1];
            let [i, j] = [
                x + dx,
                y + dy
            ];
            if (i < 0 || i >= m || j < 0 || j >= n) continue;
            let cost = ~~(grid[x][y] != step) + ans[x][y];
            if (cost >= ans[i][j]) continue;
            ans[i][j] = cost;
            if (grid[x][y] == step) {
                queue.unshift([
                    i,
                    j
                ]);
            } else {
                queue.push([
                    i,
                    j
                ]);
            }
        }
    }
    return ans[m - 1][n - 1];
}
```

### Go

> 源码：[1368 Minimum Cost to Make at Least One Valid Path in a Grid.go](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/

func minCost(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	q := doublylinkedlist.New()
	q.Add([]int{0, 0, 0})
	dirs := [][]int{{0, 0}, {0, 1}, {0, -1}, {1, 0}, {-1, 0}}
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}
	for !q.Empty() {
		v, _ := q.Get(0)
		p := v.([]int)
		q.Remove(0)
		i, j, d := p[0], p[1], p[2]
		if i == m-1 && j == n-1 {
			return d
		}
		if vis[i][j] {
			continue
		}
		vis[i][j] = true
		for k := 1; k <= 4; k++ {
			x, y := i+dirs[k][0], j+dirs[k][1]
			if x >= 0 && x < m && y >= 0 && y < n {
				if grid[i][j] == k {
					q.Insert(0, []int{x, y, d})
				} else {
					q.Add([]int{x, y, d + 1})
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1368 Minimum Cost to Make at Least One Valid Path in a Grid.rs](./1368%20Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let target = (grid.len() - 1, grid.first().map_or(0, Vec::len) - 1);
        let mut result = 0;
        let mut queue = VecDeque::new();
        let mut current = (0, 0);

        while let Some(direction) = grid.get_mut(current.0).and_then(|row| row.get_mut(current.1)) {
            if current == target {
                return result;
            }

            queue.push_back(current);

            current = match mem::replace(direction, 0) {
                1 => (current.0, current.1 + 1),
                2 => (current.0, current.1.wrapping_sub(1)),
                3 => (current.0 + 1, current.1),
                _ => (current.0.wrapping_sub(1), current.1),
            };
        }

        loop {
            result += 1;

            for _ in 0..queue.len() {
                let current = queue.pop_front().unwrap();

                for mut neighbor in [
                    (current.0.wrapping_sub(1), current.1),
                    (current.0, current.1.wrapping_sub(1)),
                    (current.0, current.1 + 1),
                    (current.0 + 1, current.1),
                ] {
                    while let Some(state) = grid
                        .get_mut(neighbor.0)
                        .and_then(|row| row.get_mut(neighbor.1))
                        .filter(|state| **state != 0)
                    {
                        if neighbor == target {
                            return result;
                        }

                        queue.push_back(neighbor);

                        neighbor = match mem::replace(state, 0) {
                            1 => (neighbor.0, neighbor.1 + 1),
                            2 => (neighbor.0, neighbor.1.wrapping_sub(1)),
                            3 => (neighbor.0 + 1, neighbor.1),
                            _ => (neighbor.0.wrapping_sub(1), neighbor.1),
                        };
                    }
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
- 题目来源：[力扣中文 #1368](https://leetcode.cn/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/) · [LeetCode #1368](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/description/)。
