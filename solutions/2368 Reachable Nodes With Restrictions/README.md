# [2368. 受限条件下可到达节点的数目 (Reachable Nodes With Restrictions)](https://leetcode.cn/problems/reachable-nodes-with-restrictions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/reachable-nodes-with-restrictions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reachable-nodes-with-restrictions/description/) | 源码：[JavaScript](./2368%20Reachable%20Nodes%20With%20Restrictions.js) · [Go](./2368%20Reachable%20Nodes%20With%20Restrictions.go) · [Rust](./2368%20Reachable%20Nodes%20With%20Restrictions.rs)

## 题目描述

<p>现有一棵由 <code>n</code> 个节点组成的无向树，节点编号从 <code>0</code> 到 <code>n - 1</code> ，共有 <code>n - 1</code> 条边。</p>

<p>给你一个二维整数数组 <code>edges</code> ，长度为 <code>n - 1</code> ，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条边。另给你一个整数数组 <code>restricted</code> 表示 <strong>受限</strong> 节点。</p>

<p>在不访问受限节点的前提下，返回你可以从节点<em> </em><code>0</code><em> </em>到达的 <strong>最多</strong> 节点数目<em>。</em></p>

<p>注意，节点 <code>0</code> <strong>不</strong> 会标记为受限节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1drawio.png" style="width: 402px; height: 322px;">
<pre><strong>输入：</strong>n = 7, edges = [[0,1],[1,2],[3,1],[4,0],[0,5],[5,6]], restricted = [4,5]
<strong>输出：</strong>4
<strong>解释：</strong>上图所示正是这棵树。
在不访问受限节点的前提下，只有节点 [0,1,2,3] 可以从节点 0 到达。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2drawio.png" style="width: 412px; height: 312px;">
<pre><strong>输入：</strong>n = 7, edges = [[0,1],[0,2],[0,5],[0,4],[3,2],[6,5]], restricted = [4,2,1]
<strong>输出：</strong>3
<strong>解释：</strong>上图所示正是这棵树。
在不访问受限节点的前提下，只有节点 [0,5,6] 可以从节点 0 到达。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>edges</code> 表示一棵有效的树</li>
	<li><code>1 &lt;= restricted.length &lt; n</code></li>
	<li><code>1 &lt;= restricted[i] &lt; n</code></li>
	<li><code>restricted</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 树中从 $0$ 出发，不能进入受限结点。 $n \le 10^5$，一次遍历即可。把受限点视为已访问，则不会跨越。
>
> 建邻接表后 DFS：将当前点加入访问集合，并递归未访问邻居，返回子树可达点数。

我们首先根据给定的边构建一个邻接表 $g$，其中 $g[i]$ 表示与节点 $i$ 相邻的节点列表。然后我们定义一个哈希表 $\textit{vis}$，用于记录受限节点或者已经访问过的节点，初始时将受限节点加入到 $\textit{vis}$ 中。

接下来我们定义一个深度优先搜索函数 $\textit{dfs}(i)$，表示从节点 $i$ 出发，可以到达的节点数。在 $\textit{dfs}(i)$ 函数中，我们首先将节点 $i$ 加入到 $\textit{vis}$ 中，然后遍历节点 $i$ 的相邻节点 $j$，如果 $j$ 不在 $\textit{vis}$ 中，我们递归调用 $\textit{dfs}(j)$，并将返回值加到结果中。

最后我们返回 $\textit{dfs}(0)$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> From node $0$ on a tree we cannot enter restricted nodes. $n \le 10^5$, so one traversal is enough. Treat restricted nodes as already visited.
>
> Build the adjacency list and DFS: mark the current node and recurse on unseen neighbors, returning the reachable count.

First, we construct an adjacency list $g$ based on the given edges, where $g[i]$ represents the list of nodes adjacent to node $i$. Then we define a hash table $\textit{vis}$ to record the restricted nodes or nodes that have been visited, and initially add the restricted nodes to $\textit{vis}$.

Next, we define a depth-first search function $\textit{dfs}(i)$, which represents the number of nodes that can be reached starting from node $i$. In the $\textit{dfs}(i)$ function, we first add node $i$ to $\textit{vis}$, then traverse the nodes $j$ adjacent to node $i$. If $j$ is not in $\textit{vis}$, we recursively call $\textit{dfs}(j)$ and add the return value to the result.

Finally, we return $\textit{dfs}(0)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, edges 与 restricted"]) --> A["构建无向图邻接表 g"]
    A --> B["将 restricted 中的受限点预先标为 vis = true"]
    B --> C["从节点 0 启动深度优先搜索 dfs(0)"]
    C --> D["访问未标记邻居 u, 标记 vis[u] 并递归累加子树节点数"]
    D --> Z(["返回可达节点总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2368 Reachable Nodes With Restrictions.js](./2368%20Reachable%20Nodes%20With%20Restrictions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reachable-nodes-with-restrictions/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} restricted
 * @return {number}
 */
function reachableNodes(n, edges, restricted) {
    const vis = Array(n).fill(false);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    for (const i of restricted){
        vis[i] = true;
    }
    const dfs = (i)=>{
        vis[i] = true;
        let ans = 1;
        for (const j of g[i]){
            if (!vis[j]) {
                ans += dfs(j);
            }
        }
        return ans;
    };
    return dfs(0);
}
```

### Go

> 源码：[2368 Reachable Nodes With Restrictions.go](./2368%20Reachable%20Nodes%20With%20Restrictions.go)

```go
// @desc see:https://leetcode.com/problems/reachable-nodes-with-restrictions/description/

func reachableNodes(n int, edges [][]int, restricted []int) int {
	g := make([][]int, n)
	vis := make([]bool, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	for _, i := range restricted {
		vis[i] = true
	}
	var dfs func(int) int
	dfs = func(i int) (ans int) {
		vis[i] = true
		ans = 1
		for _, j := range g[i] {
			if !vis[j] {
				ans += dfs(j)
			}
		}
		return
	}
	return dfs(0)
}
```

### Rust

> 源码：[2368 Reachable Nodes With Restrictions.rs](./2368%20Reachable%20Nodes%20With%20Restrictions.rs)

```rust
// @desc see:https://leetcode.com/problems/reachable-nodes-with-restrictions/description/

use std::collections::VecDeque;

impl Solution {
    pub fn reachable_nodes(n: i32, edges: Vec<Vec<i32>>, restricted: Vec<i32>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut visited = vec![false; n].into_boxed_slice();

        for x in restricted {
            visited[x.cast_unsigned() as usize] = true;
        }

        let mut neighbors = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to] = <[_; 2]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);
            let (from_usize, to_usize) = (from as usize, to as usize);

            if !(visited[from_usize] || visited[to_usize]) {
                neighbors[from_usize].push(to);
                neighbors[to_usize].push(from);
            }
        }

        let mut result = 1;
        let mut queue = VecDeque::new();
        let mut node = 0;

        visited[0] = true;

        loop {
            for &neighbor in &neighbors[node as usize] {
                if let state @ false = &mut visited[neighbor as usize] {
                    *state = true;
                    result += 1;

                    queue.push_back(neighbor);
                }
            }

            if let Some(next_node) = queue.pop_front() {
                node = next_node;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2368](https://leetcode.cn/problems/reachable-nodes-with-restrictions/description/) · [LeetCode #2368](https://leetcode.com/problems/reachable-nodes-with-restrictions/description/)。
