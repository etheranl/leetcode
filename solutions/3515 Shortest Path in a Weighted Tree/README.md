# [3515. 带权树中的最短路径 (Shortest Path in a Weighted Tree)](https://leetcode.cn/problems/shortest-path-in-a-weighted-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`树状数组`、`线段树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-in-a-weighted-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/) | 源码：[JavaScript](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.js) · [Go](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.go) · [Rust](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个以节点 1 为根的无向带权树，该树包含 <code>n</code> 个编号从 1 到 <code>n</code> 的节点。它由一个长度为 <code>n - 1</code>&nbsp;的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的无向边，权重为 <code>w<sub>i</sub></code>。</p>

<p>同时给你一个二维整数数组 <code>queries</code>，长度为 <code>q</code>，其中每个 <code>queries[i]</code> 为以下两种之一：</p>

<ul>
	<li><code>[1, u, v, w']</code> – <strong>更新</strong> 节点 <code>u</code> 和 <code>v</code> 之间边的权重为 <code>w'</code>，其中 <code>(u, v)</code> 保证是 <code>edges</code> 中存在的边。</li>
	<li><code>[2, x]</code> – <strong>计算</strong> 从根节点 1 到节点 <code>x</code> 的&nbsp;<strong>最短&nbsp;</strong>路径距离。</li>
</ul>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[i]</code> 是对于第 <code>i</code>&nbsp;个 <code>[2, x]</code> 查询，从节点 1 到 <code>x</code> 的<strong>最短</strong>路径距离。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[1,2,7]], queries = [[2,2],[1,1,2,4],[2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[7,4]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1744423814-SDrlUl-screenshot-2025-03-13-at-133524.png" style="width: 200px; height: 75px;" /></p>

<ul>
	<li>查询 <code>[2, 2]</code>：从根节点 1 到节点 2 的最短路径为 7。</li>
	<li>操作&nbsp;<code>[1, 1, 2, 4]</code>：边 <code>(1, 2)</code> 的权重从 7 变为 4。</li>
	<li>查询 <code>[2, 2]</code>：从根节点 1 到节点 2 的最短路径为 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[1,2,2],[1,3,4]], queries = [[2,1],[2,3],[1,1,3,7],[2,2],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,4,2,7]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1744423824-zZqYvM-screenshot-2025-03-13-at-132247.png" style="width: 180px; height: 141px;" /></p>

<ul>
	<li>查询 <code>[2, 1]</code>：从根节点 1 到节点 1 的最短路径为 0。</li>
	<li>查询 <code>[2, 3]</code>：从根节点 1 到节点 3 的最短路径为 4。</li>
	<li>操作&nbsp;<code>[1, 1, 3, 7]</code>：边 <code>(1, 3)</code> 的权重从 4 改为 7。</li>
	<li>查询 <code>[2, 2]</code>：从根节点 1 到节点 2 的最短路径为 2。</li>
	<li>查询 <code>[2, 3]</code>：从根节点 1 到节点 3 的最短路径为 7。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[1,2,2],[2,3,1],[3,4,5]], queries = [[2,4],[2,3],[1,2,3,3],[2,2],[2,3]]</span></p>

<p><strong>输出：</strong> [8,3,2,5]</p>

<p><strong>解释：</strong></p>

<p><img src="./images/1744423806-WSWbOq-screenshot-2025-03-13-at-133306.png" style="width: 400px; height: 83px;" /></p>

