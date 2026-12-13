# [3807. 修复边以遍历图的最小成本 (Minimum Cost to Repair Edges to Traverse a Graph) 🔒](https://leetcode.cn/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/) | 源码：[JavaScript](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.js) · [Go](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.go) · [Rust](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.rs)

## 题目描述

<p>给定一个下标从 0 到&nbsp;<code>n - 1</code>&nbsp;的&nbsp;<code>n</code> 个节点的&nbsp;<strong>无向图</strong>。该图由 <code>m</code> 条边组成，用一个二维整数数组 <code>edges</code> 表示，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条修复成本为&nbsp;<code>w<sub>i</sub></code>&nbsp;的边。</p>

<p>同时给定一个整数&nbsp;<code>k</code>。一开始，<strong>所有</strong>&nbsp;边都是被损坏的。</p>

<p>你可以选择一个非负整数&nbsp;<code>money</code>并修复所有修复成本 <strong>小于或等于</strong>&nbsp;<code>money</code> 的边。其他所有边保持损坏状态，无法使用。</p>

<p>你想要从节点 <code>0</code> 出发，使用最多 <code>k</code> 条边到达节点 <code>n - 1</code>。</p>

<p>返回一个整数，表示实现此目标所需的 <strong>最小</strong>&nbsp;成本，如果不可能则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong class="example"><img alt="" src="./images/ex1drawio.png" style="width: 211px; height: 171px;" /></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1,10],[1,2,10],[0,2,100]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>100</span></p>

<p><strong>解释：</strong></p>

