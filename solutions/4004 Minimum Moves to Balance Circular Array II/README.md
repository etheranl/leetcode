# [4004. 使循环数组余额非负的最少移动次数 II (Minimum Moves to Balance Circular Array II) 🔒](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`数学`、`最小费用流`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/) | 源码：[JavaScript](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.js) · [Go](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.go) · [Rust](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的 <span data-keyword="circular-array">环形数组</span> <code>balance</code>，其中 <code>balance[i]</code>&nbsp;是第 <code>i</code> 个人的净余额。</p>

<p>在一次操作中，一个人可以向其左侧或右侧的相邻人员转移&nbsp;<strong>恰好</strong> 1 单位的余额。</p>

<p>返回使每个人的余额都变为&nbsp;<strong>非负&nbsp;</strong>所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。如果无法做到，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [-1,2,-1]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作序列如下：</p>

<ul>
	<li>从 <code>i = 1</code> 向 <code>i = 0</code> 转移 1 单位余额，得到 <code>balance = [0, 1, -1]</code></li>
	<li>从 <code>i = 1</code> 向 <code>i = 2</code> 转移 1 单位余额，得到 <code>balance = [0, 0, 0]</code></li>
</ul>

<p>因此，所需的最少操作次数为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [4,-1,-2]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作序列如下：</p>

<ul>
	<li>从 <code>i = 0</code> 向 <code>i = 1</code> 转移 1 单位余额，得到 <code>balance = [3, 0, -2]</code></li>
	<li>从 <code>i = 0</code> 向 <code>i = 2</code> 转移 1 单位余额，得到 <code>balance = [2, 0, -1]</code></li>
	<li>从 <code>i = 0</code> 向 <code>i = 2</code> 再转移 1 单位余额，得到 <code>balance = [1, 0, 0]</code></li>
</ul>

<p>因此，所需的最少操作次数为 3。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [-3,-3,5]</span></p>