<ul>
	<li>查询 <code>[2, 4]</code>：从根节点 1 到节点 4 的最短路径包含边 <code>(1, 2)</code>、<code>(2, 3)</code> 和 <code>(3, 4)</code>，权重和为 <code>2 + 1 + 5 = 8</code>。</li>
	<li>查询 <code>[2, 3]</code>：路径为 <code>(1, 2)</code> 和 <code>(2, 3)</code>，权重和为 <code>2 + 1 = 3</code>。</li>
	<li>操作&nbsp;<code>[1, 2, 3, 3]</code>：边 <code>(2, 3)</code> 的权重从 1 变为 3。</li>
	<li>查询 <code>[2, 2]</code>：最短路径为 2。</li>
	<li>查询 <code>[2, 3]</code>：路径权重变为 <code>2 + 3 = 5</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>输入保证 <code>edges</code> 构成一棵合法的树。</li>
	<li><code>1 &lt;= queries.length == q &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code> 或 <code>4</code>
	<ul>
		<li><code>queries[i] == [1, u, v, w']</code>，或者</li>
		<li><code>queries[i] == [2, x]</code></li>
		<li><code>1 &lt;= u, v, x &lt;= n</code></li>
		<li><code>(u, v)</code> 一定是 <code>edges</code> 中的一条边。</li>
		<li><code>1 &lt;= w' &lt;= 10<sup>4</sup></code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树上点到根的距离在边权更新后会变， $n$、 $q \le 10^5$，不能每次从根重算。树中路径唯一， $\textit{dist}(x)$ 即根到 $x$ 的边权和。
>
> 将树转为欧拉序后，一条边的权值修改对应子树（或该边覆盖的区间）上的加减，查询根到 $x$ 即单点值。树状数组或线段树即可维护。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Root-to-node distances change with edge updates, and $n,q \le 10^5$ forbid recomputing from the root. The path is unique, so $\textit{dist}(x)$ is the sum of edge weights on the root-to-$x$ path.
>
> On the Euler tour, updating an edge adds a value to a contiguous range; a query is a point read. A Fenwick tree or segment tree maintains it.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入带权树 edges 与查询 queries"]) --> A["DFS 遍历建欧拉序进出时间戳"]
    A --> B["用树状数组维护子树距离差分"]
    B --> C{"当前操作类型?"}
    C -->|"改边权"| D["计算权值差并区间更新子树"]
    C -->|"查距离"| E["单点查询树状数组得根到节点和"]
    D --> Z(["输出全部查询结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3515 Shortest Path in a Weighted Tree.js](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var treeQueries = function(n, edges, queries) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0] - 1;
    const v = edges[i][1] - 1;
    const w = edges[i][2];
    adj[u].push(v, w);
    adj[v].push(u, w);
  }

  const L = new Int32Array(n);
  const R = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const dist = new Float64Array(n);
  const edgeW = new Int32Array(n);

  let cnt = 0;
  const stk = [0];
  while (stk.length) {
    const u = stk.pop();
    if (u >= 0) {
      L[u] = cnt++;
      stk.push(~u);
      const list = adj[u];
      for (let i = 0; i < list.length; i += 2) {
        const v = list[i];
        if (v === parent[u]) continue;
        const w = list[i + 1];
        parent[v] = u;
        edgeW[v] = w;
        dist[v] = dist[u] + w;
        stk.push(v);
      }
    } else {
      R[~u] = cnt;
    }
  }

  const bit = new Float64Array(n + 1);
  const add = (i, delta) => {
    for (let x = i + 1; x <= n; x += x & -x) bit[x] += delta;
  };
  const query = (i) => {
    let sum = 0;
    for (let x = i + 1; x > 0; x -= x & -x) sum += bit[x];
    return sum;
  };

  const res = [];
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (q[0] === 1) {
      let u = q[1] - 1;
      let v = q[2] - 1;
      const w = q[3];
      if (L[u] > L[v]) {
        const tmp = u;
        u = v;
        v = tmp;
      }
      const diff = w - edgeW[v];
      if (diff !== 0) {
        add(L[v], diff);
        add(R[v], -diff);
        edgeW[v] = w;
      }
    } else {
      const x = q[1] - 1;
      res.push(dist[x] + query(L[x]));
    }
  }
  return res;
};
```

### Go

> 源码：[3515 Shortest Path in a Weighted Tree.go](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/

func treeQueries(n int, edges [][]int, queries [][]int) []int {
	type edge struct {
		to, w int
	}
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, w := e[0]-1, e[1]-1, e[2]
		adj[u] = append(adj[u], edge{v, w})
		adj[v] = append(adj[v], edge{u, w})
	}

	L := make([]int, n)
	R := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	dist := make([]int64, n)
	edgeW := make([]int, n)

	type frame struct {
		u    int
		exit bool
	}
	cnt := 0
	stk := []frame{{0, false}}
	for len(stk) > 0 {
		f := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		if !f.exit {
			u := f.u
			L[u] = cnt
			cnt++
			stk = append(stk, frame{u, true})
			for _, e := range adj[u] {
				if e.to == parent[u] {
					continue
				}
				parent[e.to] = u
				edgeW[e.to] = e.w
				dist[e.to] = dist[u] + int64(e.w)
				stk = append(stk, frame{e.to, false})
			}
		} else {
			R[f.u] = cnt
		}
	}

	bit := make([]int64, n+1)
	add := func(i int, delta int64) {
		for x := i + 1; x <= n; x += x & -x {
			bit[x] += delta
		}
	}
	query := func(i int) int64 {
		var sum int64
		for x := i + 1; x > 0; x -= x & -x {
			sum += bit[x]
		}
		return sum
	}

	var res []int
	for _, q := range queries {
		if q[0] == 1 {
			u, v, w := q[1]-1, q[2]-1, q[3]
			if L[u] > L[v] {
				v = u
			}
			diff := w - edgeW[v]
			if diff != 0 {
				add(L[v], int64(diff))
				add(R[v], int64(-diff))
				edgeW[v] = w
			}
		} else {
			x := q[1] - 1
			res = append(res, int(dist[x]+query(L[x])))
		}
	}
	return res
}
```

