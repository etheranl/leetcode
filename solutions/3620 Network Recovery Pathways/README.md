# [3620. 恢复网络路径 (Network Recovery Pathways)](https://leetcode.cn/problems/network-recovery-pathways/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`二分查找`、`动态规划`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/network-recovery-pathways/description/) · [LeetCode 英文题面](https://leetcode.com/problems/network-recovery-pathways/description/) | 源码：[JavaScript](./3620%20Network%20Recovery%20Pathways.js) · [Go](./3620%20Network%20Recovery%20Pathways.go) · [Rust](./3620%20Network%20Recovery%20Pathways.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个节点（编号从 0 到 <code>n - 1</code>）的有向无环图。图由长度为 <code>m</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, cost<sub>i</sub>]</code> 表示从节点 <code>u<sub>i</sub></code> 到节点 <code>v<sub>i</sub></code> 的单向通信，恢复成本为 <code>cost<sub>i</sub></code>。</p>

<p>一些节点可能处于离线状态。给定一个布尔数组 <code>online</code>，其中 <code>online[i] = true</code> 表示节点 <code>i</code> 在线。节点 0 和 <code>n - 1</code> 始终在线。</p>

<p>从 0 到 <code>n - 1</code> 的路径如果满足以下条件，那么它是&nbsp;<strong>有效&nbsp;</strong>的：</p>

<ul>
	<li>路径上的所有中间节点都在线。</li>
	<li>路径上所有边的总恢复成本不超过 <code>k</code>。</li>
</ul>

<p>对于每条有效路径，其&nbsp;<strong>分数&nbsp;</strong>定义为该路径上的最小边成本。</p>

<p>返回所有有效路径中的&nbsp;<strong>最大&nbsp;</strong>路径分数（即最大&nbsp;<strong>最小&nbsp;</strong>边成本）。如果没有有效路径，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">edges = [[0,1,5],[1,3,10],[0,2,3],[2,3,4]], online = [true,true,true,true], k = 10</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/graph-10.png" style="width: 239px; height: 267px;" /></p>

<ul>
	<li>
	<p>图中有两条从节点 0 到节点 3 的可能路线：</p>
    <ol>
    	<li>
    	<p>路径 <code>0 → 1 → 3</code></p>
    	<ul>
    		<li>
    		<p>总成本 = <code>5 + 10 = 15</code>，超过了 k (<code>15 &gt; 10</code>)，因此此路径无效。</p>
    		</li>
    	</ul>
    	</li>
    	<li>
    	<p>路径 <code>0 → 2 → 3</code></p>
    	<ul>
    		<li>
    		<p>总成本 = <code>3 + 4 = 7 &lt;= k</code>，因此此路径有效。</p>
    		</li>
    		<li>
    		<p>此路径上的最小边成本为 <code>min(3, 4) = 3</code>。</p>
    		</li>
    	</ul>
    	</li>
    </ol>
    </li>
    <li>
    <p>没有其他有效路径。因此，所有有效路径分数中的最大值为 3。</p>
    </li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">edges = [[0,1,7],[1,4,5],[0,2,6],[2,3,6],[3,4,2],[2,4,6]], online = [true,true,true,false,true], k = 12</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/graph-11.png" style="width: 343px; height: 194px;" /></p>

<ul>
	<li>
	<p>节点 3 离线，因此任何通过 3 的路径都是无效的。</p>
	</li>
	<li>
	<p>考虑从 0 到 4 的其余路线：</p>
    <ol>
    	<li>
    	<p>路径 <code>0 → 1 → 4</code></p>
    	<ul>
    		<li>
    		<p>总成本 = <code>7 + 5 = 12 &lt;= k</code>，因此此路径有效。</p>
    		</li>
    		<li>
    		<p>此路径上的最小边成本为 <code>min(7, 5) = 5</code>。</p>
    		</li>
    	</ul>
    	</li>
    	<li>
    	<p>路径 <code>0 → 2 → 3 → 4</code></p>
    	<ul>
    		<li>
    		<p>节点 3 离线，因此无论成本多少，此路径无效。</p>
    		</li>
    	</ul>
    	</li>
    	<li>
    	<p>路径 <code>0 → 2 → 4</code></p>
    	<ul>
    		<li>
    		<p>总成本 = <code>6 + 6 = 12 &lt;= k</code>，因此此路径有效。</p>
    		</li>
    		<li>
    		<p>此路径上的最小边成本为 <code>min(6, 6) = 6</code>。</p>
    		</li>
    	</ul>
    	</li>
    </ol>
    </li>
    <li>
    <p>在两条有效路径中，它们的分数分别为 5 和 6。因此，答案是 6。</p>
    </li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == online.length</code></li>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= m == edges.length &lt;= min(10<sup>5</sup>, n * (n - 1) / 2)</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, cost<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>0 &lt;= cost<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 5 * 10<sup>13</sup></code></li>
	<li><code>online[i]</code> 是 <code>true</code> 或 <code>false</code>，且 <code>online[0]</code> 和 <code>online[n - 1]</code> 均为 <code>true</code>。</li>
	<li>给定的图是一个有向无环图。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 堆优化 Dijkstra 算法

