# [742. 二叉树最近的叶节点 (Closest Leaf in a Binary Tree) 🔒](https://leetcode.cn/problems/closest-leaf-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-leaf-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/) | 源码：[JavaScript](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.js) · [Go](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.go) · [Rust](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一个 <strong>每个结点的值互不相同</strong>&nbsp;的二叉树，和一个目标整数值 <code>k</code>，返回 <em>树中与目标值 <code>k</code>&nbsp; <strong>最近的叶结点</strong></em> 。&nbsp;</p>

<p><strong>与叶结点最近</strong><em> </em>表示在二叉树中到达该叶节点需要行进的边数与到达其它叶结点相比最少。而且，当一个结点没有孩子结点时称其为叶结点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/closest1-tree.jpg" /></p>

<pre>
<strong>输入：</strong>root = [1, 3, 2], k = 1
<strong>输出：</strong> 2
<strong>解释：</strong> 2 和 3 都是距离目标 1 最近的叶节点。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/closest2-tree.jpg" /></p>

<pre>
<strong>输入：</strong>root = [1], k = 1
<strong>输出：</strong>1
<strong>解释：</strong>最近的叶节点是根结点自身。
</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/closest3-tree.jpg" /></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,null,null,null,5,null,6], k = 2
<strong>输出：</strong>3
<strong>解释：</strong>值为 3（而不是值为 6）的叶节点是距离结点 2 的最近结点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树节点数在&nbsp;<code>[1, 1000]</code> 范围内</li>
	<li><code>1 &lt;= Node.val &lt;= 1000</code></li>
	<li>每个节点值都 <strong>不同</strong></li>
	<li>给定的二叉树中有某个结点使得&nbsp;<code>node.val == k</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + BFS

> **思考**
>
> 求与值为 $k$ 的节点最近的叶子。叶子可能在子树里，也可能要先上到父亲再下到另一枝。只在树上向下搜会漏掉。
>
> 把树当成无向图后，从 $k$ 出发的最短路第一次碰到的叶子就是答案。节点值互异，建图方便。
>
> DFS 记下每个节点与父节点的双向边，再从 $k$ 做 BFS，出队时若左右皆空则返回。时间 $O(n)$。

我们首先使用深度优先搜索构建一个无向图 $g$，其中 $g[\textit{node}]$ 表示与节点 $\textit{node}$ 相邻的节点集合。然后我们从节点 $k$ 开始进行广度优先搜索，直到找到一个叶节点为止，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: DFS + BFS

> **Thinking**
>
> Find the nearest leaf to the node valued $k$. The leaf may sit in the subtree or require walking up to the parent first. Downward search alone misses that.
>
> On the undirected graph of the tree, the first leaf reached by BFS from $k$ is the closest. Values are unique, so the start is easy to find.
>
> DFS records parent/child edges both ways, then BFS from $k$ returns on the first node with no children. $O(n)$.

First, we use depth-first search to construct an undirected graph $g$, where $g[\textit{node}]$ represents the set of nodes adjacent to the node $\textit{node}$. Then we start a breadth-first search from node $k$ until we find a leaf node, which is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与目标值 k"]) --> A["DFS 遍历二叉树构建无向邻接图 g"]
    A --> B["标记叶子节点并从值 k 节点启动 BFS"]
    B --> C["出队当前节点 u"]
    C --> D{"u 是无左右孩子的叶子节点?"}
    D -->|"是"| E(["返回 u.val"])
    D -->|"否"| F["将未访问的邻接节点入队"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[742 Closest Leaf in a Binary Tree.js](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var findClosestLeaf = function(root, k) {
  const graph = new Map();
  const leaves = new Set();

  buildGraph(root, null);

  const queue = [k];
  const visited = new Set([k]);

  while (queue.length) {
    const current = queue.shift();
    if (leaves.has(current)) return current;

    for (const neighbor of graph.get(current) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return -1;

  function buildGraph(node, parent) {
    if (!node) return;
    if (!node.left && !node.right) leaves.add(node.val);
    if (parent) {
      if (!graph.has(node.val)) graph.set(node.val, new Set());
      if (!graph.has(parent.val)) graph.set(parent.val, new Set());
      graph.get(node.val).add(parent.val);
      graph.get(parent.val).add(node.val);
    }
    buildGraph(node.left, node);
    buildGraph(node.right, node);
  }
};
```

### Go

> 源码：[742 Closest Leaf in a Binary Tree.go](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findClosestLeaf(root *TreeNode, k int) int {
	g := map[*TreeNode][]*TreeNode{}
	var dfs func(*TreeNode, *TreeNode)
	dfs = func(root, fa *TreeNode) {
		if root != nil {
			g[root] = append(g[root], fa)
			g[fa] = append(g[fa], root)
			dfs(root.Left, root)
			dfs(root.Right, root)
		}
	}
	dfs(root, nil)
	q := []*TreeNode{}
	vis := map[*TreeNode]bool{}
	for node := range g {
		if node != nil && node.Val == k {
			q = append(q, node)
			vis[node] = true
			break
		}
	}
	for {
		node := q[0]
		q = q[1:]
		if node != nil {
			if node.Left == node.Right {
				return node.Val
			}
			for _, nxt := range g[node] {
				if !vis[nxt] {
					vis[nxt] = true
					q = append(q, nxt)
				}
			}
		}
	}
}
```

### Rust

> 源码：[742 Closest Leaf in a Binary Tree.rs](./742%20Closest%20Leaf%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn find_closest_leaf(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        struct NodeInfo {
            val: i32,
            is_leaf: bool,
            adj: Vec<usize>,
        }

        fn build(
            node: &Option<Rc<RefCell<TreeNode>>>,
            parent: Option<usize>,
            nodes: &mut Vec<NodeInfo>,
        ) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            let id = nodes.len();
            let is_leaf = n.left.is_none() && n.right.is_none();
            nodes.push(NodeInfo {
                val: n.val,
                is_leaf,
                adj: Vec::new(),
            });
            if let Some(p) = parent {
                nodes[id].adj.push(p);
                nodes[p].adj.push(id);
            }
            build(&n.left, Some(id), nodes);
            build(&n.right, Some(id), nodes);
        }

        let mut nodes = Vec::new();
        build(&root, None, &mut nodes);
        let Some(start) = nodes.iter().position(|n| n.val == k) else {
            return 0;
        };

        let mut vis = vec![false; nodes.len()];
        let mut q = VecDeque::new();
        vis[start] = true;
        q.push_back(start);

        while let Some(u) = q.pop_front() {
            if nodes[u].is_leaf {
                return nodes[u].val;
            }
            for &v in &nodes[u].adj {
                if !vis[v] {
                    vis[v] = true;
                    q.push_back(v);
                }
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #742](https://leetcode.cn/problems/closest-leaf-in-a-binary-tree/description/) · [LeetCode #742](https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/)。
