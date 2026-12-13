# [2277. 树中最接近路径的节点 (Closest Node to Path in Tree) 🔒](https://leetcode.cn/problems/closest-node-to-path-in-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-node-to-path-in-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-node-to-path-in-tree/description/) | 源码：[JavaScript](./2277%20Closest%20Node%20to%20Path%20in%20Tree.js) · [Go](./2277%20Closest%20Node%20to%20Path%20in%20Tree.go) · [Rust](./2277%20Closest%20Node%20to%20Path%20in%20Tree.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>，表示树中的节点数，编号从 <code>0</code> 到 <code>n - 1</code> (<strong>含边界</strong>)。还给定一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code>，其中&nbsp;<code>edges[i] = [node1<sub>i</sub>, node2<sub>i</sub>]</code> 表示有一条&nbsp;<strong>双向&nbsp;</strong>边连接树中的 <code>node1<sub>i</sub></code> 和 <code>node2<sub>i</sub></code>。</p>

<p>给定一个长度为 <code>m</code>&nbsp;，<strong>下标从 0 开始</strong>&nbsp;的整数数组 <code>query</code>，其中 <code>query[i] = [start<sub>i</sub>, end<sub>i</sub>, node<sub>i</sub>]</code>&nbsp;意味着对于第 <code>i</code> 个查询，您的任务是从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的路径上找到&nbsp;<strong>最接近</strong> <code>node<sub>i</sub></code><sub>&nbsp;</sub>的节点。</p>

<p>返回<em>长度为 <code>m</code> 的整数数组 </em><code>answer</code><em>，其中 </em><code>answer[i]</code>&nbsp;<em>是第 <code>i</code> 个查询的答案。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220514132158-1.png" style="width: 300px; height: 211px;" />
<pre>
<strong>输入:</strong> n = 7, edges = [[0,1],[0,2],[0,3],[1,4],[2,5],[2,6]], query = [[5,3,4],[5,3,6]]
<strong>输出:</strong> [0,2]
<strong>解释:</strong>
节点 5 到节点 3 的路径由节点 5、2、0、3 组成。
节点 4 到节点 0 的距离为 2。
节点 0 是距离节点 4 最近的路径上的节点，因此第一个查询的答案是 0。
节点 6 到节点 2 的距离为 1。
节点 2 是距离节点 6 最近的路径上的节点，因此第二个查询的答案是 2。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img src="./images/image-20220514132318-2.png" style="width: 300px; height: 89px;" />
<pre>
<strong>输入:</strong> n = 3, edges = [[0,1],[1,2]], query = [[0,1,2]]
<strong>输出:</strong> [1]
<strong>解释:</strong>
从节点 0 到节点 1 的路径由节点 0,1 组成。
节点 2 到节点 1 的距离为 1。
节点 1 是距离节点 2 最近的路径上的节点，因此第一个查询的答案是 1。
</pre>

<p><strong class="example">示例 3:</strong></p>
<img src="./images/image-20220514132333-3.png" style="width: 300px; height: 89px;" />
<pre>
<strong>输入:</strong> n = 3, edges = [[0,1],[1,2]], query = [[0,0,0]]
<strong>输出:</strong> [0]
<strong>解释:</strong>
节点 0 到节点 0 的路径由节点 0 组成。
因为 0 是路径上唯一的节点，所以第一个查询的答案是0。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= node1<sub>i</sub>, node2<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>node1<sub>i</sub> != node2<sub>i</sub></code></li>
	<li><code>1 &lt;= query.length &lt;= 1000</code></li>
	<li><code>query[i].length == 3</code></li>
	<li><code>0 &lt;= start<sub>i</sub>, end<sub>i</sub>, node<sub>i</sub> &lt;= n - 1</code></li>
	<li>
	<p data-group="1-1">这个图是一个树。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树上询问路径 $\textit{start}\to \textit{end}$ 上离 $\textit{node}$ 最近的点。 $n$ 与询问均为 $10^3$，对每次询问 BFS 路径再比距离可以过，但会重复求路径。树上任一点到一条路径的最近点，是 $\textit{node}$ 与路径两端、以及路径两端彼此的三个 LCA 中深度最大者。
