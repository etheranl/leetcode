# [847. 访问所有节点的最短路径 (Shortest Path Visiting All Nodes)](https://leetcode.cn/problems/shortest-path-visiting-all-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`图`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-visiting-all-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-visiting-all-nodes/description/) | 源码：[JavaScript](./847%20Shortest%20Path%20Visiting%20All%20Nodes.js) · [Go](./847%20Shortest%20Path%20Visiting%20All%20Nodes.go) · [Rust](./847%20Shortest%20Path%20Visiting%20All%20Nodes.rs)

## 题目描述

<p>存在一个由 <code>n</code> 个节点组成的无向连通图，图中的节点按从 <code>0</code> 到 <code>n - 1</code> 编号。</p>

<p>给你一个数组 <code>graph</code> 表示这个图。其中，<code>graph[i]</code> 是一个列表，由所有与节点 <code>i</code> 直接相连的节点组成。</p>

<p>返回能够访问所有节点的最短路径的长度。你可以在任一节点开始和停止，也可以多次重访节点，并且可以重用边。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/shortest1-graph.jpg" style="width: 222px; height: 183px;" />
<pre>
<strong>输入：</strong>graph = [[1,2,3],[0],[0],[0]]
<strong>输出：</strong>4
<strong>解释：</strong>一种可能的路径为 [1,0,2,0,3]</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/shortest2-graph.jpg" style="width: 382px; height: 222px;" /></p>

