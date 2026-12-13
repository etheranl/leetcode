# [3879. 二叉树中的最大不同路径和 (Maximum Distinct Path Sum in a Binary Tree) 🔒](https://leetcode.cn/problems/maximum-distinct-path-sum-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-distinct-path-sum-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/) | 源码：[JavaScript](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.js) · [Go](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.go) · [Rust](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一棵 <strong>二叉树</strong>&nbsp;的&nbsp;<code>root</code>，其中每个节点包含一个整数值。</p>

<p>树中的 <strong>有效</strong> 路径是指一系列 <strong>相连</strong> 的节点，使得：</p>

<ul>
	<li>路径可以在树中的 <strong>任意节点</strong> 开始和结束。</li>
	<li>路径 <strong>不</strong> 需要经过根节点。</li>
	<li>路径上的所有节点值都是 <strong>不同</strong> 的。</li>
</ul>

<p>返回一个整数，表示所有有效路径中节点值的 <strong>最大</strong> 可能总和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img src="./images/screenshot-2026-01-29-at-12940am.png" style="width: 200px; height: 175px;" /></p>

<p><span class="example-io"><b>输入：</b>root = [2,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>路径&nbsp;<code>2 → 2</code>&nbsp;是无效的，因为值 2 不唯一。</li>
	<li>最大和的有效路径是 <code>2 → 1</code>，其和&nbsp;= <code>2 + 1 = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img src="./images/screenshot-2026-01-29-at-15149am.png" style="width: 200px; height: 204px;" /></p>

<p><span class="example-io"><b>输入：</b>root = [1,-2,5,null,null,3,5]</span></p>

<p><strong>输出：</strong><span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>路径&nbsp;<code>3 → 5 → 5</code>&nbsp;是无效的，因为值 5 不唯一。</li>
	<li>最大和的有效路径是 <code>1 → 5 → 3</code>，其和 =&nbsp;<code>1 + 5 + 3 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img src="./images/screenshot-2026-01-29-at-15555am.png" style="width: 180px; height: 217px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [4,6,6,null,null,null,9]</span></p>

<p><span class="example-io"><b>输出：</b>19</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>路径&nbsp;<code>6 → 4 → 6 → 9</code>&nbsp;是无效的，因为值 6 出现了多次。</li>
	<li>最大和的有效路径是&nbsp;<code>4 → 6 → 9</code>，其和 =&nbsp;<code>4 + 6 + 9 = 19</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数范围为 <code>[1, 1000]</code>。</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000​​​​​​​</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 哈希表

> **思考**
>
> 路径可起止于任意节点，且节点值互异，求最大权和。节点数 $\le 1000$，值可重复。
>
> 二叉树上的路径不一定过根，宜把树看成无向图，从每个起点 DFS，用集合保证值不重复。
>
> 先建邻接（父、左、右），再对每个节点出发搜索，回溯时撤销访问。
>
> $O(n^2)$ 的起点枚举在 $n \le 1000$ 下可接受。

我们可以将树看成一个无向图，使用一个哈希表 $g$ 来存储每个节点的相邻节点，其中 $g[\textit{node}]$ 包含节点 $\textit{node}$ 的父节点、左子节点和右子节点。

我们使用深度优先搜索来遍历树，并构建哈希表 $g$。对于每个节点，我们将其父节点、左子节点和右子节点添加到 $g[\textit{node}]$ 中。

接下来，我们使用另一个深度优先搜索来计算以每个节点为起点的最大路径和。在这个过程中，我们使用一个哈希集合 $\textit{vis}$ 来记录当前路径上已经访问过的节点值，以确保路径上的节点值都是不同的。对于每个节点，我们首先检查它是否已经在 $\textit{vis}$ 中，如果是，则返回 0。否则，我们将节点值添加到 $\textit{vis}$ 中，并计算以该节点为起点的路径和。我们遍历 $g[\textit{node}]$ 中的相邻节点，递归地计算以相邻节点为起点的路径和，并更新当前节点的路径和。最后，我们将当前节点值从 $\textit{vis}$ 中移除，并返回当前节点值加上最佳路径和。

我们对树中的每个节点执行上述计算，并记录最大路径和。最终返回最大路径和作为答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是树中的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Hash Table

> **Thinking**
>
> A path may start and end anywhere and must have distinct values; we want the maximum value sum. At most $1000$ nodes, values may repeat.
>
> Paths need not go through the root, so treat the tree as an undirected graph. DFS from every start, using a set to keep values unique.
>
> Build adjacency (parent, left, right), search from each node, and undo the visit on backtrack.
>
> $O(n^2)$ starts are acceptable for $n \le 1000$.

We can treat the tree as an undirected graph, using a hash table $g$ to store the adjacent nodes of each node, where $g[\textit{node}]$ contains the parent node, left child node, and right child node of $\textit{node}$.

We use depth-first search to traverse the tree and build the hash table $g$. For each node, we add its parent node, left child node, and right child node to $g[\textit{node}]$.

Next, we use another depth-first search to compute the maximum path sum starting from each node. During this process, we use a hash set $\textit{vis}$ to record the node values already visited on the current path, ensuring all node values along the path are distinct. For each node, we first check whether it is already in $\textit{vis}$; if so, we return $0$. Otherwise, we add the node value to $\textit{vis}$ and compute the path sum starting from that node. We traverse the adjacent nodes in $g[\textit{node}]$, recursively compute the path sum starting from each adjacent node, and update the current best. Finally, we remove the current node value from $\textit{vis}$ and return the current node value plus the best path sum.

We perform the above computation for every node in the tree and track the maximum path sum. The final answer is the maximum path sum.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["DFS 遍历树建立无向邻接表 g (父、左、右)"]
    A --> B["初始化节点值集合 vis，枚举每个节点作为路径起点"]
    B --> C{"当前节点为空或 node.val 已在 vis 中?"}
    C -->|"是"| D["剪枝返回 0"]
    C -->|"否"| E["加入 vis，递归各邻接点求最大子树路径和并加上自身值"]
    E --> F["回溯时从 vis 中移除 node.val 并更新全局最大值"]
    F --> Z(["返回最大不同节点值路径和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3879 Maximum Distinct Path Sum in a Binary Tree.js](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/
 */

function maxSum(root) {
    const g = new Map();
    function dfs(node, p) {
        if (!node) return;
        if (!g.has(node)) g.set(node, []);
        g.get(node).push(p, node.left, node.right);
        dfs(node.left, node);
        dfs(node.right, node);
    }
    const vis = new Set();
    function dfs2(node) {
        if (!node || vis.has(node.val)) return 0;
        vis.add(node.val);
        let res = node.val;
        let best = 0;
        for (const nxt of g.get(node) || []){
            best = Math.max(best, dfs2(nxt));
        }
        vis.delete(node.val);
        return res + best;
    }
    dfs(root, null);
    let ans = -Infinity;
    for (const node of g.keys()){
        ans = Math.max(ans, dfs2(node));
        vis.clear();
    }
    return ans;
}
```

### Go

> 源码：[3879 Maximum Distinct Path Sum in a Binary Tree.go](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxSum(root *TreeNode) int {
	g := map[*TreeNode][]*TreeNode{}

	var dfs func(node, p *TreeNode)
	dfs = func(node, p *TreeNode) {
		if node == nil {
			return
		}
		g[node] = append(g[node], p, node.Left, node.Right)
		dfs(node.Left, node)
		dfs(node.Right, node)
	}

	vis := map[int]bool{}

	var dfs2 func(node *TreeNode) int
	dfs2 = func(node *TreeNode) int {
		if node == nil || vis[node.Val] {
			return 0
		}
		vis[node.Val] = true
		res := node.Val
		best := 0
		for _, nxt := range g[node] {
			if v := dfs2(nxt); v > best {
				best = v
			}
		}
		vis[node.Val] = false
		return res + best
	}

	dfs(root, nil)

	ans := math.MinInt
	for node := range g {
		ans = max(ans, dfs2(node))
		clear(vis)
	}
	return ans
}
```

### Rust

> 源码：[3879 Maximum Distinct Path Sum in a Binary Tree.rs](./3879%20Maximum%20Distinct%20Path%20Sum%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn max_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut vals = Vec::new();
        let mut adj: Vec<Vec<usize>> = Vec::new();

        fn build(
            node: &Option<Rc<RefCell<TreeNode>>>,
            parent: Option<usize>,
            vals: &mut Vec<i32>,
            adj: &mut Vec<Vec<usize>>,
        ) {
            let Some(rc) = node else { return };
            let id = vals.len();
            let borrow = rc.borrow();
            vals.push(borrow.val);
            adj.push(Vec::new());
            if let Some(p) = parent {
                adj[id].push(p);
                adj[p].push(id);
            }
            build(&borrow.left, Some(id), vals, adj);
            build(&borrow.right, Some(id), vals, adj);
        }

        build(&root, None, &mut vals, &mut adj);
        if vals.is_empty() {
            return 0;
        }

        fn dfs(
            u: usize,
            vals: &[i32],
            adj: &[Vec<usize>],
            vis: &mut HashSet<i32>,
        ) -> i32 {
            let v = vals[u];
            if !vis.insert(v) {
                return 0;
            }
            let mut best = 0;
            for &nxt in &adj[u] {
                best = best.max(dfs(nxt, vals, adj, vis));
            }
            vis.remove(&v);
            v + best
        }

        let mut vis = HashSet::new();
        let mut ans = i32::MIN;
        for i in 0..vals.len() {
            ans = ans.max(dfs(i, &vals, &adj, &mut vis));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3879](https://leetcode.cn/problems/maximum-distinct-path-sum-in-a-binary-tree/description/) · [LeetCode #3879](https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/)。
