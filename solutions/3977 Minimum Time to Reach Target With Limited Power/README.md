# [3977. 有限电量到达目标节点的最少时间 (Minimum Time to Reach Target With Limited Power)](https://leetcode.cn/problems/minimum-time-to-reach-target-with-limited-power/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`动态规划`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-reach-target-with-limited-power/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/) | 源码：[JavaScript](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.js) · [Go](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.go) · [Rust](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.rs)

## 题目描述

<p>给你一个有 <code>n</code> 个节点的&nbsp;<strong>有向&nbsp;</strong>加权图，节点编号从 0 到 <code>n - 1</code>。</p>

<p>该图由一个二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, t<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 到节点 <code>v<sub>i</sub></code> 的有向边，通过该边需要花费 <code>t<sub>i</sub></code> 秒。</p>

<p>同时给你一个整数 <code>power</code> 表示初始可用电量，以及一个长度为 <code>n</code> 的整数数组 <code>cost</code>，其中 <code>cost[u]</code> 表示从节点 <code>u</code> 通过&nbsp;<strong>任意&nbsp;</strong>一条&nbsp;<strong>出&nbsp;</strong>边转发信号所需的电量。</p>

<p>给你两个整数 <code>source</code> 和 <code>target</code>。</p>

<p>信号在时间 0 从 <code>source</code> 出发，拥有 <code>power</code> 单位的电量，并遵循以下规则：</p>

<ul>
	<li>只有当剩余电量&nbsp;<strong>至少&nbsp;</strong>为 <code>cost[u]</code> 时，信号才能遍历从节点 <code>u</code> 出发的有向边。</li>
	<li>信号到达一个节点时不消耗任何电量，除非它稍后通过另一条边离开该节点。</li>
	<li>当信号从节点 <code>u</code> 转发时，剩余电量将&nbsp;<strong>减少</strong> <code>cost[u]</code> 个单位。</li>
	<li>遍历一条边 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, t<sub>i</sub>]</code> 会使总时间&nbsp;<strong>增加</strong> <code>t<sub>i</sub></code> 秒。</li>
</ul>

<p>返回一个大小为 2 的整数数组 <code>answer</code>，其中：</p>

<ul>
	<li><code>answer[0]</code> 是信号到达节点 <code>target</code> 所需的&nbsp;<strong>最小&nbsp;</strong>时间。</li>
	<li><code>answer[1]</code> 是所有实现 <code>answer[0]</code> 的路径中&nbsp;<strong>最大&nbsp;</strong>的剩余电量。</li>
</ul>

<p>如果信号无法到达 <code>target</code>，则返回 <code>[-1, -1]</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/g1.png" style="width: 197px; height: 200px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, edges = [[0,1,1],[1,4,1],[0,2,1],[2,3,1],[3,4,1]], power = 4, cost = [2,3,1,1,1], source = 0, target = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>信号从节点 0 出发，拥有 4 个单位的电量。</li>
	<li>路径 <code>0 -&gt; 1 -&gt; 4</code> 无效，因为离开节点 0 后，信号剩余 2 个单位的电量，这小于 <code>cost[1] = 3</code>。</li>
	<li>有效路径 <code>0 -&gt; 2 -&gt; 3 -&gt; 4</code> 总共花费时间为 3。</li>
	<li>沿着这条路径消耗的总电量为 <code>cost[0] + cost[2] + cost[3] = 4</code>，剩余电量为 0。</li>
	<li>因此，答案为 <code>[3, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/g22.png" style="width: 167px; height: 170px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,2],[1,2,2],[2,0,2]], power = 3, cost = [1,1,1], source = 1, target = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>source</code> 和 <code>target</code> 是同一个节点，不需要通过任何节点。</li>
	<li>因此，花费的最小总时间为 0，并且不消耗电量。</li>
	<li>因此，答案为 <code>[0, 3]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="./images/g23.png" style="height: 120px; width: 171px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,3],[2,3,4]], power = 3, cost = [1,1,1,1], source = 0, target = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong></p>

