# [882. 细分图中的可到达节点 (Reachable Nodes In Subdivided Graph)](https://leetcode.cn/problems/reachable-nodes-in-subdivided-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/reachable-nodes-in-subdivided-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/description/) | 源码：[JavaScript](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.js) · [Go](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.go) · [Rust](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.rs)

## 题目描述

<p>给你一个无向图（<strong>原始图</strong>），图中有 <code>n</code> 个节点，编号从 <code>0</code> 到 <code>n - 1</code> 。你决定将图中的每条边 <strong>细分</strong> 为一条节点链，每条边之间的新节点数各不相同。</p>

<p>图用由边组成的二维数组 <code>edges</code> 表示，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, cnt<sub>i</sub>]</code> 表示原始图中节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code> 之间存在一条边，<code>cnt<sub>i</sub></code> 是将边 <strong>细分</strong> 后的新节点总数。注意，<code>cnt<sub>i</sub> == 0</code> 表示边不可细分。</p>

<p>要 <strong>细分</strong> 边 <code>[ui, vi]</code> ，需要将其替换为 <code>(cnt<sub>i</sub> + 1)</code> 条新边，和&nbsp;<code>cnt<sub>i</sub></code> 个新节点。新节点为 <code>x<sub>1</sub></code>, <code>x<sub>2</sub></code>, ..., <code>x<sub>cnt<sub>i</sub></sub></code> ，新边为 <code>[u<sub>i</sub>, x<sub>1</sub>]</code>, <code>[x<sub>1</sub>, x<sub>2</sub>]</code>, <code>[x<sub>2</sub>, x<sub>3</sub>]</code>, ..., <code>[x<sub>cnt<sub>i</sub>-1</sub>, x<sub>cnt<sub>i</sub></sub>]</code>, <code>[x<sub>cnt<sub>i</sub></sub>, v<sub>i</sub>]</code> 。</p>

<p>现在得到一个&nbsp;<strong>新的细分图</strong> ，请你计算从节点 <code>0</code> 出发，可以到达多少个节点？如果节点间距离是 <code>maxMoves</code> 或更少，则视为 <strong>可以到达</strong> 。</p>

<p>给你原始图和 <code>maxMoves</code> ，返回 <em>新的细分图中从节点 <code>0</code> 出发</em><strong><em> 可到达的节点数</em></strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/origfinal.png" style="height: 247px; width: 600px;" />
<pre>
<strong>输入：</strong>edges = [[0,1,10],[0,2,1],[1,2,2]], maxMoves = 6, n = 3
<strong>输出：</strong>13
<strong>解释：</strong>边的细分情况如上图所示。
可以到达的节点已经用黄色标注出来。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>edges = [[0,1,4],[1,2,6],[0,2,8],[1,3,1]], maxMoves = 10, n = 4
<strong>输出：</strong>23
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>edges = [[1,2,4],[1,4,5],[1,3,1],[2,3,4],[3,4,5]], maxMoves = 17, n = 5
<strong>输出：</strong>1
<strong>解释：</strong>节点 0 与图的其余部分没有连通，所以只有节点 0 可以到达。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= edges.length &lt;= min(n * (n - 1) / 2, 10<sup>4</sup>)</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>图中 <strong>不存在平行边</strong></li>
	<li><code>0 &lt;= cnt<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= maxMoves &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= n &lt;= 3000</code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra 算法

> **思考**
>
> 原图每条边被细分成 $\textit{cnt}$ 个新点，问从 $0$ 出发在 $\textit{maxMoves}$ 步内能到达多少点。细分点极多，不能建出显式图。
>
> 把边权当作 $\textit{cnt}+1$，对原图结点跑 Dijkstra，得到到达各原结点的最短路。原结点可达则计数；边上的细分点由两端剩余步数夹逼，不超过 $\textit{cnt}$。

这道题本质是求从节点 $0$ 出发，最多经过 $\textit{maxMoves}$ 步，可以到达多少个节点。单源最短路，且边权非负，我们可以考虑使用 Dijkstra 算法。

