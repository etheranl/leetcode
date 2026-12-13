# [1129. 颜色交替的最短路径 (Shortest Path with Alternating Colors)](https://leetcode.cn/problems/shortest-path-with-alternating-colors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-with-alternating-colors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-with-alternating-colors/description/) | 源码：[JavaScript](./1129%20Shortest%20Path%20with%20Alternating%20Colors.js) · [Go](./1129%20Shortest%20Path%20with%20Alternating%20Colors.go) · [Rust](./1129%20Shortest%20Path%20with%20Alternating%20Colors.rs)

## 题目描述

<p>给定一个整数 <code>n</code>，即有向图中的节点数，其中节点标记为 <code>0</code> 到 <code>n - 1</code>。图中的每条边为红色或者蓝色，并且可能存在自环或平行边。</p>

<p>给定两个数组&nbsp;<code>redEdges</code>&nbsp;和&nbsp;<code>blueEdges</code>，其中：</p>

<ul>
	<li><code>redEdges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示图中存在一条从节点&nbsp;<code>a<sub>i</sub></code>&nbsp;到节点&nbsp;<code>b<sub>i</sub></code>&nbsp;的红色有向边，</li>
	<li><code>blueEdges[j] = [u<sub>j</sub>, v<sub>j</sub>]</code>&nbsp;表示图中存在一条从节点&nbsp;<code>u<sub>j</sub></code>&nbsp;到节点&nbsp;<code>v<sub>j</sub></code>&nbsp;的蓝色有向边。</li>
</ul>

