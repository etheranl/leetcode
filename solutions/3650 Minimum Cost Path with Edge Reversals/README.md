# [3650. 边反转的最小路径总成本 (Minimum Cost Path with Edge Reversals)](https://leetcode.cn/problems/minimum-cost-path-with-edge-reversals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-edge-reversals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/description/) | 源码：[JavaScript](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.js) · [Go](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.go) · [Rust](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个节点的有向带权图，节点编号从 <code>0</code> 到 <code>n - 1</code>。同时给你一个数组 <code>edges</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 到节点 <code>v<sub>i</sub></code> 的有向边，其成本为 <code>w<sub>i</sub></code>。</p>

<p>每个节点 <code>u<sub>i</sub></code> 都有一个 <strong>最多可使用一次</strong> 的开关：当你到达 <code>u<sub>i</sub></code> 且尚未使用其开关时，你可以对其一条入边 <code>v<sub>i</sub></code> → <code>u<sub>i</sub></code> 激活开关，将该边反转为 <code>u<sub>i</sub></code> → <code>v<sub>i</sub></code> 并&nbsp;<strong>立即&nbsp;</strong>穿过它。</p>

<p>反转仅对那一次移动有效，使用反转边的成本为 <code>2 * w<sub>i</sub></code>。</p>

<p>返回从节点 <code>0</code> 到达节点 <code>n - 1</code> 的&nbsp;<strong>最小&nbsp;</strong>总成本。如果无法到达，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, edges = [[0,1,3],[3,1,1],[2,3,4],[0,2,2]]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释: </strong></p>

<p><strong><img alt="" src="./images/e1drawio.png" style="width: 171px; height: 111px;" /></strong></p>

