# [3820. 树上的勾股距离节点 (Pythagorean Distance Nodes in a Tree)](https://leetcode.cn/problems/pythagorean-distance-nodes-in-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/pythagorean-distance-nodes-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/) | 源码：[JavaScript](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.js) · [Go](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.go) · [Rust](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一棵包含 <code>n</code> 个节点的无向树，节点编号从 0 到 <code>n - 1</code>。该树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条无向边。</p>

<p>另给你三个&nbsp;<strong>互不相同&nbsp;</strong>的目标节点 <code>x</code>、<code>y</code> 和 <code>z</code>。</p>

<p>对于树中的任意节点 <code>u</code>：</p>

<ul>
	<li>令 <code>dx</code> 为 <code>u</code> 到节点 <code>x</code> 的距离</li>
	<li>令 <code>dy</code> 为 <code>u</code> 到节点 <code>y</code> 的距离</li>
	<li>令 <code>dz</code> 为 <code>u</code> 到节点 <code>z</code> 的距离</li>
</ul>

<p>如果这三个距离形成一个&nbsp;<strong>勾股数元组&nbsp;</strong>，则称节点 <code>u</code> 为&nbsp;<strong>特殊&nbsp;</strong>节点。</p>

<p>返回一个整数，表示树中特殊节点的数量。</p>

<p><strong>勾股数元组&nbsp;</strong>由三个整数 <code>a</code>、<code>b</code> 和 <code>c</code> 组成，当它们按&nbsp;<strong>升序&nbsp;</strong>排列时，满足 <code>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></code>。</p>

<p>树中两个节点之间的&nbsp;<strong>距离&nbsp;</strong>是它们之间唯一路径上的边数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[0,3]], x = 1, y = 2, z = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>对于每个节点，我们计算它到节点 <code>x = 1</code>、<code>y = 2</code> 和 <code>z = 3</code> 的距离。</p>

<ul>
	<li>节点 0 的距离分别为 1, 1, 1。排序后，距离为 1, 1, 1，不满足勾股定理条件。</li>
	<li>节点 1 的距离分别为 0, 2, 2。排序后，距离为 0, 2, 2。由于 <code>0<sup>2</sup> + 2<sup>2</sup> = 2<sup>2</sup></code>，节点 1 是特殊的。</li>
	<li>节点 2 的距离分别为 2, 0, 2。排序后，距离为 0, 2, 2。由于 <code>0<sup>2</sup> + 2<sup>2</sup> = 2<sup>2</sup></code>，节点 2 是特殊的。</li>
	<li>节点 3 的距离分别为 2, 2, 0。排序后，距离为 0, 2, 2。这也满足勾股定理条件。</li>
</ul>

<p>因此，节点 1、2 和 3 是特殊节点，答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[1,2],[2,3]], x = 0, y = 3, z = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>对于每个节点，我们计算它到节点 <code>x = 0</code>、<code>y = 3</code> 和 <code>z = 2</code> 的距离。</p>

<ul>
	<li>节点 0 的距离为 0, 3, 2。排序后，距离为 0, 2, 3，不满足勾股定理条件。</li>
	<li>节点 1 的距离为 1, 2, 1。排序后，距离为 1, 1, 2，不满足勾股定理条件。</li>
	<li>节点 2 的距离为 2, 1, 0。排序后，距离为 0, 1, 2，不满足勾股定理条件。</li>
	<li>节点 3 的距离为 3, 0, 1. 排序后，距离为 0, 1, 3，不满足勾股定理条件。</li>
</ul>

<p>没有节点满足勾股定理条件。因此，答案为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[1,2],[1,3]], x = 1, y = 3, z = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>对于每个节点，我们计算它到节点 <code>x = 1</code>、<code>y = 3</code> 和 <code>z = 0</code> 的距离。</p>

