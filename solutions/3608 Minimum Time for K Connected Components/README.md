# [3608. 包含 K 个连通分量需要的最小时间 (Minimum Time for K Connected Components)](https://leetcode.cn/problems/minimum-time-for-k-connected-components/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-for-k-connected-components/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-for-k-connected-components/description/) | 源码：[JavaScript](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.js) · [Go](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.go) · [Rust](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示一个包含 <code>n</code> 个节点（从 0 到 <code>n - 1</code>&nbsp;编号）的无向图。该图由一个二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, time<sub>i</sub>]</code> 表示一条连接节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 的无向边，该边会在时间 <code>time<sub>i</sub></code> 被移除。</p>

<p>同时，另给你一个整数 <code>k</code>。</p>

<p>最初，图可能是连通的，也可能是非连通的。你的任务是找到一个&nbsp;<strong>最小&nbsp;</strong>的时间 <code>t</code>，使得在移除所有满足条件 <code>time &lt;= t</code> 的边之后，该图包含&nbsp;<strong>至少</strong> <code>k</code> 个连通分量。</p>

<p>返回这个&nbsp;<strong>最小&nbsp;</strong>时间 <code>t</code>。</p>

<p><strong>连通分量&nbsp;</strong>是图的一个子图，其中任意两个顶点之间都存在路径，且子图中的任意顶点均不与子图外的顶点共享边。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1,3]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-01-at-022724.png" style="width: 230px; height: 85px;" /></p>

<ul>
	<li>最初，图中有一个连通分量 <code>{0, 1}</code>。</li>
	<li>在 <code>time = 1</code> 或 <code>2</code> 时，图保持不变。</li>
	<li>在 <code>time = 3</code> 时，边 <code>[0, 1]</code> 被移除，图中形成 <code>k = 2</code> 个连通分量：<code>{0}</code> 和 <code>{1}</code>。因此，答案是 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,2],[1,2,4]], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-01-at-022812.png" style="width: 180px; height: 164px;" /></p>

<ul>
	<li>最初，图中有一个连通分量 <code>{0, 1, 2}</code>。</li>
	<li>在 <code>time = 2</code> 时，边 <code>[0, 1]</code> 被移除，图中形成两个连通分量：<code>{0}</code> 和 <code>{1, 2}</code>。</li>
	<li>在 <code>time = 4</code> 时，边 <code>[1, 2]</code> 被移除，图中形成 <code>k = 3</code> 个连通分量：<code>{0}</code>、<code>{1}</code> 和 <code>{2}</code>。因此，答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,2,5]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-01-at-022930.png" style="width: 180px; height: 155px;" /></p>

<ul>
	<li>由于图中已经存在 <code>k = 2</code> 个连通分量 <code>{1}</code> 和 <code>{0, 2}</code>，无需移除任何边。因此，答案是 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, time<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= time<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li>不存在重复的边。</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 时刻 $t$ 之后，权大于 $t$ 的边消失。对每个候选 $t$ 重建图求连通分量， $m\le 10^5$ 且权值达 $10^9$，不可行。
>
> 边只随时间删去、不会增加，连通分量数单调不减。从权值从大到小加边，等价于时间倒流。
>
> 初始 $n$ 个分量，每合并一次分量减一；当分量即将小于 $k$ 时，当前边的时间即为使分量数仍至少为 $k$ 的最小 $t$。若始终不少于 $k$ 个分量，答案为 $0$。

我们可以将边按时间从小到大排序，然后从时间最大的边开始依次将边加入图中，同时使用并查集维护当前图的连通分量数量。当连通分量数量小于 $k$ 时，说明当前时间即为所求的最小时间。

时间复杂度 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $\alpha$ 是反阿克曼函数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> After time $t$, edges with weight greater than $t$ vanish. Rebuilding the graph for every candidate $t$ is impossible for $m\le 10^5$ and weights up to $10^9$.
>
> Edges only disappear, so the number of components is monotone. Adding edges from largest weight to smallest is time running backwards.
>
> Start with $n$ components and decrement on each successful union. When the next union would drop below $k$, the current edge time is the smallest $t$ that still leaves at least $k$ components. If the count never falls below $k$, the answer is $0$.

We can sort the edges by time in ascending order, then starting from the edge with the largest time, add edges to the graph one by one, while using a union-find data structure to maintain the number of connected components in the current graph. When the number of connected components is less than $k$, the current time is the minimum time we are looking for.