<p>唯一使用最多 <code>k = 1</code>&nbsp;条边的合法路径是&nbsp;<code>0 -&gt; 2</code>，这需要花费 100 来修复边。因此，所需的最低成本是 100。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><strong class="example"><img alt="" src="./images/ex2drawio.png" style="width: 361px; height: 251px;" /></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 6, edges = [[0,2,5],[2,3,6],[3,4,7],[4,5,5],[0,1,10],[1,5,12],[0,3,9],[1,2,8],[2,4,11]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于&nbsp;<code>money = 12</code>，所有修复成本不超过 12 的边都变得可用。</li>
	<li>这使得存在路径&nbsp;<code>0 -&gt; 1 -&gt; 5</code>，使用恰好 2 条边到达节点 5。</li>
	<li>如果&nbsp;<code>money &lt; 12</code>，不存在从节点 0 到节点 5 长度最多为 <code>k = 2</code> 的合法路径。</li>
	<li>因此，所需的最少成本是 12。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example"><img alt="" src="./images/ex3drawio.png" style="width: 312px; height: 52px;" /></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1,1]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 无法使用任何金额到达节点 2。因此，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length == m &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li>图中没有自环或重复边。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + BFS

> **思考**
>
> 修复费用不超过 $\textit{money}$ 的边才可用，并要求 $0$ 到 $n-1$ 的路径至多 $k$ 条边。 $n,m$ 达 $10^5$ 量级，不能对每个候选费用建图搜索。
>
> 费用越大，可用边越多，可行性单调。最小可行费用必是某条边的权。
>
> 为此按权排序后二分边下标：取前 $\textit{mid}+1$ 条边建图，BFS 看最短路是否不超过 $k$。
>
> 二分结束再验证左端点，不可行则返回 $-1$。

我们注意到，修复边的成本越高，可用的边就越多，越容易满足从节点 $0$ 出发，使用最多 $k$ 条边到达节点 $n - 1$ 的要求。并且，最小的修复成本一定在 $\textit{edges}$ 中，因此，我们先对 $\textit{edges}$ 按照修复成本进行排序，然后使用二分查找来寻找满足要求的最小修复成本。

我们二分枚举修复成本的下标，定义左边界 $l = 0$，右边界 $r = |\textit{edges}| - 1$。对于中间位置 $\textit{mid} = \lfloor (l + r) / 2 \rfloor$，我们将修复成本小于等于 $\textit{edges}[\textit{mid}][2]$ 的边加入图中，然后使用 BFS 判断从节点 $0$ 出发，是否可以使用最多 $k$ 条边到达节点 $n - 1$。如果可以，则将右边界更新为 $r = \textit{mid}$；否则，将左边界更新为 $l = \textit{mid} + 1$。当二分查找结束后，我们需要再进行一次 BFS 判断 $\textit{edges}[l][2]$ 是否满足要求，如果满足则返回 $\textit{edges}[l][2]$，否则返回 $-1$。

时间复杂度 $O((m + n) \log m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: Binary Search + BFS

> **Thinking**
>
> Only edges with repair cost at most $\textit{money}$ may be used, and the $0$– $(n-1)$ path may have at most $k$ edges. $n$ and $m$ are up to $10^5$, so we cannot search every candidate cost.
>
> A larger budget unlocks more edges, so feasibility is monotone. The minimal feasible cost is some edge weight.
>
> Sort edges by weight and binary-search the index: build the graph from the first $\textit{mid}+1$ edges and BFS to test whether the distance is at most $k$.
>
> After the search, re-check the left endpoint; if it fails, return $-1$.

We observe that the higher the repair cost, the more edges become available, making it easier to satisfy the requirement of reaching node $n - 1$ from node $0$ using at most $k$ edges. Moreover, the minimum repair cost must be among the costs in $\textit{edges}$. Therefore, we first sort $\textit{edges}$ by repair cost, then use binary search to find the minimum repair cost that satisfies the requirement.

We perform binary search on the index of the repair cost, defining the left boundary as $l = 0$ and the right boundary as $r = |\textit{edges}| - 1$. For the middle position $\textit{mid} = \lfloor (l + r) / 2 \rfloor$, we add all edges with repair cost less than or equal to $\textit{edges}[\textit{mid}][2]$ to the graph, then use BFS to determine whether we can reach node $n - 1$ from node $0$ using at most $k$ edges. If possible, we update the right boundary to $r = \textit{mid}$; otherwise, we update the left boundary to $l = \textit{mid} + 1$. After the binary search completes, we need to perform one more BFS to check if $\textit{edges}[l][2]$ satisfies the requirement. If it does, we return $\textit{edges}[l][2]$; otherwise, we return $-1$.

The time complexity is $O((m + n) \log m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顶点数 n、带权边 edges 与步数上限 k"]) --> A["将所有边按修复成本升序排序"]
    A --> B["二分最小可行边下标 mid"]
    B --> C["取前 mid+1 条边建图并从 0 号点做 BFS"]
    C --> D{"到 n-1 号点最短步数 ≤ k?"}
    D -->|"是"| E["收缩右边界 r = mid"]
    D -->|"否"| F["收缩左边界 l = mid + 1"]
    E --> B
    F --> B
    B -->|"二分结束校验左端点"| Z(["返回 edges[l] 成本或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3807 Minimum Cost to Repair Edges to Traverse a Graph.js](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/
 */

function minCost(n, edges, k) {
    edges.sort((a, b)=>a[2] - b[2]);
    const check = (idx)=>{
        const g = Array.from({
            length: n
        }, ()=>[]);
        for(let i = 0; i <= idx; i++){
            const [u, v] = edges[i];
            g[u].push(v);
            g[v].push(u);
        }
        let q = [
            0
        ];
        const vis = Array(n).fill(false);
        vis[0] = true;
        let dist = 0;
        while(q.length > 0){
            const nq = [];
            for (const u of q){
                if (u === n - 1) {
                    return dist <= k;
                }
                for (const v of g[u]){
                    if (!vis[v]) {
                        vis[v] = true;
                        nq.push(v);
                    }
                }
            }
            q = nq;
            dist++;
        }
        return false;
    };
    let [l, r] = [
        0,
        edges.length - 1
    ];
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return check(l) ? edges[l][2] : -1;
}
```

### Go

> 源码：[3807 Minimum Cost to Repair Edges to Traverse a Graph.go](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/

func minCost(n int, edges [][]int, k int) int {
	sort.Slice(edges, func(i, j int) bool {
		return edges[i][2] < edges[j][2]
	})

	check := func(idx int) bool {
		g := make([][]int, n)
		for i := 0; i <= idx; i++ {
			u, v := edges[i][0], edges[i][1]
			g[u] = append(g[u], v)
			g[v] = append(g[v], u)
		}

		q := make([]int, 0, n)
		q = append(q, 0)
		vis := make([]bool, n)
		vis[0] = true

		dist := 0
		for len(q) > 0 {
			nq := make([]int, 0)
			for _, u := range q {
				if u == n-1 {
					return dist <= k
				}
				for _, v := range g[u] {
					if !vis[v] {
						vis[v] = true
						nq = append(nq, v)
					}
				}
			}
			q = nq
			dist++
		}
		return false
	}

	m := len(edges)
	l, r := 0, m-1
	for l < r {
		mid := (l + r) >> 1
		if check(mid) {
			r = mid
		} else {
			l = mid + 1
		}
	}
	if check(l) {
		return edges[l][2]
	}
	return -1
}
```

### Rust

> 源码：[3807 Minimum Cost to Repair Edges to Traverse a Graph.rs](./3807%20Minimum%20Cost%20to%20Repair%20Edges%20to%20Traverse%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_cost(n: i32, mut edges: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = n as usize;
        if n <= 1 {
            return 0;
        }
        if edges.is_empty() {
            return -1;
        }
        edges.sort_unstable_by_key(|e| e[2]);

        let check = |idx: usize| -> bool {
            let mut g = vec![Vec::new(); n];
            for e in &edges[..=idx] {
                let (u, v) = (e[0] as usize, e[1] as usize);
                g[u].push(v);
                g[v].push(u);
            }
            let mut vis = vec![false; n];
            vis[0] = true;
            let mut q = VecDeque::new();
            q.push_back((0usize, 0i32));
            while let Some((u, dist)) = q.pop_front() {
                if u == n - 1 {
                    return dist <= k;
                }
                if dist == k {
                    continue;
                }
                for &v in &g[u] {
                    if !vis[v] {
                        vis[v] = true;
                        q.push_back((v, dist + 1));
                    }
                }
            }
            false
        };

        let (mut l, mut r) = (0usize, edges.len() - 1);
        while l < r {
            let mid = (l + r) >> 1;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if check(l) { edges[l][2] } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3807](https://leetcode.cn/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/) · [LeetCode #3807](https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/)。
