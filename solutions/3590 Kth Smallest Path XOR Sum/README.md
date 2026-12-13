# [3590. 第 K 小的路径异或和 (Kth Smallest Path XOR Sum)](https://leetcode.cn/problems/kth-smallest-path-xor-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-path-xor-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-path-xor-sum/description/) | 源码：[JavaScript](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.js) · [Go](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.go) · [Rust](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.rs)

## 题目描述

<p>给定一棵以节点 0 为根的无向树，带有&nbsp;<code>n</code>&nbsp;个节点，按 0 到&nbsp;<code>n - 1</code>&nbsp;编号。每个节点&nbsp;<code>i</code>&nbsp;有一个整数值&nbsp;<code>vals[i]</code>，并且它的父节点通过&nbsp;<code>par[i]</code>&nbsp;给出。</p>

<p>从根节点 0 到节点 <code>u</code> 的 <strong>路径异或和</strong> 定义为从根节点到节点 <code>u</code> 的路径上所有节点 <code>i</code> 的 <code>vals[i]</code> 的按位异或，包括节点 <code>u</code>。</p>

<p>给定一个 2 维整数数组&nbsp;<code>queries</code>，其中&nbsp;<code>queries[j] = [u<sub>j</sub>, k<sub>j</sub>]</code>。对于每个查询，找到以 <code>u<sub>j</sub></code> 为根的子树的所有节点中，第 <code>k<sub>j</sub></code> <strong>小</strong> 的&nbsp;<strong>不同</strong> 路径异或和。如果子树中 <strong>不同</strong>&nbsp;的异或路径和少于&nbsp;<code>k<sub>j</sub></code>，答案为 -1。</p>

<p>返回一个整数数组，其中第&nbsp;<code>j</code>&nbsp;个元素是第&nbsp;<code>j</code>&nbsp;个查询的答案。</p>

<p>在有根树中，节点 <code>v</code> 的子树包括 <code>v</code> 以及所有经过 <code>v</code> 到达根节点路径上的节点，即 <code>v</code> 及其后代节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">par = [-1,0,0], vals = [1,1,1], queries = [[0,1],[0,2],[0,3]]</span></p>

<p><span class="example-io"><b>输出：</b>[0,1,-1]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-05-29-at-204434.png" style="height: 149px; width: 160px;" /></p>

<p><strong>路径异或值：</strong></p>

<ul>
	<li>节点 0：<code>1</code></li>
	<li>节点 1：<code>1 XOR 1 = 0</code></li>
	<li>节点 2：<code>1 XOR 1 = 0</code></li>
</ul>

<p><strong>0 的子树：</strong>以节点 0 为根的子树包括节点&nbsp;<code>[0, 1, 2]</code>，路径异或值为&nbsp;<code>[1, 0, 0]</code>。不同的异或值为&nbsp;<code>[0, 1]</code>。</p>

<p><strong>查询：</strong></p>

<ul>
	<li><code>queries[0] = [0, 1]</code>：节点 0 的子树中第 1 小的不同路径异或值为 0。</li>
	<li><code>queries[1] = [0, 2]</code>：节点 0 的子树中第 2 小的不同路径异或值为 1。</li>
	<li><code>queries[2] = [0, 3]</code>：由于子树中只有两个不同路径异或值，答案为 -1。</li>
</ul>

<p><strong>输出：</strong><code>[0, 1, -1]</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>par = [-1,0,1], vals = [5,2,7], queries = [[0,1],[1,2],[1,3],[2,1]]</span></p>

<p><span class="example-io"><b>输出：</b>[0,7,-1,0]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-05-29-at-204534.png" style="width: 346px; height: 50px;" /></p>

<p><strong>路径异或值：</strong></p>

<ul>
	<li>节点 0：<code>5</code></li>
	<li>节点 1：<code>5 XOR 2 = 7</code></li>
	<li>节点 2：<code>5 XOR 2 XOR 7 = 0</code></li>
</ul>

<p><strong>子树与不同路径异或值：</strong></p>

<ul>
	<li><strong>0 的子树：</strong>以节点 0 为根的子树包含节点&nbsp;<code>[0, 1, 2]</code>，路径异或值为&nbsp;<code>[5, 7, 0]</code>。不同的异或值为&nbsp;<code>[0, 5, 7]</code>。</li>
	<li><strong>1 的子树：</strong>以节点 1&nbsp;为根的子树包含节点&nbsp;<code>[1, 2]</code>，路径异或值为&nbsp;<code>[7, 0]</code>。不同的异或值为&nbsp;<code>[0,&nbsp;7]</code>。</li>
	<li><strong>2 的子树：</strong>以节点 2&nbsp;为根的子树包含节点&nbsp;<code>[2]</code>，路径异或值为&nbsp;<code>[0]</code>。不同的异或值为&nbsp;<code>[0]</code>。</li>
