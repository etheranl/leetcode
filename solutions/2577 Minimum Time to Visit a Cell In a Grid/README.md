# [2577. 在网格图中访问一个格子的最少时间 (Minimum Time to Visit a Cell In a Grid)](https://leetcode.cn/problems/minimum-time-to-visit-a-cell-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`、`矩阵`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-visit-a-cell-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/description/) | 源码：[JavaScript](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.js) · [Go](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.go) · [Rust](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵&nbsp;<code>grid</code>&nbsp;，每个元素都为 <strong>非负</strong>&nbsp;整数，其中&nbsp;<code>grid[row][col]</code>&nbsp;表示可以访问格子&nbsp;<code>(row, col)</code>&nbsp;的&nbsp;<strong>最早</strong>&nbsp;时间。也就是说当你访问格子&nbsp;<code>(row, col)</code>&nbsp;时，最少已经经过的时间为&nbsp;<code>grid[row][col]</code>&nbsp;。</p>

<p>你从 <strong>最左上角</strong>&nbsp;出发，出发时刻为 <code>0</code>&nbsp;，你必须一直移动到上下左右相邻四个格子中的 <strong>任意</strong>&nbsp;一个格子（即不能停留在格子上）。每次移动都需要花费 1 单位时间。</p>

<p>请你返回 <strong>最早</strong>&nbsp;到达右下角格子的时间，如果你无法到达右下角的格子，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/yetgriddrawio-8.png" /></p>

<pre>
<b>输入：</b>grid = [[0,1,3,2],[5,1,2,5],[4,3,8,6]]
<b>输出：</b>7
<b>解释：</b>一条可行的路径为：
- 时刻 t = 0 ，我们在格子 (0,0) 。
- 时刻 t = 1 ，我们移动到格子 (0,1) ，可以移动的原因是 grid[0][1] &lt;= 1 。
- 时刻 t = 2 ，我们移动到格子 (1,1) ，可以移动的原因是 grid[1][1] &lt;= 2 。
- 时刻 t = 3 ，我们移动到格子 (1,2) ，可以移动的原因是 grid[1][2] &lt;= 3 。
- 时刻 t = 4 ，我们移动到格子 (1,1) ，可以移动的原因是 grid[1][1] &lt;= 4 。
- 时刻 t = 5 ，我们移动到格子 (1,2) ，可以移动的原因是 grid[1][2] &lt;= 5 。
- 时刻 t = 6 ，我们移动到格子 (1,3) ，可以移动的原因是 grid[1][3] &lt;= 6 。
- 时刻 t = 7 ，我们移动到格子 (2,3) ，可以移动的原因是 grid[2][3] &lt;= 7 。
最终到达时刻为 7 。这是最早可以到达的时间。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/yetgriddrawio-9.png" style="width: 151px; height: 151px;" /></p>

<pre>
<b>输入：</b>grid = [[0,2,4],[3,2,1],[1,0,4]]
<b>输出：</b>-1
<b>解释：</b>没法从左上角按题目规定走到右下角。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 1000</code></li>
	<li><code>4 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>grid[0][0] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：最短路 + 优先队列（小根堆）

> **思考**
>
> 进入格子的时刻必须不小于其上数字，每步耗时 $1$，可在已访问格子间来回等待。起点的两邻若都大于 $1$，则第一步都走不出去。
>
> 其余情形总能靠来回把奇偶调整到合法到达时刻。这是带等待的最短路：小根堆按到达时间扩展。若 $t+1$ 已不小于格子值则下一步即 $t+1$；否则等到 $\textit{grid}[x][y]$，并在与 $t+1$ 奇偶不同时再多等一秒。

我们观察发现，如果在格子 $(0, 0)$ 处无法移动，即 $\textit{grid}[0][1] \gt 1$ 且 $\textit{grid}[1][0] \gt 1$，那么我们在格子 $(0, 0)$ 无法再移动，此时返回 $-1$ 即可。而对于其他情况，我们都可以移动。

接下来，我们定义 $\textit{dist}[i][j]$ 表示 $(i, j)$ 处的最早到达时间，初始时 $\textit{dist}[0][0] = 0$，而其他位置的 $\textit{dist}$ 均初始化为 $\infty$。

我们使用优先队列（小根堆）来维护当前可以移动的格子，优先队列中的元素为 $(\textit{dist}[i][j], i, j)$，即 $(\textit{dist}[i][j], i, j)$ 表示 $(i, j)$ 处的最早到达时间。

我们每次从优先队列中取出当前最早到达的格子 $(t, i, j)$，如果 $(i, j)$ 为 $(m - 1, n - 1)$，那么我们直接返回 $t$ 即可，否则，我们遍历 $(i, j)$ 的上下左右四个相邻格子 $(x, y)$，如果 $t + 1 \lt \textit{grid}[x][y]$，那么我们移动到 $(x, y)$ 的时间 $nt = \textit{grid}[x][y] + (\textit{grid}[x][y] - (t + 1)) \bmod 2$，此时我们可以通过反复移动将时间拉长至不小于 $\textit{grid}[x][y]$，这取决于 $t + 1$ 和 $\textit{grid}[x][y]$ 距离的奇偶性。否则，我们移动到 $(x, y)$ 的时间 $nt = t + 1$。如果 $nt \lt \textit{dist}[x][y]$，那么我们更新 $\textit{dist}[x][y] = nt$，并将 $(nt, x, y)$ 加入优先队列中。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Shortest Path + Priority Queue (Min Heap)