### Rust

> 源码：[3515 Shortest Path in a Weighted Tree.rs](./3515%20Shortest%20Path%20in%20a%20Weighted%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/

impl Solution {
    pub fn tree_queries(n: i32, edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize - 1, e[1] as usize - 1, e[2]);
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let mut l = vec![0usize; n];
        let mut r = vec![0usize; n];
        let mut parent = vec![usize::MAX; n];
        let mut dist = vec![0i64; n];
        let mut edge_w = vec![0i32; n];

        enum Step {
            Enter(usize),
            Exit(usize),
        }

        let mut cnt = 0usize;
        let mut stk = Vec::with_capacity(2 * n);
        stk.push(Step::Enter(0));
        while let Some(step) = stk.pop() {
            match step {
                Step::Enter(u) => {
                    l[u] = cnt;
                    cnt += 1;
                    stk.push(Step::Exit(u));
                    for &(v, w) in &adj[u] {
                        if v == parent[u] {
                            continue;
                        }
                        parent[v] = u;
                        edge_w[v] = w;
                        dist[v] = dist[u] + w as i64;
                        stk.push(Step::Enter(v));
                    }
                }
                Step::Exit(u) => {
                    r[u] = cnt;
                }
            }
        }

        let mut bit = vec![0i64; n + 1];
        let add = |bit: &mut [i64], idx: usize, delta: i64| {
            let mut x = idx + 1;
            while x <= n {
                bit[x] += delta;
                x += x & (!x + 1);
            }
        };
        let query = |bit: &[i64], idx: usize| -> i64 {
            let mut sum = 0i64;
            let mut x = idx + 1;
            while x > 0 {
                sum += bit[x];
                x -= x & (!x + 1);
            }
            sum
        };

        let mut res = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let mut u = q[1] as usize - 1;
                let mut v = q[2] as usize - 1;
                let w = q[3];
                if l[u] > l[v] {
                    std::mem::swap(&mut u, &mut v);
                }
                let diff = w as i64 - edge_w[v] as i64;
                if diff != 0 {
                    add(&mut bit, l[v], diff);
                    add(&mut bit, r[v], -diff);
                    edge_w[v] = w;
                }
            } else {
                let x = q[1] as usize - 1;
                res.push((dist[x] + query(&bit, l[x])) as i32);
            }
        }

        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3515](https://leetcode.cn/problems/shortest-path-in-a-weighted-tree/description/) · [LeetCode #3515](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/)。