根据题目描述，节点 $u_i$ 到节点 $v_i$ 之间存在 $\textit{cnt}_i$ 个新节点，那么节点 $u_i$ 到节点 $v_i$ 的距离为 $\textit{cnt}_i + 1$。

我们举个简单的例子，以下节点 $1$ 和节点 $2$ 之间存在 $3$ 个新节点，那么节点 $1$ 到节点 $2$ 之间有 $4$ 条边，也即距离为 $4$。

```
1 -- o -- o -- o -- 2
```

因此，我们可以将原图中两点之间新节点的个数 $\textit{cnt}_i$ 加 $1$，得到两点之间的距离。然后构建一个邻接表 $g$，用于存储每个节点的邻接节点以及到达邻接节点的距离。

接下来，我们使用 Dijkstra 算法求出从节点 $0$ 到原始图其余所有节点的最短距离，存储在数组 $\textit{dist}$ 中。

然后，我们遍历数组 $\textit{dist}$，统计其中小于等于 $\textit{maxMoves}$ 的节点个数，也就是我们可以到达的节点数。不过，这并不是最终答案，我们还需要加上新节点中符合条件的节点个数。

我们可以发现，如果我们能在 $\textit{dist}[u]$ 步到达节点 $u$（其中 $\textit{dist}[u] \leq \textit{maxMoves}$），并且节点 $u$ 到节点 $v$ 之间有 $\textit{cnt}$ 个新节点，那么我们能通过节点 $u$ 到达的新节点个数 $a=\min(\textit{cnt}, \textit{maxMoves} - \textit{dist}[u])$。同理，我们能通过节点 $v$ 到达的新节点个数 $b=\min(\textit{cnt}, \textit{maxMoves} - \textit{dist}[v])$。那么，我们能到达节点 $u$ 和节点 $v$ 之间的新节点个数为 $\min(\textit{cnt}, a + b)$。

因此，我们再遍历所有的边，统计其中能到达的新节点个数，累加到答案中即可。

