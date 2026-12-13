# [778. 水位上升的泳池中游泳 (Swim in Rising Water)](https://leetcode.cn/problems/swim-in-rising-water/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`极小化极大`、`数组`、`二分查找`、`矩阵`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/swim-in-rising-water/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swim-in-rising-water/description/) | 源码：[JavaScript](./778%20Swim%20in%20Rising%20Water.js) · [Go](./778%20Swim%20in%20Rising%20Water.go) · [Rust](./778%20Swim%20in%20Rising%20Water.rs)

## 题目描述

<p>在一个 <code>n x n</code>&nbsp;的整数矩阵&nbsp;<code>grid</code> 中，每一个方格的值 <code>grid[i][j]</code> 表示位置 <code>(i, j)</code> 的平台高度。</p>

<p>当开始下雨时，在时间为&nbsp;<code>t</code>&nbsp;时，水池中的水位为&nbsp;<code>t</code>&nbsp;。你可以从一个平台游向四周相邻的任意一个平台，但是前提是此时水位必须同时淹没这两个平台。假定你可以瞬间移动无限距离，也就是默认在方格内部游动是不耗时的。当然，在你游泳的时候你必须待在坐标方格里面。</p>

<p>你从坐标方格的左上平台&nbsp;<code>(0，0)</code> 出发。返回 <em>你到达坐标方格的右下平台&nbsp;<code>(n-1, n-1)</code>&nbsp;所需的最少时间 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/swim1-grid.jpg" /></p>

<pre>
<strong>输入:</strong> grid = [[0,2],[1,3]]
<strong>输出:</strong> 3
<strong>解释:</strong>
时间为0时，你位于坐标方格的位置为 <code>(0, 0)。</code>
此时你不能游向任意方向，因为四个相邻方向平台的高度都大于当前时间为 0 时的水位。
等时间到达 3 时，你才可以游向平台 (1, 1). 因为此时的水位是 3，坐标方格中的平台没有比水位 3 更高的，所以你可以游向坐标方格中的任意位置
</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/swim2-grid-1.jpg" /></p>

<pre>
<strong>输入:</strong> grid = [[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]
<strong>输出:</strong> 16
<strong>解释: </strong>最终的路线用加粗进行了标记。
我们必须等到时间为 16，此时才能保证平台 (0, 0) 和 (4, 4) 是连通的
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;&nbsp;n<sup>2</sup></code></li>
	<li><code>grid[i][j]</code>&nbsp;中每个值&nbsp;<strong>均无重复</strong></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 水位随时间上涨，时刻 $t$ 只能走高度 $\le t$ 的格子，求从左上到右下的最早时刻。高度是 $0..n^2-1$ 的排列，可按高度从低到高加入格子。
>
> 加入高度为 $t$ 的格并与已加入的四邻连通后，若起点与终点连通，则 $t$ 就是答案。并查集维护连通。
>
> 先把高度映射到坐标，再按 $t$ 递增合并。时间 $O(n^2 \alpha)$。

我们可以将每个位置 $(i, j)$ 映射为一个编号 $id = i \times n + j$，并使用并查集维护连通分量。

我们首先用一个一维数组 $hi$ 记录每个高度对应的位置编号，即 $hi[h]$ 表示高度为 $h$ 的位置编号。

然后我们从高度 $0$ 开始遍历到高度 $n^2 - 1$，对于每个高度 $t$，我们将位置 $hi[t]$ 与其四个相邻且高度不超过 $t$ 的位置进行合并。如果合并后，位置 $0$ 和位置 $n^2 - 1$ 连通了，那么我们就找到了最小的时间 $t$，返回 $t$ 即可。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n^2)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: Union Find

> **Thinking**
>
> At time $t$ we may walk cells $\le t$. Heights are a permutation of $0..n^2-1$, so add cells in height order.
>
> When the cell of height $t$ is unioned with already-present neighbors, the first time start meets end is the answer.
>
> Map height to id, then union as $t$ grows. $O(n^2 \alpha)$.

We can map each position $(i, j)$ to an ID $id = i \times n + j$, and use a union-find data structure to maintain connected components.

