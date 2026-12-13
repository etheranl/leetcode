# [1938. 查询最大基因差 (Maximum Genetic Difference Query)](https://leetcode.cn/problems/maximum-genetic-difference-query/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`深度优先搜索`、`字典树`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-genetic-difference-query/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-genetic-difference-query/description/) | 源码：[JavaScript](./1938%20Maximum%20Genetic%20Difference%20Query.js) · [Go](./1938%20Maximum%20Genetic%20Difference%20Query.go) · [Rust](./1938%20Maximum%20Genetic%20Difference%20Query.rs)

## 题目描述

<p>给你一棵 <code>n</code> 个节点的有根树，节点编号从 <code>0</code> 到 <code>n - 1</code> 。每个节点的编号表示这个节点的 <strong>独一无二的基因值</strong> （也就是说节点 <code>x</code> 的基因值为 <code>x</code>）。两个基因值的 <strong>基因差</strong> 是两者的 <strong>异或和</strong> 。给你整数数组 <code>parents</code> ，其中 <code>parents[i]</code> 是节点 <code>i</code> 的父节点。如果节点 <code>x</code> 是树的 <strong>根</strong> ，那么 <code>parents[x] == -1</code> 。</p>

<p>给你查询数组 <code>queries</code> ，其中 <code>queries[i] = [node<sub>i</sub>, val<sub>i</sub>]</code> 。对于查询 <code>i</code> ，请你找到 <code>val<sub>i</sub></code> 和 <code>p<sub>i</sub></code> 的 <strong>最大基因差</strong> ，其中 <code>p<sub>i</sub></code> 是节点 <code>node<sub>i</sub></code> 到根之间的任意节点（包含 <code>node<sub>i</sub></code> 和根节点）。更正式的，你想要最大化 <code>val<sub>i</sub> XOR p<sub>i</sub></code><sub> </sub>。</p>

<p>请你返回数组<em> </em><code>ans</code> ，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/c1.png" style="width: 118px; height: 163px;">
<pre><b>输入：</b>parents = [-1,0,1,1], queries = [[0,2],[3,2],[2,5]]
<b>输出：</b>[2,3,7]
<strong>解释：</strong>查询数组处理如下：
- [0,2]：最大基因差的对应节点为 0 ，基因差为 2 XOR 0 = 2 。
- [3,2]：最大基因差的对应节点为 1 ，基因差为 2 XOR 1 = 3 。
- [2,5]：最大基因差的对应节点为 2 ，基因差为 5 XOR 2 = 7 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/c2.png" style="width: 256px; height: 221px;">
<pre><b>输入：</b>parents = [3,7,-1,2,0,7,0,2], queries = [[4,6],[1,15],[0,5]]
<b>输出：</b>[6,14,7]
<strong>解释：</strong>查询数组处理如下：
- [4,6]：最大基因差的对应节点为 0 ，基因差为 6 XOR 0 = 6 。
- [1,15]：最大基因差的对应节点为 1 ，基因差为 15 XOR 1 = 14 。
- [0,5]：最大基因差的对应节点为 2 ，基因差为 5 XOR 2 = 7 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= parents.length &lt;= 10<sup>5</sup></code></li>
	<li>对于每个 <strong>不是</strong> 根节点的 <code>i</code> ，有 <code>0 &lt;= parents[i] &lt;= parents.length - 1</code> 。</li>
	<li><code>parents[root] == -1</code></li>
	<li><code>1 &lt;= queries.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= node<sub>i</sub> &lt;= parents.length - 1</code></li>
	<li><code>0 &lt;= val<sub>i</sub> &lt;= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 询问的是树上从 $\textit{node}$ 到根的路径中，与给定值异或最大的结点。每次从该点爬到根再枚举，在 $n,q\le 10^5$ 时过慢。
