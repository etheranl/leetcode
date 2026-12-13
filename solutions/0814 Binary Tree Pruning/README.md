# [814. 二叉树剪枝 (Binary Tree Pruning)](https://leetcode.cn/problems/binary-tree-pruning/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-pruning/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-pruning/description/) | 源码：[JavaScript](./814%20Binary%20Tree%20Pruning.js) · [Go](./814%20Binary%20Tree%20Pruning.go) · [Rust](./814%20Binary%20Tree%20Pruning.rs)

## 题目描述

<p>给你二叉树的根结点&nbsp;<code>root</code>&nbsp;，此外树的每个结点的值要么是 <code>0</code> ，要么是 <code>1</code> 。</p>

<p>返回移除了所有不包含 <code>1</code> 的子树的原二叉树。</p>

<p>节点 <code>node</code> 的子树为 <code>node</code> 本身加上所有 <code>node</code> 的后代。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1028_2.png" style="width: 500px; height: 140px;" />
<pre>
<strong>输入：</strong>root = [1,null,0,0,1]
<strong>输出：</strong>[1,null,0,null,1]
<strong>解释：</strong>
只有红色节点满足条件“所有不包含 1 的子树”。 右图为返回的答案。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1028_1.png" style="width: 500px; height: 115px;" />
<pre>
<strong>输入：</strong>root = [1,0,1,0,0,0,1]
<strong>输出：</strong>[1,null,1,null,1]
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/1028.png" style="width: 500px; height: 134px;" />
<pre>
<strong>输入：</strong>root = [1,1,0,1,1,0,1,0]
<strong>输出：</strong>[1,1,0,1,1,null,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 200]</code> 内</li>
	<li><code>Node.val</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 需要删去所有不含 $1$ 的子树。自顶向下无法在见到子树之前判断，应先递归处理左右孩子，再根据子树是否已被清空决定当前结点是否保留。
>
> 后序返回后，若结点值为 $0$ 且左右皆空，则整棵子树可删。结点至多 $200$ 个，一次 DFS 即可。

我们首先判断当前节点是否为空，如果为空则直接返回空节点。

否则，我们递归地对左右子树进行剪枝，并将剪枝后的左右子树重新赋值给当前节点的左右子节点。然后判断当前节点的值是否为 0 且左右子节点都为空，如果是则返回空节点，否则返回当前节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Every subtree that contains no $1$ must be removed. A preorder walk cannot decide before seeing the children, so we prune left and right first, then drop the node if it became empty.
>
> After the recursive calls, a $0$ with both children gone is deleted. The tree has at most $200$ nodes, so one DFS suffices.

First, we check if the current node is null. If it is, we directly return the null node.

Otherwise, we recursively prune the left and right subtrees and reassign the pruned subtrees to the current node's left and right children. Then, we check if the current node's value is 0 and both its left and right children are null. If so, we return the null node; otherwise, we return the current node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根 root"]) --> A{"root 是否为空?"}
    A -->|"是"| Z1(["返回 null"])
    A -->|"否"| B["后序递归剪枝左、右子树并重新挂载"]
    B --> C{"root.val == 0 且左右子树均为空?"}
    C -->|"是"| Z1
    C -->|"否"| Z2(["保留节点，返回 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[814 Binary Tree Pruning.js](./814%20Binary%20Tree%20Pruning.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-pruning/description/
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
var pruneTree = function (root) {
    if (!root) {
        return root;
    }
    root.left = pruneTree(root.left);
    root.right = pruneTree(root.right);
    if (root.val === 0 && root.left === root.right) {
        return null;
    }
    return root;
};
```

### Go

> 源码：[814 Binary Tree Pruning.go](./814%20Binary%20Tree%20Pruning.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-pruning/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func pruneTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	root.Left = pruneTree(root.Left)
	root.Right = pruneTree(root.Right)
	if root.Val == 0 && root.Left == nil && root.Right == nil {
		return nil
	}
	return root
}
```

### Rust

> 源码：[814 Binary Tree Pruning.rs](./814%20Binary%20Tree%20Pruning.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-pruning/description/

// Definition for a binary tree node.
// #[derive(Debug, PartialEq, Eq)]
// pub struct TreeNode {
//   pub val: i32,
//   pub left: Option<Rc<RefCell<TreeNode>>>,
//   pub right: Option<Rc<RefCell<TreeNode>>>,
// }
//
// impl TreeNode {
//   #[inline]
//   pub fn new(val: i32) -> Self {
//     TreeNode {
//       val,
//       left: None,
//       right: None
//     }
//   }
// }
use std::cell::RefCell;
use std::rc::Rc;
impl Solution {
    pub fn prune_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        if root.is_none() {
            return None;
        }

        let root = root.unwrap();
        let left = Self::prune_tree(root.borrow_mut().left.take());
        let right = Self::prune_tree(root.borrow_mut().right.take());
        if root.borrow().val == 0 && left.is_none() && right.is_none() {
            return None;
        }

        root.borrow_mut().left = left;
        root.borrow_mut().right = right;
        Some(root)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #814](https://leetcode.cn/problems/binary-tree-pruning/description/) · [LeetCode #814](https://leetcode.com/problems/binary-tree-pruning/description/)。
