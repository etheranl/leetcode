# [3553. 包含要求路径的最小带权子图 II (Minimum Weighted Subgraph With the Required Paths II)](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/) | 源码：[JavaScript](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.js) · [Go](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.go) · [Rust](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.rs)

## 题目描述

<p>给你一个&nbsp;<strong>无向带权&nbsp;</strong>树，共有 <code>n</code> 个节点，编号从 <code>0</code> 到 <code>n - 1</code>。这棵树由一个二维整数数组 <code>edges</code> 表示，长度为 <code>n - 1</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示存在一条连接节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 的边，权重为 <code>w<sub>i</sub></code>。</p>

<p>此外，给你一个二维整数数组 <code>queries</code>，其中 <code>queries[j] = [src1<sub>j</sub>, src2<sub>j</sub>, dest<sub>j</sub>]</code>。</p>

<p>返回一个长度等于 <code>queries.length</code>&nbsp;的数组 <code>answer</code>，其中 <code>answer[j]</code> 表示一个子树的&nbsp;<strong>最小总权重&nbsp;</strong>，使用该子树的边可以从 <code>src1<sub>j</sub></code> 和 <code>src2<sub>j</sub></code> 到达 <code>dest<sub>j</sub></code><sub>&nbsp;</sub>。</p>

<p>这里的&nbsp;<strong>子树&nbsp;</strong>是指原树中任意节点和边组成的连通子集形成的一棵有效树。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,2],[1,2,3],[1,3,5],[1,4,4],[2,5,6]], queries = [[2,3,4],[0,2,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[12,11]</span></p>

<p><strong>解释：</strong></p>

<p>蓝色边表示可以得到最优答案的子树之一。</p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3553.Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II/images/tree1-4.jpg" style="width: 531px; height: 322px;" /></p>

<ul>
	<li>
	<p><code>answer[0]</code>：在选出的子树中，从 <code>src1 = 2</code> 和 <code>src2 = 3</code> 到 <code>dest = 4</code> 的路径总权重为 <code>3 + 5 + 4 = 12</code>。</p>
	</li>
	<li>
	<p><code>answer[1]</code>：在选出的子树中，从 <code>src1 = 0</code> 和 <code>src2 = 2</code> 到 <code>dest = 5</code> 的路径总权重为 <code>2 + 3 + 6 = 11</code>。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[1,0,8],[0,2,7]], queries = [[0,1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[15]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3553.Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II/images/tree1-5.jpg" style="width: 270px; height: 80px;" /></p>

<ul>
	<li><code>answer[0]</code>：选出的子树中，从 <code>src1 = 0</code> 和 <code>src2 = 1</code> 到 <code>dest = 2</code> 的路径总权重为 <code>8 + 7 = 15</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 3</code></li>
	<li><code>0 &lt;= src1<sub>j</sub>, src2<sub>j</sub>, dest<sub>j</sub> &lt; n</code></li>
	<li><code>src1<sub>j</sub></code>、<code>src2<sub>j</sub></code> 和 <code>dest<sub>j</sub></code>&nbsp;互不不同。</li>
	<li>输入数据保证 <code>edges</code> 表示的是一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次询问要一条同时覆盖 $\textit{src1} \to \textit{dest}$ 与 $\textit{src2} \to \textit{dest}$ 的最小权子树，即三条路径的并。 $n$、 $q \le 10^5$，不能每次 BFS。
>
> 树上两条路径的并为 $\textit{dist}(a,b)+\textit{dist}(a,c)+\textit{dist}(b,c)$ 的一半。预处理深度、边权前缀与 LCA 后， $O(\log n)$ 回答 $\textit{dist}$，再对 $(\textit{src1},\textit{src2},\textit{dest})$ 套该公式。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A query wants the lightest subtree that covers both $\textit{src1} \to \textit{dest}$ and $\textit{src2} \to \textit{dest}$, i.e. the union of three paths. $n,q \le 10^5$ forbid a BFS per query.
>
> The union of two paths has weight $(\textit{dist}(a,b)+\textit{dist}(a,c)+\textit{dist}(b,c))/2$. After depths, weighted prefixes, and LCA, each distance is $O(\log n)$, and the triple formula answers the query.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与查询 queries"]) --> A["DFS 预处理节点深度、边权前缀与倍增 LCA"]
    A --> B["读取查询 (src1, src2, dest)"]
    B --> C["用 LCA 计算三点两两树上距离之和"]
    C --> D["将距离总和除以 2 得三路径并集权重"]
    D --> Z(["返回各查询最小带权子图和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3553 Minimum Weighted Subgraph With the Required Paths II.js](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minimumWeight = function(edges, queries) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    const w = edges[i][2];
    adj[u].push(v, w);
    adj[v].push(u, w);
  }

  const nodeQ = Array.from({ length: n }, () => []);
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    nodeQ[q[0]].push(i);
    nodeQ[q[1]].push(i);
    nodeQ[q[2]].push(i);
  }

  const uf = new Int32Array(n);
  const rank = new Int32Array(n);
  const anc = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    uf[i] = i;
    anc[i] = i;
  }

  const find = (x) => {
    let r = x;
    while (uf[r] !== r) r = uf[r];
    while (uf[x] !== r) {
      const next = uf[x];
      uf[x] = r;
      x = next;
    }
    return r;
  };

  const union = (x, y) => {
    let rx = find(x);
    let ry = find(y);
    if (rx === ry) return;
    if (rank[rx] > rank[ry]) {
      const tmp = rx;
      rx = ry;
      ry = tmp;
    }
    uf[rx] = ry;
    if (rank[rx] === rank[ry]) rank[ry]++;
  };

  const visited = new Uint8Array(n);
  const iter = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const dist = new Float64Array(n);
  const res = new Array(queries.length).fill(0);

  const stk = [0];
  while (stk.length) {
    const u = stk[stk.length - 1];
    if (!visited[u]) {
      const qs = nodeQ[u];
      for (let i = 0; i < qs.length; i++) {
        const qi = qs[i];
        res[qi] += dist[u];
        const q = queries[qi];
        if (visited[q[0]]) res[qi] -= dist[anc[find(q[0])]];
        if (visited[q[1]]) res[qi] -= dist[anc[find(q[1])]];
        if (visited[q[2]]) res[qi] -= dist[anc[find(q[2])]];
      }
      visited[u] = 1;
    }

    const list = adj[u];
    let idx = iter[u];
    while (idx < list.length && visited[list[idx]]) idx += 2;
    if (idx < list.length) {
      const v = list[idx];
      const w = list[idx + 1];
      iter[u] = idx + 2;
      dist[v] = dist[u] + w;
      parent[v] = u;
      stk.push(v);
    } else {
      stk.pop();
      const p = parent[u];
      if (p !== -1) {
        union(u, p);
        anc[find(p)] = p;
      }
    }
  }
  return res;
};
```

### Go

> 源码：[3553 Minimum Weighted Subgraph With the Required Paths II.go](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/

func minimumWeight(edges [][]int, queries [][]int) []int {
	type edge struct {
		to, w int
	}

	n := len(edges) + 1
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		adj[u] = append(adj[u], edge{v, w})
		adj[v] = append(adj[v], edge{u, w})
	}

	nodeQ := make([][]int, n)
	for i, q := range queries {
		nodeQ[q[0]] = append(nodeQ[q[0]], i)
		nodeQ[q[1]] = append(nodeQ[q[1]], i)
		nodeQ[q[2]] = append(nodeQ[q[2]], i)
	}

	uf := make([]int, n)
	rank := make([]int, n)
	anc := make([]int, n)
	for i := 0; i < n; i++ {
		uf[i] = i
		anc[i] = i
	}

	find := func(x int) int {
		r := x
		for uf[r] != r {
			r = uf[r]
		}
		for uf[x] != r {
			uf[x], x = r, uf[x]
		}
		return r
	}

	union := func(x, y int) {
		rx, ry := find(x), find(y)
		if rx == ry {
			return
		}
		if rank[rx] > rank[ry] {
			rx, ry = ry, rx
		}
		uf[rx] = ry
		if rank[rx] == rank[ry] {
			rank[ry]++
		}
	}

	visited := make([]bool, n)
	iter := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	dist := make([]int64, n)
	res := make([]int64, len(queries))

	stk := []int{0}
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		if !visited[u] {
			for _, qi := range nodeQ[u] {
				res[qi] += dist[u]
				q := queries[qi]
				if visited[q[0]] {
					res[qi] -= dist[anc[find(q[0])]]
				}
				if visited[q[1]] {
					res[qi] -= dist[anc[find(q[1])]]
				}
				if visited[q[2]] {
					res[qi] -= dist[anc[find(q[2])]]
				}
			}
			visited[u] = true
		}

		list := adj[u]
		idx := iter[u]
		for idx < len(list) && visited[list[idx].to] {
			idx++
		}
		if idx < len(list) {
			v, w := list[idx].to, list[idx].w
			iter[u] = idx + 1
			dist[v] = dist[u] + int64(w)
			parent[v] = u
			stk = append(stk, v)
		} else {
			stk = stk[:len(stk)-1]
			p := parent[u]
			if p != -1 {
				union(u, p)
				anc[find(p)] = p
			}
		}
	}

	ans := make([]int, len(queries))
	for i, v := range res {
		ans[i] = int(v)
	}
	return ans
}
```

### Rust

> 源码：[3553 Minimum Weighted Subgraph With the Required Paths II.rs](./3553%20Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/

impl Solution {
    pub fn minimum_weight(edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let mut node_q = vec![Vec::new(); n];
        for (i, q) in queries.iter().enumerate() {
            node_q[q[0] as usize].push(i);
            node_q[q[1] as usize].push(i);
            node_q[q[2] as usize].push(i);
        }

        let mut uf: Vec<usize> = (0..n).collect();
        let mut rank = vec![0i32; n];
        let mut anc: Vec<usize> = (0..n).collect();

        fn find(uf: &mut [usize], mut x: usize) -> usize {
            let mut r = x;
            while uf[r] != r {
                r = uf[r];
            }
            while uf[x] != r {
                let nxt = uf[x];
                uf[x] = r;
                x = nxt;
            }
            r
        }

        fn union(uf: &mut [usize], rank: &mut [i32], x: usize, y: usize) {
            let mut rx = find(uf, x);
            let mut ry = find(uf, y);
            if rx == ry {
                return;
            }
            if rank[rx] > rank[ry] {
                std::mem::swap(&mut rx, &mut ry);
            }
            uf[rx] = ry;
            if rank[rx] == rank[ry] {
                rank[ry] += 1;
            }
        }

        let mut visited = vec![false; n];
        let mut iter = vec![0usize; n];
        let mut parent = vec![usize::MAX; n];
        let mut dist = vec![0i64; n];
        let mut res = vec![0i64; queries.len()];

        let mut stk = vec![0usize];
        while let Some(&u) = stk.last() {
            if !visited[u] {
                for &qi in &node_q[u] {
                    res[qi] += dist[u];
                    let q = &queries[qi];
                    for &node in q.iter().take(3) {
                        let node = node as usize;
                        if visited[node] {
                            let r = find(&mut uf, node);
                            res[qi] -= dist[anc[r]];
                        }
                    }
                }
                visited[u] = true;
            }

            let list = &adj[u];
            let mut idx = iter[u];
            while idx < list.len() && visited[list[idx].0] {
                idx += 1;
            }
            if idx < list.len() {
                let (v, w) = list[idx];
                iter[u] = idx + 1;
                dist[v] = dist[u] + w;
                parent[v] = u;
                stk.push(v);
            } else {
                stk.pop();
                let p = parent[u];
                if p != usize::MAX {
                    union(&mut uf, &mut rank, u, p);
                    let r = find(&mut uf, p);
                    anc[r] = p;
                }
            }
        }

        res.into_iter().map(|x| x as i32).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3553](https://leetcode.cn/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/) · [LeetCode #3553](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/)。