<ul>
	<li>节点 0 的距离为 1, 2, 0。排序后，距离为 0, 1, 2，不满足勾股定理条件。</li>
	<li>节点 1 的距离为 0, 1, 1。排序后，距离为 0, 1, 1。由于 <code>0<sup>2</sup> + 1<sup>2</sup> = 1<sup>2</sup></code>，节点 1 是特殊的。</li>
	<li>节点 2 的距离为 1, 2, 2。排序后，距离为 1, 2, 2，不满足勾股定理条件。</li>
	<li>节点 3 的距离为 1, 0, 2。排序后，距离为 0, 1, 2，不满足勾股定理条件。</li>
</ul>

<p>因此，答案为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub>, x, y, z &lt;= n - 1</code></li>
	<li><code>x</code>, <code>y</code>&nbsp;和 <code>z</code> <strong>互不相同</strong>。</li>
	<li>输入生成的 <code>edges</code> 表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 枚举

> **思考**
>
> 对每个 $u$ 看它到 $x,y,z$ 的距离是否构成勾股数。 $n \le 10^5$，从每个 $u$ 分别求距离不可行。
>
> 树中距离可从固定源点 BFS 一次得到。只需三个源点 $x,y,z$。
>
> 为此各做一次 BFS，再对每个节点把三个距离排序后检验 $a^2+b^2=c^2$。
>
> 三次线性遍历加一次 $O(n)$ 判定即可。

我们首先根据题目给定的边构建一个邻接表 $g$，其中 $g[u]$ 存储与节点 $u$ 相邻的所有节点。

接下来，我们定义一个函数 $\textit{bfs}(i)$，用于计算从节点 $i$ 出发到其他所有节点的距离。我们使用一个队列来实现广度优先搜索（BFS），并维护一个距离数组 $\textit{dist}$，其中 $\textit{dist}[j]$ 表示节点 $i$ 到节点 $j$ 的距离。初始时， $\textit{dist}[i] = 0$，其他节点的距离设为无穷大。在 BFS 过程中，我们不断更新距离数组，直到遍历完所有可达的节点。

调用 $\textit{bfs}(x)$、 $\textit{bfs}(y)$ 和 $\textit{bfs}(z)$ 分别计算从节点 $x$、 $y$ 和 $z$ 出发到其他所有节点的距离，得到三个距离数组 $d_1$、 $d_2$ 和 $d_3$。

最后，我们遍历所有节点 $u$，对于每个节点，取出其到 $x$、 $y$ 和 $z$ 的距离 $a = d_1[u]$、 $b = d_2[u]$ 和 $c = d_3[u]$。我们将这三个距离排序，并检查是否满足勾股定理条件： $a^2 + b^2 = c^2$。如果满足条件，则将答案加一。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为树的节点数。

## Solution Explanation (English)

### Solution 1: BFS + Enumeration

> **Thinking**
>
> For every $u$ we ask whether distances to $x,y,z$ form a Pythagorean triple. $n \le 10^5$ forbids a search from each $u$.
>
> Tree distances from a fixed source are one BFS. Only three sources $x,y,z$ are needed.
>
> Run BFS from each, then at every node sort the three distances and test $a^2+b^2=c^2$.
>
> Three linear traversals plus one $O(n)$ check suffice.

We first construct an adjacency list $g$ based on the edges given in the problem, where $g[u]$ stores all nodes adjacent to node $u$.

Next, we define a function $\textit{bfs}(i)$ to calculate the distances from node $i$ to all other nodes. We use a queue to implement Breadth-First Search (BFS) and maintain a distance array $\textit{dist}$, where $\textit{dist}[j]$ represents the distance from node $i$ to node $j$. Initially, $\textit{dist}[i] = 0$, and the distances to all other nodes are set to infinity. During the BFS process, we continuously update the distance array until all reachable nodes have been traversed.

We call $\textit{bfs}(x)$, $\textit{bfs}(y)$, and $\textit{bfs}(z)$ to calculate the distances from nodes $x$, $y$, and $z$ to all other nodes, obtaining three distance arrays $d_1$, $d_2$, and $d_3$ respectively.

