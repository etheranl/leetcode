# [2814. 避免淹死并到达目的地的最短时间 (Minimum Time Takes to Reach Destination Without Drowning) 🔒](https://leetcode.cn/problems/minimum-time-takes-to-reach-destination-without-drowning/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-takes-to-reach-destination-without-drowning/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/) | 源码：[JavaScript](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.js) · [Go](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.go) · [Rust](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.rs)

## 题目描述

<p>现给定一个 <code>n * m</code> 的索引从 <strong>0</strong> 开始的二维字符串网格 <code>land</code>，目前你站在为&nbsp;<code>"S"</code> 的单元格上，你需要到达为&nbsp;<code>"D"</code> 的单元格。在这片区域上还有另外三种类型的单元格：</p>

<ul>
	<li><code>"."</code>：这些单元格是空的。</li>
	<li><code>"X"</code>：这些单元格是石头。</li>
	<li><code>"*"</code>：这些单元格被淹没了。</li>
</ul>

<p>每秒钟，你可以移动到与当前单元格共享边的单元格（如果它存在）。此外，每秒钟，与被淹没的单元格共享边的每个 <strong>空单元格</strong> 也会被淹没。</p>

<p>在你的旅程中，有两个需要注意的问题：</p>

<ul>
	<li>你不能踩在石头单元格上。</li>
	<li>你不能踩在被淹没的单元格上，因为你会淹死（同时，你也不能踩在在你踩上时会被淹没的单元格上）。</li>
</ul>

<p>返回从起始位置到达目标位置所需的 <strong>最小</strong> 时间（以秒为单位），如果不可能达到目标位置，则返回 <code>-1</code>。</p>

<p><strong>注意</strong>，目标位置永远不会被淹没。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>land = [["D",".","*"],[".",".","."],[".","S","."]]
<b>输出：</b>3
<strong>解释：</strong>下面的图片逐秒模拟了土地的变化。蓝色的单元格被淹没，灰色的单元格是石头。
 图片（0）显示了初始状态，图片（3）显示了当我们到达目标时的最终状态。正如你所看到的，我们需要 3 秒才能到达目标位置，答案是 3。
可以证明 3 是从 S 到 D 所需的最小时间。
</pre>

<p><img alt="" src="./images/ex1.png" style="padding: 5px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 600px; height: 111px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>land = [["D","X","*"],[".",".","."],[".",".","S"]]
<b>输出：</b>-1
<b>解释：</b>下面的图片逐秒模拟了土地的变化。蓝色的单元格被淹没，灰色的单元格是石头。
图片（0）显示了初始状态。正如你所看到的，无论我们选择哪条路径，我们都会在第三秒淹没。并且从 S 到 D 的最小路径需要 4 秒。
所以答案是 -1。
</pre>

<p><img alt="" src="./images/ex2-2.png" style="padding: 7px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 600px; height: 107px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>land = [["D",".",".",".","*","."],[".","X",".","X",".","."],[".",".",".",".","S","."]]
<b>输出：</b>6
<b>解释：</b>可以证明我们可以在 6 秒内到达目标位置。同时也可以证明 6 是从 S 到 D 所需的最小秒数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n, m &lt;= 100</code></li>
	<li><code>land</code>&nbsp;只由&nbsp;<code>"S"</code>, <code>"D"</code>, <code>"."</code>, <code>"*"</code> 和&nbsp;<code>"X"</code>&nbsp;组成。</li>
	<li><strong>恰好</strong>有一个单元格等于&nbsp;<code>"S"</code>。</li>
	<li><strong>恰好</strong>有一个单元格等于 <code>"D"</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：两次 BFS

> **思考**
>
> 水域每秒扩张，人不能踏入已淹没的格子。先对所有水域做多源 BFS，得到每格被淹时刻 $g[i][j]$；再从起点 BFS，仅当邻格满足 $g[x][y]>t+1$ 时才可在时刻 $t+1$ 进入，从而把动态洪水约束化为静态距离比较。

我们先跑一次 BFS，求出每个点到水域的最短距离，记录在数组 $g$ 中。然后再跑一次 BFS，从单元格 $(s_i, s_j)$ 出发，求出到达目标单元格 $(d_i, d_j)$ 的最短距离。在此过程中，如果当前单元格 $(i, j)$ 的相邻单元格 $(x, y)$ 满足 $g[x][y] \gt t + 1$，那么我们就可以从 $(x, y)$ 走到 $(i, j)$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是数组 $\textit{land}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Two BFS Traversals

> **Thinking**
>
> Water spreads one step per second, and the walker cannot enter a flooded cell. A first multi-source BFS stores the flood time $g[i][j]$ of every cell. A second BFS from the start advances to a neighbor only when $g[x][y]>t+1$, turning the flood constraint into a static comparison.

