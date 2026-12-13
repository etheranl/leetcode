# [1135. 最低成本连通所有城市 (Connecting Cities With Minimum Cost) 🔒](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`最小生成树`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/) | 源码：[JavaScript](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.js) · [Go](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.go) · [Rust](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.rs)

## 题目描述

<p>想象一下你是个城市基建规划者，地图上有&nbsp;<code>n</code>&nbsp;座城市，它们按以&nbsp;<code>1</code> 到&nbsp;<code>n</code>&nbsp;的次序编号。</p>

<p>给你整数 <code>n</code> 和一个数组&nbsp;<code>conections</code>，其中&nbsp;<code>connections[i] = [x<sub>i</sub>, y<sub>i</sub>, cost<sub>i</sub>]</code>&nbsp;表示将城市&nbsp;<code>x<sub>i</sub></code>&nbsp;和城市&nbsp;<code>y<sub>i</sub></code>&nbsp;连接所要的<code>cost<sub>i</sub></code>（<strong>连接是双向的</strong>）。</p>

<p>返回连接所有城市的<strong>最低成本</strong>，每对城市之间<strong>至少</strong>有一条路径。如果无法连接所有 <code>n</code>&nbsp;个城市，返回 <code>-1</code></p>

<p>该 <strong>最小成本</strong> 应该是所用全部连接成本的总和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1314_ex2.png" /></p>

<pre>
<strong>输入：</strong>n = 3, conections = [[1,2,5],[1,3,6],[2,3,1]]
<strong>输出：</strong>6
<strong>解释：</strong>选出任意 2 条边都可以连接所有城市，我们从中选取成本最小的 2 条。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1314_ex1.png" /></p>

<pre>
<strong>输入：</strong>n = 4, conections = [[1,2,3],[3,4,4]]
<strong>输出：</strong>-1
<strong>解释：</strong>即使连通所有的边，也无法连接所有城市。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= connections.length &lt;= 10<sup>4</sup></code></li>
	<li><code>connections[i].length == 3</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= n</code></li>
	<li><code>x<sub>i</sub>&nbsp;!= y<sub>i</sub></code></li>
	<li><code>0 &lt;= cost<sub>i</sub>&nbsp;&lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Kruskal 算法

> **思考**
>
> 要以最小总造价连通 $n$ 座城，即求最小生成树。边按造价排序后，用并查集只合并尚不连通的端点并累加费用；连通块减至 $1$ 时已是一棵树。若边用尽仍多于一块，图不连通，返回 $-1$。

Kruskal 算法是一种贪心算法，用于计算最小生成树。

Kruskal 算法的基本思想是，每次从边集中选择一条最小的边，如果这条边连接的两个顶点不在同一个连通分量中，则将这条边加入到最小生成树中，否则舍弃这条边。

对于本题，我们可以将边按照连通成本从小到大排序，用并查集维护连通分量，每次选择一条最小的边，如果这条边连接的两个顶点不在同一个连通分量中，则合并这两个顶点，然后累加连通成本。如果出现连通份量为 $1$ 的情况，则说明所有顶点都连通了，返回累加的连通成本，否则返回 $-1$。

时间复杂度 $O(m \log m)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别为边数和顶点数。

## Solution Explanation (English)

### Solution 1: Kruskal's Algorithm

> **Thinking**
>
> The cheapest way to connect $n$ cities is a minimum spanning tree. Sort edges by cost and union endpoints that are still apart, adding the cost; when one component remains we have a tree. If edges run out first, the graph is disconnected and the answer is $-1$.

Kruskal's algorithm is a greedy algorithm used to compute the minimum spanning tree.

The basic idea of Kruskal's algorithm is to select the smallest edge from the edge set each time. If the two vertices connected by this edge are not in the same connected component, then add this edge to the minimum spanning tree, otherwise discard this edge.

For this problem, we can sort the edges in ascending order of connection cost, use a union-find set to maintain connected components, select the smallest edge each time, and if the two vertices connected by this edge are not in the same connected component, then merge these two vertices and accumulate the connection cost. If a situation occurs where the number of connected components is $1$, it means that all vertices are connected, and we return the accumulated connection cost, otherwise, we return $-1$.

The time complexity is $O(m \log m)$, and the space complexity is $O(n)$, where $m$ and $n$ are the number of edges and vertices, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n 与连接边集"]) --> A["初始化 n 节点并查集与连通块数 n"]
    A --> B["将边按连接造价升序排序"]
    B --> C["遍历边 (x, y, cost)"]
    C --> D{"find(x) ≠ find(y)?"}
    D -->|"是"| E["合并并查集, 累加 cost, 连通块减 1"]
    D -->|"否"| C
    E --> F{"最终连通块数为 1?"}
    F -->|"是"| G(["返回最小总代价"])
    F -->|"否"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1135 Connecting Cities With Minimum Cost.js](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/
 */

function minimumCost(n, connections) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    connections.sort((a, b)=>a[2] - b[2]);
    let ans = 0;
    for (const [x, y, cost] of connections){
        if (find(x - 1) === find(y - 1)) {
            continue;
        }
        p[find(x - 1)] = find(y - 1);
        ans += cost;
        if (--n === 1) {
            return ans;
        }
    }
    return -1;
}
```

### Go

> 源码：[1135 Connecting Cities With Minimum Cost.go](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/

func minimumCost(n int, connections [][]int) (ans int) {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	sort.Slice(connections, func(i, j int) bool { return connections[i][2] < connections[j][2] })
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, e := range connections {
		x, y, cost := e[0]-1, e[1]-1, e[2]
		if find(x) == find(y) {
			continue
		}
		p[find(x)] = find(y)
		ans += cost
		n--
		if n == 1 {
			return
		}
	}
	return -1
}
```

### Rust

> 源码：[1135 Connecting Cities With Minimum Cost.rs](./1135%20Connecting%20Cities%20With%20Minimum%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/

struct UnionFind {
    parent: Vec<usize>,
    n: usize,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let parent = (0..n).collect();
        UnionFind { parent, n }
    }

    fn find(&mut self, i: usize) -> usize {
        let j = self.parent[i];
        if j == i {
            i
        } else {
            let k = self.find(j);
            self.parent[i] = k;
            k
        }
    }

    fn union(&mut self, i: usize, j: usize) {
        let i = self.find(i);
        let j = self.find(j);
        if i != j {
            self.parent[i] = j;
        }
        self.n -= 1;
    }
}

type Connection = (i32, usize, usize);

impl Solution {
    pub fn minimum_cost(n: i32, connections: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut uf = UnionFind::new(n);
        let mut connections: Vec<Connection> = connections
            .into_iter()
            .map(|v| (v[2], v[0] as usize - 1, v[1] as usize - 1))
            .collect();
        connections.sort_unstable();
        let mut res = 0;
        for connection in connections {
            let u = connection.1;
            let v = connection.2;
            let i = uf.find(u);
            let j = uf.find(v);
            if i != j {
                uf.union(i, j);
                res += connection.0;
            }
        }
        if uf.n == 1 {
            res
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1135](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/description/) · [LeetCode #1135](https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/)。