>
> 预处理深度与倍增父亲后，每次询问算三个 LCA 并取最深的那个。题面未附实现，按 LCA 或对每次询问 BFS 均可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each query asks for the closest vertex on the path $\textit{start}\to \textit{end}$ to a given $\textit{node}$. $n$ and the query count are $10^3$, so a BFS per query would pass, but paths would be rebuilt often. On a tree the closest point is the deepest among $\textit{LCA}(\textit{start},\textit{end})$, $\textit{LCA}(\textit{start},\textit{node})$ and $\textit{LCA}(\textit{end},\textit{node})$.
>
> After binary lifting, each query computes those three LCAs. The tabs have no implementation; lifting or a BFS per query both fit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与查询 query"]) --> A["DFS 预处理节点深度与倍增祖先"]
    A --> B["遍历每次查询 (start, end, node)"]
    B --> C["求 lca(start,end), lca(start,node), lca(end,node)"]
    C --> D["选出深度最大的 LCA 节点记入答案"]
    D --> B
    B -->|"查询结束"| Z(["返回最近路径节点列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2277 Closest Node to Path in Tree.js](./2277%20Closest%20Node%20to%20Path%20in%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-node-to-path-in-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} query
 * @return {number[]}
 */
var closestNode = function(n, edges, query) {
  const graph = new Array(n).fill().map(() => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  const depths = new Array(n).fill(0);
  const binaryParents = new Array(n).fill().map(() => new Array(16).fill(0));

  dfs(0, [], 0);

  return query.map(([a, b, q]) => {
    const candidates = [lca(a, b), lca(a, q), lca(b, q)];
    return candidates.reduce((deepest, current) =>
      depths[current] > depths[deepest] ? current : deepest
    );
  });

  function dfs(node, parents, depth) {
    depths[node] = depth;
    for (let bit = 0; bit < 16; bit++) {
      if ((1 << bit) <= parents.length) {
        binaryParents[node][bit] = parents[parents.length - (1 << bit)];
      }
    }
    parents.push(node);
    for (const next of graph[node]) {
      if (parents.length >= 2 && next === parents[parents.length - 2]) {
        continue;
      }
      dfs(next, parents, depth + 1);
    }
    parents.pop();
  }

  function getKthParent(node, k) {
    if (!k) return node;
    let bit = 0;
    while ((1 << (bit + 1)) <= k) bit++;
    return getKthParent(binaryParents[node][bit], k & (~(1 << bit)));
  }

  function lca(a, b) {
    if (depths[a] > depths[b]) return lca(b, a);
    b = getKthParent(b, depths[b] - depths[a]);
    if (a === b) return a;
    for (let i = binaryParents[a].length - 1; i >= 0; i--) {
      if (binaryParents[a][i] !== binaryParents[b][i]) {
        a = binaryParents[a][i];
        b = binaryParents[b][i];
      }
    }
    return binaryParents[a][0];
  }
};
```

### Go

> 源码：[2277 Closest Node to Path in Tree.go](./2277%20Closest%20Node%20to%20Path%20in%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/closest-node-to-path-in-tree/description/

func closestNode(n int, edges [][]int, query [][]int) []int {
	graph := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		graph[a] = append(graph[a], b)
		graph[b] = append(graph[b], a)
	}

	depths := make([]int, n)
	binaryParents := make([][16]int, n)
	var parents []int

	var dfs func(node, depth int)
	dfs = func(node, depth int) {
		depths[node] = depth
		for bit := 0; bit < 16; bit++ {
			if (1 << bit) <= len(parents) {
				binaryParents[node][bit] = parents[len(parents)-(1<<bit)]
			}
		}
		parents = append(parents, node)
		for _, next := range graph[node] {
			if len(parents) >= 2 && next == parents[len(parents)-2] {
				continue
			}
			dfs(next, depth+1)
		}
		parents = parents[:len(parents)-1]
	}

	dfs(0, 0)

	getKthParent := func(node, k int) int {
		for bit := 0; k > 0; bit++ {
			if k&(1<<bit) != 0 {
				node = binaryParents[node][bit]
				k &^= 1 << bit
			}
		}
		return node
	}

	lca := func(a, b int) int {
		if depths[a] > depths[b] {
			a, b = b, a
		}
		b = getKthParent(b, depths[b]-depths[a])
		if a == b {
			return a
		}
		for i := 15; i >= 0; i-- {
			if binaryParents[a][i] != binaryParents[b][i] {
				a = binaryParents[a][i]
				b = binaryParents[b][i]
			}
		}
		return binaryParents[a][0]
	}

	ans := make([]int, len(query))
	for i, q := range query {
		a, b, target := q[0], q[1], q[2]
		cands := [3]int{lca(a, b), lca(a, target), lca(b, target)}
		deepest := cands[0]
		for _, c := range cands[1:] {
			if depths[c] > depths[deepest] {
				deepest = c
			}
		}
		ans[i] = deepest
	}
	return ans
}
```

### Rust

> 源码：[2277 Closest Node to Path in Tree.rs](./2277%20Closest%20Node%20to%20Path%20in%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-node-to-path-in-tree/description/

impl Solution {
    pub fn closest_node(n: i32, edges: Vec<Vec<i32>>, query: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        const LOG: usize = 16;
        let mut depths = vec![0usize; n];
        let mut up = vec![[0usize; LOG]; n];
        let mut stack = vec![(0usize, 0usize)];
        while let Some((u, p)) = stack.pop() {
            up[u][0] = p;
            for bit in 1..LOG {
                up[u][bit] = up[up[u][bit - 1]][bit - 1];
            }
            for &v in &g[u] {
                if v != p {
                    depths[v] = depths[u] + 1;
                    stack.push((v, u));
                }
            }
        }

        let lca = |mut a: usize, mut b: usize| -> usize {
            if depths[a] < depths[b] {
                std::mem::swap(&mut a, &mut b);
            }
            let diff = depths[a] - depths[b];
            for bit in 0..LOG {
                if (diff >> bit) & 1 == 1 {
                    a = up[a][bit];
                }
            }
            if a == b {
                return a;
            }
            for bit in (0..LOG).rev() {
                if up[a][bit] != up[b][bit] {
                    a = up[a][bit];
                    b = up[b][bit];
                }
            }
            up[a][0]
        };

        query
            .into_iter()
            .map(|item| {
                let (a, b, q) = (item[0] as usize, item[1] as usize, item[2] as usize);
                let candidates = [lca(a, b), lca(a, q), lca(b, q)];
                *candidates.iter().max_by_key(|&&c| depths[c]).unwrap() as i32
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2277](https://leetcode.cn/problems/closest-node-to-path-in-tree/description/) · [LeetCode #2277](https://leetcode.com/problems/closest-node-to-path-in-tree/description/)。