> **思考**
>
> 路径分数是路径上的最小边权，要在总代价不超过 $k$、且只走在线节点的前提下最大化该最小值。枚举路径不可行。
>
> 阈值越大，可用边越少，可行性单调，因此对最小边权二分。判定时丢掉权小于 $\textit{mid}$ 的边，在剩余图上用堆优化 Dijkstra 求 $0$ 到 $n-1$ 的最短路，并与 $k$ 比较。
>
> 建图时跳过任一端离线的边。若最小候选仍不可行则返回 $-1$。

路径分数定义为路径上最小边权，求所有有效路径中的最大路径分数。对于给定的最小边权下界 $\textit{mid}$，我们只保留边权不小于 $\textit{mid}$ 的边，然后判断从节点 $0$ 到节点 $n - 1$ 是否存在总代价不超过 $k$ 的路径，这等价于在过滤后的图上用堆优化 Dijkstra 算法求最短路。

由于 $\textit{mid}$ 越大，可用边越少，可行性单调不增，因此可以对 $\textit{mid}$ 进行二分。预处理时去掉离线节点相关的边， $l$ 和 $r$ 分别为最小边权和最大边权。若最终 $\textit{check}(l)$ 为真则返回 $l$，否则返回 $-1$。

时间复杂度 $O((n + m) \log n \log W)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数， $W$ 是边权的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search + Heap-optimized Dijkstra

> **Thinking**
>
> A path's score is its lightest edge. We maximize that minimum under a total-cost cap $k$ and online vertices only. Enumerating paths is impossible.
>
> A larger threshold leaves fewer edges and feasibility is monotone, so binary-search the minimum edge weight. For $\textit{mid}$, drop edges lighter than $\textit{mid}$ and run heap Dijkstra from $0$ to $n-1$, comparing the distance with $k$.
>
> Skip any edge whose endpoint is offline. If even the smallest candidate fails, return $-1$.

The path score is defined as the minimum edge cost along the path. We seek the maximum score among all valid paths.

For a candidate minimum edge weight $\textit{mid}$, we only keep edges with cost at least $\textit{mid}$, then check whether there exists a path from node $0$ to node $n - 1$ with total cost at most $k$. This reduces to running heap-optimized Dijkstra on the filtered graph.

As $\textit{mid}$ increases, fewer edges remain and feasibility becomes harder to satisfy, so we can binary search on $\textit{mid}$. We preprocess by removing edges incident to offline nodes, and set $l$ and $r$ to the minimum and maximum edge costs. If $\textit{check}(l)$ is true, return $l$; otherwise return $-1$.

