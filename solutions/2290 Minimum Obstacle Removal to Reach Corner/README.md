# [2290. 到达角落需要移除障碍物的最小数目 (Minimum Obstacle Removal to Reach Corner)](https://leetcode.cn/problems/minimum-obstacle-removal-to-reach-corner/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`、`矩阵`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-obstacle-removal-to-reach-corner/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/description/) | 源码：[JavaScript](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.js) · [Go](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.go) · [Rust](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>grid</code> ，数组大小为 <code>m x n</code> 。每个单元格都是两个值之一：</p>

<ul>
	<li><code>0</code> 表示一个 <strong>空</strong> 单元格，</li>
	<li><code>1</code> 表示一个可以移除的 <strong>障碍物</strong> 。</li>
</ul>

<p>你可以向上、下、左、右移动，从一个空单元格移动到另一个空单元格。</p>

<p>现在你需要从左上角&nbsp;<code>(0, 0)</code> 移动到右下角 <code>(m - 1, n - 1)</code> ，返回需要移除的障碍物的 <strong>最小</strong> 数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio-1.png" style="width: 605px; height: 246px;" /></p>

<pre>
<strong>输入：</strong>grid = [[0,1,1],[1,1,0],[1,1,0]]
<strong>输出：</strong>2
<strong>解释：</strong>可以移除位于 (0, 1) 和 (0, 2) 的障碍物来创建从 (0, 0) 到 (2, 2) 的路径。
可以证明我们至少需要移除两个障碍物，所以返回 2 。
注意，可能存在其他方式来移除 2 个障碍物，创建出可行的路径。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example1drawio.png" style="width: 405px; height: 246px;" /></p>

<pre>
<strong>输入：</strong>grid = [[0,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0]]
<strong>输出：</strong>0
<strong>解释：</strong>不移除任何障碍物就能从 (0, 0) 到 (2, 4) ，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> <strong>或</strong> <code>1</code></li>
	<li><code>grid[0][0] == grid[m - 1][n - 1] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：双端队列 BFS

> **思考**
>
> 从左上走到右下，进入障碍格算一次移除，求最少移除次数。 $mn \le 10^5$，不能按障碍子集搜索。空地边权为 $0$、障碍边权为 $1$，这是 $0$-$1$ 最短路，可用双端队列 BFS。
>
> 走到空地时把新点放队首（代价不变），走到障碍时放队尾（代价加一）。首次到达终点即为最少移除。格子至多入队常数次。

本题实际上也是最短路模型，只不过求解的是移除障碍物的最小数目。

在一个边权只有 $0$, $1$ 的无向图中搜索最短路径可以使用双端队列进行 $\textit{BFS}$。其原理是当前可以扩展到的点的权重为 $0$ 时，将其加入队首；权重为 $1$ 时，将其加入队尾。

> 如果某条边权值为 $0$，那么新拓展出的节点权值就和当前队首节点权值相同，显然可以作为下一次拓展的起点。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

相似题目：

- [1368. 使网格图至少有一条有效路径的最小代价](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1368.Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid/README.md)

## Solution Explanation (English)

### Solution 1: Double-Ended Queue BFS

> **Thinking**
>
> We walk from the top-left to the bottom-right; entering an obstacle costs one removal. $mn \le 10^5$ forbids searching subsets. Empty cells have weight $0$ and obstacles weight $1$, so this is a $0$-$1$ shortest path for a deque BFS.
>
> Push a neighbor to the front when the cell is empty, and to the back when it is an obstacle. The first time we reach the exit is the minimum number of removals.

This problem is essentially a shortest path model, but we need to find the minimum number of obstacles to remove.

In an undirected graph with edge weights of only $0$ and $1$, we can use a double-ended queue to perform BFS. The principle is that if the weight of the current point that can be expanded is $0$, it is added to the front of the queue; if the weight is $1$, it is added to the back of the queue.

> If the weight of an edge is $0$, then the newly expanded node has the same weight as the current front node, and it can obviously be used as the starting point for the next expansion.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

