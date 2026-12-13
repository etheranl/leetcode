# [802. 找到最终的安全状态 (Find Eventual Safe States)](https://leetcode.cn/problems/find-eventual-safe-states/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`Kosaraju 算法`、`Tarjan 强连通分量算法`
>
> [力扣中文题面](https://leetcode.cn/problems/find-eventual-safe-states/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-eventual-safe-states/description/) | 源码：[JavaScript](./802%20Find%20Eventual%20Safe%20States.js) · [Go](./802%20Find%20Eventual%20Safe%20States.go) · [Rust](./802%20Find%20Eventual%20Safe%20States.rs)

## 题目描述

<p>有一个有 <code>n</code> 个节点的有向图，节点按 <code>0</code> 到 <code>n - 1</code> 编号。图由一个 <strong>索引从 0 开始</strong> 的 2D 整数数组&nbsp;<code>graph</code>表示，&nbsp;<code>graph[i]</code>是与节点 <code>i</code> 相邻的节点的整数数组，这意味着从节点 <code>i</code> 到&nbsp;<code>graph[i]</code>中的每个节点都有一条边。</p>

<p>如果一个节点没有连出的有向边，则该节点是 <strong>终端节点</strong> 。如果从该节点开始的所有可能路径都通向 <strong>终端节点</strong>（或另一个安全节点），则该节点为 <strong>安全节点</strong>。</p>

<p>返回一个由图中所有 <strong>安全节点</strong> 组成的数组作为答案。答案数组中的元素应当按 <strong>升序</strong> 排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="Illustration of graph" src="./images/picture1.png" /></p>

<pre>
<strong>输入：</strong>graph = [[1,2],[2,3],[5],[0],[5],[],[]]
<strong>输出：</strong>[2,4,5,6]
<strong>解释：</strong>示意图如上。
节点 5 和节点 6 是终端节点，因为它们都没有出边。
从节点 2、4、5 和 6 开始的所有路径都指向节点 5 或 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>graph = [[1,2,3,4],[1,2],[3,4],[0,4],[]]
<strong>输出：</strong>[4]
<strong>解释:</strong>
只有节点 4 是终端节点，从节点 4 开始的所有路径都通向节点 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == graph.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= graph[i].length &lt;= n</code></li>
	<li><code>0 &lt;= graph[i][j] &lt;= n - 1</code></li>
	<li><code>graph[i]</code> 按严格递增顺序排列。</li>
	<li>图中可能包含自环。</li>
	<li>图中边的数目在范围 <code>[1, 4 * 10<sup>4</sup>]</code> 内。</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 最终安全点是出发后必然进入出度为 $0$ 的结点、且途中不进入环的点。对每个点沿出边搜索是否能走到环，会在同一条链上重复遍历。
>
> 将边反向后，原图出度变为入度。从入度为 $0$ 的点做拓扑删除，能被删掉的点恰好是无法走到环的点，亦即安全点。 $n\le 10^4$ 时一次线性遍历即可。

出度为零的点是安全的，如果一个点**只能**到达安全的点，那么它同样是安全的，所以问题转换成了拓扑排序。

我们可以将图中所有边反向，得到一个反图，然后在反图上运行拓扑排序。

时间复杂度 $O(n+m)$。其中 $n$ 表示图中的点数， $m$ 表示图中的边数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A node is eventually safe if every walk from it ends at a terminal and never enters a cycle. Searching from every node independently retraces the same chains.
>
> Reverse the edges so original out-degree becomes in-degree. Kahn deletion from in-degree $0$ removes exactly the nodes that cannot reach a cycle, i.e. the safe nodes. One linear pass is enough for $n\le 10^4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向图 graph"]) --> A["构建反图 rg，置 indeg[i] = graph[i].length"]
    A --> B["将所有 indeg == 0 的终端节点入队"]
    B --> C{"拓扑队列非空?"}
    C -->|"是"| D["弹出 u，遍历反图邻点 v 令 indeg[v] - 1"]
    D --> E{"indeg[v] 减为 0?"}
    E -->|"是"| F["节点 v 安全，入队继续扩展"]
    E -->|"否"| C
    F --> C
    C -->|"否"| Z(["按升序收集所有 indeg == 0 的点返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[802 Find Eventual Safe States.js](./802%20Find%20Eventual%20Safe%20States.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-eventual-safe-states/description/
 */

/**
 * @param {number[][]} graph
 * @return {number[]}
 */
var eventualSafeNodes = function (graph) {
    const n = graph.length;
    const rg = new Array(n).fill(0).map(() => new Array());
    const indeg = new Array(n).fill(0);
    const q = [];
    for (let i = 0; i < n; ++i) {
        for (let j of graph[i]) {
            rg[j].push(i);
        }
        indeg[i] = graph[i].length;
        if (indeg[i] == 0) {
            q.push(i);
        }
    }
    while (q.length) {
        const i = q.shift();
        for (let j of rg[i]) {
            if (--indeg[j] == 0) {
                q.push(j);
            }
        }
    }
    let ans = [];
    for (let i = 0; i < n; ++i) {
        if (indeg[i] == 0) {
            ans.push(i);
        }
    }
    return ans;
};
```

### Go

> 源码：[802 Find Eventual Safe States.go](./802%20Find%20Eventual%20Safe%20States.go)

```go
// @desc see:https://leetcode.com/problems/find-eventual-safe-states/description/

func eventualSafeNodes(graph [][]int) []int {
	n := len(graph)
	indeg := make([]int, n)
	rg := make([][]int, n)
	q := []int{}
	for i, vs := range graph {
		for _, j := range vs {
			rg[j] = append(rg[j], i)
		}
		indeg[i] = len(vs)
		if indeg[i] == 0 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		for _, j := range rg[i] {
			indeg[j]--
			if indeg[j] == 0 {
				q = append(q, j)
			}
		}
	}
	ans := []int{}
	for i, v := range indeg {
		if v == 0 {
			ans = append(ans, i)
		}
	}
	return ans
}
```

### Rust

> 源码：[802 Find Eventual Safe States.rs](./802%20Find%20Eventual%20Safe%20States.rs)

```rust
// @desc see:https://leetcode.com/problems/find-eventual-safe-states/description/

impl Solution {
    fn dfs(graph: &[Vec<i32>], node: usize, states: &mut [u8]) -> bool {
        let state = &mut states[node];

        if *state == 0 {
            *state = 1;

            for &next in &graph[node] {
                if Self::dfs(graph, next as _, states) {
                    return true;
                }
            }

            states[node] = 2;

            false
        } else {
            *state == 1
        }
    }

    pub fn eventual_safe_nodes(graph: Vec<Vec<i32>>) -> Vec<i32> {
        let n = graph.len();
        let mut result = Vec::with_capacity(n);
        let mut states = vec![0; n];

        for node in 0..n {
            if !Self::dfs(&graph, node, &mut states) {
                result.push(node as _);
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
- 题目来源：[力扣中文 #802](https://leetcode.cn/problems/find-eventual-safe-states/description/) · [LeetCode #802](https://leetcode.com/problems/find-eventual-safe-states/description/)。
