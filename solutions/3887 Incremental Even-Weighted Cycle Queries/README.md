# [3887. 增量偶权环查询 (Incremental Even-Weighted Cycle Queries)](https://leetcode.cn/problems/incremental-even-weighted-cycle-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/incremental-even-weighted-cycle-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/) | 源码：[JavaScript](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.js) · [Go](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.go) · [Rust](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>。</p>

<p>有一个由 <code>n</code> 个节点组成的<strong>&nbsp;无向图</strong>，节点的编号从 0 到 <code>n - 1</code>。最初，这个图没有任何边。</p>

<p>你还得到一个二维整数数组 <code>edges</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条连接节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 的边，边的权重为 <code>w<sub>i</sub></code>。权重 <code>w<sub>i</sub></code> 要么是 0，要么是 1。</p>

<p>按照给定顺序处理 <code>edges</code> 中的每一条边。对于每条边，如果将其添加到图中后，图中的<strong>&nbsp;每个环</strong>&nbsp;的边权和依然是<strong>&nbsp;偶数</strong>，那么将这条边添加到图中。</p>

<p>返回一个整数，表示最终成功添加到图中的边的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/hmadizgovu.png" style="width: 168px; height: 150px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>：添加节点 0 和节点 1 之间的边，权重为 1。</li>
	<li><code>[1, 2, 1]</code>：添加节点 1 和节点 2 之间的边，权重为 1。</li>
	<li><code>[0, 2, 1]</code>：节点 0 和节点 2 之间的边（图中的虚线）不被添加，因为环 <code>0 - 1 - 2 - 0</code> 的边权和为 <code>1 + 1 + 1 = 3</code>（奇数）。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/rbdgrefwok.png" style="width: 179px; height: 160px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>：添加节点 0 和节点 1 之间的边，权重为 1。</li>
	<li><code>[1, 2, 1]</code>：添加节点 1 和节点 2 之间的边，权重为 1。</li>
	<li><code>[0, 2, 0]</code>：添加节点 0 和节点 2 之间的边，权重为 0。</li>
	<li>注意，环 <code>0 - 1 - 2 - 0</code> 的边权和为 <code>1 + 1 + 0 = 2</code>（偶数）。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>所有边都是唯一的。</li>
	<li><code>w<sub>i</sub> = 0</code> 或 <code>w<sub>i</sub> = 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按顺序加边，仅当加完后每个环权和仍为偶数才真正加入。边权为 $0/1$， $n \le 5 \times 10^4$。
>
> 环权和为偶等价于图在边权意义下可 $2$ 着色：沿权为 $1$ 的边变色。
>
> 用带权并查集维护到根的奇偶；加边时若两端已连通，则路径异或须与新边权一致，否则会形成奇权环。
>
> 未连通则合并。统计成功加入的边数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Add edges in order, keeping an edge only if every cycle weight stays even. Weights are $0/1$ and $n \le 5 \times 10^4$.
>
> Even cycle weights mean the graph is $2$-colorable along weight-$1$ edges.
>
> A parity union-find stores the XOR to the root. If the endpoints are already connected, the path XOR must match the new weight, or an odd cycle appears.
>
> Otherwise unite. Count edges that survive.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与带权边集 edges"]) --> A["初始化带权并查集 parent、rank 与到根奇偶 parity"]
    A --> B["遍历边 (u, v, w)，求两端根节点 ru, rv 及路径奇偶 pu, pv"]
    B --> C{"ru 等于 rv (已连通)?"}
    C -->|"是"| D{"pu ^ pv 等于 w (无奇权环)?"}
    D -->|"是"| E["答案 ans 加 1"]
    D -->|"否"| F["跳过该边，维持偶权环性质"]
    C -->|"否"| G["按秩合并两分量并置 parity 差为 pu ^ pv ^ w，ans 加 1"]
    E --> B
    F --> B
    G --> B
    B -->|"边处理完毕"| Z(["返回成功加入边数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3887 Incremental Even-Weighted Cycle Queries.js](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfEdgesAdded = function(n, edges) {
  const parent = new Int32Array(n);
  const rank = new Int32Array(n);
  const parity = new Uint8Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const stack = [];

  const find = (x) => {
    while (parent[x] !== x) {
      stack.push(x);
      x = parent[x];
    }
    let acc = 0;
    while (stack.length > 0) {
      const u = stack.pop();
      acc ^= parity[u];
      parity[u] = acc;
      parent[u] = x;
    }
    return x;
  };

  let ans = 0;
  for (const [u, v, w] of edges) {
    let ru = find(u);
    let rv = find(v);
    const diff = parity[u] ^ parity[v] ^ w;
    if (ru === rv) {
      if (diff === 0) ans++;
    } else {
      if (rank[ru] > rank[rv]) {
        const tmp = ru;
        ru = rv;
        rv = tmp;
      } else if (rank[ru] === rank[rv]) {
        rank[rv]++;
      }
      parent[ru] = rv;
      parity[ru] = diff;
      ans++;
    }
  }
  return ans;
};
```

### Go

> 源码：[3887 Incremental Even-Weighted Cycle Queries.go](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/

// 模板来源 https://leetcode.cn/circle/discuss/mOr1u6/
type unionFind struct {
	fa  []int // fa[x] 是 x 的代表元
	dis []int // dis[x] = 从 x 到 fa[x] 的路径异或和
}

func newUnionFind(n int) unionFind {
	fa := make([]int, n)
	dis := make([]int, n)
	for i := range fa {
		fa[i] = i
	}
	return unionFind{fa, dis}
}

func (u unionFind) find(x int) int {
	if u.fa[x] != x {
		root := u.find(u.fa[x])
		u.dis[x] ^= u.dis[u.fa[x]]
		u.fa[x] = root
	}
	return u.fa[x]
}

func (u unionFind) merge(from, to, value int) bool {
	x, y := u.find(from), u.find(to)
	if x == y {
		return u.dis[from]^u.dis[to] == value
	}
	u.dis[x] = value ^ u.dis[to] ^ u.dis[from]
	u.fa[x] = y
	return true
}

func numberOfEdgesAdded(n int, edges [][]int) (ans int) {
	uf := newUnionFind(n)
	for _, e := range edges {
		if uf.merge(e[0], e[1], e[2]) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3887 Incremental Even-Weighted Cycle Queries.rs](./3887%20Incremental%20Even-Weighted%20Cycle%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/

impl Solution {
    pub fn number_of_edges_added(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut fa: Vec<usize> = (0..n).collect();
        let mut dis = vec![0i32; n];

        fn find(fa: &mut [usize], dis: &mut [i32], mut x: usize) -> usize {
            let mut root = x;
            let mut xor_sum = 0;
            while fa[root] != root {
                xor_sum ^= dis[root];
                root = fa[root];
            }
            while fa[x] != root {
                let next = fa[x];
                let old_dis = dis[x];
                dis[x] = xor_sum;
                xor_sum ^= old_dis;
                fa[x] = root;
                x = next;
            }
            root
        }

        let mut ans = 0;
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            let ru = find(&mut fa, &mut dis, u);
            let rv = find(&mut fa, &mut dis, v);
            if ru == rv {
                if (dis[u] ^ dis[v]) == w {
                    ans += 1;
                }
            } else {
                dis[ru] = w ^ dis[v] ^ dis[u];
                fa[ru] = rv;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3887](https://leetcode.cn/problems/incremental-even-weighted-cycle-queries/description/) · [LeetCode #3887](https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/)。