Similar problems:

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1368.Minimum%20Cost%20to%20Make%20at%20Least%20One%20Valid%20Path%20in%20a%20Grid/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入障碍矩阵 grid"]) --> A["距离矩阵置 ∞，起点 (0,0) 入双端队列"]
    A --> B["队首弹出当前格 (x, y)"]
    B --> C["枚举四连通邻格 (nx, ny)"]
    C --> D{"新代价 dist + grid[nx][ny] 更小?"}
    D -->|"是"| E["更新距离：空地入队首，障碍入队尾"]
    D -->|"否"| C
    E --> B
    B -->|"队列为空"| Z(["返回终点最小移除障碍数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2290 Minimum Obstacle Removal to Reach Corner.js](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumObstacles(grid) {
    const m = grid.length, n = grid[0].length;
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
    let ans = Array.from({
        length: m
    }, (v)=>new Array(n).fill(Infinity));
    ans[0][0] = 0;
    let deque = [
        [
            0,
            0
        ]
    ];
    while(deque.length){
        let [x, y] = deque.shift();
        for (let [dx, dy] of dirs){
            let [i, j] = [
                x + dx,
                y + dy
            ];
            if (i < 0 || i > m - 1 || j < 0 || j > n - 1) continue;
            const cost = grid[i][j];
            if (ans[x][y] + cost >= ans[i][j]) continue;
            ans[i][j] = ans[x][y] + cost;
            deque.push([
                i,
                j
            ]);
        }
    }
    return ans[m - 1][n - 1];
}
```

### Go

> 源码：[2290 Minimum Obstacle Removal to Reach Corner.go](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.go)

```go
// @desc see:https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/description/

func minimumObstacles(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	q := doublylinkedlist.New()
	type tuple struct{ i, j, k int }
	q.Add(tuple{0, 0, 0})
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for {
		v, _ := q.Get(0)
		p := v.(tuple)
		q.Remove(0)
		i, j, k := p.i, p.j, p.k
		if i == m-1 && j == n-1 {
			return k
		}
		if vis[i][j] {
			continue
		}
		vis[i][j] = true
		for h := 0; h < 4; h++ {
			x, y := i+dirs[h], j+dirs[h+1]
			if x >= 0 && x < m && y >= 0 && y < n {
				if grid[x][y] == 0 {
					q.Insert(0, tuple{x, y, k})
				} else {
					q.Add(tuple{x, y, k + 1})
				}
			}
		}
	}
}
```

### Rust

> 源码：[2290 Minimum Obstacle Removal to Reach Corner.rs](./2290%20Minimum%20Obstacle%20Removal%20to%20Reach%20Corner.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn minimum_obstacles(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let target = (rows as i32 - 1, columns as i32 - 1);
        let mut distance = 0;
        let mut queue_1 = VecDeque::new();
        let mut queue_2 = VecDeque::new();
        let mut node = (0_i32, 0_i32);

        loop {
            for neighbor in [
                (node.0.wrapping_sub(1), node.1),
                (node.0, node.1.wrapping_sub(1)),
                (node.0, node.1 + 1),
                (node.0 + 1, node.1),
            ] {
                if neighbor == target {
                    return distance;
                }

                if let Some(state) = grid
                    .get_mut(neighbor.0 as usize)
                    .and_then(|row| row.get_mut(neighbor.1 as usize))
                {
                    let queue = match *state {
                        0 => &mut queue_1,
                        1 => &mut queue_2,
                        _ => continue,
                    };

                    *state = 2;
                    queue.push_back((neighbor.0, neighbor.1));
                }
            }

            if queue_1.is_empty() {
                mem::swap(&mut queue_1, &mut queue_2);
                distance += 1;
            }

            node = queue_1.pop_front().unwrap();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2290](https://leetcode.cn/problems/minimum-obstacle-removal-to-reach-corner/description/) · [LeetCode #2290](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/description/)。
