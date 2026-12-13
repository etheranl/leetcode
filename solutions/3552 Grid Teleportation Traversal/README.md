# [3552. 网格传送门旅游 (Grid Teleportation Traversal)](https://leetcode.cn/problems/grid-teleportation-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/grid-teleportation-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/grid-teleportation-traversal/description/) | 源码：[JavaScript](./3552%20Grid%20Teleportation%20Traversal.js) · [Go](./3552%20Grid%20Teleportation%20Traversal.go) · [Rust](./3552%20Grid%20Teleportation%20Traversal.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维字符网格 <code>matrix</code>，用字符串数组表示，其中 <code>matrix[i][j]</code> 表示第 <code>i</code>&nbsp;行和第 <code>j</code>&nbsp;列处的单元格。每个单元格可以是以下几种字符之一：</p>

<ul>
	<li><code>'.'</code> 表示一个空单元格。</li>
	<li><code>'#'</code> 表示一个障碍物。</li>
	<li>一个大写字母（<code>'A'</code> 到 <code>'Z'</code>）表示一个传送门。</li>
</ul>

<p>你从左上角单元格 <code>(0, 0)</code> 出发，目标是到达右下角单元格 <code>(m - 1, n - 1)</code>。你可以从当前位置移动到相邻的单元格（上、下、左、右），移动后的单元格必须在网格边界内且不是障碍物<strong>。</strong></p>

<p>如果你踏入一个包含传送门字母的单元格，并且你之前没有使用过该传送门字母，你可以立即传送到网格中另一个具有相同字母的单元格。这次传送不计入移动次数，但每个字母对应的传送门在旅程中&nbsp;<strong>最多&nbsp;</strong>只能使用一次。</p>

<p>返回到达右下角单元格所需的&nbsp;<strong>最少&nbsp;</strong>移动次数。如果无法到达目的地，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = ["A..",".A.","..."]</span></p>

<p><strong>输出：</strong> 2</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/example04140.png" style="width: 151px; height: 151px;" /></p>

<ul>
	<li>在第一次移动之前，从 <code>(0, 0)</code> 传送到 <code>(1, 1)</code>。</li>
	<li>第一次移动，从 <code>(1, 1)</code> 移动到 <code>(1, 2)</code>。</li>
	<li>第二次移动，从 <code>(1, 2)</code> 移动到 <code>(2, 2)</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [".#...",".#.#.",".#.#.","...#."]</span></p>

<p><strong>输出：</strong> <span class="example-io">13</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/ezgifcom-animated-gif-maker.gif" style="width: 251px; height: 201px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == matrix.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= n == matrix[i].length &lt;= 10<sup>3</sup></code></li>
	<li><code>matrix[i][j]</code> 是 <code>'#'</code>、<code>'.'</code> 或一个大写英文字母。</li>
	<li><code>matrix[0][0]</code> 不是障碍物。</li>
</ul>

## 解题思路（中文）

### 方法一：0-1 BFS

> **思考**
>
> 普通四向移动代价为 $1$，同字母传送代价为 $0$，且墙不可入。这是边权仅含 $0$、 $1$ 的最短路，0-1 BFS 优于通用 Dijkstra。
>
> 传送门按字母建表，第一次走到某字母时把该字母全部出口从队头扩展并把该字母从表中删除，避免重复传送。队尾放普通一步，队头放零代价传送。

我们可以使用 0-1 BFS 来解决这个问题。我们从左上角单元格开始，使用双端队列来存储当前单元格的坐标。每次从队列中取出一个单元格，我们会检查它的四个相邻单元格，如果相邻单元格是空单元格且没有被访问过，我们就将它加入队列，并更新它的距离。

如果相邻单元格是一个传送门，我们就将它加入队列的前面，并更新它的距离。我们还需要维护一个字典来存储每个传送门的位置，以便在使用传送门时能够快速找到它们。

我们还需要一个二维数组来存储每个单元格的距离，初始值为无穷大。我们将起点的距离设置为 0，然后开始 BFS。

在 BFS 的过程中，我们会检查每个单元格是否是终点，如果是，就返回它的距离。如果队列为空，说明无法到达终点，返回 -1。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: 0-1 BFS

> **Thinking**
>
> A four-neighbor step costs $1$ and a same-letter teleport costs $0$; walls are blocked. Shortest paths on $0$-$1$ weights are a 0-1 BFS rather than a general Dijkstra.
>
> Index portals by letter. The first time a letter is reached, push every other portal of that letter to the front of the deque and drop the letter so it is never reused. Ordinary steps go to the back.

We can use 0-1 BFS to solve this problem. We start from the top-left cell and use a double-ended queue to store the coordinates of the current cell. Each time we dequeue a cell, we check its four adjacent cells. If an adjacent cell is an empty cell and has not been visited, we add it to the queue and update its distance.

If an adjacent cell is a portal, we add it to the front of the queue and update its distance. We also need to maintain a dictionary to store the positions of each portal so that we can quickly find them when using a portal.

We also need a 2D array to store the distance for each cell, initialized to infinity. We set the distance of the starting point to 0 and then start BFS.