First, we use a one-dimensional array $hi$ to record the position ID corresponding to each height, i.e., $hi[h]$ represents the position ID with height $h$.

Then we traverse from height $0$ to height $n^2 - 1$. For each height $t$, we merge position $hi[t]$ with its four adjacent positions that have heights not exceeding $t$. If after merging, position $0$ and position $n^2 - 1$ are connected, then we have found the minimum time $t$, and we return $t$.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度矩阵 grid"]) --> A["记录各高度对应坐标并初始化并查集"]
    A --> B["按水位 t = 0..n²-1 顺序激活格子"]
    B --> C["将高度为 t 的格与四周高度 ≤ t 的邻格合并"]
    C --> D{"起点 (0,0) 与终点 (n-1,n-1) 连通?"}
    D -->|"是"| Z(["返回当前水位时刻 t"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[778 Swim in Rising Water.js](./778%20Swim%20in%20Rising%20Water.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/swim-in-rising-water/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function swimInWater(grid) {
    const n = grid.length;
    const m = n * n;
    const p = Array.from({
        length: m
    }, (_, i)=>i);
    const hi = new Array(m);
    const find = (x)=>p[x] === x ? x : p[x] = find(p[x]);
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            hi[grid[i][j]] = i * n + j;
        }
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    for(let t = 0; t < m; ++t){
        const id = hi[t];
        const x = Math.floor(id / n);
        const y = id % n;
        for(let k = 0; k < 4; ++k){
            const nx = x + dirs[k];
            const ny = y + dirs[k + 1];
            if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] <= t) {
                p[find(x * n + y)] = find(nx * n + ny);
            }
        }
        if (find(0) === find(m - 1)) {
            return t;
        }
    }
    return 0;
}
```

### Go

> 源码：[778 Swim in Rising Water.go](./778%20Swim%20in%20Rising%20Water.go)

```go
// @desc see:https://leetcode.com/problems/swim-in-rising-water/description/

func swimInWater(grid [][]int) int {
	n := len(grid)
	m := n * n
	p := make([]int, m)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	hi := make([]int, m)
	for i := range grid {
		for j, h := range grid[i] {
			hi[h] = i*n + j
		}
	}
	dirs := []int{-1, 0, 1, 0, -1}
	for t := 0; t < m; t++ {
		id := hi[t]
		x, y := id/n, id%n
		for k := 0; k < 4; k++ {
			nx, ny := x+dirs[k], y+dirs[k+1]
			if nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] <= t {
				a := find(x*n + y)
				b := find(nx*n + ny)
				p[a] = b
			}
		}
		if find(0) == find(m-1) {
			return t
		}
	}
	return 0
}
```

### Rust

> 源码：[778 Swim in Rising Water.rs](./778%20Swim%20in%20Rising%20Water.rs)

```rust
// @desc see:https://leetcode.com/problems/swim-in-rising-water/description/

impl Solution {
    pub fn swim_in_water(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let m = n * n;
        let mut p: Vec<usize> = (0..m).collect();
        let mut hi = vec![0usize; m];

        for i in 0..n {
            for j in 0..n {
                hi[grid[i][j] as usize] = i * n + j;
            }
        }

        fn find(x: usize, p: &mut Vec<usize>) -> usize {
            if p[x] != x {
                p[x] = find(p[x], p);
            }
            p[x]
        }

        let dirs = [-1isize, 0, 1, 0, -1];

        for t in 0..m {
            let id = hi[t];
            let x = id / n;
            let y = id % n;

            for k in 0..4 {
                let nx = x as isize + dirs[k];
                let ny = y as isize + dirs[k + 1];
                if nx >= 0 && nx < n as isize && ny >= 0 && ny < n as isize {
                    let nx = nx as usize;
                    let ny = ny as usize;
                    if grid[nx][ny] as usize <= t {
                        let a = find(x * n + y, &mut p);
                        let b = find(nx * n + ny, &mut p);
                        p[a] = b;
                    }
                }
            }

            if find(0, &mut p) == find(m - 1, &mut p) {
                return t as i32;
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #778](https://leetcode.cn/problems/swim-in-rising-water/description/) · [LeetCode #778](https://leetcode.com/problems/swim-in-rising-water/description/)。
