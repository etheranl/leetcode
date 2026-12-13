# [3600. 升级后最大生成树稳定性 (Maximize Spanning Tree Stability with Upgrades)](https://leetcode.cn/problems/maximize-spanning-tree-stability-with-upgrades/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`并查集`、`图`、`二分查找`、`最小生成树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-spanning-tree-stability-with-upgrades/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/description/) | 源码：[JavaScript](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.js) · [Go](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.go) · [Rust](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示编号从 0 到 <code>n - 1</code> 的 <code>n</code> 个节点，以及一个 <code>edges</code> 列表，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, s<sub>i</sub>, must<sub>i</sub>]</code>：</p>

<ul>
	<li><code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间的一条无向边。</li>
	<li><code>s<sub>i</sub></code> 是该边的强度。</li>
	<li><code>must<sub>i</sub></code> 是一个整数（0 或 1）。如果 <code>must<sub>i</sub> == 1</code>，则该边&nbsp;<strong>必须&nbsp;</strong>包含在生成树中，且&nbsp;<strong>不能</strong><strong>升级&nbsp;</strong>。</li>
</ul>

<p>你还有一个整数 <code>k</code>，表示你可以执行的最多&nbsp;<strong>升级&nbsp;</strong>次数。每次升级会使边的强度&nbsp;<strong>翻倍&nbsp;</strong>，且每条可升级边（即 <code>must<sub>i</sub> == 0</code>）最多只能升级一次。</p>

<p>一个生成树的&nbsp;<strong>稳定性&nbsp;</strong>定义为其中所有边的&nbsp;<strong>最小&nbsp;</strong>强度。</p>

<p>返回任何有效生成树可能达到的&nbsp;<strong>最大&nbsp;</strong>稳定性。如果无法连接所有节点，返回 <code>-1</code>。</p>

<p><strong>注意：</strong> 图的一个&nbsp;<strong>生成树</strong>（<strong>spanning tree</strong>）是该图中边的一个子集，它满足以下条件：</p>

<ul>
	<li>将所有节点连接在一起（即图是&nbsp;<strong>连通的&nbsp;</strong>）。</li>
	<li><strong>不</strong><em>&nbsp;</em>形成任何环。</li>
	<li>包含&nbsp;<strong>恰好</strong> <code>n - 1</code> 条边，其中 <code>n</code> 是图中节点的数量。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,2,1],[1,2,3,0]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>边 <code>[0,1]</code> 强度为 2，必须包含在生成树中。</li>
	<li>边 <code>[1,2]</code> 是可选的，可以使用一次升级将其强度从 3 提升到 6。</li>
	<li>最终的生成树包含这两条边，强度分别为 2 和 6。</li>
	<li>生成树中的最小强度是 2，即最大可能稳定性。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,4,0],[1,2,3,0],[0,2,1,0]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>所有边都是可选的，且最多可以进行 <code>k = 2</code> 次升级。</li>
	<li>将边 <code>[0,1]</code> 从 4 升级到 8，将边 <code>[1,2]</code> 从 3 升级到 6。</li>
	<li>生成树包含这两条边，强度分别为 8 和 6。</li>
	<li>生成树中的最小强度是 6，即最大可能稳定性。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1,1],[1,2,1,1],[2,0,1,1]], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>所有边都是必选的，构成了一个环，这违反了生成树无环的性质。因此返回 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, s<sub>i</sub>, must<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= s<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>must<sub>i</sub></code> 是 <code>0</code> 或 <code>1</code>。</li>
	<li><code>0 &lt;= k &lt;= n</code></li>
	<li>没有重复的边。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 并查集

> **思考**
>
> 若枚举生成树并再枚举至多 $k$ 次升级，方案数为指数级，在 $n,m\le 10^5$ 下不可行。稳定性由树上最小边权决定，因此「能否达到稳定性 $x$」对 $x$ 单调，可将最大值转化为判定。
>
> 必选边不能升级，其最小强度 $mn$ 构成上界；若必选边成环，或将全部边并入后仍不连通，则无解。
>
> 为此，对阈值 $\textit{lim}$ 先并入强度不小于 $\textit{lim}$ 的边，再至多用 $k$ 次升级并入满足 $2s\ge \textit{lim}$ 的边。并查集维护连通性，即可在对数次判定中求出最大可行稳定性。