>
> 最大异或可用二进制字典树在路径上在线查询。把询问挂到对应结点，DFS 进入时插入结点值、离开时删除，则树上当前路径恰为根到该点。
>
> 每位优先走相反位，即可在 $O(\log V)$ 内回答该点的全部询问。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each query asks for the node on the path to the root that maximizes xor with a given value. Walking to the root per query is too slow for $n,q\le 10^5$.
>
> A binary trie answers maximum xor. Attach queries to their nodes; DFS inserts a value on enter and deletes it on exit, so the trie holds exactly the root path.
>
> Preferring the opposite bit at each level answers a query in $O(\log V)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父结点数组 parents 与 queries"]) --> A["建树并将查询 (val, idx) 挂载到对应结点"]
    A --> B["从根结点启动 DFS，维护当前路径 01 字典树"]
    B --> C["进入结点 u 时将其值插入字典树"]
    C --> D["对 u 上每个查询 val 按高位优先走相反位求最大异或"]
    D --> E["递归访问子结点，离开 u 时从字典树删除 u"]
    E --> Z(["返回全部查询答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1938 Maximum Genetic Difference Query.js](./1938%20Maximum%20Genetic%20Difference%20Query.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-genetic-difference-query/description/
 */

/**
 * @param {number[]} parents
 * @param {number[][]} queries
 * @return {number[]}
 */
var maxGeneticDifference = function(parents, queries) {
  const n = parents.length;
  const graph = Array(n).fill().map(() => []);
  let root = -1;

  for (let i = 0; i < n; i++) {
    if (parents[i] === -1) {
      root = i;
    } else {
      graph[parents[i]].push(i);
    }
  }

  const trie = { count: 0, children: {} };
  const queryMap = Array(n).fill().map(() => []);
  const result = new Array(queries.length).fill(0);

  for (let i = 0; i < queries.length; i++) {
    queryMap[queries[i][0]].push([queries[i][1], i]);
  }

  dfs(root);
  return result;

  function insertTrie(val) {
    let node = trie;
    for (let bit = 17; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      if (!node.children[b]) {
        node.children[b] = { count: 0, children: {} };
      }
      node = node.children[b];
      node.count++;
    }
  }

  function removeTrie(val) {
    let node = trie;
    for (let bit = 17; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      node = node.children[b];
      node.count--;
    }
  }

  function queryTrie(val) {
    let node = trie;
    let maxXor = 0;
    for (let bit = 17; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      if (node.children[1 - b]?.count > 0) {
        maxXor |= (1 << bit);
        node = node.children[1 - b];
      } else if (node.children[b]?.count > 0) {
        node = node.children[b];
      } else {
        return maxXor;
      }
    }
    return maxXor;
  }

  function dfs(node) {
    insertTrie(node);
    for (const [val, idx] of queryMap[node]) {
      result[idx] = queryTrie(val);
    }
    for (const child of graph[node]) {
      dfs(child);
    }
    removeTrie(node);
  }
};
```

### Go

> 源码：[1938 Maximum Genetic Difference Query.go](./1938%20Maximum%20Genetic%20Difference%20Query.go)

```go
// @desc see:https://leetcode.com/problems/maximum-genetic-difference-query/description/

/* 离线+字典树
离线，将查询按照 $\textit{node}_i$ 分组。
根据 $\textit{parents}$ 建树，然后从根开始 DFS，每访问一个节点 $v$，就将其插入 trie 树，然后回答当前节点 $v$ 对应的所有询问，最后在递归结束时将 $v$ 从 trie 中删去。
*/
type node struct {
	son [2]*node
	cnt int
}
type trie struct{ root *node }

func (t *trie) put(v int) *node {
	o := t.root
	for i := 17; i >= 0; i-- {
		b := v >> i & 1
		if o.son[b] == nil {
			o.son[b] = &node{}
		}
		o = o.son[b]
		o.cnt++
	}
	return o
}

func (t *trie) del(v int) *node {
	o := t.root
	for i := 17; i >= 0; i-- {
		o = o.son[v>>i&1]
		o.cnt-- // 删除操作只需要减少 cnt 就行，cnt 为 0 就视作删掉了该节点
	}
	return o
}

func (t *trie) maxXor(v int) (ans int) {
	o := t.root
	for i := 17; i >= 0; i-- {
		b := v >> i & 1
		if o.son[b^1] != nil && o.son[b^1].cnt > 0 {
			ans |= 1 << i
			b ^= 1
		}
		o = o.son[b]
	}
	return
}

func maxGeneticDifference(parents []int, queries [][]int) []int {
	n := len(parents)
	// 建树
	g := make([][]int, n)
	var root int
	for v, pa := range parents {
		if pa == -1 {
			root = v
		} else {
			g[pa] = append(g[pa], v)
		}
	}

	// 离线，将查询分组
	type query struct{ val, i int }
	qs := make([][]query, n)
	for i, q := range queries {
		qs[q[0]] = append(qs[q[0]], query{q[1], i})
	}

	ans := make([]int, len(queries))
	t := &trie{&node{}}
	// 遍历整棵树，每访问一个节点就将其插入 trie 树，访问结束时将其从 trie 中删去
	var dfs func(int)
	dfs = func(v int) {
		t.put(v)
		for _, q := range qs[v] {
			ans[q.i] = t.maxXor(q.val)
		}
		for _, w := range g[v] {
			dfs(w)
		}
		t.del(v)
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[1938 Maximum Genetic Difference Query.rs](./1938%20Maximum%20Genetic%20Difference%20Query.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-genetic-difference-query/description/

struct Context<'a> {
    tree: &'a [Vec<u32>],
    allocator: Vec<(u32, u32)>,
    nodes: Box<[u32]>,
    initial_probe: u32,
}

impl Solution {
    fn trie_insert(allocator: &mut Vec<(u32, u32)>, trie: u32, value: u32, probe: u32) -> u32 {
        let trie = allocator.get(trie as usize);

        let trie = if probe == 1 {
            if value & probe == 0 {
                (1, trie.map_or(0, |trie| trie.1))
            } else {
                (trie.map_or(0, |trie| trie.0), 1)
            }
        } else {
            let trie = trie.copied().unwrap_or((u32::MAX, u32::MAX));

            if value & probe == 0 {
                (Self::trie_insert(allocator, trie.0, value, probe >> 1), trie.1)
            } else {
                (trie.0, Self::trie_insert(allocator, trie.1, value, probe >> 1))
            }
        };

        let result = allocator.len() as u32;

        allocator.push(trie);

        result
    }

    fn dfs(context: &mut Context, trie: u32, node: u32) {
        let probe = context.initial_probe;
        let node = node as usize;
        let trie = Self::trie_insert(&mut context.allocator, trie, node as _, probe);

        context.nodes[node] = trie;

        for &child in &context.tree[node] {
            Self::dfs(context, trie, child);
        }
    }

    fn find_max_xor(allocator: &[(u32, u32)], trie: u32, value: u32, mut probe: u32) -> u32 {
        let mut trie = &allocator[trie as usize];
        let mut result = 0;

        while probe > 1 {
            let (primary, secondary) = if value & probe == 0 {
                (trie.1, trie.0)
            } else {
                (trie.0, trie.1)
            };

            trie = allocator.get(primary as usize).map_or_else(
                || &allocator[secondary as usize],
                |child| {
                    result |= probe;

                    child
                },
            );

            probe >>= 1;
        }

        result |= if value & 1 == 0 { trie.1 } else { trie.0 };

        result
    }

    pub fn max_genetic_difference(parents: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = parents.len();
        let mut tree = vec![Vec::new(); n].into_boxed_slice();
        let mut root = 0;

        for (child, parent) in (0..).zip(parents) {
            if let Some(children) = tree.get_mut(parent as usize) {
                children.push(child);
            } else {
                root = child;
            }
        }

        let bits = 32 - (n as u32 - 1).leading_zeros();

        let mut context = Context {
            tree: &tree,
            allocator: Vec::new(),
            nodes: vec![0; n].into_boxed_slice(),
            initial_probe: 1 << (bits - 1),
        };

        Self::dfs(&mut context, u32::MAX, root);

        let mask = !((1 << bits) - 1);

        queries
            .into_iter()
            .map(|query| {
                let [node, val] = <[_; 2]>::map(query.try_into().ok().unwrap(), i32::cast_unsigned);

                ((val & mask)
                    | Self::find_max_xor(
                        &context.allocator,
                        context.nodes[node as usize],
                        val,
                        context.initial_probe,
                    )) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1938](https://leetcode.cn/problems/maximum-genetic-difference-query/description/) · [LeetCode #1938](https://leetcode.com/problems/maximum-genetic-difference-query/description/)。
