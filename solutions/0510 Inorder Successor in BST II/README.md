# [510. 二叉搜索树中的中序后继 II (Inorder Successor in BST II) 🔒](https://leetcode.cn/problems/inorder-successor-in-bst-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/inorder-successor-in-bst-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/inorder-successor-in-bst-ii/description/) | 源码：[JavaScript](./510%20Inorder%20Successor%20in%20BST%20II.js) · [Go](./510%20Inorder%20Successor%20in%20BST%20II.go) · [Rust](./510%20Inorder%20Successor%20in%20BST%20II.rs)

## 题目描述

<p>给定一棵二叉搜索树和其中的一个节点 <code>node</code> ，找到该节点在树中的中序后继。如果节点没有中序后继，请返回 <code>null</code> 。</p>

<p>一个节点 <code>node</code> 的中序后继是键值比 <code>node.val</code> 大所有的节点中键值最小的那个。</p>

<p>你可以直接访问结点，但无法直接访问树。每个节点都会有其父节点的引用。节点&nbsp;<code>Node</code> 定义如下：</p>

<pre>
class Node {
    public int val;
    public Node left;
    public Node right;
    public Node parent;
}</pre>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/285_example_1.png" style="height: 117px; width: 122px;" /></p>

<pre>
<strong>输入：</strong>tree = [2,1,3], node = 1
<strong>输出：</strong>2
<strong>解析：</strong>1 的中序后继结点是 2 。注意节点和返回值都是 Node 类型的。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/285_example_2.png" style="height: 229px; width: 246px;" /></p>

<pre>
<strong>输入：</strong>tree = [5,3,6,2,4,null,null,1], node = 6
<strong>输出：</strong>null
<strong>解析：</strong>该结点没有中序后继，因此返回<code> null 。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内。</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li>树中各结点的值均保证唯一。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能否在不访问任何结点的值的情况下解决问题?</p>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 普通 BST 中序后继可中序遍历或从根下行，但本题只有父指针、没有整棵树入口，不能从根重走。
>
> 后继只有两类：存在右子树时，是右子树最左节点；否则沿父指针上爬，直到当前节点是其父的左孩子，父节点即为后继。两种情况都沿一条链走，无需额外存储。

如果 $\textit{node}$ 有右子树，那么 $\textit{node}$ 的中序后继节点是右子树中最左边的节点。

如果 $\textit{node}$ 没有右子树，那么如果 $\textit{node}$ 是其父节点的右子树，我们就一直向上搜索，直到节点的父节点为空，或者节点是其父节点的左子树，此时父节点就是中序后继节点。

时间复杂度 $O(h)$，空间复杂度 $O(1)$。其中 $h$ 是二叉树的高度。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> The usual inorder successor walks from the root. Here we only have a parent pointer, not the tree root.
>
> There are two cases: if a right child exists, the successor is the leftmost node of that subtree; otherwise climb parents until the node is a left child, and that parent is the successor. Both walks follow a single chain.

If the `node` has a right subtree, then the in-order successor of `node` is the leftmost node in the right subtree.

If the `node` does not have a right subtree, then if `node` is the right child of its parent, we continue to search upwards until the parent of the node is null, or the node is the left child of its parent. In this case, the parent node is the in-order successor.

The time complexity is $O(h)$, and the space complexity is $O(1)$, where $h$ is the height of the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 节点 node"]) --> A{"node.right 是否存在?"}
    A -->|"是"| B["进入 node.right 并沿 left 指针一直走到最左"]
    B --> Z(["返回该最左节点"])
    A -->|"否"| C{"node.parent 存在且 node 为右孩子?"}
    C -->|"是"| D["沿 parent 指针向上移动 node = node.parent"]
    D --> C
    C -->|"否"| E(["返回 node.parent 作为中序后继"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[510 Inorder Successor in BST II.js](./510%20Inorder%20Successor%20in%20BST%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/inorder-successor-in-bst-ii/description/
 */

/**
 * // Definition for a Node.
 * function Node(val) {
 *    this.val = val;
 *    this.left = null;
 *    this.right = null;
 *    this.parent = null;
 * };
 */

/**
 * @param {Node} node
 * @return {Node}
 */
var inorderSuccessor = function (node) {
    if (node.right) {
        node = node.right;
        while (node.left) {
            node = node.left;
        }
        return node;
    }
    while (node.parent && node === node.parent.right) {
        node = node.parent;
    }
    return node.parent;
};
```

### Go

> 源码：[510 Inorder Successor in BST II.go](./510%20Inorder%20Successor%20in%20BST%20II.go)

```go
// @desc see:https://leetcode.com/problems/inorder-successor-in-bst-ii/description/

/**
 * Definition for Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Parent *Node
 * }
 */

func inorderSuccessor(node *Node) *Node {
	if node.Right != nil {
		node = node.Right
		for node.Left != nil {
			node = node.Left
		}
		return node
	}
	for node.Parent != nil && node == node.Parent.Right {
		node = node.Parent
	}
	return node.Parent
}
```

### Rust

> 源码：[510 Inorder Successor in BST II.rs](./510%20Inorder%20Successor%20in%20BST%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/inorder-successor-in-bst-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub parent: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            left: None,
            right: None,
            parent: None,
        }
    }
}

impl Solution {
    pub fn inorder_successor(
        node: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let mut cur = node?;
        let right = cur.borrow().right.clone();
        if let Some(mut r) = right {
            loop {
                let left = r.borrow().left.clone();
                match left {
                    Some(l) => r = l,
                    None => return Some(r),
                }
            }
        }
        loop {
            let parent = cur.borrow().parent.clone()?;
            let is_right = parent
                .borrow()
                .right
                .as_ref()
                .is_some_and(|r| Rc::ptr_eq(r, &cur));
            if !is_right {
                return Some(parent);
            }
            cur = parent;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #510](https://leetcode.cn/problems/inorder-successor-in-bst-ii/description/) · [LeetCode #510](https://leetcode.com/problems/inorder-successor-in-bst-ii/description/)。