First, we run a BFS (Breadth-First Search) to calculate the shortest distance from each cell to the water, and record it in the array $g$. Then, we run another BFS starting from the cell $(s_i, s_j)$ to find the shortest distance to the target cell $(d_i, d_j)$. During this process, if the adjacent cell $(x, y)$ of the current cell $(i, j)$ satisfies $g[x][y] > t + 1$, then we can move from $(x, y)$ to $(i, j)$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the array $\textit{land}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地图 land"]) --> A["所有水域入队做多源 BFS 求淹没时刻 g"]
    A --> B["从起点出发按时刻 t 做第二轮 BFS"]
    B --> C["枚举四邻格 (x, y)"]
    C --> D{"为终点或未淹没空地 g[x][y] 大于 t+1?"}
    D -->|"是"| E["到终点则返回 t+1，否则标记并入队"]
    D -->|"否"| C
    E --> B
    B -->|"队列为空"| Z(["无法到达返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2814 Minimum Time Takes to Reach Destination Without Drowning.js](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/
 */

function minimumSeconds(land) {
    const m = land.length;
    const n = land[0].length;
    const g = Array(m).fill(0).map(()=>Array(n).fill(1 << 30));
    const vis = Array(m).fill(0).map(()=>Array(n).fill(false));
    const q = [];
    let [si, sj] = [
        0,
        0
    ];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            const c = land[i][j];
            if (c === '*') {
                q.push([
                    i,
                    j
                ]);
            } else if (c === 'S') {
                [si, sj] = [
                    i,
                    j
                ];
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
    for(let t = 0; q.length; ++t){
        for(let k = q.length; k; --k){
            const [i, j] = q.shift();
            g[i][j] = t;
            for(let d = 0; d < 4; ++d){
                const [x, y] = [
                    i + dirs[d],
                    j + dirs[d + 1]
                ];
                if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && 'S.'.includes(land[x][y])) {
                    vis[x][y] = true;
                    q.push([
                        x,
                        y
                    ]);
                }
            }
        }
    }
    q.push([
        si,
        sj
    ]);
    for(let i = 0; i < m; ++i){
        vis[i].fill(false);
    }
    vis[si][sj] = true;
    for(let t = 0; q.length; ++t){
        for(let k = q.length; k; --k){
            const [i, j] = q.shift();
            if (land[i][j] === 'D') {
                return t;
            }
            for(let d = 0; d < 4; ++d){
                const [x, y] = [
                    i + dirs[d],
                    j + dirs[d + 1]
                ];
                if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && g[x][y] > t + 1 && 'D.'.includes(land[x][y]) && t + 1 < g[x][y]) {
                    vis[x][y] = true;
                    q.push([
                        x,
                        y
                    ]);
                }
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[2814 Minimum Time Takes to Reach Destination Without Drowning.go](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/

func minimumSeconds(land [][]string) int {
	m, n := len(land), len(land[0])
	vis := make([][]bool, m)
	g := make([][]int, m)
	q := [][2]int{}
	var si, sj int
	for i, row := range land {
		vis[i] = make([]bool, n)
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = 1 << 30
		}
		for j, c := range row {
			if c == "*" {
				q = append(q, [2]int{i, j})
			} else if c == "S" {
				si, sj = i, j
			}
		}
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for t := 0; len(q) > 0; t++ {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			i, j := p[0], p[1]
			g[i][j] = t
			for d := 0; d < 4; d++ {
				x, y := i+dirs[d], j+dirs[d+1]
				if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] {
					empty := land[x][y] == "."
					start := land[x][y] == "S"
					if empty || start {
						vis[x][y] = true
						q = append(q, [2]int{x, y})
					}
				}
			}
		}
	}
	q = append(q, [2]int{si, sj})
	vis = make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}
	vis[si][sj] = true
	for t := 0; len(q) > 0; t++ {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			i, j := p[0], p[1]
			if land[i][j] == "D" {
				return t
			}
			for d := 0; d < 4; d++ {
				x, y := i+dirs[d], j+dirs[d+1]
				if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && g[x][y] > t+1 {
					empty := land[x][y] == "."
					dest := land[x][y] == "D"
					if empty || dest {
						vis[x][y] = true
						q = append(q, [2]int{x, y})
					}
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[2814 Minimum Time Takes to Reach Destination Without Drowning.rs](./2814%20Minimum%20Time%20Takes%20to%20Reach%20Destination%20Without%20Drowning.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_seconds(land: Vec<Vec<String>>) -> i32 {
        let m = land.len();
        let n = land[0].len();
        let mut vis = vec![vec![false; n]; m];
        let mut g = vec![vec![i32::MAX; n]; m];
        let mut q = VecDeque::new();
        let mut si = 0;
        let mut sj = 0;
        for (i, row) in land.iter().enumerate() {
            for (j, c) in row.iter().enumerate() {
                if c == "*" {
                    q.push_back((i, j));
                    vis[i][j] = true;
                } else if c == "S" {
                    si = i;
                    sj = j;
                }
            }
        }
        let dirs = [-1isize, 0, 1, 0, -1];
        let mut t = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let (i, j) = q.pop_front().unwrap();
                g[i][j] = t;
                for d in 0..4 {
                    let x = i as isize + dirs[d];
                    let y = j as isize + dirs[d + 1];
                    if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                        let (x, y) = (x as usize, y as usize);
                        if !vis[x][y] && (land[x][y] == "." || land[x][y] == "S") {
                            vis[x][y] = true;
                            q.push_back((x, y));
                        }
                    }
                }
            }
            t += 1;
        }

        vis.iter_mut().for_each(|row| row.fill(false));
        vis[si][sj] = true;
        q.push_back((si, sj));
        t = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let (i, j) = q.pop_front().unwrap();
                if land[i][j] == "D" {
                    return t;
                }
                for d in 0..4 {
                    let x = i as isize + dirs[d];
                    let y = j as isize + dirs[d + 1];
                    if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                        let (x, y) = (x as usize, y as usize);
                        if !vis[x][y]
                            && g[x][y] > t + 1
                            && (land[x][y] == "." || land[x][y] == "D")
                        {
                            vis[x][y] = true;
                            q.push_back((x, y));
                        }
                    }
                }
            }
            t += 1;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2814](https://leetcode.cn/problems/minimum-time-takes-to-reach-destination-without-drowning/description/) · [LeetCode #2814](https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/)。