> **Thinking**
>
> A cell may be entered only at time at least its value; each step costs $1$, and we may walk back and forth to wait. If both neighbours of the start exceed $1$, the first step is impossible.
>
> Otherwise parity can always be adjusted by oscillating. Dijkstra on a min-heap of arrival times: if $t+1$ is already large enough, go then; else wait until $\textit{grid}[x][y]$, plus one extra second when that instant has the wrong parity relative to $t+1$.

We observe that if we cannot move at the cell $(0, 0)$, i.e., $\textit{grid}[0][1] > 1$ and $\textit{grid}[1][0] > 1$, then we cannot move at the cell $(0, 0)$ anymore, and we should return $-1$. For other cases, we can move.

Next, we define $\textit{dist}[i][j]$ to represent the earliest arrival time at $(i, j)$. Initially, $\textit{dist}[0][0] = 0$, and the $\textit{dist}$ of other positions are all initialized to $\infty$.

We use a priority queue (min heap) to maintain the cells that can currently move. The elements in the priority queue are $(\textit{dist}[i][j], i, j)$, i.e., $(\textit{dist}[i][j], i, j)$ represents the earliest arrival time at $(i, j)$.

Each time we take out the cell $(t, i, j)$ that can arrive the earliest from the priority queue. If $(i, j)$ is $(m - 1, n - 1)$, then we directly return $t$. Otherwise, we traverse the four adjacent cells $(x, y)$ of $(i, j)$, which are up, down, left, and right. If $t + 1 < \textit{grid}[x][y]$, then the time $nt = \textit{grid}[x][y] + (\textit{grid}[x][y] - (t + 1)) \bmod 2$ to move to $(x, y)$. At this time, we can repeatedly move to extend the time to no less than $\textit{grid}[x][y]$, depending on the parity of the distance between $t + 1$ and $\textit{grid}[x][y]$. Otherwise, the time $nt = t + 1$ to move to $(x, y)$. If $nt < \textit{dist}[x][y]$, then we update $\textit{dist}[x][y] = nt$, and add $(nt, x, y)$ to the priority queue.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维时间矩阵 grid"]) --> A{"起点右方与下方格均大于 1?"}
    A -->|"是"| Z1(["无法离开起点，返回 -1"])
    A -->|"否"| B["建小根堆入队起点 (0, 0, 0) 并初始化 dist"]
    B --> C["弹出当前最小到达时间状态 (t, x, y)"]
    C --> D{"是否已抵达终点 (m-1, n-1)?"}
    D -->|"是"| Z2(["返回最少访问时间 t"])
    D -->|"否"| E["枚举四邻 (nx, ny)，算合法时刻 nt"]
    E --> F["若需等待且奇偶性不符则再多等 1 秒并入堆"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2577 Minimum Time to Visit a Cell In a Grid.js](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumTime(grid) {
    if (grid[0][1] > 1 && grid[1][0] > 1) return -1;

    const [m, n] = [grid.length, grid[0].length];
    const DIRS = [-1, 0, 1, 0, -1];
    const q = new _PQ((a, b) => a[0] - b[0]);
    const dist = Array.from({ length: m }, () => new Array(n).fill(Number.POSITIVE_INFINITY));
    dist[0][0] = 0;
    q.enqueue([0, 0, 0]);

    while (true) {
        const [t, i, j] = q.dequeue();
        if (i === m - 1 && j === n - 1) return t;

        for (let k = 0; k < 4; k++) {
            const [x, y] = [i + DIRS[k], j + DIRS[k + 1]];
            if (x < 0 || x >= m || y < 0 || y >= n) continue;

            let nt = t + 1;
            if (nt < grid[x][y]) {
                nt = grid[x][y] + ((grid[x][y] - nt) % 2);
            }
            if (nt < dist[x][y]) {
                dist[x][y] = nt;
                q.enqueue([nt, x, y]);
            }
        }
    }
}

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
```

### Go

> 源码：[2577 Minimum Time to Visit a Cell In a Grid.go](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/description/

func minimumTime(grid [][]int) int {
	if grid[0][1] > 1 && grid[1][0] > 1 {
		return -1
	}
	m, n := len(grid), len(grid[0])
	dist := make([][]int, m)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = 1 << 30
		}
	}
	dist[0][0] = 0
	pq := hp{}
	heap.Push(&pq, tuple{0, 0, 0})
	dirs := [5]int{-1, 0, 1, 0, -1}
	for {
		p := heap.Pop(&pq).(tuple)
		i, j := p.i, p.j
		if i == m-1 && j == n-1 {
			return p.t
		}
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n {
				nt := p.t + 1
				if nt < grid[x][y] {
					nt = grid[x][y] + (grid[x][y]-nt)%2
				}
				if nt < dist[x][y] {
					dist[x][y] = nt
					heap.Push(&pq, tuple{nt, x, y})
				}
			}
		}
	}
}

type tuple struct{ t, i, j int }
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].t < h[j].t }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2577 Minimum Time to Visit a Cell In a Grid.rs](./2577%20Minimum%20Time%20to%20Visit%20a%20Cell%20In%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/description/

impl Solution {
    pub fn minimum_time(grid: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2577](https://leetcode.cn/problems/minimum-time-to-visit-a-cell-in-a-grid/description/) · [LeetCode #2577](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/description/)。
