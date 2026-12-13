# [2204. 无向图中到环的距离 (Distance to a Cycle in Undirected Graph) 🔒](https://leetcode.cn/problems/distance-to-a-cycle-in-undirected-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`
>
> [力扣中文题面](https://leetcode.cn/problems/distance-to-a-cycle-in-undirected-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/) | 源码：[JavaScript](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.js) · [Go](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.go) · [Rust](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>，表示一个 <strong>连通无向图</strong> 中的节点数，该图&nbsp;<strong>只包含一个&nbsp;</strong>环。节点编号为 <code>0</code> ~ <code>n - 1</code>(<strong>含</strong>)。</p>

<p>你还得到了一个二维整数数组 <code>edges</code>，其中 <code>edges[i] = [node1<sub>i</sub>, node2<sub>i</sub>]</code> 表示有一条&nbsp;<strong>双向&nbsp;</strong>边连接图中的 <code>node1<sub>i</sub></code> 和 <code>node2<sub>i</sub></code>。</p>

<p>两个节点 <code>a</code> 和 <code>b</code> 之间的距离定义为从 <code>a</code> 到 <code>b</code> 所需的&nbsp;<strong>最小边数</strong>。</p>

<p>返回<em>一个长度为 <code>n</code> 的整数数组 <code>answer</code>，其中 </em><code>answer[i]</code><em> 是第 <code>i</code> 个节点与环中任何节点之间的最小距离</em>。</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220315154238-1.png" style="width: 350px; height: 237px;" />
<pre>
<strong>输入:</strong> n = 7, edges = [[1,2],[2,4],[4,3],[3,1],[0,1],[5,2],[6,5]]
<strong>输出:</strong> [1,0,0,0,0,1,2]
<strong>解释:</strong>
节点 1, 2, 3, 和 4 来自环。
0 到 1 的距离是 1。
1 到 1 的距离是 0。
2 到 2 的距离是 0。
3 到 3 的距离是 0。
4 到 4 的距离是 0。
5 到 2 的距离是 1。
6 到 2 的距离是 2。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img src="./images/image-20220315154634-1.png" style="width: 400px; height: 297px;" />
<pre>
<strong>输入:</strong> n = 9, edges = [[0,1],[1,2],[0,2],[2,6],[6,7],[6,8],[0,3],[3,4],[3,5]]
<strong>输出:</strong> [0,0,0,1,2,2,1,2,2]
<strong>解释:</strong>
节点 0, 1, 和 2 来自环.
0 到 0 的距离是 0。
1 到 1 的距离是 0。
2 到 2 的距离是 0。
3 到 0 的距离是 1。
4 到 0 的距离是 2。
5 到 0 的距离是 2。
6 到 2 的距离是 1。
7 到 2 的距离是 2。
8 到 2 的距离是 2。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= node1<sub>i</sub>, node2<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>node1<sub>i</sub> != node2<sub>i</sub></code></li>
	<li>图是连通的。</li>
	<li>这个图只有一个环。</li>
	<li>任何顶点对之间最多只有一条边。</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 图由一个环加上若干棵挂在环上的树构成。若从每个点 BFS 找环，时间可达 $O(n^2)$，在 $n$ 与边数同阶时偏贵。环上的点距离为 $0$，树上的点距离等于沿唯一路径走到环的边数。
>
> 注意到度为 $1$ 的点一定不在环上，可以像剥洋葱一样反复删除。用队列收集当前度为 $1$ 的点，删除时记录父节点 $f[i]$，并把邻居度数减一。删完后剩下的连通分量即是环。
>
> 再按删除的逆序回填：环上距离已是 $0$，被删点 $i$ 的距离为 $\textit{ans}[f[i]]+1$。一遍拓扑即可得到所有点到环的距离。

我们可以先将 $\textit{edges}$ 中的边转换成邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻接节点，用集合表示。

接下来，我们由外向内，逐层删除节点，直到最终只剩下一个环。具体做法如下：

我们先找出所有度为 $1$ 的节点，将这些节点从图中删除，如果删除后，其邻接节点的度变为 $1$，则将其加入队列 $q$ 中。过程中，我们按顺序记录下所有被删除的节点，记为 $\textit{seq}$；并且，我们用一个数组 $f$ 记录每个节点相邻的且更接近环的节点，即 $f[i]$ 表示节点 $i$ 的相邻且更接近环的节点。

最后，我们初始化一个长度为 $n$ 的答案数组 $\textit{ans}$，其中 $\textit{ans}[i]$ 表示节点 $i$ 到环中任意节点的最小距离，初始时 $\textit{ans}[i] = 0$。然后，我们从 $\textit{seq}$ 的末尾开始遍历，对于每个节点 $i$，我们可以由它的相邻节点 $f[i]$ 得到 $\textit{ans}[i]$ 的值，即 $\textit{ans}[i] = \textit{ans}[f[i]] + 1$。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

相似题目：

- [2603. 收集树中金币](https://github.com/doocs/leetcode/blob/main/solution/2600-2699/2603.Collect%20Coins%20in%20a%20Tree/README.md)

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> The graph is one cycle with trees attached. BFS from every vertex to find the cycle would be $O(n^2)$. Cycle vertices have distance $0$; a tree vertex's distance is the unique path length to the cycle.
>
> Degree-$1$ vertices are never on the cycle, so they can be peeled like leaves. Collect them in a queue, record the parent $f[i]$ when a vertex is removed, and decrease neighbor degrees. What remains is the cycle.
>
> Fill distances in reverse deletion order: cycle vertices stay $0$, and a removed vertex $i$ gets $\textit{ans}[f[i]]+1$.

We can first convert the edges in $\textit{edges}$ into an adjacency list $g$, where $g[i]$ represents all adjacent nodes of node $i$, represented as a set.

Next, we delete nodes layer by layer from the outside to the inside until only a cycle remains. The specific method is as follows:

We first find all nodes with a degree of $1$ and remove these nodes from the graph. If after deletion, the degree of its adjacent node becomes $1$, then we add it to the queue $q$. During this process, we record all deleted nodes in order as $\textit{seq}$; and we use an array $f$ to record the adjacent node of each node that is closer to the cycle, i.e., $f[i]$ represents the adjacent node of node $i$ that is closer to the cycle.

Finally, we initialize an answer array $\textit{ans}$ of length $n$, where $\textit{ans}[i]$ represents the minimum distance from node $i$ to any node in the cycle, initially $\textit{ans}[i] = 0$. Then, we start traversing from the end of $\textit{seq}$. For each node $i$, we can get the value of $\textit{ans}[i]$ from its adjacent node $f[i]$, i.e., $\textit{ans}[i] = \textit{ans}[f[i]] + 1$.

After the traversal, return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

Similar problems:

- [2603. Collect Coins in a Tree](https://github.com/doocs/leetcode/blob/main/solution/2600-2699/2603.Collect%20Coins%20in%20a%20Tree/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向图 n 与 edges"]) --> A["建邻接表，将所有度为 1 的叶节点入队 q"]
    A --> B{"队列 q 非空?"}
    B -->|"是"| C["弹出节点 i 存入栈 seq，记唯一邻居 j 为父节点 f[i]"]
    C --> D["从 j 的邻接表删去 i，若 j 度降为 1 则入队"]
    D --> B
    B -->|"否"| E["初始化未删节点（环上）距离 ans = 0"]
    E --> F["逆序遍历 seq，递推 ans[i] = ans[f[i]] + 1"]
    F --> Z(["返回距离数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2204 Distance to a Cycle in Undirected Graph.js](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/
 */

function distanceToCycle(n, edges) {
    const g = new Array(n).fill(0).map(()=>new Set());
    for (const [a, b] of edges){
        g[a].add(b);
        g[b].add(a);
    }
    const q = [];
    for(let i = 0; i < n; ++i){
        if (g[i].size === 1) {
            q.push(i);
        }
    }
    const f = Array(n).fill(0);
    const seq = [];
    while(q.length){
        const i = q.pop();
        seq.push(i);
        for (const j of g[i]){
            g[j].delete(i);
            f[i] = j;
            if (g[j].size === 1) {
                q.push(j);
            }
        }
        g[i].clear();
    }
    const ans = Array(n).fill(0);
    while(seq.length){
        const i = seq.pop();
        ans[i] = ans[f[i]] + 1;
    }
    return ans;
}
```

### Go

> 源码：[2204 Distance to a Cycle in Undirected Graph.go](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/

func distanceToCycle(n int, edges [][]int) []int {
	g := make([]map[int]bool, n)
	for i := range g {
		g[i] = map[int]bool{}
	}
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a][b] = true
		g[b][a] = true
	}
	q := []int{}
	for i := 0; i < n; i++ {
		if len(g[i]) == 1 {
			q = append(q, i)
		}
	}
	f := make([]int, n)
	seq := []int{}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		seq = append(seq, i)
		for j := range g[i] {
			delete(g[j], i)
			f[i] = j
			if len(g[j]) == 1 {
				q = append(q, j)
			}
		}
		g[i] = map[int]bool{}
	}
	ans := make([]int, n)
	for k := len(seq) - 1; k >= 0; k-- {
		i := seq[k]
		ans[i] = ans[f[i]] + 1
	}
	return ans
}
```

### Rust

> 源码：[2204 Distance to a Cycle in Undirected Graph.rs](./2204%20Distance%20to%20a%20Cycle%20in%20Undirected%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/

use std::collections::VecDeque;

impl Solution {
    pub fn distance_to_cycle(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        let mut deg = vec![0usize; n];
        for e in &edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
            deg[a] += 1;
            deg[b] += 1;
        }
        let mut q = VecDeque::new();
        let mut removed = vec![false; n];
        for i in 0..n {
            if deg[i] == 1 {
                q.push_back(i);
                removed[i] = true;
            }
        }
        let mut f = vec![0usize; n];
        let mut seq = Vec::new();
        while let Some(i) = q.pop_front() {
            seq.push(i);
            for &j in &g[i] {
                if !removed[j] {
                    f[i] = j;
                    deg[j] -= 1;
                    if deg[j] == 1 {
                        removed[j] = true;
                        q.push_back(j);
                    }
                }
            }
        }
        let mut ans = vec![0i32; n];
        for &i in seq.iter().rev() {
            ans[i] = ans[f[i]] + 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2204](https://leetcode.cn/problems/distance-to-a-cycle-in-undirected-graph/description/) · [LeetCode #2204](https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/)。
