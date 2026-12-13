# [3604. 有向图中到达终点的最少时间 (Minimum Time to Reach Destination in Directed Graph)](https://leetcode.cn/problems/minimum-time-to-reach-destination-in-directed-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-reach-destination-in-directed-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/) | 源码：[JavaScript](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.js) · [Go](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.go) · [Rust](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个&nbsp;<strong>有向&nbsp;</strong>图，图中有 <code>n</code> 个节点，编号从 0 到 <code>n - 1</code>。图由一个二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, start<sub>i</sub>, end<sub>i</sub>]</code> 表示从节点 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的一条边，该边&nbsp;<strong>只能&nbsp;</strong>在满足 <code>start<sub>i</sub> &lt;= t &lt;= end<sub>i</sub></code>&nbsp;的整数时间 <code>t</code> 使用。</p>

<p>你在时间 0 从在节点 0 出发。</p>

<p>在一个时间单位内，你可以：</p>

<ul>
	<li>停留在当前节点不动，或者</li>
	<li>如果当前时间 <code>t</code> 满足 <code>start<sub>i</sub> &lt;= t &lt;= end<sub>i</sub></code>，则从当前节点沿着出边的方向移动。</li>
</ul>

<p>返回到达节点 <code>n - 1</code> 所需的&nbsp;<strong>最小&nbsp;</strong>时间。如果不可能，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, edges = [[0,1,0,1],[1,2,2,5]]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-06-at-004535.png" style="width: 150px; height: 141px;" /></p>

<p>最佳路径为：</p>

<ul>
	<li>在时间 <code>t = 0</code>，走边 <code>(0 → 1)</code>，该边在 0 到 1 的时间段内可用。你在时间 <code>t = 1</code> 到达节点 1，然后等待直到 <code>t = 2</code>。</li>
	<li>在时间 <code>t = <code>2</code></code>，走边 <code>(1 → 2)</code>，该边在 2 到 5 的时间段内可用。你在时间 3 到达节点 2。</li>
</ul>

<p>因此，到达节点 2 的最小时间是 3。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, edges = [[0,1,0,3],[1,3,7,8],[0,2,1,5],[2,3,4,7]]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p><img src="./images/screenshot-2025-06-06-at-004757.png" style="width: 170px; height: 219px;" /></p>

<p>最佳路径为：</p>

<ul>
	<li>在节点 0 等待直到时间 <code>t = 1</code>，然后走边 <code>(0 → 2)</code>，该边在 1 到 5 的时间段内可用。你在 <code>t = 2</code> 到达节点 2。</li>
	<li>在节点 2 等待直到时间 <code>t = 4</code>，然后走边 <code>(2 → 3)</code>，该边在 4 到 7 的时间段内可用。你在 <code>t = 5</code> 到达节点 3。</li>
</ul>

<p>因此，到达节点 3 的最小时间是 5。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, edges = [[1,0,1,3],[1,2,3,5]]</span></p>

<p><strong>输出:</strong> <span class="example-io">-1</span></p>

<p><strong>解释:</strong></p>

<p><img src="./images/screenshot-2025-06-06-at-004914.png" style="width: 150px; height: 145px;" /></p>

<ul>
	<li>由于节点 0 没有出边，因此无法到达节点 2。输出为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, start<sub>i</sub>, end<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 边仅在时间窗 $[\textit{start},\textit{end}]$ 内可走，忽略窗口的 BFS 会得到错误到达时刻。需要的是到达各点的最早时间。
