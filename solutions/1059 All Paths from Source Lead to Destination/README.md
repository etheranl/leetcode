# [1059. 从起点到终点的所有路径 (All Paths from Source Lead to Destination) 🔒](https://leetcode.cn/problems/all-paths-from-source-lead-to-destination/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`Kosaraju 算法`、`Tarjan 强连通分量算法`
>
> [力扣中文题面](https://leetcode.cn/problems/all-paths-from-source-lead-to-destination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/) | 源码：[JavaScript](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.js) · [Go](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.go) · [Rust](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.rs)

## 题目描述

<p>给定有向图的边&nbsp;<code>edges</code>，以及该图的起点&nbsp;<code>source</code>&nbsp;和目标终点&nbsp;<code>destination</code>，确定从起点&nbsp;<code>source</code>&nbsp;出发的所有路径是否最终结束于目标终点&nbsp;<code>destination</code>，即：</p>

<ul>
	<li>从起点&nbsp;<code>source</code> 到目标终点&nbsp;<code>destination</code> 存在至少一条路径</li>
	<li>如果存在从起点&nbsp;<code>source</code> 到没有出边的节点的路径，则该节点就是路径终点。</li>
	<li>从起点<code>source</code>到目标终点&nbsp;<code>destination</code> 可能路径数是有限数字</li>
</ul>

<p>当从起点&nbsp;<code>source</code> 出发的所有路径都可以到达目标终点&nbsp;<code>destination</code> 时返回&nbsp;<code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/485_example_1.png" style="height: 208px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>n = 3, edges = [[0,1],[0,2]], source = 0, destination = 2
<strong>输出：</strong>false
<strong>说明：</strong>节点 1 和节点 2 都可以到达，但也会卡在那里。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/485_example_2.png" style="height: 230px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>n = 4, edges = [[0,1],[0,3],[1,2],[2,1]], source = 0, destination = 3
<strong>输出：</strong>false
<strong>说明：</strong>有两种可能：在节点 3 处结束，或是在节点 1 和节点 2 之间无限循环。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="./images/485_example_3.png" style="height: 183px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>n = 4, edges = [[0,1],[0,2],[1,3],[2,3]], source = 0, destination = 3
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>4</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
	<li><code>0 &lt;= source &lt;= n - 1</code></li>
	<li><code>0 &lt;= destination &lt;= n - 1</code></li>
	<li>给定的图中可能带有自环和平行边。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要确认从 $\textit{source}$ 出发的每条路径都停在 $\textit{destination}$ 且图中无环通向别处。 $n,m\le 10^4$，应对每个点记忆「正在访问 / 已确认可达终点」，以免重复搜索。
>
> 终点若仍有出边则不能作为终止。DFS 遇状态 $1$ 为环；无出边则必须等于终点；否则先标 $1$ 再要求所有后继成功，最后标 $2$。
>
> 从 $\textit{source}$ 出发的搜索结果即为答案。

我们用一个状态数组 $\textit{state}$ 来记录每个节点的状态，其中：

- 状态 0 表示该节点未被访问过；
- 状态 1 表示该节点正在被访问；
- 状态 2 表示该节点已经被访问过且可以通向终点。

我们首先将图构建为邻接表的形式，然后从起点出发进行深度优先搜索（DFS）。在 DFS 过程中：

- 如果当前节点的状态为 1，说明我们遇到了一个环，直接返回 $\textit{false}$；
- 如果当前节点的状态为 2，说明该节点已经被访问过且可以通向终点，直接返回 $\textit{true}$；
- 如果当前节点没有出边，则检查该节点是否为终点，如果是则返回 $\textit{true}$，否则返回 $\textit{false}$；
- 否则，将当前节点的状态设为 1，递归访问所有相邻节点；
- 如果所有相邻节点都能通向终点，则将当前节点的状态设为 2 并返回 $\textit{true}$，否则返回 $\textit{false}$。

答案为 $\textit{dfs}(\textit{source})$ 的结果。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Every path from $\textit{source}$ must stop at $\textit{destination}$ and must not loop elsewhere. $n,m\le 10^4$, so each node remembers “visiting” versus “already leads to the destination”.
>
> A destination with outgoing edges is invalid. DFS treats state $1$ as a cycle; a sink must be the destination; otherwise mark $1$, require every successor to succeed, then mark $2$.
>
> The result of $\textit{dfs}(\textit{source})$ is the answer.

We use a state array $\textit{state}$ to record the status of each node, where:

- State 0 indicates the node has not been visited;
- State 1 indicates the node is currently being visited;
- State 2 indicates the node has been visited and can lead to the destination.

First, we build the graph as an adjacency list, then perform a depth-first search (DFS) starting from the source node. During the DFS process:

- If the current node's state is 1, it means we have encountered a cycle, and we return $\textit{false}$ directly;
- If the current node's state is 2, it means the node has been visited and can lead to the destination, and we return $\textit{true}$ directly;
- If the current node has no outgoing edges, we check whether it is the destination node. If so, return $\textit{true}$; otherwise, return $\textit{false}$;
- Otherwise, set the current node's state to 1 and recursively visit all adjacent nodes;
- If all adjacent nodes can lead to the destination, set the current node's state to 2 and return $\textit{true}$; otherwise, return $\textit{false}$.

The answer is the result of $\textit{dfs}(\textit{source})$.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 edges, source, destination"]) --> A{"destination 存在出边?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["初始化状态 st（0 未访，1 在栈，2 可达），调用 DFS(source)"]
    C --> D{"DFS(u) 状态与出边检查"}
    D -->|"st[u] ≠ 0"| E["返回 st[u] == 2（遇 1 判环）"]
    D -->|"无出边"| F["返回 u == destination"]
    D -->|"未访问"| G["标 st[u] = 1，若全部后继均真则标 st[u] = 2"]
    G --> Z(["返回 DFS(source) 结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1059 All Paths from Source Lead to Destination.js](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/
 */

function leadsToDestination(n, edges, source, destination) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
    }
    if (g[destination].length > 0) {
        return false;
    }
    const st = Array(n).fill(0);
    const dfs = (i)=>{
        if (st[i] !== 0) {
            return st[i] === 2;
        }
        if (g[i].length === 0) {
            return i === destination;
        }
        st[i] = 1;
        for (const j of g[i]){
            if (!dfs(j)) {
                return false;
            }
        }
        st[i] = 2;
        return true;
    };
    return dfs(source);
}
```

### Go

> 源码：[1059 All Paths from Source Lead to Destination.go](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.go)

```go
// @desc see:https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/

func leadsToDestination(n int, edges [][]int, source int, destination int) bool {
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
	}
	if len(g[destination]) > 0 {
		return false
	}

	st := make([]int, n)

	var dfs func(i int) bool
	dfs = func(i int) bool {
		if st[i] != 0 {
			return st[i] == 2
		}
		if len(g[i]) == 0 {
			return i == destination
		}
		st[i] = 1
		for _, j := range g[i] {
			if !dfs(j) {
				return false
			}
		}
		st[i] = 2
		return true
	}

	return dfs(source)
}
```

### Rust

> 源码：[1059 All Paths from Source Lead to Destination.rs](./1059%20All%20Paths%20from%20Source%20Lead%20to%20Destination.rs)

```rust
// @desc see:https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/

impl Solution {
    pub fn leads_to_destination(n: i32, edges: Vec<Vec<i32>>, source: i32, destination: i32) -> bool {
        let n = n as usize;
        let s = source as usize;
        let d = destination as usize;
        let mut visited: Vec<bool> = vec![false; n];
        let mut graph: Vec<Vec<usize>> = vec![vec![]; n];
        for edge in edges {
            let u = edge[0] as usize;
            let v = edge[1] as usize;
            graph[u].push(v);
        }
        if !graph[d].is_empty() {
            return false;
        }
        Self::dfs(s, &mut visited, &graph, d)
    }

    fn dfs(u: usize, visited: &mut [bool], graph: &[Vec<usize>], d: usize) -> bool {
        if u == d {
            true
        } else {
            if visited[u] {
                false
            } else {
                visited[u] = true;
                let mut count = 0;
                for &v in &graph[u] {
                    if !Self::dfs(v, visited, graph, d) {
                        return false;
                    } else {
                        count += 1;
                    }
                }
                visited[u] = false;
                count != 0
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1059](https://leetcode.cn/problems/all-paths-from-source-lead-to-destination/description/) · [LeetCode #1059](https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/)。