<ul>
	<li>使用路径 <code>0 → 1</code> (成本 3)。</li>
	<li>在节点 1，将原始边 <code>3 → 1</code> 反转为 <code>1 → 3</code> 并穿过它，成本为 <code>2 * 1 = 2</code>。</li>
	<li>总成本为 <code>3 + 2 = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, edges = [[0,2,1],[2,1,1],[1,3,1],[2,3,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>不需要反转。走路径 <code>0 → 2</code> (成本 1)，然后 <code>2 → 1</code> (成本 1)，再然后 <code>1 → 3</code> (成本 1)。</li>
	<li>总成本为 <code>1 + 1 + 1 = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 沿原方向走边权为 $w$，反向走代价为 $2w$。求 $0$ 到 $n-1$ 的最小代价。若对每条路径枚举翻转集合，边数会使方案爆炸。
>
> 把反向边显式建进图： $(u,v,w)$ 保留正向，并加 $(v,u,2w)$。问题化为普通非负权最短路。
>
> 堆优化 Dijkstra 从 $0$ 出发，首次弹出 $n-1$ 即为答案；堆空则不可达。每条原边对应两条有向边，复杂度与 $m\log m$ 同阶。

我们可以按照题目描述，构造一个有向图 $g$，其中每条边 $(u, v)$ 有两种走法：

- 直接走，花费 $w$，对应边 $(u, v)$。
- 反转走，花费 $2w$，对应边 $(v, u)$。

然后我们可以使用 Dijkstra 算法在图 $G$ 上求解从节点 $0$ 到节点 $n-1$ 的最短路径，即为所求的最小总成本。

具体地，我们定义一个优先队列 $pq$，其中每个元素为一个二元组 $(d, u)$，表示当前到达节点 $u$ 的最小花费为 $d$。我们还定义一个数组 $\textit{dist}$，其中 $\textit{dist}[u]$ 表示从节点 $0$ 到节点 $u$ 的最小花费。初始时，我们将 $\textit{dist}[0] = 0$，其他节点的花费均设为无穷大，并将 $(0, 0)$ 入队。

在每次迭代中，我们从优先队列中取出花费最小的节点 $(d, u)$，如果 $d$ 大于 $\textit{dist}[u]$，则跳过该节点。否则，我们遍历节点 $u$ 的所有邻居节点 $v$，计算通过节点 $u$ 到达节点 $v$ 的新花费 $nd = d + w$，如果 $nd$ 小于 $\textit{dist}[v]$，则更新 $\textit{dist}[v] = nd$ 并将 $(nd, v)$ 入队。

当我们取出节点 $n-1$ 时，此时的 $d$ 即为从节点 $0$ 到节点 $n-1$ 的最小总成本。如果优先队列为空且未取出节点 $n-1$，则说明无法到达节点 $n-1$，返回 -1。

时间复杂度 $O(n + m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: Dijkstra's Algorithm

> **Thinking**
>
> A forward traversal costs $w$ and a reversal costs $2w$. We want the cheapest walk from $0$ to $n-1$. Enumerating which edges to reverse is exponential.
>
> Materialize the reverse as an extra arc: keep $(u,v,w)$ and add $(v,u,2w)$. The instance becomes an ordinary nonnegative shortest-path problem.
>
> Heap Dijkstra from $0$ returns the first time $n-1$ is popped; an empty heap means unreachable. Each original edge yields two directed arcs, so the complexity tracks $m\log m$.

According to the problem description, we can construct a directed graph $g$ where each edge $(u, v)$ allows for two types of traversal:

- Direct traversal with cost $w$, corresponding to edge $(u, v)$.
- Reverse traversal with cost $2w$, corresponding to edge $(v, u)$.

Then, we can use Dijkstra's algorithm on graph $g$ to find the shortest path from node $0$ to node $n-1$, which corresponds to the minimum total cost required.

Specifically, we define a priority queue $pq$, where each element is a tuple $(d, u)$, indicating that the current minimum cost to reach node $u$ is $d$. We also define an array $\textit{dist}$, where $\textit{dist}[u]$ represents the minimum cost from node $0$ to node $u$. Initially, we set $\textit{dist}[0] = 0$, and the costs for all other nodes to infinity, then push $(0, 0)$ into the queue.

In each iteration, we extract the node $(d, u)$ with the minimum cost from the priority queue. If $d$ is greater than $\textit{dist}[u]$, we skip this node. Otherwise, we traverse all neighbors $v$ of node $u$, calculating the new cost $nd = d + w$ to reach node $v$ via node $u$. If $nd$ is less than $\textit{dist}[v]$, we update $\textit{dist}[v] = nd$ and push $(nd, v)$ into the queue.

When we extract node $n-1$, the current $d$ is the minimum total cost from node $0$ to node $n-1$. If the priority queue becomes empty and node $n-1$ has not been extracted, it implies that node $n-1$ is unreachable, so we return -1.

The time complexity is $O(n + m \log m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ refer to the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与有向边 edges"]) --> A["建图: 正向边 u → v 权 w, 反向边 v → u 权 2w"]
    A --> B["初始化 dist[0] = 0, 小根堆压入 (0, 0)"]
    B --> C{"堆非空?"}
    C -->|"否"| Z(["不可达返回 -1"])
    C -->|"是"| D["弹出最小距离节点 u"]
    D --> E{"u 等于 n - 1?"}
    E -->|"是"| F(["返回 dist[n - 1]"])
    E -->|"否"| G["松弛 u 的邻接边并更新堆"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3650 Minimum Cost Path with Edge Reversals.js](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function minCost(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, w] of edges){
        g[u].push([
            v,
            w
        ]);
        g[v].push([
            u,
            w * 2
        ]);
    }
    const dist = Array(n).fill(Infinity);
    dist[0] = 0;
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        0
    ]);
    while(!pq.isEmpty()){
        const [d, u] = pq.dequeue();
        if (d > dist[u]) {
            continue;
        }
        if (u === n - 1) {
            return d;
        }
        for (const [v, w] of g[u]){
            const nd = d + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                pq.enqueue([
                    nd,
                    v
                ]);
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

> 源码：[3650 Minimum Cost Path with Edge Reversals.go](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/description/

func minCost(n int, edges [][]int) int {
	g := make([][][2]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], [2]int{v, w})
		g[v] = append(g[v], [2]int{u, w * 2})
	}

	inf := math.MaxInt / 2
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[0] = 0

	pq := &hp{}
	heap.Init(pq)
	heap.Push(pq, pair{0, 0})

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(pair)
		d, u := cur.x, cur.i
		if d > dist[u] {
			continue
		}
		if u == n-1 {
			return d
		}
		for _, ne := range g[u] {
			v, w := ne[0], ne[1]
			if nd := d + w; nd < dist[v] {
				dist[v] = nd
				heap.Push(pq, pair{nd, v})
			}
		}
	}
	return -1
}

type pair struct{ x, i int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].x < h[j].x }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(x any)        { *h = append(*h, x.(pair)) }
func (h *hp) Pop() (x any) {
	a := *h
	x = a[len(a)-1]
	*h = a[:len(a)-1]
	return
}
```

### Rust

> 源码：[3650 Minimum Cost Path with Edge Reversals.rs](./3650%20Minimum%20Cost%20Path%20with%20Edge%20Reversals.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    distance: u32,
    node: u32,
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
    pub fn min_cost(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to, weight] = <[_; 3]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

            graph[from as usize].push((to, weight));
            graph[to as usize].push((from, weight * 2));
        }

        let target = n as u32 - 1;
        let mut distances = vec![u32::MAX; n].into_boxed_slice();

        distances[0] = 0;

        let mut queue = BinaryHeap::new();
        let mut item = Item { distance: 0, node: 0 };

        loop {
            if item.node == target {
                return item.distance.cast_signed();
            }

            for &(neighbor, weight) in &graph[item.node as usize] {
                let candidate_distance = item.distance + weight;
                let distance = &mut distances[neighbor as usize];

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
                    if next_item.distance == distances[next_item.node as usize] {
                        item = next_item;

                        break;
                    }
                } else {
                    return -1;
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
- 题目来源：[力扣中文 #3650](https://leetcode.cn/problems/minimum-cost-path-with-edge-reversals/description/) · [LeetCode #3650](https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/description/)。