根据题目描述，对于一个生成树来说，稳定性由其中最小强度的边决定。如果一个稳定性 $x$ 是可行的，那么对于任何 $y < x$，稳定性 $y$ 也是可行的。因此，我们可以使用二分查找来寻找最大稳定性。

我们首先将所有必选边加入并查集，并记录其中的最小强度 $mn$。如果必选边之间存在环，直接返回 $-1$。接着将所有边加入并查集，如果最终并查集的连通分量数大于 $1$，说明无法连接所有节点，返回 $-1$。

接下来，我们在 $[1, mn]$ 的范围内进行二分查找。我们定义一个函数 $\textit{check}(\textit{lim})$ 来检查是否存在一个生成树，其稳定性至少为 $\textit{lim}$。在 $\textit{check}$ 函数中，我们首先将所有强度不小于 $\textit{lim}$ 的边加入并查集。然后我们尝试使用升级次数来连接剩余的边，条件是边的强度至少为 $\textit{lim}/2$（因为升级后强度翻倍）。如果最终并查集的连通分量数为 $1$，说明存在一个生成树满足条件。

时间复杂度 $O((m \alpha(n) + n) \log M)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是边的数量和节点数量，而 $M$ 是边强度的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search + Union-Find

> **Thinking**
>
> Enumerating spanning trees and subsets of at most $k$ upgrades is exponential and impossible for $n,m\le 10^5$. Stability is the tree's minimum edge strength, so feasibility of a threshold $x$ is monotone and the maximum can be binary-searched.
>
> Must-edges cannot be upgraded, so their minimum strength $mn$ is an upper bound. A cycle among must-edges, or a graph that stays disconnected after adding every edge, has no answer.
>
> For a candidate $\textit{lim}$, union every edge with strength at least $\textit{lim}$, then spend at most $k$ upgrades on edges with $2s\ge \textit{lim}$. Union-find decides connectivity, so a logarithmic number of checks yields the maximum feasible stability.

According to the problem description, the stability of a spanning tree is determined by the minimum strength edge in it. If a stability $x$ is feasible, then for any $y < x$, stability $y$ is also feasible. Therefore, we can use binary search to find the maximum stability.

We first add all required edges into the Union-Find and record the minimum strength $mn$ among them. If there is a cycle among the required edges, return $-1$ directly. Then we add all edges into the Union-Find; if the final number of connected components is greater than $1$, it means not all nodes can be connected, and we return $-1$.

Next, we perform binary search in the range $[1, mn]$. We define a function $\textit{check}(\textit{lim})$ to check whether there exists a spanning tree with stability at least $\textit{lim}$. In the $\textit{check}$ function, we first add all edges with strength no less than $\textit{lim}$ into the Union-Find. Then we try to use the upgrade count to connect the remaining edges, with the condition that the edge strength is at least $\textit{lim}/2$ (since upgrading doubles the strength). If the final number of connected components in the Union-Find is $1$, a spanning tree satisfying the condition exists.

