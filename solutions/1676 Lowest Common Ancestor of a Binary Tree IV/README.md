# [1676. 二叉树的最近公共祖先 IV (Lowest Common Ancestor of a Binary Tree IV) 🔒](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`哈希表`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/) | 源码：[JavaScript](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.js) · [Go](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.go) · [Rust](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.rs)

## 题目描述

<p>给定一棵二叉树的根节点 <code>root</code> 和 <code>TreeNode</code> 类对象的数组（列表） <code>nodes</code>，返回<em> </em><code>nodes</code> 中所有节点的最近公共祖先（LCA）。数组（列表）中所有节点都存在于该二叉树中，且二叉树中所有节点的值都是互不相同的。</p>

<p>我们扩展<a href="https://en.wikipedia.org/wiki/Lowest_common_ancestor" target="_blank">二叉树的最近公共祖先节点在维基百科上的定义</a>：“对于任意合理的 <code>i</code> 值， <code>n</code> 个节点 <code>p<sub>1</sub></code> 、 <code>p<sub>2</sub></code>、...、 <code>p<sub>n</sub></code> 在二叉树 <code>T</code> 中的最近公共祖先节点是<strong>后代</strong>中包含所有节点 <code>p<sub>i</sub></code> 的最深节点（我们允许一个节点是其自身的后代）”。一个节点 <code>x</code> 的后代节点是节点 <code>x</code> 到某一叶节点间的路径中的节点 <code>y</code>。</p>

<p> </p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/binarytree.png">
<pre><strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], nodes = [4,7]
<strong>输出:</strong> 2
<strong>解释:</strong> 节点 4 和 7 的最近公共祖先是 2。
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/binarytree.png">
<pre><strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], nodes = [1]
<strong>输出:</strong> 1
<strong>解释:</strong> 单个节点的最近公共祖先是该节点本身。

</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/binarytree.png">
<pre><strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], nodes = [7,6,2,4]
<strong>输出:</strong> 5
<strong>解释:</strong> 节点 7、6、2 和 4 的最近公共祖先节点是 5。
</pre>

<p><strong>示例 4:</strong></p>
<img alt="" src="./images/binarytree.png">
<pre><strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], nodes = [0,1,2,3,4,5,6,7,8]
<strong>输出:</strong> 3
<strong>解释:</strong> 树中所有节点的最近公共祖先是根节点。
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是 <code>[1, 10<sup>4</sup>]</code> 。</li>
	<li><code>-10<sup>9</sup> &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li>所有的 <code>Node.val</code> 都是<strong>互不相同</strong>的。</li>
	<li>所有的 <code>nodes[i]</code> 都存在于该树中。</li>
	<li>所有的 <code>nodes[i]</code> 都是互不相同的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 求一组结点的 LCA，结点保证都在树中。把目标放进集合后，标准树 LCA 递归仍然成立：子树返回命中的目标或已算出的祖先。
>
> 当前结点本身是目标则直接返回；左右都非空则当前为祖先，否则传递非空一侧。

我们用一个哈希表 $s$ 记录数组 $\textit{nodes}$ 中所有节点的值，然后使用深度优先搜索，当遍历到的节点为空或者节点的值在哈希表 $s$ 中时，返回当前节点。否则，递归遍历左右子树，如果左右子树的返回值都不为空，说明当前节点就是最近公共祖先，否则返回不为空的那个子树的返回值。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是二叉树的节点数和数组 $\textit{nodes}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> We need the LCA of a whole set of nodes, all present in the tree. After putting targets in a set, the usual tree-LCA recursion still works: a subtree returns a hit or an already computed ancestor.
>
> Return immediately if the current node is a target; if both sides are nonempty the current node is the ancestor, otherwise pass the nonempty side up.

We use a hash table $s$ to record the values of all nodes in the array $\textit{nodes}$, and then use depth-first search. When the node being traversed is null or its value is in the hash table $s$, we return the current node. Otherwise, we recursively traverse the left and right subtrees. If the return values of both the left and right subtrees are not null, it means the current node is the lowest common ancestor. Otherwise, we return the non-null subtree's return value.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes in the binary tree and the length of the array $\textit{nodes}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树根 root 与目标集 nodes"]) --> A["将 nodes 中全部结点值存入集合 s"]
    A --> B["递归遍历二叉树结点 cur"]
    B --> C{"cur 为空或其值存在于集合 s?"}
    C -->|"是"| D["直接向上返回 cur"]
    C -->|"否"| E["分别递归左右子树得 l 与 r"]
    E --> F{"l 与 r 是否均非空?"}
    F -->|"是"| G["cur 即最小公共祖先向上返回"]
    F -->|"否"| H["传递非空一侧返回值"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1676 Lowest Common Ancestor of a Binary Tree IV.js](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode[]} nodes
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, nodes) {
    const s = new Set();
    for (const node of nodes) {
        s.add(node.val);
    }
    function dfs(root) {
        if (!root || s.has(root.val)) {
            return root;
        }
        const [left, right] = [dfs(root.left), dfs(root.right)];
        if (left && right) {
            return root;
        }
        return left || right;
    }
    return dfs(root);
};
```

### Go

> 源码：[1676 Lowest Common Ancestor of a Binary Tree IV.go](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func lowestCommonAncestor(root *TreeNode, nodes []*TreeNode) *TreeNode {
	s := make(map[int]bool, len(nodes))
	for _, node := range nodes {
		s[node.Val] = true
	}
	var dfs func(*TreeNode) *TreeNode
	dfs = func(node *TreeNode) *TreeNode {
		if node == nil || s[node.Val] {
			return node
		}
		left, right := dfs(node.Left), dfs(node.Right)
		if left != nil && right != nil {
			return node
		}
		if left != nil {
			return left
		}
		return right
	}
	return dfs(root)
}
```

### Rust

> 源码：[1676 Lowest Common Ancestor of a Binary Tree IV.rs](./1676%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        nodes: Vec<Option<Rc<RefCell<TreeNode>>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: Option<Rc<RefCell<TreeNode>>>,
            targets: &HashSet<i32>,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            let rc = node?;
            if targets.contains(&rc.borrow().val) {
                return Some(rc);
            }
            let (left, right) = {
                let b = rc.borrow();
                (b.left.clone(), b.right.clone())
            };
            let l = dfs(left, targets);
            let r = dfs(right, targets);
            match (l, r) {
                (Some(_), Some(_)) => Some(rc),
                (l, r) => l.or(r),
            }
        }

        let targets: HashSet<i32> = nodes
            .into_iter()
            .flatten()
            .map(|n| n.borrow().val)
            .collect();
        dfs(root, &targets)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1676](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/) · [LeetCode #1676](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/)。
