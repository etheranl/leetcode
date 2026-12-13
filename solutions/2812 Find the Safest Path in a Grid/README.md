# [2812. 找出最安全路径 (Find the Safest Path in a Grid)](https://leetcode.cn/problems/find-the-safest-path-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`并查集`、`数组`、`二分查找`、`矩阵`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-safest-path-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-safest-path-in-a-grid/description/) | 源码：[JavaScript](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.js) · [Go](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.go) · [Rust](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n x n</code> 的二维矩阵 <code>grid</code> ，其中 <code>(r, c)</code> 表示：</p>

<ul>
	<li>如果 <code>grid[r][c] = 1</code> ，则表示一个存在小偷的单元格</li>
	<li>如果 <code>grid[r][c] = 0</code> ，则表示一个空单元格</li>
</ul>

<p>你最开始位于单元格 <code>(0, 0)</code> 。在一步移动中，你可以移动到矩阵中的任一相邻单元格，包括存在小偷的单元格。</p>

<p>矩阵中路径的 <strong>安全系数</strong> 定义为：从路径中任一单元格到矩阵中任一小偷所在单元格的 <strong>最小</strong> 曼哈顿距离。</p>

<p>返回所有通向单元格<em> </em><code>(n - 1, n - 1)</code> 的路径中的 <strong>最大安全系数</strong> 。</p>

<p>单元格 <code>(r, c)</code> 的某个 <strong>相邻</strong> 单元格，是指在矩阵中存在的 <code>(r, c + 1)</code>、<code>(r, c - 1)</code>、<code>(r + 1, c)</code> 和 <code>(r - 1, c)</code> 之一。</p>

<p>两个单元格 <code>(a, b)</code> 和 <code>(x, y)</code> 之间的 <strong>曼哈顿距离</strong> 等于 <code>| a - x | + | b - y |</code> ，其中 <code>|val|</code> 表示 <code>val</code> 的绝对值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/example1.png" style="width: 362px; height: 242px;" />
<pre>
<strong>输入：</strong>grid = [[1,0,0],[0,0,0],[0,0,1]]
<strong>输出：</strong>0
<strong>解释：</strong>从 (0, 0) 到 (n - 1, n - 1) 的每条路径都经过存在小偷的单元格 (0, 0) 和 (n - 1, n - 1) 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/example2.png" style="width: 362px; height: 242px;" />
<pre>
<strong>输入：</strong>grid = [[0,0,1],[0,0,0],[0,0,0]]
<strong>输出：</strong>2
<strong>解释：</strong>
上图所示路径的安全系数为 2：
- 该路径上距离小偷所在单元格（0，2）最近的单元格是（0，0）。它们之间的曼哈顿距离为 | 0 - 0 | + | 0 - 2 | = 2 。
可以证明，不存在安全系数更高的其他路径。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/example3.png" style="width: 362px; height: 242px;" />
<pre>
<strong>输入：</strong>grid = [[0,0,0,1],[0,0,0,0],[0,0,0,0],[1,0,0,0]]
<strong>输出：</strong>2
<strong>解释：</strong>
上图所示路径的安全系数为 2：
- 该路径上距离小偷所在单元格（0，3）最近的单元格是（1，2）。它们之间的曼哈顿距离为 | 0 - 1 | + | 3 - 2 | = 2 。
- 该路径上距离小偷所在单元格（3，0）最近的单元格是（3，2）。它们之间的曼哈顿距离为 | 3 - 3 | + | 0 - 2 | = 2 。
可以证明，不存在安全系数更高的其他路径。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length == n &lt;= 400</code></li>
	<li><code>grid[i].length == n</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>grid</code> 至少存在一个小偷</li>
</ul>

## 解题思路（中文）

### 方法一：多源 BFS + 排序 + 并查集

> **思考**
>
> 路径安全系数是其上到最近小偷的最小距离，要求最大化该值。先从所有小偷做多源 BFS 得到每格距离，再按距离从大到小把格子加入并查集；一旦起点与终点连通，当前距离即为最优安全系数。

我们可以先找出所有小偷的位置，然后从这些位置开始进行多源 BFS，得到每个位置到小偷的最短距离，然后按照距离从大到小排序，将每个位置逐个加入并查集，如果最终起点和终点在同一个连通分量中，那么当前距离就是答案。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n^2)$。

## Solution Explanation (English)

### Solution 1: BFS + Sorting + Union-Find

> **Thinking**
>
> The safeness of a path is the minimum distance to a thief on it, and we want the maximum such value. Multi-source BFS from every thief yields per-cell distances. Adding cells from large distance to small in a union-find structure, the first time start and end become connected is the answer.

