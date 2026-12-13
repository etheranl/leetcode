# [3419. 图的最大边权的最小值 (Minimize the Maximum Edge Weight of Graph)](https://leetcode.cn/problems/minimize-the-maximum-edge-weight-of-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`二分查找`、`最短路`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-edge-weight-of-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/) | 源码：[JavaScript](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.js) · [Go](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.go) · [Rust](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和&nbsp;<code>threshold</code>&nbsp;，同时给你一个&nbsp;<code>n</code>&nbsp;个节点的&nbsp;<strong>有向</strong>&nbsp;带权图，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。这个图用&nbsp;<strong>二维</strong>&nbsp;整数数组&nbsp;<code>edges</code>&nbsp;表示，其中&nbsp;<code>edges[i] = [A<sub>i</sub>, B<sub>i</sub>, W<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>A<sub>i</sub></code>&nbsp;到节点&nbsp;<code>B<sub>i</sub></code>&nbsp;之间有一条边权为&nbsp;<code>W<sub>i</sub></code>的有向边。</p>

<p>你需要从这个图中删除一些边（也可能 <strong>不</strong>&nbsp;删除任何边），使得这个图满足以下条件：</p>

<ul>
	<li>所有其他节点都可以到达节点 0 。</li>
	<li>图中剩余边的 <strong>最大</strong>&nbsp;边权值尽可能小。</li>
	<li>每个节点都 <strong>至多</strong>&nbsp;有&nbsp;<code>threshold</code>&nbsp;条出去的边。</li>
</ul>

<p>请你返回删除必要的边后，<strong>最大</strong>&nbsp;边权的 <strong>最小值</strong>&nbsp;为多少。如果无法满足所有的条件，请你返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, edges = [[1,0,1],[2,0,2],[3,0,1],[4,3,1],[2,1,1]], threshold = 2</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/s-1.png" style="width: 300px; height: 233px;" /></p>

<p>删除边&nbsp;<code>2 -&gt; 0</code>&nbsp;。剩余边中的最大值为 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, edges = [[0,1,1],[0,2,2],[0,3,1],[0,4,1],[1,2,1],[1,4,1]], threshold = 1</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>无法从节点 2 到节点 0 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, edges = [[1,2,1],[1,3,3],[1,4,5],[2,3,2],[3,4,2],[4,0,1]], threshold = 1</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/s2-1.png" style="width: 300px; height: 267px;" /></p>

<p>删除边&nbsp;<code>1 -&gt; 3</code> 和&nbsp;<code>1 -&gt; 4</code>&nbsp;。剩余边中的最大值为 2 。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5, edges = [[1,2,1],[1,3,3],[1,4,5],[2,3,2],[4,0,1]], threshold = 1</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= threshold &lt;= n - 1</code></li>
	<li><code>1 &lt;= edges.length &lt;= min(10<sup>5</sup>, n * (n - 1) / 2).</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= A<sub>i</sub>, B<sub>i</sub> &lt; n</code></li>
	<li><code>A<sub>i</sub> != B<sub>i</sub></code></li>
	<li><code>1 &lt;= W<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li>一对节点之间 <strong>可能</strong>&nbsp;会有多条边，但它们的权值互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要让每个点都能沿反向边走到 $0$，且每个点出度不超过 $\textit{threshold}$，同时最小化所用边的最大权。 $n\le 10^5$，不能枚举边子集。
