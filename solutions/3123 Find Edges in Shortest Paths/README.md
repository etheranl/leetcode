# [3123. 最短路径中的边 (Find Edges in Shortest Paths)](https://leetcode.cn/problems/find-edges-in-shortest-paths/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-edges-in-shortest-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-edges-in-shortest-paths/description/) | 源码：[JavaScript](./3123%20Find%20Edges%20in%20Shortest%20Paths.js) · [Go](./3123%20Find%20Edges%20in%20Shortest%20Paths.go) · [Rust](./3123%20Find%20Edges%20in%20Shortest%20Paths.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的无向带权图，节点编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;。图中总共有 <code>m</code>&nbsp;条边，用二维数组&nbsp;<code>edges</code>&nbsp;表示，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>, w<sub>i</sub>]</code>&nbsp;表示节点 <code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边权为&nbsp;<code>w<sub>i</sub></code>&nbsp;的边。</p>

<p>对于节点 <code>0</code>&nbsp;为出发点，节点 <code>n - 1</code>&nbsp;为结束点的所有最短路，你需要返回一个长度为 <code>m</code>&nbsp;的 <strong>boolean</strong>&nbsp;数组&nbsp;<code>answer</code>&nbsp;，如果&nbsp;<code>edges[i]</code>&nbsp;<strong>至少</strong>&nbsp;在其中一条最短路上，那么&nbsp;<code>answer[i]</code>&nbsp;为&nbsp;<code>true</code>&nbsp;，否则&nbsp;<code>answer[i]</code>&nbsp;为&nbsp;<code>false</code>&nbsp;。</p>

<p>请你返回数组&nbsp;<code>answer</code>&nbsp;。</p>