The time complexity is $O((m \alpha(n) + n) \log M)$, and the space complexity is $O(n)$, where $m$ is the number of edges, $n$ is the number of nodes, and $M$ is the maximum edge strength.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图边、必选标志与升级上限 k"]) --> A["先合并必选边并检查成环或全图不连通"]
    A --> B["以必选边最小强度为上界二分稳定性阈值 mid"]
    B --> C["初始化并查集 先并入必选边与强度 ≥ mid 的边"]
    C --> D["再消耗 ≤ k 次升级并入满足 2*s ≥ mid 的边"]
    D --> E{"并查集连通分量数 == 1?"}
    E -->|"是"| F["可行 抬高下界继续二分"]
    E -->|"否"| G["不可行 降低上界继续二分"]
    F --> Z(["收敛后返回最大可行稳定性"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3600 Maximize Spanning Tree Stability with Upgrades.js](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/description/
 */

class UnionFind {
    p;
    size;
    cnt;
    constructor(n){
        this.p = Array.from({
            length: n
        }, (_, i)=>i);
        this.size = new Array(n).fill(1);
        this.cnt = n;
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) return false;
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        this.cnt--;
        return true;
    }
}
let N;
let E;
let K;
function check(lim) {
    const uf = new UnionFind(N);
    for (const [u, v, s] of E){
        if (s >= lim) {
            uf.union(u, v);
        }
    }
    let rem = K;
    for (const [u, v, s] of E){
        if (s * 2 >= lim && rem > 0) {
            if (uf.union(u, v)) {
                rem--;
            }
        }
    }
    return uf.cnt === 1;
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
function maxStability(n, edges, k) {
    N = n;
    E = edges;
    K = k;
    const uf = new UnionFind(n);
    let mn = 1e6;
    for (const [u, v, s, must] of edges){
        if (must) {
            mn = Math.min(mn, s);
            if (!uf.union(u, v)) return -1;
        }
    }
    for (const [u, v] of edges){
        uf.union(u, v);
    }
    if (uf.cnt > 1) return -1;
    let l = 1, r = mn;
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3600 Maximize Spanning Tree Stability with Upgrades.go](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.go)

```go
// @desc see:https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/description/

type UnionFind struct {
	p    []int
	size []int
	cnt  int
}

func NewUnionFind(n int) *UnionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &UnionFind{p, size, n}
}

func (uf *UnionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *UnionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	uf.cnt--
	return true
}

var (
	N int
	E [][]int
	K int
)

func check(lim int) bool {
	uf := NewUnionFind(N)

	for _, e := range E {
		u, v, s := e[0], e[1], e[2]
		if s >= lim {
			uf.union(u, v)
		}
	}

	rem := K
	for _, e := range E {
		u, v, s := e[0], e[1], e[2]
		if s*2 >= lim && rem > 0 {
			if uf.union(u, v) {
				rem--
			}
		}
	}

	return uf.cnt == 1
}

func maxStability(n int, edges [][]int, k int) int {
	N = n
	E = edges
	K = k

	uf := NewUnionFind(n)
	mn := int(1e6)

	for _, e := range edges {
		u, v, s, must := e[0], e[1], e[2], e[3]
		if must == 1 {
			if s < mn {
				mn = s
			}
			if !uf.union(u, v) {
				return -1
			}
		}
	}

	for _, e := range edges {
		uf.union(e[0], e[1])
	}

	if uf.cnt > 1 {
		return -1
	}

	l, r := 1, mn
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}

	return l
}
```

### Rust

> 源码：[3600 Maximize Spanning Tree Stability with Upgrades.rs](./3600%20Maximize%20Spanning%20Tree%20Stability%20with%20Upgrades.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/description/

struct UnionFind {
    p: Vec<i32>,
    sz: Vec<i32>,
    cnt: i32,
}

impl UnionFind {
    fn new(n: i32) -> Self {
        Self {
            p: (0..n).collect(),
            sz: vec![1; n as usize],
            cnt: n,
        }
    }

    fn find(&mut self, x: i32) -> i32 {
        let i = x as usize;
        if self.p[i] != x {
            self.p[i] = self.find(self.p[i]);
        }
        self.p[i]
    }

    fn union(&mut self, a: i32, b: i32) -> bool {
        let (pa, pb) = (self.find(a), self.find(b));
        if pa == pb {
            return false;
        }
        let (a, b) = (pa as usize, pb as usize);
        if self.sz[a] < self.sz[b] {
            self.p[a] = pb;
            self.sz[b] += self.sz[a];
        } else {
            self.p[b] = pa;
            self.sz[a] += self.sz[b];
        }
        self.cnt -= 1;
        true
    }
}

impl Solution {
    pub fn max_stability(n: i32, edges: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut uf = UnionFind::new(n);
        let mut mn = 1_000_000;

        for e in &edges {
            if e[3] == 1 {
                mn = mn.min(e[2]);
                if !uf.union(e[0], e[1]) {
                    return -1;
                }
            }
        }

        for e in &edges {
            uf.union(e[0], e[1]);
        }

        if uf.cnt > 1 {
            return -1;
        }

        let check = |lim: i32| {
            let mut uf = UnionFind::new(n);

            for e in &edges {
                if e[2] >= lim {
                    uf.union(e[0], e[1]);
                }
            }

            let mut rem = k;
            for e in &edges {
                if rem > 0 && e[2] * 2 >= lim && uf.union(e[0], e[1]) {
                    rem -= 1;
                }
            }

            uf.cnt == 1
        };

        let (mut l, mut r) = (1, mn);
        while l < r {
            let mid = (l + r + 1) >> 1;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }

        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3600](https://leetcode.cn/problems/maximize-spanning-tree-stability-with-upgrades/description/) · [LeetCode #3600](https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/description/)。
