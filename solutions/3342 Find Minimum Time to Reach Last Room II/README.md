# [3342. 到达最后一个房间的最少时间 II (Find Minimum Time to Reach Last Room II)](https://leetcode.cn/problems/find-minimum-time-to-reach-last-room-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`矩阵`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-time-to-reach-last-room-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/) | 源码：[JavaScript](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.js) · [Go](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.go) · [Rust](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.rs)

## 题目描述

<p>有一个地窖，地窖中有&nbsp;<code>n x m</code>&nbsp;个房间，它们呈网格状排布。</p>

<p>给你一个大小为&nbsp;<code>n x m</code>&nbsp;的二维数组&nbsp;<code>moveTime</code>&nbsp;，其中&nbsp;<code>moveTime[i][j]</code>&nbsp;表示在这个时刻 <strong>以后</strong> 你才可以 <strong>开始</strong>&nbsp;往这个房间 <strong>移动</strong>&nbsp;。你在时刻 <code>t = 0</code> 时从房间 <code>(0, 0)</code> 出发，每次可以移动到 <strong>相邻</strong>&nbsp;的一个房间。在 <strong>相邻</strong>&nbsp;房间之间移动需要的时间为：第一次花费 1 秒，第二次花费 2 秒，第三次花费 1 秒，第四次花费 2 秒……如此 <strong>往复</strong>&nbsp;。</p>

<p>请你返回到达房间&nbsp;<code>(n - 1, m - 1)</code>&nbsp;所需要的&nbsp;<strong>最少</strong>&nbsp;时间。</p>

<p>如果两个房间有一条公共边（可以是水平的也可以是竖直的），那么我们称这两个房间是 <strong>相邻</strong>&nbsp;的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>moveTime = [[0,4],[4,4]]</span></p>

<p><b>输出：</b>7</p>

<p><strong>解释：</strong></p>

<p>需要花费的最少时间为 7 秒。</p>

<ul>
	<li>在时刻&nbsp;<code>t == 4</code>&nbsp;，从房间&nbsp;<code>(0, 0)</code> 移动到房间&nbsp;<code>(1, 0)</code>&nbsp;，花费 1 秒。</li>
	<li>在时刻&nbsp;<code>t == 5</code>&nbsp;，从房间&nbsp;<code>(1, 0)</code>&nbsp;移动到房间&nbsp;<code>(1, 1)</code>&nbsp;，花费 2 秒。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>moveTime = [[0,0,0,0],[0,0,0,0]]</span></p>

<p><b>输出：</b>6</p>

<p><strong>解释：</strong></p>

<p>需要花费的最少时间为 6 秒。</p>

<ul>
	<li>在时刻&nbsp;<code>t == 0</code>&nbsp;，从房间&nbsp;<code>(0, 0)</code> 移动到房间&nbsp;<code>(1, 0)</code>&nbsp;，花费 1 秒。</li>
	<li>在时刻&nbsp;<code>t == 1</code>&nbsp;，从房间&nbsp;<code>(1, 0)</code>&nbsp;移动到房间&nbsp;<code>(1, 1)</code>&nbsp;，花费 2 秒。</li>
	<li>在时刻&nbsp;<code>t == 3</code>&nbsp;，从房间&nbsp;<code>(1, 1)</code> 移动到房间&nbsp;<code>(1, 2)</code>&nbsp;，花费 1 秒。</li>
	<li>在时刻&nbsp;<code>t == 4</code>&nbsp;，从房间&nbsp;<code>(1, 2)</code>&nbsp;移动到房间&nbsp;<code>(1, 3)</code>&nbsp;，花费 2 秒。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>moveTime = [[0,1],[1,2]]</span></p>

