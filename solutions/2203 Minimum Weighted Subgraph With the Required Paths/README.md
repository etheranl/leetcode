# [2203. 包含要求路径的最小带权子图 (Minimum Weighted Subgraph With the Required Paths)](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/) | 源码：[JavaScript](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.js) · [Go](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.go) · [Rust](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，它表示一个 <strong>带权有向</strong> 图的节点数，节点编号为&nbsp;<code>0</code> 到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [from<sub>i</sub>, to<sub>i</sub>, weight<sub>i</sub>]</code>&nbsp;，表示从&nbsp;<code>from<sub>i</sub></code>&nbsp;到&nbsp;<code>to<sub>i</sub></code>&nbsp;有一条边权为&nbsp;<code>weight<sub>i</sub></code>&nbsp;的 <strong>有向</strong> 边。</p>

<p>最后，给你三个 <strong>互不相同</strong>&nbsp;的整数&nbsp;<code>src1</code>&nbsp;，<code>src2</code>&nbsp;和&nbsp;<code>dest</code>&nbsp;，表示图中三个不同的点。</p>

<p>请你从图中选出一个 <b>边权和最小</b>&nbsp;的子图，使得从 <code>src1</code>&nbsp;和 <code>src2</code>&nbsp;出发，在这个子图中，都 <strong>可以</strong>&nbsp;到达 <code>dest</code>&nbsp;。如果这样的子图不存在，请返回 <code>-1</code>&nbsp;。</p>

<p><strong>子图</strong>&nbsp;中的点和边都应该属于原图的一部分。子图的边权和定义为它所包含的所有边的权值之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio.png" style="width: 263px; height: 250px;" /></p>

<pre>
<b>输入：</b>n = 6, edges = [[0,2,2],[0,5,6],[1,0,3],[1,4,5],[2,1,1],[2,3,3],[2,3,4],[3,4,2],[4,5,1]], src1 = 0, src2 = 1, dest = 5
<b>输出：</b>9
<strong>解释：</strong>
上图为输入的图。
蓝色边为最优子图之一。
注意，子图 [[1,0,3],[0,5,6]] 也能得到最优解，但无法在满足所有限制的前提下，得到更优解。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2-1drawio.png" style="width: 350px; height: 51px;" /></p>