<p>没有从 <code>source</code> 到 <code>target</code> 的有效路径，因此返回 <code>[-1, -1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= edges.length &lt;= 1000​​​​​​​</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, t<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub>​​​​​​​ &lt;= n - 1</code></li>
	<li><code>1 &lt;= t<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= power &lt;= 1000</code></li>
	<li><code>cost.length == n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 2000</code></li>
	<li><code>0 &lt;= source, target &lt;= n - 1​​​​​​​</code>​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：堆优化 Dijkstra

> **思考**
>
> 边权是时间，但每个结点还消耗电量，剩余电量必须进入状态。 $n,\textit{power}\le 1000$，状态数 $n\times\textit{power}$ 可接受。
>
> $\textit{dist}[u][p]$ 表示到达 $u$ 且剩电 $p$ 的最少时间。堆优化 Dijkstra 弹出 $(d,p,u)$；时间相同则优先剩电更多，以便更早到达目标时保留电量。电量不足 $\textit{cost}[u]$ 则无法转发。
>
> 首次弹出目标即最短时间下的最大剩余电量。

这是一道最短路径问题，但状态中除了当前节点，还需要记录剩余电量。

我们定义 $\textit{dist}[u][p]$ 表示到达节点 $u$ 且剩余电量为 $p$ 时的最少时间。初始时 $\textit{dist}[\textit{source}][\textit{power}] = 0$，其余状态为正无穷。

使用优先队列进行 Dijkstra 算法，队列中存储三元组 $(d, p, u)$，分别表示当前的最少时间、剩余电量和当前节点。为了在时间相同的情况下尽可能保留更多电量，我们在入队时将剩余电量取负值，使得优先队列在比较时优先选择剩余电量更多的状态。

当取出 $(d, p, u)$ 时：

- 若 $u = \textit{target}$，直接返回 $[d, p]$；
- 若 $d > \textit{dist}[u][p]$ 或 $p < \textit{cost}[u]$，跳过该状态；
- 否则，从节点 $u$ 转发信号，剩余电量减少 $\textit{cost}[u]$，然后遍历所有出边 $(v, t)$，尝试更新 $\textit{dist}[v][p - \textit{cost}[u]] = \min(\textit{dist}[v][p - \textit{cost}[u]], d + t)$。

若优先队列为空仍未到达目标节点，返回 $[-1, -1]$。

时间复杂度 $O((n + m) \textit{power} \log (n \textit{power}))$，空间复杂度 $O(n \textit{power})$。其中 $n$ 和 $m$ 分别是节点数和边数， $\textit{power}$ 是初始电量。

## Solution Explanation (English)

### Solution 1: Dijkstra

> **Thinking**
>
> Edge weights are time, but each node also spends power, so remaining power belongs in the state. $n$ and $\textit{power}$ are at most $1000$, so $n\times\textit{power}$ states fit.
>
> $\textit{dist}[u][p]$ is the least time to reach $u$ with $p$ power left. Dijkstra pops $(d,p,u)$; equal time prefers more leftover power so the first visit to the target keeps the best reserve. A node with $p<\textit{cost}[u]$ cannot forward.
>
> The first time the target is popped is the shortest time together with that maximal leftover.

This is a shortest path problem, but the state must track the remaining power in addition to the current node.

We define $\textit{dist}[u][p]$ as the minimum time required to reach node $u$ with $p$ units of remaining power. Initially, $\textit{dist}[\textit{source}][\textit{power}] = 0$, and all other states are set to infinity.

We use Dijkstra's algorithm with a priority queue storing triples $(d, p, u)$, representing the current minimum time, the remaining power, and the current node. To maximize the remaining power when the time is the same, we store the remaining power as a negative value when pushing into the queue, so the priority queue prefers states with more remaining power during comparison.

When popping $(d, p, u)$:

- If $u = \textit{target}$, return $[d, p]$ directly;
- If $d > \textit{dist}[u][p]$ or $p < \textit{cost}[u]$, skip this state;
- Otherwise, forward the signal from node $u$, decreasing the remaining power by $\textit{cost}[u]$, then traverse all outgoing edges $(v, t)$ and try to update $\textit{dist}[v][p - \textit{cost}[u]] = \min(\textit{dist}[v][p - \textit{cost}[u]], d + t)$.

If the priority queue becomes empty before reaching the target node, return $[-1, -1]$.

The time complexity is $O((n + m) \textit{power} \log (n \textit{power}))$, and the space complexity is $O(n \textit{power})$, where $n$ and $m$ are the number of nodes and edges, and $\textit{power}$ is the initial power.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图、总电量 power 与节点消耗 cost"]) --> A["建立状态距离表 dist[u][p] 记最小时间"]
    A --> B["优先队列按时间升序且余电降序弹出 (d, p, u)"]
    B --> C{"是否首次弹出目标节点 target?"}
    C -->|"是"| D(["返回当前时间 d 与最大余电 p"])
    C -->|"否"| E{"剩余电量 p 是否足够转发 cost[u]?"}
    E -->|"是"| F["遍历邻居松弛 (d+w, p-cost[u], v) 入队"]
    E -->|"否"| B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3977 Minimum Time to Reach Target With Limited Power.js](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} power
 * @param {number[]} cost
 * @param {number} source
 * @param {number} target
 * @return {number[]}
 */