During the BFS process, we check whether each cell is the destination. If it is, we return its distance. If the queue is empty and the destination has not been reached, we return -1.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符网格 matrix"]) --> A["预处理各字母传送门坐标列表"]
    A --> B["从左上角入双端队列启动 0-1 BFS"]
    B --> C{"当前格为未激活字母门?"}
    C -->|"是"| D["将该字母全部出口以 0 代价加入队头并删键"]
    C -->|"否"| E["尝试四向非墙邻居以代价 1 加入队尾"]
    D --> E
    E --> F{"是否到达右下角终点?"}
    F -->|"是"| Z(["返回最短移动步数"])
    F -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3552 Grid Teleportation Traversal.js](./3552%20Grid%20Teleportation%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/grid-teleportation-traversal/description/
 */

/**
 * @param {string[]} matrix
 * @return {number}
 */
function minMoves(matrix) {
    const m = matrix.length, n = matrix[0].length;
    const g = new Map();
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const c = matrix[i][j];
            if (/^[A-Za-z]$/.test(c)) {
                if (!g.has(c)) g.set(c, []);
                g.get(c).push([
                    i,
                    j
                ]);
            }
        }
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const INF = Number.MAX_SAFE_INTEGER;
    const dist = Array.from({
        length: m
    }, ()=>Array(n).fill(INF));
    dist[0][0] = 0;
    const cap = m * n * 2 + 5;
    const dq = new Array(cap);
    let l = cap >> 1, r = cap >> 1;
    const pushFront = (v)=>{
        dq[--l] = v;
    };
    const pushBack = (v)=>{
        dq[r++] = v;
    };
    const popFront = ()=>dq[l++];
    const empty = ()=>l === r;
    pushBack([
        0,
        0
    ]);
    while(!empty()){
        const [i, j] = popFront();
        const d = dist[i][j];
        if (i === m - 1 && j === n - 1) return d;
        const c = matrix[i][j];
        if (g.has(c)) {
            for (const [x, y] of g.get(c)){
                if (d < dist[x][y]) {
                    dist[x][y] = d;
                    pushFront([
                        x,
                        y
                    ]);
                }
            }
            g.delete(c);
        }
        for(let idx = 0; idx < 4; idx++){
            const x = i + dirs[idx], y = j + dirs[idx + 1];
            if (0 <= x && x < m && 0 <= y && y < n && matrix[x][y] !== '#' && d + 1 < dist[x][y]) {
                dist[x][y] = d + 1;
                pushBack([
                    x,
                    y
                ]);
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[3552 Grid Teleportation Traversal.go](./3552%20Grid%20Teleportation%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/grid-teleportation-traversal/description/

type pair struct{ x, y int }

func minMoves(matrix []string) int {
	m, n := len(matrix), len(matrix[0])
	g := make(map[rune][]pair)
	for i := 0; i < m; i++ {
		for j, c := range matrix[i] {
			if unicode.IsLetter(c) {
				g[c] = append(g[c], pair{i, j})
			}
		}
	}
	dirs := []int{-1, 0, 1, 0, -1}
	INF := 1 << 30
	dist := make([][]int, m)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = INF
		}
	}
	dist[0][0] = 0
	q := list.New()
	q.PushBack(pair{0, 0})
	for q.Len() > 0 {
		cur := q.Remove(q.Front()).(pair)
		i, j := cur.x, cur.y
		d := dist[i][j]
		if i == m-1 && j == n-1 {
			return d
		}
		c := rune(matrix[i][j])
		if v, ok := g[c]; ok {
			for _, p := range v {
				x, y := p.x, p.y
				if d < dist[x][y] {
					dist[x][y] = d
					q.PushFront(pair{x, y})
				}
			}
			delete(g, c)
		}
		for idx := 0; idx < 4; idx++ {
			x, y := i+dirs[idx], j+dirs[idx+1]
			if 0 <= x && x < m && 0 <= y && y < n && matrix[x][y] != '#' && d+1 < dist[x][y] {
				dist[x][y] = d + 1
				q.PushBack(pair{x, y})
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[3552 Grid Teleportation Traversal.rs](./3552%20Grid%20Teleportation%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/grid-teleportation-traversal/description/

use std::collections::{HashMap, VecDeque};

impl Solution {
    pub fn min_moves(matrix: Vec<String>) -> i32 {
        let grid: Vec<&[u8]> = matrix.iter().map(|s| s.as_bytes()).collect();
        let m = grid.len();
        let n = grid[0].len();

        let mut portals: HashMap<u8, Vec<(usize, usize)>> = HashMap::new();
        for (i, row) in grid.iter().enumerate() {
            for (j, &c) in row.iter().enumerate() {
                if c.is_ascii_alphabetic() {
                    portals.entry(c).or_default().push((i, j));
                }
            }
        }

        const INF: i32 = 1 << 30;
        let mut dist = vec![vec![INF; n]; m];
        dist[0][0] = 0;

        let mut q = VecDeque::new();
        q.push_back((0usize, 0usize));
        let dirs = [-1isize, 0, 1, 0, -1];

        while let Some((i, j)) = q.pop_front() {
            let d = dist[i][j];
            if i == m - 1 && j == n - 1 {
                return d;
            }
            if let Some(list) = portals.remove(&grid[i][j]) {
                for (x, y) in list {
                    if d < dist[x][y] {
                        dist[x][y] = d;
                        q.push_front((x, y));
                    }
                }
            }
            for k in 0..4 {
                let nx = i as isize + dirs[k];
                let ny = j as isize + dirs[k + 1];
                if nx >= 0 && nx < m as isize && ny >= 0 && ny < n as isize {
                    let (nx, ny) = (nx as usize, ny as usize);
                    if grid[nx][ny] != b'#' && d + 1 < dist[nx][ny] {
                        dist[nx][ny] = d + 1;
                        q.push_back((nx, ny));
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
- 题目来源：[力扣中文 #3552](https://leetcode.cn/problems/grid-teleportation-traversal/description/) · [LeetCode #3552](https://leetcode.com/problems/grid-teleportation-traversal/description/)。