The time complexity is $O((n + m) \log n \log W)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the numbers of nodes and edges, and $W$ is the maximum edge cost.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向边、在线状态 online 与代价上限 k"]) --> A["建图过滤掉任一端离线的节点与边"]
    A --> B["二分路径最小边权阈值 mid"]
    B --> C["仅保留权 ≥ mid 的边用堆优化 Dijkstra 求 0 到 n-1 最短路"]
    C --> D{"最短路代价 ≤ k?"}
    D -->|"是"| E["方案可行 抬高下界继续二分"]
    D -->|"否"| F["方案不可行 降低上界继续二分"]
    E --> Z(["返回最大可行边权或 -1"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3620 Network Recovery Pathways.js](./3620%20Network%20Recovery%20Pathways.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/network-recovery-pathways/description/
 */

/**
 * @param {number[][]} edges
 * @param {boolean[]} online
 * @param {number} k
 * @return {number}
 */
function findMaxPathScore(edges, online, k) {
    const n = online.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    let l = Number.MAX_SAFE_INTEGER;
    let r = 0;
    for (const [u, v, w] of edges){
        if (!online[u] || !online[v]) continue;
        g[u].push([
            v,
            w
        ]);
        l = Math.min(l, w);
        r = Math.max(r, w);
    }
    const check = (mid)=>{
        const INF = Number.MAX_SAFE_INTEGER / 2;
        const dist = new Array(n).fill(INF);
        dist[0] = 0;
        const pq = new _PQ((a, b)=>a[0] - b[0]);
        pq.enqueue([
            0,
            0
        ]);
        while(!pq.isEmpty()){
            const [d, u] = pq.dequeue();
            if (d > k) return false;
            if (u === n - 1) return true;
            if (dist[u] < d) continue;
            for (const [v, w] of g[u]){
                if (w < mid) continue;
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
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) l = mid;
        else r = mid - 1;
    }
    return check(l) ? l : -1;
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

> 源码：[3620 Network Recovery Pathways.go](./3620%20Network%20Recovery%20Pathways.go)

```go
// @desc see:https://leetcode.com/problems/network-recovery-pathways/description/

type Item struct {
	d int
	u int
}

type H []Item

func (h H) Len() int            { return len(h) }
func (h H) Less(i, j int) bool  { return h[i].d < h[j].d }
func (h H) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *H) Push(x any)         { *h = append(*h, x.(Item)) }
func (h *H) Pop() any           { x := (*h)[len(*h)-1]; *h = (*h)[:len(*h)-1]; return x }

func findMaxPathScore(edges [][]int, online []bool, k int64) int {
	n := len(online)
	g := make([][][]int, n)

	l, r := int(^uint(0)>>1), 0

	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if !online[u] || !online[v] {
			continue
		}
		g[u] = append(g[u], []int{v, w})
		if w < l {
			l = w
		}
		if w > r {
			r = w
		}
	}

	check := func(mid int) bool {
		const INF = int(^uint(0) >> 1)

		dist := make([]int, n)
		for i := range dist {
			dist[i] = INF
		}
		dist[0] = 0

		h := &H{}
		heap.Push(h, Item{0, 0})

		for h.Len() > 0 {
			cur := heap.Pop(h).(Item)
			d, u := cur.d, cur.u

			if int64(d) > k {
				return false
			}
			if u == n-1 {
				return true
			}
			if dist[u] < d {
				continue
			}

			for _, e := range g[u] {
				v, w := e[0], e[1]
				if w < mid {
					continue
				}
				nd := d + w
				if nd < dist[v] {
					dist[v] = nd
					heap.Push(h, Item{nd, v})
				}
			}
		}

		return false
	}

	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}

	if check(l) {
		return l
	}
	return -1
}
```

### Rust

> 源码：[3620 Network Recovery Pathways.rs](./3620%20Network%20Recovery%20Pathways.rs)

```rust
// @desc see:https://leetcode.com/problems/network-recovery-pathways/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_max_path_score(edges: Vec<Vec<i32>>, online: Vec<bool>, k: i64) -> i32 {
        let n = online.len();
        let mut g = vec![Vec::new(); n];
        let mut l = i32::MAX;
        let mut r = i32::MIN;

        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            if !online[u] || !online[v] {
                continue;
            }
            g[u].push((v, w));
            l = l.min(w);
            r = r.max(w);
        }

        if l > r {
            return if n <= 1 { 0 } else { -1 };
        }

        let check = |mid: i32| -> bool {
            let mut dist = vec![i64::MAX; n];
            dist[0] = 0;
            let mut pq = BinaryHeap::new();
            pq.push(Reverse((0i64, 0usize)));

            while let Some(Reverse((d, u))) = pq.pop() {
                if d > k {
                    return false;
                }
                if u == n - 1 {
                    return true;
                }
                if dist[u] < d {
                    continue;
                }
                for &(v, w) in &g[u] {
                    if w < mid {
                        continue;
                    }
                    let nd = d + w as i64;
                    if nd < dist[v] {
                        dist[v] = nd;
                        pq.push(Reverse((nd, v)));
                    }
                }
            }
            false
        };

        while l < r {
            let mid = l + (r - l + 1) / 2;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }

        if check(l) { l } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3620](https://leetcode.cn/problems/network-recovery-pathways/description/) · [LeetCode #3620](https://leetcode.com/problems/network-recovery-pathways/description/)。