<pre>
<strong>输入：</strong>graph = [[1],[0,2,4],[1,3,4],[2],[1,2]]
<strong>输出：</strong>4
<strong>解释：</strong>一种可能的路径为 [0,1,4,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == graph.length</code></li>
	<li><code>1 &lt;= n &lt;= 12</code></li>
	<li><code>0 &lt;= graph[i].length &lt;&nbsp;n</code></li>
	<li><code>graph[i]</code> 不包含 <code>i</code></li>
	<li>如果 <code>graph[a]</code> 包含 <code>b</code> ，那么 <code>graph[b]</code> 也包含 <code>a</code></li>
	<li>输入的图总是连通图</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + BFS

> **思考**
>
> 求访问所有结点的最短路，边可重复走。 $n\le 12$，路径本身不能当状态，但「当前点 + 已访问集合」只有 $n\cdot 2^n$ 个。
>
> 从每个点出发做状态压缩 BFS，状态 $(i,\textit{mask})$ 表示位于 $i$ 且访问集合为 $\textit{mask}$。首次使 $\textit{mask}$ 为全集的层数即最短长度。

我们注意到 $n$ 的范围不超过 $12$，因此，我们可以用一个 $12$ 位的二进制数来表示每个节点的访问情况，其中第 $i$ 位为 $1$ 表示第 $i$ 个节点已经被访问过，为 $0$ 表示该节点还没有被访问过。

我们初始化队列 $q$，其中每个元素是一个二元素 $(i, st)$，表示当前位于节点 $i$，且已经遍历过的节点的集合为 $st$。初始时，队列中只有 $n$ 个元素，即 $(i, 2^i)$，表示可以从任一节点出发开始遍历。另外，我们用一个哈希表或数组 $\textit{vis}$ 记录每个状态是否已经被搜索过，防止无效的重复搜索。

在 BFS 的过程中，我们每次取出队首元素 $(i, st)$，如果当前 $st$ 包含 $n$ 个 $1$，那么我们就找到了一条从起点出发的遍历路径，返回当前的步数即可。否则我们枚举当前节点 $i$ 的所有连边 $(i, j)$，如果 $(j, st \lor 2^j)$ 没有被搜索过，那么就将 $(j, st \lor 2^j)$ 加入队列 $q$ 中，并且用 $\textit{vis}$ 记录它已经被搜索过。循环此过程，直到找到一条路径。

时间复杂度 $O(n^2 2^n)$，空间复杂度 $O(n 2^n)$。其中 $n$ 是图中的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want a shortest walk that visits every node; edges may be reused. $n\le 12$, so the walk itself is not the state, but (current node, visited mask) has only $n\cdot 2^n$ pairs.
>
> Multi-source BFS from every start on that state space: the first time the mask is full, the layer index is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向图 graph，点数 n ≤ 12"]) --> A["所有起点 (i, 2^i) 入队并标记 vis"]
    A --> B["按层弹出队头状态 (u, mask)"]
    B --> C{"mask == 全集 (2^n - 1)?"}
    C -->|"是"| Z(["返回当前 BFS 层数 ans"])
    C -->|"否"| D["枚举邻接点 v，新掩码 nmask = mask 按位或 2^v"]
    D --> E{"vis[v][nmask] 为 false?"}
    E -->|"是"| F["标记 vis 并入队 (v, nmask)"]
    F --> B
    E -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[847 Shortest Path Visiting All Nodes.js](./847%20Shortest%20Path%20Visiting%20All%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-visiting-all-nodes/description/
 */

/**
 * @param {number[][]} graph
 * @return {number}
 */
function shortestPathLength(graph) {
    const n = graph.length;
    const q = [];
    const vis = new Array(n).fill(false).map(()=>new Array(1 << n).fill(false));
    for(let i = 0; i < n; ++i){
        q.push([
            i,
            1 << i
        ]);
        vis[i][1 << i] = true;
    }
    for(let ans = 0;; ++ans){
        for(let k = q.length; k; --k){
            const [i, st] = q.shift();
            if (st === (1 << n) - 1) {
                return ans;
            }
            for (const j of graph[i]){
                const nst = st | 1 << j;
                if (!vis[j][nst]) {
                    vis[j][nst] = true;
                    q.push([
                        j,
                        nst
                    ]);
                }
            }
        }
    }
}
```

### Go

> 源码：[847 Shortest Path Visiting All Nodes.go](./847%20Shortest%20Path%20Visiting%20All%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-visiting-all-nodes/description/

func shortestPathLength(graph [][]int) int {
	n := len(graph)
	q := [][2]int{}
	vis := make([][]bool, n)
	for i := range vis {
		vis[i] = make([]bool, 1<<n)
		vis[i][1<<i] = true
		q = append(q, [2]int{i, 1 << i})
	}
	for ans := 0; ; ans++ {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			i, st := p[0], p[1]
			if st == (1<<n)-1 {
				return ans
			}
			for _, j := range graph[i] {
				nst := st | 1<<j
				if !vis[j][nst] {
					vis[j][nst] = true
					q = append(q, [2]int{j, nst})
				}
			}
		}
	}
}
```

### Rust

> 源码：[847 Shortest Path Visiting All Nodes.rs](./847%20Shortest%20Path%20Visiting%20All%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-visiting-all-nodes/description/

use std::collections::VecDeque;

impl Solution {
    #[allow(dead_code)]
    pub fn shortest_path_length(graph: Vec<Vec<i32>>) -> i32 {
        let n = graph.len();
        let mut vis = vec![vec![false; 1 << n]; n];
        let mut q = VecDeque::new();

        // Initialize the queue
        for i in 0..n {
            q.push_back(((i, 1 << i), 0));
            vis[i][1 << i] = true;
        }

        // Begin BFS
        while !q.is_empty() {
            let ((i, st), count) = q.pop_front().unwrap();
            if st == (1 << n) - 1 {
                return count;
            }
            // If the path has not been visited
            for j in &graph[i] {
                let nst = st | (1 << *j);
                if !vis[*j as usize][nst] {
                    q.push_back(((*j as usize, nst), count + 1));
                    vis[*j as usize][nst] = true;
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #847](https://leetcode.cn/problems/shortest-path-visiting-all-nodes/description/) · [LeetCode #847](https://leetcode.com/problems/shortest-path-visiting-all-nodes/description/)。