function minTimeMaxPower(n, edges, power, cost, source, target) {
    const inf = 1e18;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, t] of edges){
        g[u].push([
            v,
            t
        ]);
    }
    const dist = Array.from({
        length: n
    }, ()=>Array(power + 1).fill(inf));
    const pq = new _PQ((a, b)=>{
        if (a[0] !== b[0]) return a[0] - b[0];
        return a[1] - b[1];
    });
    dist[source][power] = 0;
    pq.enqueue([
        0,
        -power,
        source
    ]);
    while(!pq.isEmpty()){
        const [d, negp, u] = pq.dequeue();
        let p = -negp;
        if (u === target) return [
            d,
            p
        ];
        if (d > dist[u][p] || p < cost[u]) continue;
        p -= cost[u];
        for (const [v, t] of g[u]){
            const nd = d + t;
            if (nd < dist[v][p]) {
                dist[v][p] = nd;
                pq.enqueue([
                    nd,
                    -p,
                    v
                ]);
            }
        }
    }
    return [
        -1,
        -1
    ];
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

> 源码：[3977 Minimum Time to Reach Target With Limited Power.go](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/

type State struct {
	d int64
	p int
	u int
}

type PQ []State

func (h PQ) Len() int { return len(h) }
func (h PQ) Less(i, j int) bool {
	if h[i].d != h[j].d {
		return h[i].d < h[j].d
	}
	return h[i].p < h[j].p
}
func (h PQ) Swap(i, j int) { h[i], h[j] = h[j], h[i] }

func (h *PQ) Push(x interface{}) { *h = append(*h, x.(State)) }
func (h *PQ) Pop() interface{} {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

func minTimeMaxPower(
	n int,
	edges [][]int,
	power int,
	cost []int,
	source int,
	target int,
) []int64 {

	inf := int64(1 << 62)

	g := make([][][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], []int{e[1], e[2]})
	}

	dist := make([][]int64, n)
	for i := range dist {
		dist[i] = make([]int64, power+1)
		for j := range dist[i] {
			dist[i][j] = inf
		}
	}

	pq := &PQ{}
	heap.Push(pq, State{0, -power, source})

	dist[source][power] = 0

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(State)
		d := cur.d
		p := -cur.p
		u := cur.u

		if u == target {
			return []int64{d, int64(p)}
		}

		if d > dist[u][p] || p < cost[u] {
			continue
		}

		p -= cost[u]

		for _, e := range g[u] {
			v, t := e[0], e[1]
			nd := d + int64(t)

			if nd < dist[v][p] {
				dist[v][p] = nd
				heap.Push(pq, State{nd, -p, v})
			}
		}
	}

	return []int64{-1, -1}
}
```

### Rust

> 源码：[3977 Minimum Time to Reach Target With Limited Power.rs](./3977%20Minimum%20Time%20to%20Reach%20Target%20With%20Limited%20Power.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time_max_power(
        n: i32,
        edges: Vec<Vec<i32>>,
        power: i32,
        cost: Vec<i32>,
        source: i32,
        target: i32,
    ) -> Vec<i64> {
        const INF: i64 = i64::MAX / 4;
        let n_us = n as usize;
        let power_us = power as usize;
        let source = source as usize;
        let target = target as usize;

        let mut g = vec![Vec::new(); n_us];
        for e in edges {
            g[e[0] as usize].push((e[1] as usize, e[2] as i64));
        }

        let mut dist = vec![vec![INF; power_us + 1]; n_us];
        let mut pq = BinaryHeap::new();
        dist[source][power_us] = 0;
        pq.push((Reverse(0i64), power_us, source));

        while let Some((Reverse(d), mut p, u)) = pq.pop() {
            if u == target {
                return vec![d, p as i64];
            }
            let c = cost[u] as usize;
            if d > dist[u][p] || p < c {
                continue;
            }
            p -= c;
            for &(v, t) in &g[u] {
                let nd = d + t;
                if nd < dist[v][p] {
                    dist[v][p] = nd;
                    pq.push((Reverse(nd), p, v));
                }
            }
        }

        vec![-1, -1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3977](https://leetcode.cn/problems/minimum-time-to-reach-target-with-limited-power/description/) · [LeetCode #3977](https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/)。