>
> 若在时刻 $t$ 到达 $u$，沿边 $(u,v,s,e)$ 须在 $\max(t,s)$ 出发且该时刻不超过 $e$，于是到达 $v$ 的时间为 $\max(t,s)+1$；若已错过窗口则该边不可用。
>
> 这是带时间约束的最短路。用堆按到达时间弹出节点，松弛合法出边，首次到达 $n-1$ 即为答案；若堆空则返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Edges are usable only in $[\textit{start},\textit{end}]$. A BFS that ignores windows yields the wrong arrival time. We need the earliest time to each vertex.
>
> Arriving at $u$ at time $t$, an edge $(u,v,s,e)$ is taken at $\max(t,s)$ provided that instant is at most $e$, so $v$ is reached at $\max(t,s)+1$. A missed window discards the edge.
>
> This is shortest paths with time windows. A heap pops vertices by arrival time and relaxes legal outgoing edges. The first time $n-1$ is dequeued is the answer; an empty heap means $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与带时间窗有向边"]) --> A["构建邻接表记录出边 (v, start, end)"]
    A --> B["初始化最小堆 Dijkstra 将 (0, 0) 入堆"]
    B --> C{"堆为空或堆顶节点为 n-1?"}
    C -->|"是"| Z(["返回到达 n-1 最早时刻或 -1"])
    C -->|"否"| D["弹出堆顶 (t, u) 并枚举其出边"]
    D --> E{"t ≤ end?"}
    E -->|"是"| F["计算到达时间 max(t, start) + 1 并松弛入堆"]
    E -->|"否"| C
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3604 Minimum Time to Reach Destination in Directed Graph.js](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var minTime = function(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, s, e] of edges) {
    adj[u].push([v, s, e]);
  }

  const best = new Float64Array(n);
  best.fill(Infinity);
  best[0] = 0;

  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0]);

  while (heap.size) {
    const [curr, u] = heap.pop();
    if (curr !== best[u]) continue;
    if (u === n - 1) return curr;
    for (const [v, s, e] of adj[u]) {
      if (curr > e) continue;
      const next = (curr > s ? curr : s) + 1;
      if (next < best[v]) {
        best[v] = next;
        heap.push([next, v]);
      }
    }
  }
  return -1;
};
```

### Go

> 源码：[3604 Minimum Time to Reach Destination in Directed Graph.go](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/

import "math"

type dijkstraItem3604 struct {
	t, u int
}

type dijkstraHeap3604 []dijkstraItem3604

func (h *dijkstraHeap3604) push(v dijkstraItem3604) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i].t >= (*h)[p].t {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *dijkstraHeap3604) pop() dijkstraItem3604 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	n := len(s)
	if n > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && s[l].t < s[best].t {
				best = l
			}
			if r < n && s[r].t < s[best].t {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func minTime(n int, edges [][]int) int {
	type edge struct {
		v, s, e int
	}
	adj := make([][]edge, n)
	for _, ed := range edges {
		adj[ed[0]] = append(adj[ed[0]], edge{ed[1], ed[2], ed[3]})
	}

	best := make([]int, n)
	for i := range best {
		best[i] = math.MaxInt
	}
	best[0] = 0

	var h dijkstraHeap3604
	h.push(dijkstraItem3604{0, 0})

	for len(h) > 0 {
		cur := h.pop()
		curr, u := cur.t, cur.u
		if curr != best[u] {
			continue
		}
		if u == n-1 {
			return curr
		}
		for _, ed := range adj[u] {
			if curr > ed.e {
				continue
			}
			next := max(curr, ed.s) + 1
			if next < best[ed.v] {
				best[ed.v] = next
				h.push(dijkstraItem3604{next, ed.v})
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[3604 Minimum Time to Reach Destination in Directed Graph.rs](./3604%20Minimum%20Time%20to%20Reach%20Destination%20in%20Directed%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            adj[e[0] as usize].push((e[1] as usize, e[2], e[3]));
        }

        let mut best = vec![i32::MAX; n];
        best[0] = 0;
        let mut heap = BinaryHeap::new();
        heap.push(Reverse((0i32, 0usize)));

        while let Some(Reverse((curr, u))) = heap.pop() {
            if curr != best[u] {
                continue;
            }
            if u == n - 1 {
                return curr;
            }
            for &(v, s, e) in &adj[u] {
                if curr > e {
                    continue;
                }
                let next = curr.max(s) + 1;
                if next < best[v] {
                    best[v] = next;
                    heap.push(Reverse((next, v)));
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
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3604](https://leetcode.cn/problems/minimum-time-to-reach-destination-in-directed-graph/description/) · [LeetCode #3604](https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/)。