<p><b>输出：</b>4</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == moveTime.length &lt;= 750</code></li>
	<li><code>2 &lt;= m == moveTime[i].length &lt;= 750</code></li>
	<li><code>0 &lt;= moveTime[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 与 I 相比，奇偶步交替耗时 $1$ 与 $2$，且网格更大。最短路模型不变，只是边权变成 $\max(\textit{moveTime}[x][y],d)+(i+j)\bmod 2+1$。
>
> $(i+j)\bmod 2$ 恰为到达 $(i,j)$ 后下一步的奇偶：从 $(0,0)$ 出发，下一步耗时 $1$，再下一步耗时 $2$，与坐标奇偶一致。
>
> 仍用 Dijkstra 按时间松弛；终点首次出堆即为答案。

我们定义一个二维数组 $\textit{dist}$，其中 $\textit{dist}[i][j]$ 表示从起点到达房间 $(i, j)$ 所需的最少时间。初始时，我们将 $\textit{dist}$ 数组中的所有元素设为无穷大，然后将起点 $(0, 0)$ 的 $\textit{dist}$ 值设为 $0$。

我们使用优先队列 $pq$ 存储每一个状态，其中每个状态由三个值 $(d, i, j)$ 组成，表示从起点到达房间 $(i, j)$ 所需的时间为 $d$。初始时，我们将起点 $(0, 0, 0)$ 加入到 $pq$ 中。

在每一次迭代中，我们取出 $pq$ 中的队首元素 $(d, i, j)$，如果 $(i, j)$ 是终点，那么我们返回 $d$。如果 $d$ 大于 $\textit{dist}[i][j]$，那么我们跳过这个状态。否则，我们枚举 $(i, j)$ 的四个相邻位置 $(x, y)$，如果 $(x, y)$ 在地图内，那么我们计算从 $(i, j)$ 到 $(x, y)$ 的最终时间 $t = \max(\textit{moveTime}[x][y], \textit{dist}[i][j]) + (i + 2) \bmod 2 + 1$，如果 $t$ 小于 $\textit{dist}[x][y]$，那么我们更新 $\textit{dist}[x][y]$ 的值，并将 $(t, x, y)$ 加入到 $pq$ 中。

时间复杂度 $O(nm \log (nm))$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别是地图的行数和列数。

## Solution Explanation (English)

### Solution 1: Dijkstra's Algorithm

> **Thinking**
>
> Compared with part I, odd and even steps cost $1$ and $2$, and the grid is larger. The shortest-path model is unchanged; the edge weight is $\max(\textit{moveTime}[x][y],d)+(i+j)\bmod 2+1$.
>
> $(i+j)\bmod 2$ is the parity of the next step after arriving at $(i,j)$: from $(0,0)$ the first step costs $1$ and the next costs $2$.
>
> Dijkstra still relaxes on time; the first pop of the destination is the answer.

We define a two-dimensional array $\textit{dist}$, where $\textit{dist}[i][j]$ represents the minimum time required to reach room $(i, j)$ from the starting point. Initially, we set all elements in the $\textit{dist}$ array to infinity, and then set the $\textit{dist}$ value of the starting point $(0, 0)$ to $0$.

We use a priority queue $pq$ to store each state, where each state consists of three values $(d, i, j)$, representing the time $d$ required to reach room $(i, j)$ from the starting point. Initially, we add the starting point $(0, 0, 0)$ to $pq$.

In each iteration, we take the front element $(d, i, j)$ from $pq$. If $(i, j)$ is the endpoint, we return $d$. If $d$ is greater than $\textit{dist}[i][j]$, we skip this state. Otherwise, we enumerate the four adjacent positions $(x, y)$ of $(i, j)$. If $(x, y)$ is within the map, we calculate the final time $t$ from $(i, j)$ to $(x, y)$ as $t = \max(\textit{moveTime}[x][y], \textit{dist}[i][j]) + (i + j) \bmod 2 + 1$. If $t$ is less than $\textit{dist}[x][y]$, we update the value of $\textit{dist}[x][y]$ and add $(t, x, y)$ to $pq$.

The time complexity is $O(nm \log (nm))$, and the space complexity is $O(nm)$, where $n$ and $m$ are the number of rows and columns of the map, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 moveTime"]) --> A["初始化 dist 矩阵与小根堆，起点 (0, 0, 0) 入堆"]
    A --> B["弹出当前最早时间状态 (d, i, j)"]
    B --> C{"到达终点 (n-1, m-1)?"}
    C -->|"是"| Z(["直接返回 d"])
    C -->|"否"| D["计算下一步耗时 step = (i + j) mod 2 + 1"]
    D --> E["对邻居 (x, y) 松弛：t = max(d, moveTime[x][y]) + step"]
    E --> F{"t 小于 dist[x][y]?"}
    F -->|"是"| G["更新 dist[x][y] = t 并入堆"]
    F -->|"否"| B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3342 Find Minimum Time to Reach Last Room II.js](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/
 */

/**
 * @param {number[][]} moveTime
 * @return {number}
 */
function minTimeToReach(moveTime) {
    const n = moveTime.length;
    const m = moveTime[0].length;
    const dist = Array.from({
        length: n
    }, ()=>Array(m).fill(Infinity));
    dist[0][0] = 0;
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        0,
        0
    ]);
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(!pq.isEmpty()){
        const [d, i, j] = pq.dequeue();
        if (d > dist[i][j]) continue;
        if (i === n - 1 && j === m - 1) return d;
        for(let k = 0; k < 4; k++){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < n && y >= 0 && y < m) {
                const t = Math.max(moveTime[x][y], d) + (i + j) % 2 + 1;
                if (t < dist[x][y]) {
                    dist[x][y] = t;
                    pq.enqueue([
                        t,
                        x,
                        y
                    ]);
                }
            }
        }
    }
    return -1;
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