The time complexity is $O(n \alpha(n))$, and the space complexity is $O(n)$, where $\alpha$ is the inverse Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n、边集 edges 与目标分量数 k"]) --> A["将所有边按失效时间 time 降序排列"]
    A --> B["初始化并查集连通分量数 cnt = n"]
    B --> C["依次读取边 (u, v, t) 并尝试合并"]
    C --> D["若合并成功则 cnt 减一"]
    D --> E{"cnt 降为 小于 k?"}
    E -->|"是"| Z(["当前时间 t 即为最小时间 返回 t"])
    E -->|"否"| F{"是否仍有剩余边?"}
    F -->|"是"| C
    F -->|"否"| G(["始终不少于 k 个分量 返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3608 Minimum Time for K Connected Components.js](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-for-k-connected-components/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array.from({
            length: n
        }, (_, i)=>i);
        this.size = Array(n).fill(1);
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
        return true;
    }
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
function minTime(n, edges, k) {
    edges.sort((a, b)=>a[2] - b[2]);
    const uf = new UnionFind(n);
    let cnt = n;
    for(let i = edges.length - 1; i >= 0; i--){
        const [u, v, t] = edges[i];
        if (uf.union(u, v)) {
            if (--cnt < k) {
                return t;
            }
        }
    }
    return 0;
}
```

### Go

> 源码：[3608 Minimum Time for K Connected Components.go](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-for-k-connected-components/description/

type UnionFind struct {
    p    []int
    size []int
}

func NewUnionFind(n int) *UnionFind {
    uf := &UnionFind{
        p:    make([]int, n),
        size: make([]int, n),
    }
    for i := 0; i < n; i++ {
        uf.p[i] = i
        uf.size[i] = 1
    }
    return uf
}

func (uf *UnionFind) find(x int) int {
    if uf.p[x] != x {
        uf.p[x] = uf.find(uf.p[x])
    }
    return uf.p[x]
}

func (uf *UnionFind) union(a, b int) bool {
    pa := uf.find(a)
    pb := uf.find(b)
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
    return true
}

func minTime(n int, edges [][]int, k int) int {
    sort.Slice(edges, func(i, j int) bool {
        return edges[i][2] < edges[j][2]
    })

    uf := NewUnionFind(n)
    cnt := n

    for i := len(edges) - 1; i >= 0; i-- {
        u := edges[i][0]
        v := edges[i][1]
        t := edges[i][2]

        if uf.union(u, v) {
            cnt--
            if cnt < k {
                return t
            }
        }
    }
    return 0
}
```

### Rust

> 源码：[3608 Minimum Time for K Connected Components.rs](./3608%20Minimum%20Time%20for%20K%20Connected%20Components.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-for-k-connected-components/description/

impl Solution {
    pub fn min_time(n: i32, mut edges: Vec<Vec<i32>>, k: i32) -> i32 {
        struct UnionFind {
            p: Vec<usize>,
            size: Vec<usize>,
        }

        impl UnionFind {
            fn new(n: usize) -> Self {
                Self {
                    p: (0..n).collect(),
                    size: vec![1; n],
                }
            }

            fn find(&mut self, x: usize) -> usize {
                if self.p[x] != x {
                    self.p[x] = self.find(self.p[x]);
                }
                self.p[x]
            }

            fn union(&mut self, a: usize, b: usize) -> bool {
                let pa = self.find(a);
                let pb = self.find(b);
                if pa == pb {
                    return false;
                }
                if self.size[pa] > self.size[pb] {
                    self.p[pb] = pa;
                    self.size[pa] += self.size[pb];
                } else {
                    self.p[pa] = pb;
                    self.size[pb] += self.size[pa];
                }
                true
            }
        }

        edges.sort_unstable_by_key(|e| e[2]);
        let mut uf = UnionFind::new(n as usize);
        let mut cnt = n;

        for e in edges.iter().rev() {
            if uf.union(e[0] as usize, e[1] as usize) {
                cnt -= 1;
                if cnt < k {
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
- 题目来源：[力扣中文 #3608](https://leetcode.cn/problems/minimum-time-for-k-connected-components/description/) · [LeetCode #3608](https://leetcode.com/problems/minimum-time-for-k-connected-components/description/)。