Finally, we iterate through all nodes $u$. For each node, we retrieve its distances to $x$, $y$, and $z$ as $a = d_1[u]$, $b = d_2[u]$, and $c = d_3[u]$. We sort these three distances and check if they satisfy the Pythagorean theorem condition: $a^2 + b^2 = c^2$. If the condition is met, we increment the answer count.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与三个定点 x, y, z"]) --> A["建立邻接表并分别从 x, y, z 做三次 BFS"]
    A --> B["得到每个节点 u 的三个距离 dx[u], dy[u], dz[u]"]
    B --> C["遍历节点 u 将三个距离排序为 a ≤ b ≤ c"]
    C --> D{"a*a + b*b == c*c?"}
    D -->|"是"| E["符合勾股距离节点计数加一"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回满足条件的节点总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3820 Pythagorean Distance Nodes in a Tree.js](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
function specialNodes(n, edges, x, y, z) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const inf = 1e9;
    const bfs = (i)=>{
        const dist = Array(n).fill(inf);
        let q = [
            i
        ];
        dist[i] = 0;
        while(q.length){
            const nq = [];
            for (const u of q){
                for (const v of g[u]){
                    if (dist[v] > dist[u] + 1) {
                        dist[v] = dist[u] + 1;
                        nq.push(v);
                    }
                }
            }
            q = nq;
        }
        return dist;
    };
    const d1 = bfs(x);
    const d2 = bfs(y);
    const d3 = bfs(z);
    let ans = 0;
    for(let i = 0; i < n; i++){
        const a = [
            d1[i],
            d2[i],
            d3[i]
        ];
        a.sort((p, q)=>p - q);
        if (a[0] * a[0] + a[1] * a[1] === a[2] * a[2]) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3820 Pythagorean Distance Nodes in a Tree.go](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/

func specialNodes(n int, edges [][]int, x int, y int, z int) int {
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}

	const inf = int(1e9)

	bfs := func(i int) []int {
		dist := make([]int, n)
		for k := 0; k < n; k++ {
			dist[k] = inf
		}
		q := make([]int, 0)
		dist[i] = 0
		q = append(q, i)
		for len(q) > 0 {
			sz := len(q)
			for ; sz > 0; sz-- {
				u := q[0]
				q = q[1:]
				for _, v := range g[u] {
					if dist[v] > dist[u]+1 {
						dist[v] = dist[u] + 1
						q = append(q, v)
					}
				}
			}
		}
		return dist
	}

	d1 := bfs(x)
	d2 := bfs(y)
	d3 := bfs(z)

	ans := 0
	for i := 0; i < n; i++ {
		a := []int{d1[i], d2[i], d3[i]}
		sort.Ints(a)
		x0, x1, x2 := int64(a[0]), int64(a[1]), int64(a[2])
		if x0*x0+x1*x1 == x2*x2 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3820 Pythagorean Distance Nodes in a Tree.rs](./3820%20Pythagorean%20Distance%20Nodes%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn special_nodes(n: i32, edges: Vec<Vec<i32>>, x: i32, y: i32, z: i32) -> i32 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let bfs = |start: usize| -> Vec<i32> {
            let mut dist = vec![i32::MAX; n];
            dist[start] = 0;
            let mut q = VecDeque::new();
            q.push_back(start);
            while let Some(u) = q.pop_front() {
                let d = dist[u] + 1;
                for &v in &g[u] {
                    if dist[v] > d {
                        dist[v] = d;
                        q.push_back(v);
                    }
                }
            }
            dist
        };

        let d1 = bfs(x as usize);
        let d2 = bfs(y as usize);
        let d3 = bfs(z as usize);

        let mut ans = 0;
        for i in 0..n {
            let mut a = [d1[i] as i64, d2[i] as i64, d3[i] as i64];
            a.sort_unstable();
            if a[0] * a[0] + a[1] * a[1] == a[2] * a[2] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3820](https://leetcode.cn/problems/pythagorean-distance-nodes-in-a-tree/description/) · [LeetCode #3820](https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/)。