</ul>

<p><strong>查询：</strong></p>

<ul>
	<li><code>queries[0] = [0, 1]</code>：节点 0 的子树中，第 1 小的不同路径异或值为 0。</li>
	<li><code>queries[1] = [1, 2]</code>：节点 1&nbsp;的子树中，第 2&nbsp;小的不同路径异或值为 7。</li>
	<li><code>queries[2] = [1, 3]</code>：由于子树中只有两个不同路径异或值，答案为 -1。</li>
	<li><code>queries[3] = [2, 1]</code>：节点 2&nbsp;的子树中，第 1 小的不同路径异或值为 0。</li>
</ul>

<p><strong>输出：</strong><code>[0, 7, -1, 0]</code></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == vals.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= vals[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>par.length == n</code></li>
	<li><code>par[0] == -1</code></li>
	<li>对于&nbsp;<code>[1, n - 1]</code>&nbsp;中的 <code>i</code>，<code>0 &lt;= par[i] &lt; n</code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[j] == [u<sub>j</sub>, k<sub>j</sub>]</code></li>
	<li><code>0 &lt;= u<sub>j</sub> &lt; n</code></li>
	<li><code>1 &lt;= k<sub>j</sub> &lt;= n</code></li>
	<li>输出保证父数组&nbsp;<code>par</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子树内不同的根到结点路径异或的第 $k$ 小，询问与 $n$ 均为 $5 \cdot 10^4$。先 DFS 求出每个结点的路径异或，再在树上启发式合并。
>
> 每个子树用二进制 Trie 存不同异或值，按值有序且支持第 $k$ 小。合并时把小子树的值插入大 Trie，避免重复。处理完子树后在线回答该结点的询问。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Queries ask for the $k$-th distinct root-to-node XOR in a subtree, with $n$ and $q$ up to $5 \cdot 10^4$. DFS first writes every path XOR, then small-to-large merge runs on the tree.
>
> A binary Trie stores the distinct XORs of a subtree, ordered and $k$-th-queryable. Insert values from the smaller Trie into the larger, skipping duplicates. Answer that node’s queries when its Trie is complete.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父数组 par、节点权 vals 与查询"]) --> A["DFS 预处理每个节点的根到点异或和 pathXor"]
    A --> B["自底向上对子树进行树上启发式合并"]
    B --> C["重儿子 01-Trie 直接继承 轻儿子元素去重插入"]
    C --> D{"当前节点是否有查询?"}
    D -->|"是"| E["在当前子树 01-Trie 上二分查找第 k 小异或值"]
    D -->|"否"| B
    E --> Z(["汇总所有查询答案返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3590 Kth Smallest Path XOR Sum.js](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-path-xor-sum/description/
 */

/**
 * @param {number[]} par
 * @param {number[]} vals
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthSmallest = function(par, vals, queries) {
  const n = par.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);

  const pathXor = new Int32Array(n);
  const tin = new Int32Array(n);
  const tout = new Int32Array(n);
  const order = new Int32Array(n);
  const subSize = new Int32Array(n);
  const heavy = new Int32Array(n).fill(-1);

  let timer = 0;
  pathXor[0] = vals[0];
  const dfsStk = [0];
  while (dfsStk.length) {
    const u = dfsStk.pop();
    if (u >= 0) {
      tin[u] = timer;
      order[timer++] = u;
      dfsStk.push(~u);
      const ch = children[u];
      for (let i = ch.length - 1; i >= 0; i--) {
        const v = ch[i];
        pathXor[v] = pathXor[u] ^ vals[v];
        dfsStk.push(v);
      }
    } else {
      const node = ~u;
      tout[node] = timer;
      let sz = 1;
      let maxSz = 0;
      let hv = -1;
      const ch = children[node];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        sz += subSize[v];
        if (subSize[v] > maxSz) {
          maxSz = subSize[v];
          hv = v;
        }
      }
      subSize[node] = sz;
      heavy[node] = hv;
    }
  }

  const sorted = Int32Array.from(pathXor).sort();
  const uniqueVals = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || sorted[i] !== sorted[i - 1]) uniqueVals.push(sorted[i]);
  }
  const M = uniqueVals.length;
  const valToRank = new Map();
  for (let i = 0; i < M; i++) valToRank.set(uniqueVals[i], i + 1);
  const rank = new Int32Array(n);
  for (let i = 0; i < n; i++) rank[i] = valToRank.get(pathXor[i]);

  const nodeQ = Array.from({ length: n }, () => []);
  for (let i = 0; i < queries.length; i++) {
    nodeQ[queries[i][0]].push(i);
  }

  const freq = new Int32Array(M + 1);
  const bit = new Int32Array(M + 1);
  const maxPow = 1 << (31 - Math.clz32(M));
  let totalDistinct = 0;

  const bitAdd = (i, delta) => {
    for (let x = i; x <= M; x += x & -x) bit[x] += delta;
  };

  const addVal = (r) => {
    if (++freq[r] === 1) {
      totalDistinct++;
      bitAdd(r, 1);
    }
  };

  const removeVal = (r) => {
    if (--freq[r] === 0) {
      totalDistinct--;
      bitAdd(r, -1);
    }
  };

  const findKth = (k) => {
    let pos = 0;
    for (let step = maxPow; step > 0; step >>= 1) {
      const next = pos + step;
      if (next <= M && bit[next] < k) {
        k -= bit[next];
        pos = next;
      }
    }
    return uniqueVals[pos];
  };

  const res = new Array(queries.length);
  const stkNode = [0];
  const stkState = [1];

  while (stkNode.length) {
    const u = stkNode.pop();
    const state = stkState.pop();
    if (state <= 1) {
      stkNode.push(u);
      stkState.push(state + 2);
      const hv = heavy[u];
      if (hv !== -1) {
        stkNode.push(hv);
        stkState.push(1);
      }
      const ch = children[u];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        if (v === hv) continue;
        stkNode.push(v);
        stkState.push(0);
      }
    } else {
      addVal(rank[u]);
      const hv = heavy[u];
      const ch = children[u];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        if (v === hv) continue;
        for (let t = tin[v]; t < tout[v]; t++) addVal(rank[order[t]]);
      }
      const qs = nodeQ[u];
      for (let i = 0; i < qs.length; i++) {
        const qi = qs[i];
        const k = queries[qi][1];
        res[qi] = k > totalDistinct ? -1 : findKth(k);
      }
      if (state === 2) {
        for (let t = tin[u]; t < tout[u]; t++) removeVal(rank[order[t]]);
      }
    }
  }

  return res;
};
```

### Go

> 源码：[3590 Kth Smallest Path XOR Sum.go](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-path-xor-sum/description/

type binarySumTrie struct {
	count    int
	children [2]*binarySumTrie
}

func (t *binarySumTrie) add(num, delta, bit int) {
	t.count += delta
	if bit < 0 {
		return
	}
	b := (num >> bit) & 1
	if t.children[b] == nil {
		t.children[b] = &binarySumTrie{}
	}
	t.children[b].add(num, delta, bit-1)
}

func (t *binarySumTrie) collect(prefix, bit int, output *[]int) {
	if t.count == 0 {
		return
	}
	if bit < 0 {
		*output = append(*output, prefix)
		return
	}
	if t.children[0] != nil {
		t.children[0].collect(prefix, bit-1, output)
	}
	if t.children[1] != nil {
		t.children[1].collect(prefix|(1<<bit), bit-1, output)
	}
}

func (t *binarySumTrie) exists(num, bit int) bool {
	if t.count == 0 {
		return false
	}
	if bit < 0 {
		return true
	}
	b := (num >> bit) & 1
	return t.children[b] != nil && t.children[b].exists(num, bit-1)
}

func (t *binarySumTrie) findKth(k, bit int) int {
	if k > t.count {
		return -1
	}
	if bit < 0 {
		return 0
	}
	leftCount := 0
	if t.children[0] != nil {
		leftCount = t.children[0].count
	}
	if k <= leftCount {
		return t.children[0].findKth(k, bit-1)
	}
	if t.children[1] != nil {
		return (1 << bit) + t.children[1].findKth(k-leftCount, bit-1)
	}
	return -1
}

func kthSmallest(par []int, vals []int, queries [][]int) []int {
	n := len(par)
	tree := make([][]int, n)
	for i := 1; i < n; i++ {
		tree[par[i]] = append(tree[par[i]], i)
	}
	pathXor := append([]int(nil), vals...)
	var computeXor func(int, int)
	computeXor = func(node, acc int) {
		pathXor[node] ^= acc
		for _, child := range tree[node] {
			computeXor(child, pathXor[node])
		}
	}
	computeXor(0, 0)

	nodeQueries := make([][][2]int, n)
	for i, q := range queries {
		nodeQueries[q[0]] = append(nodeQueries[q[0]], [2]int{q[1], i})
	}

	pool := make([]*binarySumTrie, n)
	result := make([]int, len(queries))
	var dfs func(int)
	dfs = func(node int) {
		pool[node] = &binarySumTrie{}
		pool[node].add(pathXor[node], 1, 17)
		for _, child := range tree[node] {
			dfs(child)
			if pool[node].count < pool[child].count {
				pool[node], pool[child] = pool[child], pool[node]
			}
			vals := []int{}
			pool[child].collect(0, 17, &vals)
			for _, val := range vals {
				if !pool[node].exists(val, 17) {
					pool[node].add(val, 1, 17)
				}
			}
		}
		for _, q := range nodeQueries[node] {
			if pool[node].count < q[0] {
				result[q[1]] = -1
			} else {
				result[q[1]] = pool[node].findKth(q[0], 17)
			}
		}
	}
	dfs(0)
	return result
}
```

### Rust

> 源码：[3590 Kth Smallest Path XOR Sum.rs](./3590%20Kth%20Smallest%20Path%20XOR%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-path-xor-sum/description/

impl Solution {
    pub fn kth_smallest(par: Vec<i32>, vals: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        #[derive(Clone, Copy, Default)]
        struct Node {
            cnt: i32,
            ch: [usize; 2],
        }

        struct Trie {
            nodes: Vec<Node>,
        }

        impl Trie {
            fn new() -> Self {
                Self {
                    nodes: vec![Node::default()],
                }
            }

            fn new_node(&mut self) -> usize {
                let id = self.nodes.len();
                self.nodes.push(Node::default());
                id
            }

            fn exists(&self, mut node: usize, val: i32) -> bool {
                for bit in (0..=17).rev() {
                    if node == 0 || self.nodes[node].cnt == 0 {
                        return false;
                    }
                    let b = ((val >> bit) & 1) as usize;
                    node = self.nodes[node].ch[b];
                }
                node != 0 && self.nodes[node].cnt > 0
            }

            fn insert_unique(&mut self, mut node: usize, val: i32) {
                if self.exists(node, val) {
                    return;
                }
                self.nodes[node].cnt += 1;
                for bit in (0..=17).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    if self.nodes[node].ch[b] == 0 {
                        let nxt = self.new_node();
                        self.nodes[node].ch[b] = nxt;
                    }
                    node = self.nodes[node].ch[b];
                    self.nodes[node].cnt += 1;
                }
            }

            fn collect(&self, node: usize, prefix: i32, bit: i32, out: &mut Vec<i32>) {
                if node == 0 || self.nodes[node].cnt == 0 {
                    return;
                }
                if bit < 0 {
                    out.push(prefix);
                    return;
                }
                let c0 = self.nodes[node].ch[0];
                if c0 != 0 {
                    self.collect(c0, prefix, bit - 1, out);
                }
                let c1 = self.nodes[node].ch[1];
                if c1 != 0 {
                    self.collect(c1, prefix | (1 << bit), bit - 1, out);
                }
            }

            fn find_kth(&self, mut node: usize, mut k: i32) -> i32 {
                if node == 0 || k > self.nodes[node].cnt {
                    return -1;
                }
                let mut res = 0;
                for bit in (0..=17).rev() {
                    let left = self.nodes[node].ch[0];
                    let left_cnt = if left != 0 { self.nodes[left].cnt } else { 0 };
                    if k <= left_cnt {
                        node = left;
                    } else {
                        k -= left_cnt;
                        res |= 1 << bit;
                        node = self.nodes[node].ch[1];
                    }
                }
                res
            }
        }

        let n = par.len();
        let mut tree = vec![Vec::new(); n];
        for i in 1..n {
            tree[par[i] as usize].push(i);
        }

        let mut path_xor = vals;
        let mut order = Vec::with_capacity(n);
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &c in &tree[u] {
                path_xor[c] ^= path_xor[u];
                stk.push(c);
            }
        }

        let mut node_queries = vec![Vec::new(); n];
        for (i, q) in queries.iter().enumerate() {
            node_queries[q[0] as usize].push((q[1], i));
        }

        let mut trie = Trie::new();
        let mut roots = vec![0usize; n];
        let mut result = vec![0i32; queries.len()];
        let mut buf = Vec::new();

        for &u in order.iter().rev() {
            let mut r = trie.new_node();
            trie.insert_unique(r, path_xor[u]);
            for &c in &tree[u] {
                let mut rc = roots[c];
                if trie.nodes[r].cnt < trie.nodes[rc].cnt {
                    std::mem::swap(&mut r, &mut rc);
                }
                buf.clear();
                trie.collect(rc, 0, 17, &mut buf);
                for &v in &buf {
                    trie.insert_unique(r, v);
                }
            }
            roots[u] = r;
            for &(k, qi) in &node_queries[u] {
                result[qi] = trie.find_kth(r, k);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3590](https://leetcode.cn/problems/kth-smallest-path-xor-sum/description/) · [LeetCode #3590](https://leetcode.com/problems/kth-smallest-path-xor-sum/description/)。