<p><strong>输出：</strong><span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>balance = [-3, -3, 5]</code>，无法使所有人的余额都变为非负，因此答案为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == balance.length &lt;= 1000</code></li>
	<li><code>-10<sup>5</sup> &lt;= balance[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：最小费用最大流

> **思考**
>
> 环上每次只能把 $1$ 个单位交给相邻位置， $n\le 1000$。若按移动次序搜索，状态与步数都无法控制。
>
> 盈余格必须把多余单位送到亏空格，单位沿环走的步数即操作次数。这正是以盈余为源、亏空为汇、邻接边容量无穷且代价为 $1$ 的最小费用流；所需流量等于亏空之和。若余额总和为负，则无解。
>
> 环双向连通且边权为 $1$，连续用 SPFA 增广即可；本题 $n$ 不大，最坏 $O(n^3)$ 可以接受。

记 $n$ 为数组 $\textit{balance}$ 的长度。如果所有人的余额之和为负，那么无论如何操作都无法使每个人的余额非负，直接返回 $-1$。

否则，我们可以将问题建模为**最小费用流**问题：

- 建立源点 $s$ 和汇点 $t$；
- 对于每个 $\textit{balance}[i] > 0$ 的人 $i$（盈余者），从 $s$ 向 $i$ 连一条容量为 $\textit{balance}[i]$、单位费用为 $0$ 的边；
- 对于每个 $\textit{balance}[i] < 0$ 的人 $i$（亏空者），从 $i$ 向 $t$ 连一条容量为 $-\textit{balance}[i]$、单位费用为 $0$ 的边；
- 对于每个 $i$，从 $i$ 向其左右两个相邻的人各连一条容量为无穷大、单位费用为 $1$ 的边，表示每向相邻的人转移 $1$ 单位余额需要 $1$ 次操作。

记总亏空 $\textit{totalDeficit} = \sum_{\textit{balance}[i] < 0} (-\textit{balance}[i])$，那么答案就是从 $s$ 向 $t$ 输送 $\textit{totalDeficit}$ 单位流量的最小费用。由于环形边是双向连通的，只要余额总和非负，这些流量必然可以全部送达。我们使用基于 SPFA 的连续最短路增广算法求解最小费用流。

注意每次增广都会沿最短路径一次推完瓶颈流量，而不是只推 $1$ 个单位：瓶颈边要么是与源点或汇点相连的边（该边被耗尽），要么是环形边的反向边（对应正向边上的存量流量被全部改道）。因此增广轮数与余额的具体数值无关，在本题数据规模下为 $O(n)$ 量级。每次增广使用 SPFA 求最短增广路，最坏时间复杂度为 $O(V \times E)$，其中 $V = n + 2$， $E = O(n)$。

时间复杂度最坏 $O(n^3)$，空间复杂度 $O(n)$。需要说明的是， $O(n^3)$ 是非常保守的上界：一方面增广轮数实际只有 $O(n)$ 量级；另一方面本题中的图是单位费用的环图，SPFA 在其上的行为接近 BFS，每个节点平均只出队常数次，单轮增广实际接近 $O(n)$。因此总运算量实际约为 $O(n^2)$ 量级， $n = 1000$ 时仅约 $10^7$ 次简单运算，足以通过本题。若希望获得严格可证的上界，可以将 SPFA 换成 Dijkstra 配合 Johnson 势函数，时间复杂度为 $O(n^2 \log n)$。

## Solution Explanation (English)

### Solution 1: Minimum Cost Maximum Flow

> **Thinking**
>
> Each move ships one unit to a neighbor on a cycle, with $n\le 1000$. Searching sequences of moves does not scale.
>
> Surplus cells must send units to deficit cells, and the number of steps a unit walks is the operation count. That is min-cost flow with surplus as sources, deficits as sinks, and infinite-capacity cycle edges of cost $1$; the required flow equals the total deficit. A negative total balance is impossible.
>
> The cycle is bidirectional and unit-cost, so successive SPFA augmentations suffice. For this $n$ the worst-case $O(n^3)$ bound is acceptable.

Let $n$ be the length of $\textit{balance}$. If the sum of all balances is negative, it is impossible to make everyone's balance non-negative, so we return $-1$ directly.

Otherwise, we model the problem as a **minimum cost flow** problem:

- Create a source $s$ and a sink $t$;
- For each person $i$ with $\textit{balance}[i] > 0$ (a surplus), add an edge from $s$ to $i$ with capacity $\textit{balance}[i]$ and unit cost $0$;
- For each person $i$ with $\textit{balance}[i] < 0$ (a deficit), add an edge from $i$ to $t$ with capacity $-\textit{balance}[i]$ and unit cost $0$;
- For each $i$, add an edge from $i$ to each of its two neighbors with infinite capacity and unit cost $1$, representing that transferring $1$ unit of balance to a neighbor takes $1$ move.

Let $\textit{totalDeficit} = \sum_{\textit{balance}[i] < 0} (-\textit{balance}[i])$ be the total deficit. The answer is the minimum cost of sending $\textit{totalDeficit}$ units of flow from $s$ to $t$. Since the circular edges connect everyone in both directions, all the required flow can always be delivered as long as the total balance is non-negative. We use SPFA-based successive shortest path augmentation to solve the minimum cost flow problem.

Note that each augmentation pushes the entire bottleneck flow along a shortest path instead of just $1$ unit: the bottleneck edge is either an edge connected to the source or the sink (which then gets saturated), or a reverse circular edge (which reroutes all the existing flow on the corresponding forward edge). Hence the number of augmentations does not depend on the magnitudes of the balances and stays on the order of $O(n)$ for the constraints of this problem. Each augmentation uses SPFA to find a shortest augmenting path, which takes $O(V \times E)$ time in the worst case, where $V = n + 2$ and $E = O(n)$.

The time complexity is $O(n^3)$ in the worst case, and the space complexity is $O(n)$. Note that $O(n^3)$ is a very conservative bound: on the one hand, there are only $O(n)$ augmentations in practice; on the other hand, the graph in this problem is a unit-cost cycle, on which SPFA behaves almost like BFS — each node is dequeued only a constant number of times on average, so one augmentation actually costs about $O(n)$. The total amount of work is therefore about $O(n^2)$ in practice, roughly $10^7$ simple operations when $n = 1000$, which is fast enough to pass. For a strictly provable bound, SPFA can be replaced by Dijkstra's algorithm with Johnson's potentials, giving $O(n^2 \log n)$ time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 balance"]) --> A{"总余额 小于 0?"}
    A -->|"是"| Z1(["返回 -1 无解"])
    A -->|"否"| B["建流图: 盈余连源, 亏空连汇, 环邻接费用 1"]
    B --> C{"SPFA 能否找到费用最短增广路?"}
    C -->|"是"| D["沿路径推送最小剩余容量并累加费用"]
    D --> C
    C -->|"否"| Z2(["返回最小总移动费用"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4004 Minimum Moves to Balance Circular Array II.js](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/
 */

class Edge {
    to;
    cap;
    cost;
    rev;
    constructor(to, cap, cost, rev){
        this.to = to;
        this.cap = cap;
        this.cost = cost;
        this.rev = rev;
    }
}
class MinCostMaxFlow {
    n;
    graph;
    static INF = 1e9;
    constructor(n){
        this.n = n;
        this.graph = Array.from({
            length: n
        }, ()=>[]);
    }
    addEdge(u, v, cap, cost) {
        this.graph[u].push(new Edge(v, cap, cost, this.graph[v].length));
        this.graph[v].push(new Edge(u, 0, -cost, this.graph[u].length - 1));
    }
    minCostFlow(source, sink, maxFlow) {
        let totalCost = 0;
        let currentFlow = 0;
        while(currentFlow < maxFlow){
            const dist = new Array(this.n).fill(MinCostMaxFlow.INF);
            const parentNode = new Array(this.n).fill(-1);
            const parentEdge = new Array(this.n).fill(-1);
            const inQueue = new Array(this.n).fill(false);
            const queue = [];
            queue.push(source);
            dist[source] = 0;
            inQueue[source] = true;
            let head = 0;
            while(head < queue.length){
                const u = queue[head++];
                inQueue[u] = false;
                for(let i = 0; i < this.graph[u].length; i++){
                    const e = this.graph[u][i];
                    if (e.cap > 0 && dist[e.to] > dist[u] + e.cost) {
                        dist[e.to] = dist[u] + e.cost;
                        parentNode[e.to] = u;
                        parentEdge[e.to] = i;
                        if (!inQueue[e.to]) {
                            inQueue[e.to] = true;
                            queue.push(e.to);
                        }
                    }
                }
            }
            if (dist[sink] === MinCostMaxFlow.INF) {
                return -1;
            }
            let pushFlow = maxFlow - currentFlow;
            for(let cur = sink; cur !== source; cur = parentNode[cur]){
                const e = this.graph[parentNode[cur]][parentEdge[cur]];
                pushFlow = Math.min(pushFlow, e.cap);
            }
            for(let cur = sink; cur !== source; cur = parentNode[cur]){
                const p = parentNode[cur];
                const idx = parentEdge[cur];
                const e = this.graph[p][idx];
                e.cap -= pushFlow;
                this.graph[cur][e.rev].cap += pushFlow;
            }
            currentFlow += pushFlow;
            totalCost += pushFlow * dist[sink];
        }
        return totalCost;
    }
}
function minMoves(balance) {
    let totalBalance = 0;
    let totalDeficit = 0;
    for (const x of balance){
        totalBalance += x;
        if (x < 0) {
            totalDeficit += -x;
        }
    }
    if (totalBalance < 0) {
        return -1;
    }
    if (totalDeficit === 0) {
        return 0;
    }
    const n = balance.length;
    const source = n;
    const sink = n + 1;
    const mcmf = new MinCostMaxFlow(n + 2);
    for(let i = 0; i < n; i++){
        if (balance[i] > 0) {
            mcmf.addEdge(source, i, balance[i], 0);
        } else if (balance[i] < 0) {
            mcmf.addEdge(i, sink, -balance[i], 0);
        }
        mcmf.addEdge(i, (i + 1) % n, MinCostMaxFlow.INF, 1);
        mcmf.addEdge(i, (i - 1 + n) % n, MinCostMaxFlow.INF, 1);
    }
    return mcmf.minCostFlow(source, sink, totalDeficit);
}
```

### Go

> 源码：[4004 Minimum Moves to Balance Circular Array II.go](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/

type Edge struct {
	to   int
	cap  int
	cost int
	rev  int
}

type MinCostMaxFlow struct {
	n     int
	graph [][]Edge
}

const INF = int(1e9)

func NewMinCostMaxFlow(n int) *MinCostMaxFlow {
	return &MinCostMaxFlow{
		n:     n,
		graph: make([][]Edge, n),
	}
}

func (m *MinCostMaxFlow) AddEdge(u, v, cap, cost int) {
	m.graph[u] = append(m.graph[u], Edge{
		to:   v,
		cap:  cap,
		cost: cost,
		rev:  len(m.graph[v]),
	})
	m.graph[v] = append(m.graph[v], Edge{
		to:   u,
		cap:  0,
		cost: -cost,
		rev:  len(m.graph[u]) - 1,
	})
}

func (m *MinCostMaxFlow) MinCostFlow(source, sink, maxFlow int) int64 {
	var totalCost int64
	currentFlow := 0

	for currentFlow < maxFlow {
		dist := make([]int, m.n)
		parentNode := make([]int, m.n)
		parentEdge := make([]int, m.n)
		inQueue := make([]bool, m.n)

		for i := 0; i < m.n; i++ {
			dist[i] = INF
			parentNode[i] = -1
			parentEdge[i] = -1
		}

		queue := []int{source}
		head := 0
		dist[source] = 0
		inQueue[source] = true

		for head < len(queue) {
			u := queue[head]
			head++
			inQueue[u] = false

			for i, e := range m.graph[u] {
				if e.cap > 0 && dist[e.to] > dist[u]+e.cost {
					dist[e.to] = dist[u] + e.cost
					parentNode[e.to] = u
					parentEdge[e.to] = i

					if !inQueue[e.to] {
						inQueue[e.to] = true
						queue = append(queue, e.to)
					}
				}
			}
		}

		if dist[sink] == INF {
			return -1
		}

		pushFlow := maxFlow - currentFlow

		for cur := sink; cur != source; cur = parentNode[cur] {
			e := &m.graph[parentNode[cur]][parentEdge[cur]]
			if e.cap < pushFlow {
				pushFlow = e.cap
			}
		}

		for cur := sink; cur != source; cur = parentNode[cur] {
			p := parentNode[cur]
			idx := parentEdge[cur]
			rev := m.graph[p][idx].rev

			m.graph[p][idx].cap -= pushFlow
			m.graph[cur][rev].cap += pushFlow
		}

		currentFlow += pushFlow
		totalCost += int64(pushFlow * dist[sink])
	}

	return totalCost
}

func minMoves(balance []int) int64 {
	totalBalance := 0
	totalDeficit := 0

	for _, x := range balance {
		totalBalance += x
		if x < 0 {
			totalDeficit += -x
		}
	}

	if totalBalance < 0 {
		return -1
	}

	if totalDeficit == 0 {
		return 0
	}

	n := len(balance)
	source := n
	sink := n + 1

	mcmf := NewMinCostMaxFlow(n + 2)

	for i, x := range balance {
		if x > 0 {
			mcmf.AddEdge(source, i, x, 0)
		} else if x < 0 {
			mcmf.AddEdge(i, sink, -x, 0)
		}

		mcmf.AddEdge(i, (i+1)%n, INF, 1)
		mcmf.AddEdge(i, (i-1+n)%n, INF, 1)
	}

	return mcmf.MinCostFlow(source, sink, totalDeficit)
}
```

### Rust

> 源码：[4004 Minimum Moves to Balance Circular Array II.rs](./4004%20Minimum%20Moves%20to%20Balance%20Circular%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/

use std::collections::VecDeque;

#[derive(Clone)]
struct Edge {
    to: usize,
    cap: i64,
    cost: i64,
    rev: usize,
}

struct MinCostMaxFlow {
    n: usize,
    graph: Vec<Vec<Edge>>,
}

impl MinCostMaxFlow {
    const INF: i64 = 1_000_000_000_000_000;

    fn new(n: usize) -> Self {
        Self {
            n,
            graph: vec![Vec::new(); n],
        }
    }

    fn add_edge(&mut self, u: usize, v: usize, cap: i64, cost: i64) {
        let rev_u = self.graph[v].len();
        let rev_v = self.graph[u].len();
        self.graph[u].push(Edge {
            to: v,
            cap,
            cost,
            rev: rev_u,
        });
        self.graph[v].push(Edge {
            to: u,
            cap: 0,
            cost: -cost,
            rev: rev_v,
        });
    }

    fn min_cost_flow(&mut self, source: usize, sink: usize, max_flow: i64) -> i64 {
        let mut total_cost = 0i64;
        let mut current_flow = 0i64;

        while current_flow < max_flow {
            let mut dist = vec![Self::INF; self.n];
            let mut parent_node = vec![usize::MAX; self.n];
            let mut parent_edge = vec![usize::MAX; self.n];
            let mut in_queue = vec![false; self.n];

            let mut queue = VecDeque::new();
            dist[source] = 0;
            in_queue[source] = true;
            queue.push_back(source);

            while let Some(u) = queue.pop_front() {
                in_queue[u] = false;
                for (i, e) in self.graph[u].iter().enumerate() {
                    if e.cap > 0 && dist[e.to] > dist[u] + e.cost {
                        dist[e.to] = dist[u] + e.cost;
                        parent_node[e.to] = u;
                        parent_edge[e.to] = i;
                        if !in_queue[e.to] {
                            in_queue[e.to] = true;
                            queue.push_back(e.to);
                        }
                    }
                }
            }

            if dist[sink] == Self::INF {
                return -1;
            }

            let mut push_flow = max_flow - current_flow;
            let mut cur = sink;
            while cur != source {
                let p = parent_node[cur];
                let idx = parent_edge[cur];
                push_flow = push_flow.min(self.graph[p][idx].cap);
                cur = p;
            }

            let mut cur = sink;
            while cur != source {
                let p = parent_node[cur];
                let idx = parent_edge[cur];
                let rev = self.graph[p][idx].rev;
                self.graph[p][idx].cap -= push_flow;
                self.graph[cur][rev].cap += push_flow;
                cur = p;
            }

            current_flow += push_flow;
            total_cost += push_flow * dist[sink];
        }

        total_cost
    }
}

impl Solution {
    pub fn min_moves(balance: Vec<i32>) -> i64 {
        let mut total_balance = 0i64;
        let mut total_deficit = 0i64;

        for &x in &balance {
            total_balance += x as i64;
            if x < 0 {
                total_deficit += -(x as i64);
            }
        }

        if total_balance < 0 {
            return -1;
        }
        if total_deficit == 0 {
            return 0;
        }

        let n = balance.len();
        let source = n;
        let sink = n + 1;
        let mut mcmf = MinCostMaxFlow::new(n + 2);

        for (i, &x) in balance.iter().enumerate() {
            if x > 0 {
                mcmf.add_edge(source, i, x as i64, 0);
            } else if x < 0 {
                mcmf.add_edge(i, sink, -(x as i64), 0);
            }
            mcmf.add_edge(i, (i + 1) % n, MinCostMaxFlow::INF, 1);
            mcmf.add_edge(i, (i + n - 1) % n, MinCostMaxFlow::INF, 1);
        }

        mcmf.min_cost_flow(source, sink, total_deficit)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4004](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array-ii/description/) · [LeetCode #4004](https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/)。
