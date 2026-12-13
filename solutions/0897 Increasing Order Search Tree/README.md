# [897. 递增顺序搜索树 (Increasing Order Search Tree)](https://leetcode.cn/problems/increasing-order-search-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/increasing-order-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/increasing-order-search-tree/description/) | 源码：[JavaScript](./897%20Increasing%20Order%20Search%20Tree.js) · [Go](./897%20Increasing%20Order%20Search%20Tree.go) · [Rust](./897%20Increasing%20Order%20Search%20Tree.rs)

## 题目描述

<p>给你一棵二叉搜索树的<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;，请你 <strong>按中序遍历</strong> 将其重新排列为一棵递增顺序搜索树，使树中最左边的节点成为树的根节点，并且每个节点没有左子节点，只有一个右子节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1.jpg" style="height: 350px; width: 600px;" />
<pre>
<strong>输入：</strong>root = [5,3,6,2,4,null,8,1,null,null,null,7,9]
<strong>输出：</strong>[1,null,2,null,3,null,4,null,5,null,6,null,7,null,8,null,9]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2.jpg" style="height: 114px; width: 300px;" />
<pre>
<strong>输入：</strong>root = [5,1,7]
<strong>输出：</strong>[1,null,5,null,7]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数的取值范围是 <code>[1, 100]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS 中序遍历

> **思考**
>
> 把二叉搜索树展成只有右孩子的递增链。中序恰好是递增序，结点至多 $100$ 个，中序时改指针即可，不必先收集再重建。
>
> 哑结点接在链头，访问到一个结点就接到 $\textit{prev}$ 右侧并清空左孩子，再继续中序。最后返回哑结点的右孩子。

我们定义一个虚拟节点 $\textit{dummy}$，初始时 $\textit{dummy}$ 的右子节点指向根节点 $\textit{root}$，定义一个指针 $\textit{prev}$ 指向 $\textit{dummy}$。

我们对二叉搜索树进行中序遍历，遍历过程中，每遍历到一个节点，就将 $\textit{prev}$ 的右子节点指向它，然后将当前节点的左子节点置为空，再将当前节点赋值给 $\textit{prev}$，以便于下一次遍历。

遍历结束后，原二叉搜索树被修改成只有右子节点的单链表，我们再将虚拟节点 $\textit{dummy}$ 的右子节点返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1: DFS In-order Traversal

> **Thinking**
>
> Flatten a BST into a right-only increasing list. Inorder is already sorted, and there are at most $100$ nodes, so we can rewire pointers during the walk.
>
> A dummy heads the list. Visiting a node appends it to $\textit{prev}$, clears its left child, then continues inorder. The answer is the dummy’s right child.

We define a virtual node $\textit{dummy}$, initially the right child of $\textit{dummy}$ points to the root node $\textit{root}$, and a pointer $\textit{prev}$ points to $\textit{dummy}$.

We perform an in-order traversal on the binary search tree. During the traversal, each time we visit a node, we point the right child of $\textit{prev}$ to it, then set the left child of the current node to null, and assign the current node to $\textit{prev}$ for the next traversal.

After the traversal ends, the original binary search tree is modified into a singly linked list with only right child nodes. We then return the right child of the virtual node $\textit{dummy}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root，建哑节点 dummy 及 prev"]) --> A["中序 DFS 遍历当前节点 node"]
    A --> B{"node 为空?"}
    B -->|"是"| C["直接返回"]
    B -->|"否"| D["先递归遍历左子树 node.left"]
    D --> E["串接 prev.right = node，置 node.left = null，prev = node"]
    E --> F["再递归遍历右子树 node.right"]
    F --> Z(["中序完成，返回 dummy.right"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[897 Increasing Order Search Tree.js](./897%20Increasing%20Order%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/increasing-order-search-tree/description/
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
 * @return {TreeNode}
 */
function increasingBST(root) {
    const dummy = new TreeNode(right = root);
    let prev = dummy;
    const dfs = (root)=>{
        if (!root) {
            return;
        }
        dfs(root.left);
        prev.right = root;
        root.left = null;
        prev = root;
        dfs(root.right);
    };
    dfs(root);
    return dummy.right;
}
```

### Go

> 源码：[897 Increasing Order Search Tree.go](./897%20Increasing%20Order%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/increasing-order-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func increasingBST(root *TreeNode) *TreeNode {
	dummy := &TreeNode{Val: 0, Right: root}
	prev := dummy
	var dfs func(root *TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		prev.Right = root
		root.Left = nil
		prev = root
		dfs(root.Right)
	}
	dfs(root)
	return dummy.Right
}
```

### Rust

> 源码：[897 Increasing Order Search Tree.rs](./897%20Increasing%20Order%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/increasing-order-search-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(
        mut node: Option<Rc<RefCell<TreeNode>>>,
        mut tail: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        while let Some(node_rc) = node.as_deref() {
            let mut node_ref = node_rc.borrow_mut();
            let left = node_ref.left.take();
            let right = node_ref.right.take();
            let new_right = Self::helper(right, tail);

            node_ref.right = new_right;

            drop(node_ref);

            tail = node;
            node = left;
        }

        tail
    }

    pub fn increasing_bst(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        Self::helper(root, None)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #897](https://leetcode.cn/problems/increasing-order-search-tree/description/) · [LeetCode #897](https://leetcode.com/problems/increasing-order-search-tree/description/)。