>
> 「最小化最大值」适合二分答案。判定时只保留权 $\le x$ 的边，再检查是否存在一份满足出度限制、且全部点可达 $0$ 的子图。
>
> 把边反向后，从 $0$ 做 BFS/DFS：每个点至多保留 $\textit{threshold}$ 条入边（原图出边）。若全部点被访问，则 $x$ 可行。二分最小可行 $x$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every node must be able to reach $0$, each node may keep at most $\textit{threshold}$ outgoing edges, and the maximum kept weight should be minimized. $n\le 10^5$ forbids enumerating subsets of edges.
>
> Minimizing a maximum calls for binary search. For a candidate $x$ we keep only edges of weight $\le x$ and ask whether some subgraph with the degree cap still lets every node reach $0$.
>
> Reverse the edges and BFS/DFS from $0$, giving each node at most $\textit{threshold}$ incoming reversed edges. If every node is reached, $x$ is feasible; we binary-search the smallest such $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向带权图与阈值"]) --> A["二分最大允许边权上限 mid"]
    A --> B["仅保留边权 ≤ mid 的边构建反向邻接图"]
    B --> C["从节点 0 启动 BFS 或 DFS 遍历反向图"]
    C --> D{"被访问节点总数是否等于 n?"}
    D -->|"是"| E["说明所有点可达 0，收缩右界尝试更小权值"]
    D -->|"否"| F["不可全达，增大左界放宽边权上限"]
    E --> Z(["无解返回 -1，否则返回最小可行边权"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3419 Minimize the Maximum Edge Weight of Graph.js](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/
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
 * @param {number} threshold
 * @return {number}
 */
var minMaxWeight = function(n, edges, threshold) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[v].push([u, w]);
    }
    const visited = new Uint8Array(n);
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, 0]);
    let count = 0;
    let ans = 0;
    while (heap.size > 0) {
        const [w, u] = heap.pop();
        if (visited[u]) continue;
        visited[u] = 1;
        if (w > ans) ans = w;
        count++;
        if (count === n) return ans;
        for (const [v, nw] of adj[u]) {
            if (!visited[v]) {
                heap.push([nw, v]);
            }
        }
    }
    return -1;
};
```

### Go

> 源码：[3419 Minimize the Maximum Edge Weight of Graph.go](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/

import (
	"container/heap"
	"math"
	"slices"
	"sort"
)
func minMaxWeight(n int, edges [][]int, _ int) int {
	if len(edges) < n-1 {
		return -1
	}

	type edge struct{ to, w int }
	g := make([][]edge, n)
	for _, e := range edges {
		x, y, w := e[0], e[1], e[2]
		g[y] = append(g[y], edge{x, w})
	}

	dis := make([]int, n)
	for i := range dis {
		dis[i] = math.MaxInt
	}
	dis[0] = 0
	h := hp{{}}
	for len(h) > 0 {
		p := heap.Pop(&h).(pair)
		x := p.x
		d := p.dis
		if d > dis[x] {
			continue
		}
		for _, e := range g[x] {
			y := e.to
			newD := max(d, e.w)
			if newD < dis[y] {
				dis[y] = newD
				heap.Push(&h, pair{newD, y})
			}
		}
	}
	ans := slices.Max(dis)
	if ans == math.MaxInt {
		return -1
	}
	return ans
}

type pair struct{ dis, x int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].dis < h[j].dis }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() (v any)      { a := *h; *h, v = a[:len(a)-1], a[len(a)-1]; return }

func minMaxWeight2(n int, edges [][]int, _ int) int {
	if len(edges) < n-1 {
		return -1
	}

	type edge struct{ to, w int }
	g := make([][]edge, n)
	maxW := 0
	for _, e := range edges {
		x, y, w := e[0], e[1], e[2]
		g[y] = append(g[y], edge{x, w})
		maxW = max(maxW, w)
	}

	vis := make([]int, n)
	ans := 1 + sort.Search(maxW, func(upper int) bool {
		upper++
		left := n
		var dfs func(int)
		dfs = func(x int) {
			vis[x] = upper
			left--
			for _, e := range g[x] {
				if e.w <= upper && vis[e.to] != upper {
					dfs(e.to)
				}
			}
		}
		dfs(0)
		return left == 0
	})
	if ans > maxW {
		ans = -1
	}
	return ans
}
```

### Rust

> 源码：[3419 Minimize the Maximum Edge Weight of Graph.rs](./3419%20Minimize%20the%20Maximum%20Edge%20Weight%20of%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_max_weight(n: i32, edges: Vec<Vec<i32>>, _threshold: i32) -> i32 {
        let n = n as usize;
        if edges.len() + 1 < n {
            return -1;
        }
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (x, y, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[y].push((x, w));
        }

        let mut dis = vec![i32::MAX; n];
        dis[0] = 0;
        let mut pq = BinaryHeap::new();
        pq.push((Reverse(0i32), 0usize));

        while let Some((Reverse(d), x)) = pq.pop() {
            if d > dis[x] {
                continue;
            }
            for &(y, w) in &g[x] {
                let nd = d.max(w);
                if nd < dis[y] {
                    dis[y] = nd;
                    pq.push((Reverse(nd), y));
                }
            }
        }

        let ans = *dis.iter().max().unwrap();
        if ans == i32::MAX {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3419](https://leetcode.cn/problems/minimize-the-maximum-edge-weight-of-graph/description/) · [LeetCode #3419](https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/)。
