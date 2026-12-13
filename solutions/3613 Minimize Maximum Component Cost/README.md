# [3613. 最小化连通分量的最大成本 (Minimize Maximum Component Cost)](https://leetcode.cn/problems/minimize-maximum-component-cost/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-maximum-component-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-maximum-component-cost/description/) | 源码：[JavaScript](./3613%20Minimize%20Maximum%20Component%20Cost.js) · [Go](./3613%20Minimize%20Maximum%20Component%20Cost.go) · [Rust](./3613%20Minimize%20Maximum%20Component%20Cost.rs)

## 题目描述

<p data-end="331" data-start="85">给你一个无向连通图，包含 <code data-end="137" data-start="134">n</code> 个节点，节点编号从 0 到 <code data-end="171" data-start="164">n - 1</code>，以及一个二维整数数组 <code data-end="202" data-start="195">edges</code>，其中 <code data-end="234" data-start="209">edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条连接节点 <code data-end="279" data-start="275">u<sub>i</sub></code> 和节点 <code data-end="293" data-start="289">v<sub>i</sub></code> 的无向边，边权为 <code data-end="310" data-start="306">w<sub>i</sub></code>，另有一个整数 <code data-end="330" data-start="327">k</code>。</p>

<p data-end="461" data-start="333">你可以从图中移除任意数量的边，使得最终的图中&nbsp;<strong>最多&nbsp;</strong>只包含 <code data-end="439" data-start="436">k</code> 个连通分量。</p>

<p data-end="589" data-start="463">连通分量的 <strong>成本&nbsp;</strong>定义为该分量中边权的&nbsp;<strong>最大值&nbsp;</strong>。如果一个连通分量没有边，则其代价为 0。</p>

<p data-end="760" data-start="661">请返回在移除这些边之后，在所有连通分量之中的&nbsp;<strong>最大成本&nbsp;</strong>的&nbsp;<strong>最小可能值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, edges = [[0,1,4],[1,2,3],[1,3,2],[3,4,6]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/minimizemaximumm.jpg" style="width: 535px; height: 225px;" /></p>

<ul>
	<li data-end="1070" data-start="1021">移除节点 3 和节点 4 之间的边（权值为 6）。</li>
	<li data-end="1141" data-start="1073">最终的连通分量成本分别为 0 和 4，因此最大代价为 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,5],[1,2,5],[2,3,5]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/minmax2.jpg" style="width: 315px; height: 55px;" /></p>

<ul>
	<li data-end="1315" data-start="1251">无法移除任何边，因为只允许一个连通分量（<code>k = 1</code>），图必须保持完全连通。</li>
	<li data-end="1389" data-start="1318">该连通分量的成本等于其最大边权，即 5。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li>输入图是连通图。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 连通块的成本是块内最大边权，要在至多 $k$ 个连通块下最小化该最大值。若 $k=n$，全部边可删，答案为 $0$。
>
> 最大值最小具有单调性：权不超过 $w$ 的边若能把图连成至多 $k$ 块，则更大的 $w$ 亦可。按权排序后从小到大加边，正是 Kruskal 的过程。
>
> 初始 $n$ 个分量，并查集合并；当分量数降至不超过 $k$ 时，当前边权即为所求最大成本。输入图连通，算法总会成功或在 $k=n$ 处提前返回。

如果 $k = n$，说明所有的边都可以被移除，此时所有的连通分量都是孤立的节点，最大成本为 0。

否则，我们可以将所有的边按权值从小到大排序，然后使用并查集来维护连通分量。

我们不妨假设初始时所有节点并不联通，初始时每个节点都是一个独立的连通分量。我们从权值最小的边开始，尝试将其加入到当前的连通分量中。如果加入后连通分量的数量已经小于等于 $k$，则说明剩余的边都可以被移除，此时当前边的权值就是我们要找的最大成本，返回该权值即可。否则，我们继续处理下一条边。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是节点的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Union-Find

> **Thinking**
>
> A component's cost is its heaviest edge, and we want that maximum minimized while keeping at most $k$ components. If $k=n$, every edge may be dropped and the answer is $0$.
>
> The minimax value is monotone: if edges of weight at most $w$ yield at most $k$ components, every larger $w$ does too. Sorting edges and adding them lightest-first is Kruskal's process.
>
> Start with $n$ components and union. When the count falls to at most $k$, the current weight is the minimax cost. The input is connected, so the scan succeeds unless we already returned at $k=n$.

If $k = n$, it means all edges can be removed. In this case, all connected components are isolated nodes, and the maximum cost is 0.

Otherwise, we can sort all edges by weight in ascending order, then use a union-find data structure to maintain connected components.

We assume that initially all nodes are not connected, with each node being an independent connected component. Starting from the edge with the smallest weight, we try to add it to the current connected components. If the number of connected components becomes less than or equal to $k$ after adding the edge, it means all remaining edges can be removed, and the weight of the current edge is the maximum cost we are looking for. We return this weight. Otherwise, we continue processing the next edge.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n、边集 edges 与上限 k"]) --> A{"k 等于 n?"}
    A -->|"是"| Z(["无需连边 返回 0"])
    A -->|"否"| B["按边权从小到大排序并初始化并查集 cnt = n"]
    B --> C["遍历边 (u, v, w) 尝试合并两点"]
    C --> D["若合并成功则分量数 cnt 减一"]
    D --> E{"cnt ≤ k?"}
    E -->|"是"| F(["返回当前边权 w"])
    E -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3613 Minimize Maximum Component Cost.js](./3613%20Minimize%20Maximum%20Component%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-maximum-component-cost/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
function minCost(n, edges, k) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    if (k === n) {
        return 0;
    }
    edges.sort((a, b)=>a[2] - b[2]);
    let cnt = n;
    for (const [u, v, w] of edges){
        const pu = find(u), pv = find(v);
        if (pu !== pv) {
            p[pu] = pv;
            if (--cnt <= k) {
                return w;
            }
        }
    }
    return 0;
}
```

### Go

> 源码：[3613 Minimize Maximum Component Cost.go](./3613%20Minimize%20Maximum%20Component%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/minimize-maximum-component-cost/description/

func minCost(n int, edges [][]int, k int) int {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}

	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	if k == n {
		return 0
	}

	slices.SortFunc(edges, func(a, b []int) int {
		return a[2] - b[2]
	})

	cnt := n
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		pu, pv := find(u), find(v)
		if pu != pv {
			p[pu] = pv
			if cnt--; cnt <= k {
				return w
			}
		}
	}

	return 0
}
```

### Rust

> 源码：[3613 Minimize Maximum Component Cost.rs](./3613%20Minimize%20Maximum%20Component%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-maximum-component-cost/description/

impl Solution {
    pub fn min_cost(n: i32, mut edges: Vec<Vec<i32>>, k: i32) -> i32 {
        if k == n {
            return 0;
        }
        let n_usize = n as usize;
        let mut p: Vec<usize> = (0..n_usize).collect();

        fn find(p: &mut [usize], x: usize) -> usize {
            if p[x] != x {
                p[x] = find(p, p[x]);
            }
            p[x]
        }

        edges.sort_unstable_by_key(|e| e[2]);
        let mut cnt = n;
        for e in &edges {
            let pu = find(&mut p, e[0] as usize);
            let pv = find(&mut p, e[1] as usize);
            if pu != pv {
                p[pu] = pv;
                cnt -= 1;
                if cnt <= k {
                    return e[2];
                }
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3613](https://leetcode.cn/problems/minimize-maximum-component-cost/description/) · [LeetCode #3613](https://leetcode.com/problems/minimize-maximum-component-cost/description/)。