<p>返回长度为 <code>n</code> 的数组&nbsp;<code>answer</code>，其中&nbsp;<code>answer[X]</code>&nbsp;是从节点&nbsp;<code>0</code>&nbsp;到节点&nbsp;<code>X</code>&nbsp;的红色边和蓝色边交替出现的最短路径的长度。如果不存在这样的路径，那么 <code>answer[x] = -1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, red_edges = [[0,1],[1,2]], blue_edges = []
<strong>输出：</strong>[0,1,-1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, red_edges = [[0,1]], blue_edges = [[2,1]]
<strong>输出：</strong>[0,1,-1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= redEdges.length,&nbsp;blueEdges.length &lt;= 400</code></li>
	<li><code>redEdges[i].length == blueEdges[j].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>, u<sub>j</sub>, v<sub>j</sub>&nbsp;&lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 边有红蓝两种颜色，相邻边必须异色，同一结点可能因到达颜色不同而需要分别访问。把状态定为 $(\text{结点},\text{上一条边颜色})$，从 $0$ 分别以红、蓝虚边出发做 BFS，首次到达某结点的层数即最短路。
>
> 按颜色分存邻接表，扩展时翻转颜色，避免走同色边。

题目实际上是最短路问题，我们可以考虑使用 BFS 来解决。

首先，我们对所有的边进行预处理，将所有的边按照颜色分类，存储到多维数组 $g$ 中。其中 $g[0]$ 存储所有红色边，而 $g[1]$ 存储所有蓝色边。

接着，我们定义以下数据结构或变量：

- 队列 $q$：用来存储当前搜索到的节点，以及当前边的颜色；
- 集合 $\textit{vis}$：用来存储已经搜索过的节点，以及当前边的颜色；
- 变量 $d$：用来表示当前搜索的层数，即当前搜索到的节点到起点的距离；
- 数组 $\textit{ans}$：用来存储每个节点到起点的最短距离。初始时，我们将 $\textit{ans}$ 数组中的所有元素初始化为 $-1$，表示所有节点到起点的距离都未知。

我们首先将起点 $0$ 和起点边的颜色 $0$ 或 $1$ 入队，表示从起点出发，且当前是红色或蓝色边。

接下来，我们开始进行 BFS 搜索。我们每次从队列中取出一个节点 $(i, c)$，如果当前节点的答案还未更新，则将当前节点的答案更新为当前层数 $d$，即 $\textit{ans}[i] = d$。然后，我们将当前边的颜色 $c$ 取反，即如果当前边为红色，则将其变为蓝色，反之亦然。我们取出颜色对应的所有边，如果边的另一端节点 $j$ 未被搜索过，则将其入队。

搜索结束后，返回答案数组即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Edges are red or blue and consecutive edges must differ, so a node may be visited twice with different incoming colors. The state is $(\textit{node},\text{last color})$. BFS from $0$ with both virtual colors; the first time a node is reached is the shortest path.
>
> Adjacency is stored by color and the color is flipped on each hop so same-color edges are never taken.

The problem is essentially a shortest path problem, which we can consider solving using BFS.

First, we preprocess all the edges, categorizing all the edges by color and storing them in a multi-dimensional array $g$. Where $g[0]$ stores all red edges, and $g[1]$ stores all blue edges.

Next, we define the following data structures or variables:

- Queue $q$: used to store the currently searched node and the color of the current edge;
- Set $\textit{vis}$: used to store the nodes that have been searched and the color of the current edge;
- Variable $d$: used to represent the current search level, i.e., the distance from the currently searched node to the starting point;
- Array $\textit{ans}$: used to store the shortest distance from each node to the starting point. Initially, we initialize all elements in the $\textit{ans}$ array to $-1$, indicating that the distance from all nodes to the starting point is unknown.

We first enqueue the starting point $0$ and the color of the starting edge $0$ or $1$, indicating that we start from the starting point and the current edge is red or blue.

Next, we start the BFS search. Each time we take out a node $(i, c)$ from the queue, if the answer of the current node has not been updated, then we update the answer of the current node to the current level $d$, i.e., $\textit{ans}[i] = d$. Then, we flip the color of the current edge $c$, i.e., if the current edge is red, we change it to blue, and vice versa. We take out all edges corresponding to the color, if the other end node $j$ of the edge has not been searched, then we enqueue it.

After the search is over, return the answer array.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与红蓝有向边表"]) --> A["按红蓝颜色分别建邻接表 g[0], g[1]"]
    A --> B["队列初始放入 (0,红) 与 (0,蓝) 并标已访"]
    B --> C["BFS 逐层出队节点 u 与上条边颜色 c"]
    C --> D{"节点 u 首次到达?"}
    D -->|"是"| E["记录最短步数 ans[u] = 当前层数"]
    D -->|"否"| F["取反下一边颜色 nc = c ^ 1"]
    E --> F
    F --> G["遍历 g[nc][u] 未访问邻接点入队"]
    G --> Z(["队列为空返回最短路径数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1129 Shortest Path with Alternating Colors.js](./1129%20Shortest%20Path%20with%20Alternating%20Colors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-with-alternating-colors/description/
 */

/**
 * @param {number} n
 * @param {number[][]} redEdges
 * @param {number[][]} blueEdges
 * @return {number[]}
 */
function shortestAlternatingPaths(n, redEdges, blueEdges) {
    const g = [
        {},
        {}
    ];
    const ans = Array(n).fill(-1);
    const vis = Array.from({
        length: n
    }, ()=>Array.from({
            length: 2
        }, ()=>false));
    let q = [
        [
            0,
            0
        ],
        [
            0,
            1
        ]
    ];
    vis[0][0] = vis[0][1] = true;
    let d = 0;
    for (const [i, j] of redEdges){
        (g[0][i] ??= []).push(j);
    }
    for (const [i, j] of blueEdges){
        (g[1][i] ??= []).push(j);
    }
    while(q.length){
        const qNext = [];
        for (let [i, color] of q){
            if (ans[i] === -1) {
                ans[i] = d;
            }
            color ^= 1;
            for (const j of g[color][i] ?? []){
                if (!vis[j][color]) {
                    vis[j][color] = true;
                    qNext.push([
                        j,
                        color
                    ]);
                }
            }
        }
        q = qNext;
        d++;
    }
    return ans;
}
```

### Go

> 源码：[1129 Shortest Path with Alternating Colors.go](./1129%20Shortest%20Path%20with%20Alternating%20Colors.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-with-alternating-colors/description/

func shortestAlternatingPaths(n int, redEdges [][]int, blueEdges [][]int) []int {
	g := [2][][]int{}
	for i := range g {
		g[i] = make([][]int, n)
	}
	for _, e := range redEdges {
		g[0][e[0]] = append(g[0][e[0]], e[1])
	}
	for _, e := range blueEdges {
		g[1][e[0]] = append(g[1][e[0]], e[1])
	}
	type pair struct{ i, c int }
	q := []pair{pair{0, 0}, pair{0, 1}}
	ans := make([]int, n)
	vis := make([][2]bool, n)
	for i := range ans {
		ans[i] = -1
	}
	d := 0
	for len(q) > 0 {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			i, c := p.i, p.c
			if ans[i] == -1 {
				ans[i] = d
			}
			vis[i][c] = true
			c ^= 1
			for _, j := range g[c][i] {
				if !vis[j][c] {
					q = append(q, pair{j, c})
				}
			}
		}
		d++
	}
	return ans
}
```

### Rust

> 源码：[1129 Shortest Path with Alternating Colors.rs](./1129%20Shortest%20Path%20with%20Alternating%20Colors.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-with-alternating-colors/description/

use std::collections::VecDeque;

impl Solution {
    pub fn shortest_alternating_paths(n: i32, red_edges: Vec<Vec<i32>>, blue_edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut graph = vec![Vec::new(); n * 2];

        for edge in &red_edges {
            let [from, to] = <[_; 2]>::try_from(edge.as_slice()).unwrap();

            graph[from as usize * 2 + 1].push(to as usize * 2);
        }

        drop(red_edges);

        for edge in &blue_edges {
            let [from, to] = <[_; 2]>::try_from(edge.as_slice()).unwrap();

            graph[from as usize * 2].push(to as usize * 2 + 1);
        }

        drop(blue_edges);

        let mut result = vec![-1; n];
        let mut queue = VecDeque::from([0, 1]);
        let mut visited = vec![false; n * 2];
        let mut distance = 1;

        visited[..2].fill(true);
        result[0] = 0;

        loop {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                for &next in &graph[node] {
                    if let visited_value @ false = &mut visited[next] {
                        *visited_value = true;

                        if let distance_value @ -1 = &mut result[next / 2] {
                            *distance_value = distance;
                        }

                        queue.push_back(next);
                    }
                }
            }

            if queue.is_empty() {
                break;
            }

            distance += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1129](https://leetcode.cn/problems/shortest-path-with-alternating-colors/description/) · [LeetCode #1129](https://leetcode.com/problems/shortest-path-with-alternating-colors/description/)。