> 源码：[3342 Find Minimum Time to Reach Last Room II.go](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/

func minTimeToReach(moveTime [][]int) int {
	n, m := len(moveTime), len(moveTime[0])
	dist := make([][]int, n)
	for i := range dist {
		dist[i] = make([]int, m)
		for j := range dist[i] {
			dist[i][j] = math.MaxInt32
		}
	}
	dist[0][0] = 0

	pq := &hp{}
	heap.Init(pq)
	heap.Push(pq, tuple{0, 0, 0})

	dirs := []int{-1, 0, 1, 0, -1}
	for {
		p := heap.Pop(pq).(tuple)
		d, i, j := p.dis, p.x, p.y

		if i == n-1 && j == m-1 {
			return d
		}
		if d > dist[i][j] {
			continue
		}

		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < m {
				t := max(moveTime[x][y], dist[i][j]) + (i+j)%2 + 1
				if dist[x][y] > t {
					dist[x][y] = t
					heap.Push(pq, tuple{t, x, y})
				}
			}
		}
	}
}

type tuple struct{ dis, x, y int }
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].dis < h[j].dis }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() (v any)      { a := *h; *h, v = a[:len(a)-1], a[len(a)-1]; return }
```

### Rust

> 源码：[3342 Find Minimum Time to Reach Last Room II.rs](./3342%20Find%20Minimum%20Time%20to%20Reach%20Last%20Room%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time_to_reach(move_time: Vec<Vec<i32>>) -> i32 {
        let (n, m) = (move_time.len(), move_time[0].len());
        let mut dist = vec![vec![i32::MAX; m]; n];
        dist[0][0] = 0;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0usize, 0usize)));
        const DIRS: [(isize, isize); 4] = [(-1, 0), (0, 1), (1, 0), (0, -1)];

        while let Some(Reverse((d, i, j))) = pq.pop() {
            if i == n - 1 && j == m - 1 {
                return d;
            }
            if d > dist[i][j] {
                continue;
            }
            for &(di, dj) in &DIRS {
                let x = i as isize + di;
                let y = j as isize + dj;
                if x >= 0 && x < n as isize && y >= 0 && y < m as isize {
                    let (x, y) = (x as usize, y as usize);
                    let t = move_time[x][y].max(d) + ((i + j) % 2) as i32 + 1;
                    if dist[x][y] > t {
                        dist[x][y] = t;
                        pq.push(Reverse((t, x, y)));
                    }
                }
            }
        }
        unreachable!()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3342](https://leetcode.cn/problems/find-minimum-time-to-reach-last-room-ii/description/) · [LeetCode #3342](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/)。