We can first find out the positions of all thieves, and then start multi-source BFS from these positions to get the shortest distance from each position to the thieves. Then sort in descending order according to the distance, and add each position to the union-find set one by one. If the start and end points are in the same connected component, the current distance is the answer.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n^2)$, where $n$ is the size of the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["收集所有小偷位置入队做多源 BFS"]
    A --> B["求出每个格子到最近小偷的距离 dist"]
    B --> C["将所有坐标按 dist 从大到小排序"]
    C --> D["依次启用格子并与四邻已启用格合并并查集"]
    D --> E{"起点与终点已连通?"}
    E -->|"是"| Z(["返回当前格子的 dist"])
    E -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2812 Find the Safest Path in a Grid.js](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-safest-path-in-a-grid/description/
 */

class UnionFind {
    p;
    n;
    constructor(n){
        this.n = n;
        this.p = Array(n).fill(0).map((_, i)=>i);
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
        if (pa !== pb) {
            this.p[pa] = pb;
            this.n--;
            return true;
        }
        return false;
    }
}
/**
 * @param {number[][]} grid
 * @return {number}
 */
function maximumSafenessFactor(grid) {
    const n = grid.length;
    if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) {
        return 0;
    }
    const q = [];
    const inf = 1 << 30;
    const dist = Array(n).fill(0).map(()=>Array(n).fill(inf));
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] === 1) {
                dist[i][j] = 0;
                q.push([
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
    while(q.length){
        const [i, j] = q.shift();
        for(let k = 0; k < 4; ++k){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < n && y >= 0 && y < n && dist[x][y] === inf) {
                dist[x][y] = dist[i][j] + 1;
                q.push([
                    x,
                    y
                ]);
            }
        }
    }
    const t = [];
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            t.push([
                dist[i][j],
                i,
                j
            ]);
        }
    }
    t.sort((a, b)=>b[0] - a[0]);
    const uf = new UnionFind(n * n);
    for (const [d, i, j] of t){
        for(let k = 0; k < 4; ++k){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < n && y >= 0 && y < n && dist[x][y] >= d) {
                uf.union(i * n + j, x * n + y);
            }
        }
        if (uf.find(0) == uf.find(n * n - 1)) {
            return d;
        }
    }
    return 0;
}
```

### Go

> 源码：[2812 Find the Safest Path in a Grid.go](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/find-the-safest-path-in-a-grid/description/

type unionFind struct {
	p []int
	n int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	return &unionFind{p, n}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	if uf.find(a) == uf.find(b) {
		return false
	}
	uf.p[uf.find(a)] = uf.find(b)
	uf.n--
	return true
}

func maximumSafenessFactor(grid [][]int) int {
	n := len(grid)
	if grid[0][0] == 1 || grid[n-1][n-1] == 1 {
		return 0
	}
	q := [][2]int{}
	dist := make([][]int, n)
	const inf = 1 << 30
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = inf
		}
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				dist[i][j] = 0
				q = append(q, [2]int{i, j})
			}
		}
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		i, j := p[0], p[1]
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n && dist[x][y] == inf {
				dist[x][y] = dist[i][j] + 1
				q = append(q, [2]int{x, y})
			}
		}
	}
	t := [][3]int{}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			t = append(t, [3]int{dist[i][j], i, j})
		}
	}
	sort.Slice(t, func(i, j int) bool {
		return t[i][0] > t[j][0]
	})
	uf := newUnionFind(n * n)
	for _, p := range t {
		d, i, j := p[0], p[1], p[2]
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n && dist[x][y] >= d {
				uf.union(i*n+j, x*n+y)
			}
		}
		if uf.find(0) == uf.find(n*n-1) {
			return d
		}
	}
	return 0
}
```

### Rust

> 源码：[2812 Find the Safest Path in a Grid.rs](./2812%20Find%20the%20Safest%20Path%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-safest-path-in-a-grid/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_safeness_factor(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        if grid[0][0] == 1 || grid[n - 1][n - 1] == 1 {
            return 0;
        }

        let inf: i32 = 1 << 30;
        let mut dist = vec![vec![inf; n]; n];
        let mut q = VecDeque::new();

        for i in 0..n {
            for j in 0..n {
                if grid[i][j] == 1 {
                    dist[i][j] = 0;
                    q.push_back((i as i32, j as i32));
                }
            }
        }

        let dirs = [-1, 0, 1, 0, -1];

        while let Some((i, j)) = q.pop_front() {
            for k in 0..4 {
                let x = i + dirs[k];
                let y = j + dirs[k + 1];
                if x >= 0 && x < n as i32 && y >= 0 && y < n as i32 {
                    let (x, y) = (x as usize, y as usize);
                    let (i, j) = (i as usize, j as usize);
                    if dist[x][y] == inf {
                        dist[x][y] = dist[i][j] + 1;
                        q.push_back((x as i32, y as i32));
                    }
                }
            }
        }

        let mut t: Vec<(i32, usize, usize)> = Vec::new();
        for i in 0..n {
            for j in 0..n {
                t.push((dist[i][j], i, j));
            }
        }

        t.sort_by(|a, b| b.0.cmp(&a.0));

        let mut uf = UnionFind::new(n * n);
        let dirs = [-1, 0, 1, 0, -1];

        for (d, i, j) in t {
            for k in 0..4 {
                let x = i as i32 + dirs[k];
                let y = j as i32 + dirs[k + 1];
                if x >= 0 && x < n as i32 && y >= 0 && y < n as i32 {
                    let (x, y) = (x as usize, y as usize);
                    if dist[x][y] >= d {
                        uf.union(i * n + j, x * n + y);
                    }
                }
            }

            if uf.find(0) == uf.find(n * n - 1) {
                return d;
            }
        }

        0
    }
}

struct UnionFind {
    p: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let mut p = vec![0; n];
        for i in 0..n {
            p[i] = i;
        }
        Self { p }
    }

    fn find(&mut self, x: usize) -> usize {
        if self.p[x] != x {
            self.p[x] = self.find(self.p[x]);
        }
        self.p[x]
    }

    fn union(&mut self, a: usize, b: usize) -> bool {
        let pa = self.find(a);
        let pb = self.find(b);
        if pa == pb {
            return false;
        }
        self.p[pa] = pb;
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2812](https://leetcode.cn/problems/find-the-safest-path-in-a-grid/description/) · [LeetCode #2812](https://leetcode.com/problems/find-the-safest-path-in-a-grid/description/)。