时间复杂度 $O(n + m \log n)$。其中 $m$ 和 $n$ 分别为边数和节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each original edge is subdivided into $\textit{cnt}$ nodes; we count how many nodes are reachable from $0$ within $\textit{maxMoves}$. The subdivided graph is too large to build.
>
> Treat an edge as weight $\textit{cnt}+1$ and Dijkstra on the original vertices. Reachable original nodes count as one each; subdivided nodes on an edge are the leftover steps from both ends, capped by $\textit{cnt}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边集 edges, maxMoves, 点数 n"]) --> A["以 cnt + 1 为边权建图，从 0 跑 Dijkstra"]
    A --> B["统计 dist[u] ≤ maxMoves 的原节点数加入 ans"]
    B --> C["遍历每条原边 (u, v, cnt)"]
    C --> D["计算两端剩余步数达边上细分点数之和"]
    D --> E["累加 min(cnt, 两端可达细分点数) 至 ans"]
    E --> Z(["返回可到达总节点数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[882 Reachable Nodes In Subdivided Graph.js](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/description/
 */

/**
 * @param {number[][]} edges
 * @param {number} maxMoves
 * @param {number} n
 * @return {number}
 */
var reachableNodes = function(edges, maxMoves, n) {
  const graph = {};
  for (let i = 0; i < n; i++) {
    graph[i] = [];
  }

  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  const dist = {};
  for (let i = 0; i < n; i++) {
    dist[i] = Infinity;
  }
  dist[0] = 0;

  const used = {};
  const pq = [[0, 0]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, node] = pq.shift();

    if (d > dist[node]) continue;

    for (const [nei, weight] of graph[node]) {
      const edgeId = `${Math.min(node, nei)}-${Math.max(node, nei)}`;
      const dirId = node < nei ? 0 : 1;

      if (!used[edgeId]) {
        used[edgeId] = [0, 0];
      }
      used[edgeId][dirId] = Math.min(maxMoves - d, weight);
      if (d + weight + 1 <= maxMoves && d + weight + 1 < dist[nei]) {
        dist[nei] = d + weight + 1;
        pq.push([dist[nei], nei]);
      }
    }
  }

  let result = 0;
  for (let i = 0; i < n; i++) {
    if (dist[i] <= maxMoves) result++;
  }

  for (const [u, v, cnt] of edges) {
    const edgeId = `${Math.min(u, v)}-${Math.max(u, v)}`;
    if (used[edgeId]) {
      const totalUsed = used[edgeId][0] + used[edgeId][1];
      result += Math.min(cnt, totalUsed);
    }
  }

  return result;
};
```

### Go

> 源码：[882 Reachable Nodes In Subdivided Graph.go](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/description/

func reachableNodes(edges [][]int, maxMoves int, n int) (ans int) {
	g := make([][]pair, n)
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]+1
		g[u] = append(g[u], pair{cnt, v})
		g[v] = append(g[v], pair{cnt, u})
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = 1 << 30
	}
	dist[0] = 0
	q := hp{{0, 0}}
	for len(q) > 0 {
		p := heap.Pop(&q).(pair)
		d, u := p.v, p.i
		for _, nxt := range g[u] {
			v, cnt := nxt.i, nxt.v
			if t := d + cnt; t < dist[v] {
				dist[v] = t
				heap.Push(&q, pair{t, v})
			}
		}
	}
	for _, d := range dist {
		if d <= maxMoves {
			ans++
		}
	}
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]
		a := min(cnt, max(0, maxMoves-dist[u]))
		b := min(cnt, max(0, maxMoves-dist[v]))
		ans += min(cnt, a+b)
	}
	return
}

type pair struct{ v, i int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].v < h[j].v }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[882 Reachable Nodes In Subdivided Graph.rs](./882%20Reachable%20Nodes%20In%20Subdivided%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    node: u32,
    distance: u32,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        Ord::cmp(self, other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(Ord::cmp(self, other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        Ord::cmp(&other.distance, &self.distance)
    }
}

impl Solution {
    pub fn reachable_nodes(edges: Vec<Vec<i32>>, max_moves: i32, n: i32) -> i32 {
        let max_moves = max_moves.cast_unsigned();
        let n = n as usize;
        let mut graph = vec![Vec::new(); n];

        for edge in edges {
            let [from, to, count] = edge.as_slice().try_into().unwrap();
            let from = from.cast_unsigned();
            let to = to.cast_unsigned();
            let count = count.cast_unsigned();

            graph[from as usize].push((to, count));
            graph[to as usize].push((from, count));
        }

        let mut result = 1;
        let mut edge_covered = vec![0; (n - 1) * n / 2];
        let mut distances = vec![u32::MAX; n];
        let mut queue = BinaryHeap::new();

        distances[0] = 0;

        let mut item = Item { node: 0, distance: 0 };

        loop {
            for &(next_node, count) in &graph[item.node as usize] {
                let new_distance = item.distance + count + 1;

                // Update distance.

                if new_distance <= max_moves {
                    let distance = &mut distances[next_node as usize];

                    if new_distance < *distance {
                        *distance = new_distance;

                        queue.push(Item {
                            node: next_node,
                            distance: new_distance,
                        });
                    }
                }

                // Check coverage.

                let (from, to) = if next_node < item.node {
                    (next_node, item.node)
                } else {
                    (item.node, next_node)
                };

                let covered = &mut edge_covered[((to - 1) * to / 2 + from) as usize];
                let extra_length = max_moves - item.distance;

                if *covered == 0 {
                    *covered = extra_length.min(count);
                    result += *covered;
                } else {
                    result += extra_length.min(count - *covered);
                }
            }

            loop {
                if let Some(next_item) = queue.pop() {
                    if next_item.distance == distances[next_item.node as usize] {
                        item = next_item;
                        result += 1;

                        break;
                    }
                } else {
                    return result as _;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #882](https://leetcode.cn/problems/reachable-nodes-in-subdivided-graph/description/) · [LeetCode #882](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/description/)。