<p><b>注意</b>，图可能不连通。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/graph35drawio-1.png" style="height: 129px; width: 250px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 6, edges = [[0,1,4],[0,2,1],[1,3,2],[1,4,3],[1,5,1],[2,3,1],[3,5,3],[4,5,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[true,true,true,false,true,true,true,false]</span></p>

<p><strong>解释：</strong></p>

<p>以下为节点 0 出发到达节点 5 的 <strong>所有</strong>&nbsp;最短路：</p>

<ul>
	<li>路径&nbsp;<code>0 -&gt; 1 -&gt; 5</code>&nbsp;：边权和为&nbsp;<code>4 + 1 = 5</code>&nbsp;。</li>
	<li>路径&nbsp;<code>0 -&gt; 2 -&gt; 3 -&gt; 5</code>&nbsp;：边权和为&nbsp;<code>1 + 1 + 3 = 5</code>&nbsp;。</li>
	<li>路径&nbsp;<code>0 -&gt; 2 -&gt; 3 -&gt; 1 -&gt; 5</code>&nbsp;：边权和为&nbsp;<code>1 + 1 + 2 + 1 = 5</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/graphhhh.png" style="width: 185px; height: 136px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, edges = [[2,0,1],[0,1,1],[0,3,4],[3,2,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[true,false,false,true]</span></p>

<p><strong>解释：</strong></p>

<p>只有一条从节点 0 出发到达节点 3 的最短路&nbsp;<code>0 -&gt; 2 -&gt; 3</code>&nbsp;，边权和为&nbsp;<code>1 + 2 = 3</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>m == edges.length</code></li>
	<li><code>1 &lt;= m &lt;= min(5 * 10<sup>4</sup>, n * (n - 1) / 2)</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li>图中没有重边。</li>
</ul>

## 解题思路（中文）

### 方法一：堆优化的 Dijkstra

> **思考**
>
> 要判断每条边是否落在 $0$ 到 $n-1$ 的某条最短路上。对每条边单独重算最短路会把 Dijkstra 重复 $m$ 次。
>
> 边 $(a,b,w)$ 在最短路上，当且仅当 $\textit{dist}[a]+w+\textit{dist}'[b]=\textit{dist}[n-1]$（或对称），其中 $\textit{dist}'$ 是从终点出发的距离。无向图中从终点沿 $\textit{dist}[a]=\textit{dist}[b]+w$ 回溯即可标出全部这样的边。
>
> 因此先用堆优化 Dijkstra 求出 $\textit{dist}$，再从 $n-1$ 广度优先，把满足松弛等式的边标为真。不可达则全部为假。

我们先创建一个邻接表 $g$，用于存储图的边。然后创建一个数组 $\textit{dist}$，用于存储从节点 $0$ 到其他节点的最短距离。初始化 $\textit{dist}[0] = 0$，其余节点的距离初始化为无穷大。

然后，我们使用 Dijkstra 算法计算从节点 $0$ 到其他节点的最短距离。具体步骤如下：

1. 创建一个优先队列 $q$，用于存储节点的距离和节点编号，初始时将节点 $0$ 加入队列，距离为 $0$。
2. 从队列中取出一个节点 $a$，如果 $a$ 的距离 $da$ 大于 $\textit{dist}[a]$，说明 $a$ 已经被更新过了，直接跳过。
3. 遍历节点 $a$ 的所有邻居节点 $b$，如果 $\textit{dist}[b] > \textit{dist}[a] + w$，则更新 $\textit{dist}[b] = \textit{dist}[a] + w$，并将节点 $b$ 加入队列。
4. 重复步骤 2 和步骤 3，直到队列为空。

接着，我们创建一个长度为 $m$ 的答案数组 $\textit{ans}$，初始时所有元素都为 $\textit{false}$。如果 $\textit{dist}[n - 1]$ 为无穷大，说明节点 $0$ 无法到达节点 $n - 1$，直接返回 $\textit{ans}$。否则，我们从节点 $n - 1$ 开始，遍历所有的边，如果边 $(a, b, i)$ 满足 $\textit{dist}[a] = \textit{dist}[b] + w$，则将 $\textit{ans}[i]$ 置为 $\textit{true}$，并将节点 $b$ 加入队列。

最后，返回答案即可。

时间复杂度 $O(m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: Heap Optimized Dijkstra

> **Thinking**
>
> Each edge must be tested for membership in some shortest $0$– $n-1$ path. Rerunning Dijkstra per edge repeats the same search $m$ times.
>
> Undirected edge $(a,b,w)$ lies on a shortest path iff walking backward from $n-1$ along $\textit{dist}[a]=\textit{dist}[b]+w$ reaches it. One backward BFS marks every such edge.
>
> Compute $\textit{dist}$ with heap Dijkstra, then BFS from $n-1$ and flag edges that satisfy the equality. If $n-1$ is unreachable every answer is false.

First, we create an adjacency list $g$ to store the edges of the graph. Then we create an array $\textit{dist}$ to store the shortest distance from node $0$ to other nodes. We initialize $\textit{dist}[0] = 0$, and the distance of other nodes is initialized to infinity.

Then, we use the Dijkstra algorithm to calculate the shortest distance from node $0$ to other nodes. The specific steps are as follows:

1. Create a priority queue $q$ to store the distance and node number of the nodes. Initially, add node $0$ to the queue with a distance of $0$.
2. Take a node $a$ from the queue. If the distance $da$ of $a$ is greater than $\textit{dist}[a]$, it means that $a$ has been updated, so skip it directly.
3. Traverse all neighbor nodes $b$ of node $a$. If $\textit{dist}[b] > \textit{dist}[a] + w$, update $\textit{dist}[b] = \textit{dist}[a] + w$, and add node $b$ to the queue.
4. Repeat steps 2 and 3 until the queue is empty.

Next, we create an answer array $\textit{ans}$ of length $m$, initially all elements are $\textit{false}$. If $\textit{dist}[n - 1]$ is infinity, it means that node $0$ cannot reach node $n - 1$, return $\textit{ans}$ directly. Otherwise, we start from node $n - 1$, traverse all edges, if the edge $(a, b, i)$ satisfies $\textit{dist}[a] = \textit{dist}[b] + w$, set $\textit{ans}[i]$ to $\textit{true}$, and add node $b$ to the queue.

Finally, return the answer.

The time complexity is $O(m \log m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向带权图 edges"]) --> A["从起点 0 运行堆优化 Dijkstra 求 dist"]
    A --> B{"终点 n-1 可达?"}
    B -->|"否"| C(["返回全 false 数组"])
    B -->|"是"| D["从终点 n-1 逆向 BFS 回溯最短路"]
    D --> E["若 dist[a] 等于 dist[b] + w 则标记边 (a, b) 为 true"]
    E --> F["将未访问前驱节点 a 入队继续回溯"]
    F --> Z(["返回每条边的布尔标记数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3123 Find Edges in Shortest Paths.js](./3123%20Find%20Edges%20in%20Shortest%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-edges-in-shortest-paths/description/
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
 * @return {boolean[]}
 */
var findAnswer = function(n, edges) {
  const m = edges.length;
  const g = Array.from({ length: n }, () => []);
  for (let i = 0; i < m; i++) {
    const [a, b, w] = edges[i];
    g[a].push([b, w, i]);
    g[b].push([a, w, i]);
  }

  const dist = new Float64Array(n).fill(Infinity);
  dist[0] = 0;
  const pq = new Heap((a, b) => a[0] - b[0]);
  pq.push([0, 0]);

  while (pq.size) {
    const [da, a] = pq.pop();
    if (da > dist[a]) continue;
    for (const [b, w] of g[a]) {
      const nd = da + w;
      if (nd < dist[b]) {
        dist[b] = nd;
        pq.push([nd, b]);
      }
    }
  }

  const ans = new Array(m).fill(false);
  if (dist[n - 1] === Infinity) return ans;

  const vis = new Uint8Array(n);
  const q = [n - 1];
  vis[n - 1] = 1;
  for (let head = 0; head < q.length; head++) {
    const a = q[head];
    const da = dist[a];
    for (const [b, w, idx] of g[a]) {
      if (dist[b] + w === da) {
        ans[idx] = true;
        if (!vis[b]) {
          vis[b] = 1;
          q.push(b);
        }
      }
    }
  }
  return ans;
};
```

### Go

> 源码：[3123 Find Edges in Shortest Paths.go](./3123%20Find%20Edges%20in%20Shortest%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/find-edges-in-shortest-paths/description/

func findAnswer(n int, edges [][]int) []bool {
	g := make([][][3]int, n)
	for i, e := range edges {
		a, b, w := e[0], e[1], e[2]
		g[a] = append(g[a], [3]int{b, w, i})
		g[b] = append(g[b], [3]int{a, w, i})
	}
	dist := make([]int, n)
	const inf int = 1e18
	for i := range dist {
		dist[i] = inf
	}
	dist[0] = 0
	pq := hp{{0, 0}}
	for len(pq) > 0 {
		p := heap.Pop(&pq).(pair)
		da, a := p.dis, p.u
		if da > dist[a] {
			continue
		}
		for _, e := range g[a] {
			b, w := e[0], e[1]
			if dist[b] > dist[a]+w {
				dist[b] = dist[a] + w
				heap.Push(&pq, pair{dist[b], b})
			}
		}
	}
	ans := make([]bool, len(edges))
	if dist[n-1] == inf {
		return ans
	}
	q := []int{n - 1}
	for len(q) > 0 {
		a := q[0]
		q = q[1:]
		for _, e := range g[a] {
			b, w, i := e[0], e[1], e[2]
			if dist[a] == dist[b]+w {
				ans[i] = true
				q = append(q, b)
			}
		}
	}
	return ans
}

type pair struct{ dis, u int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].dis < h[j].dis }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[3123 Find Edges in Shortest Paths.rs](./3123%20Find%20Edges%20in%20Shortest%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/find-edges-in-shortest-paths/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, VecDeque};

impl Solution {
    pub fn find_answer(n: i32, edges: Vec<Vec<i32>>) -> Vec<bool> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for (i, e) in edges.iter().enumerate() {
            let (a, b, w) = (e[0] as usize, e[1] as usize, e[2] as i64);
            g[a].push((b, w, i));
            g[b].push((a, w, i));
        }

        const INF: i64 = 1_000_000_000_000_000_000;
        let mut dist = vec![INF; n];
        dist[0] = 0;
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0i64, 0usize)));

        while let Some(Reverse((da, a))) = pq.pop() {
            if da > dist[a] {
                continue;
            }
            for &(b, w, _) in &g[a] {
                if dist[b] > da + w {
                    dist[b] = da + w;
                    pq.push(Reverse((dist[b], b)));
                }
            }
        }

        let mut ans = vec![false; edges.len()];
        if dist[n - 1] == INF {
            return ans;
        }

        let mut vis = vec![false; n];
        vis[n - 1] = true;
        let mut q = VecDeque::new();
        q.push_back(n - 1);

        while let Some(a) = q.pop_front() {
            for &(b, w, idx) in &g[a] {
                if dist[a] == dist[b] + w {
                    ans[idx] = true;
                    if !vis[b] {
                        vis[b] = true;
                        q.push_back(b);
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3123](https://leetcode.cn/problems/find-edges-in-shortest-paths/description/) · [LeetCode #3123](https://leetcode.com/problems/find-edges-in-shortest-paths/description/)。