<pre>
<b>输入：</b>n = 3, edges = [[0,1,1],[2,1,1]], src1 = 0, src2 = 1, dest = 2
<b>输出：</b>-1
<strong>解释：</strong>
上图为输入的图。
可以看到，不存在从节点 1 到节点 2 的路径，所以不存在任何子图满足所有限制。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub>, src1, src2, dest &lt;= n - 1</code></li>
	<li><code>from<sub>i</sub> != to<sub>i</sub></code></li>
	<li><code>src1</code>&nbsp;，<code>src2</code>&nbsp;和&nbsp;<code>dest</code>&nbsp;两两不同。</li>
	<li><code>1 &lt;= weight[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举三条最短路的交汇点

> **思考**
>
> 需要一张同时包含 $\textit{src}_1 \to \textit{dest}$ 与 $\textit{src}_2 \to \textit{dest}$ 的子图，且权和最小。分别取两条最短路再并起来，会在交汇之前重复计权，也不保证全局最优。 $n, m \le 10^5$，不能枚举子图。
>
> 两条路径最终都到达 $\textit{dest}$，因此必有某个交汇点 $p$（可以就是 $\textit{dest}$）。最优子图由三条最短路拼成： $\textit{src}_1 \to p$、 $\textit{src}_2 \to p$ 以及 $p \to \textit{dest}$。
>
> 为此在原图上从 $\textit{src}_1$、 $\textit{src}_2$ 各跑一次 Dijkstra，再把边反向后从 $\textit{dest}$ 跑一次，得到 $d_1$、 $d_2$、 $d_3$。枚举每个点作为 $p$，取 $d_1[p]+d_2[p]+d_3[p]$ 的最小值；若仍为无穷则不存在。

最短路问题。

我们假设从 $\textit{src1}$ 出发到 $\textit{dest}$ 的一条最短路径为 $A$，从 $\textit{src2}$ 出发到 $\textit{dest}$ 的一条最短路径为 $B$。

$A$, $B$ 两条路径一定存在着公共点 $p$，因为 $\textit{dest}$ 一定是其中一个公共点。那么问题可以转换为求以下三条路径和的最小值：

1. 从 $\textit{src1}$ 到 $p$ 的最短路
1. 从 $\textit{src2}$ 到 $p$ 的最短路
1. 从 $p$ 到 $\textit{dest}$ 的最短路（这里我们可以将原图的所有边反向，然后转换为从 $\textit{dest}$ 到 $p$ 的最短路）

我们进行三次 Dijkstra 算法，就可以求出 $\textit{src1}$, $\textit{src2}$, $\textit{dest}$ 到其他点的最短路径。

公共点可以有多个，因此我们在 $[0,n)$ 范围内枚举公共点 $p$，找出边权之和最小的值即可。

时间复杂度 $O(m \log n)$。其中 m 表示数组 $\textit{edges}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a minimum-weight subgraph that contains both $\textit{src}_1 \to \textit{dest}$ and $\textit{src}_2 \to \textit{dest}$. Taking two shortest paths independently double-counts the shared suffix and is not always optimal. $n, m \le 10^5$, so enumerating subgraphs is impossible.
>
> Both paths end at $\textit{dest}$, so they meet at some vertex $p$ (possibly $\textit{dest}$ itself). The optimum is the sum of three shortest paths: $\textit{src}_1 \to p$, $\textit{src}_2 \to p$, and $p \to \textit{dest}$.
>
> Run Dijkstra from $\textit{src}_1$ and $\textit{src}_2$ on the original graph, and from $\textit{dest}$ on the reversed graph. Enumerate $p$ and take $\min(d_1[p]+d_2[p]+d_3[p])$, or $-1$ if the value stays infinite.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边集 edges、src1、src2 与 dest"]) --> A["构建正向图与反向图邻接表"]
    A --> B["正向图分别从 src1、src2 跑 Dijkstra 得 d1、d2"]
    B --> C["反向图从 dest 跑 Dijkstra 得 d3"]
    C --> D["枚举交汇点 p，计算 min(d1[p] + d2[p] + d3[p])"]
    D --> E{"最小总权值为无穷大?"}
    E -->|"是"| F(["返回 -1"])
    E -->|"否"| Z(["返回最小权值和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2203 Minimum Weighted Subgraph With the Required Paths.js](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} src1
 * @param {number} src2
 * @param {number} dest
 * @return {number}
 */
var minimumWeight = function(n, edges, src1, src2, dest) {
  const forwardGraph = Array.from({ length: n }, () => []);
  const reverseGraph = Array.from({ length: n }, () => []);

  for (const [from, to, weight] of edges) {
    forwardGraph[from].push([to, weight]);
    reverseGraph[to].push([from, weight]);
  }

  const distFromSrc1 = dijkstra(forwardGraph, src1);
  const distFromSrc2 = dijkstra(forwardGraph, src2);
  const distToDest = dijkstra(reverseGraph, dest);
  let minWeight = Infinity;
  for (let i = 0; i < n; i++) {
    if (distFromSrc1[i] !== Infinity && distFromSrc2[i] !== Infinity
        && distToDest[i] !== Infinity) {
      minWeight = Math.min(minWeight, distFromSrc1[i] + distFromSrc2[i] + distToDest[i]);
    }
  }

  return minWeight === Infinity ? -1 : minWeight;

  function dijkstra(graph, start) {
    const distances = new Array(n).fill(Infinity);
    distances[start] = 0;
    const pq = new _PQ((a, b) => a[0] - b[0]);
    pq.enqueue([0, start]);

    while (!pq.isEmpty()) {
      const [dist, node] = pq.dequeue();
      if (dist > distances[node]) continue;

      for (const [next, weight] of graph[node]) {
        if (distances[next] > dist + weight) {
          distances[next] = dist + weight;
          pq.enqueue([distances[next], next]);
        }
      }
    }

    return distances;
  }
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
```

### Go

> 源码：[2203 Minimum Weighted Subgraph With the Required Paths.go](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/

import (
	"container/heap"
	"math"
)

type weightEdge struct {
	to     int
	weight int64
}

type weightState struct {
	dist int64
	node int
}

type weightHeap []weightState

func (h weightHeap) Len() int            { return len(h) }
func (h weightHeap) Less(i, j int) bool  { return h[i].dist < h[j].dist }
func (h weightHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *weightHeap) Push(x interface{}) { *h = append(*h, x.(weightState)) }
func (h *weightHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minimumWeight(n int, edges [][]int, src1 int, src2 int, dest int) int64 {
	const inf = int64(math.MaxInt64)
	forwardGraph := make([][]weightEdge, n)
	reverseGraph := make([][]weightEdge, n)

	for _, e := range edges {
		from, to, w := e[0], e[1], int64(e[2])
		forwardGraph[from] = append(forwardGraph[from], weightEdge{to, w})
		reverseGraph[to] = append(reverseGraph[to], weightEdge{from, w})
	}

	dijkstra := func(graph [][]weightEdge, start int) []int64 {
		distances := make([]int64, n)
		for i := range distances {
			distances[i] = inf
		}
		distances[start] = 0
		pq := &weightHeap{{0, start}}
		heap.Init(pq)

		for pq.Len() > 0 {
			cur := heap.Pop(pq).(weightState)
			if cur.dist > distances[cur.node] {
				continue
			}
			for _, next := range graph[cur.node] {
				nd := cur.dist + next.weight
				if nd < distances[next.to] {
					distances[next.to] = nd
					heap.Push(pq, weightState{nd, next.to})
				}
			}
		}
		return distances
	}

	distFromSrc1 := dijkstra(forwardGraph, src1)
	distFromSrc2 := dijkstra(forwardGraph, src2)
	distToDest := dijkstra(reverseGraph, dest)

	minWeight := inf
	for i := 0; i < n; i++ {
		if distFromSrc1[i] < inf && distFromSrc2[i] < inf && distToDest[i] < inf {
			total := distFromSrc1[i] + distFromSrc2[i] + distToDest[i]
			if total < minWeight {
				minWeight = total
			}
		}
	}

	if minWeight == inf {
		return -1
	}
	return minWeight
}
```

### Rust

> 源码：[2203 Minimum Weighted Subgraph With the Required Paths.rs](./2203%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;
use std::mem;

struct Item {
    distance: u64,
    node: usize,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    fn dijkstra(graph: &[Vec<(u32, u32)>], start: u32, distances: &mut [u64], queue: &mut BinaryHeap<Item>) {
        let start = start as usize;

        distances[start] = 0;

        let mut item = Item {
            distance: 0,
            node: start,
        };

        'outer: loop {
            for &(neighbor, weight) in &graph[item.node] {
                let neighbor = neighbor as usize;
                let candidate_distance = item.distance + u64::from(weight);
                let distance = &mut distances[neighbor];

                if candidate_distance < *distance {
                    *distance = candidate_distance;

                    queue.push(Item {
                        distance: candidate_distance,
                        node: neighbor,
                    });
                }
            }

            loop {
                if let Some(next_item) = queue.pop() {
                    if next_item.distance == distances[next_item.node] {
                        item = next_item;

                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }
    }

    pub fn minimum_weight(n: i32, edges: Vec<Vec<i32>>, src1: i32, src2: i32, dest: i32) -> i64 {
        let n = n.cast_unsigned() as usize;

        // Build forward graph.

        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in &edges {
            let [from, to, weight] = <[_; 3]>::map(edge.as_slice().try_into().ok().unwrap(), i32::cast_unsigned);

            graph[from as usize].push((to, weight));
        }

        // Calculate forward distances.

        let mut distances = vec![u64::MAX; n * 2].into_boxed_slice();
        let (distances_1, distances_2) = distances.split_at_mut(n);
        let mut queue = BinaryHeap::new();

        Self::dijkstra(&graph, src1.cast_unsigned(), distances_1, &mut queue);
        Self::dijkstra(&graph, src2.cast_unsigned(), distances_2, &mut queue);

        distances_1
            .iter_mut()
            .zip(&mut *distances_2)
            .for_each(|(target, source)| *target = target.saturating_add(mem::replace(source, u64::MAX)));

        // Build backward graph.

        graph.iter_mut().for_each(Vec::clear);

        for edge in &edges {
            let [from, to, weight] = <[_; 3]>::map(edge.as_slice().try_into().ok().unwrap(), i32::cast_unsigned);

            graph[to as usize].push((from, weight));
        }

        drop(edges);

        // Calculate backward distances.

        Self::dijkstra(&graph, dest.cast_unsigned(), distances_2, &mut queue);

        distances_1
            .iter()
            .zip(&*distances_2)
            .fold(u64::MAX, |distance, (&x, &y)| distance.min(x.saturating_add(y))) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2203](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths/description/) · [LeetCode #2203](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/)。
