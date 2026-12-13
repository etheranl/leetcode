# [226. 翻转二叉树 (Invert Binary Tree)](https://leetcode.cn/problems/invert-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/invert-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/invert-binary-tree/description/) | 源码：[JavaScript](./226%20Invert%20Binary%20Tree.js) · [Go](./226%20Invert%20Binary%20Tree.go) · [Rust](./226%20Invert%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，翻转这棵二叉树，并返回其根节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/invert1-tree.jpg" style="height: 165px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [4,2,7,1,3,6,9]
<strong>输出：</strong>[4,7,2,9,6,3,1]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/invert2-tree.jpg" style="width: 500px; height: 120px;" /></p>

<pre>
<strong>输入：</strong>root = [2,1,3]
<strong>输出：</strong>[2,3,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目范围在 <code>[0, 100]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 翻转整棵树即交换每个结点的左右孩子，并对其子树做同样操作。树规模允许一次递归遍历。
>
> 先递归翻转左右子树，再交换两棵子树的根指针。

我们首先判断 $\textit{root}$ 是否为空，若为空则直接返回 $\textit{null}$。然后递归地对树的左右子树进行翻转，将翻转后的右子树作为新的左子树，将翻转后的左子树作为新的右子树，返回 $\textit{root}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Inverting a tree means swapping every node’s children and doing the same in both subtrees. One recursive walk is enough.
>
> Invert the two subtrees first, then swap the child pointers.

First, we check if $\textit{root}$ is null. If it is, we return $\textit{null}$. Then, we recursively invert the left and right subtrees, set the inverted right subtree as the new left subtree, and set the inverted left subtree as the new right subtree. Finally, we return $\textit{root}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根 root"]) --> A{"root 为空?"}
    A -->|"是"| C(["返回 null"])
    A -->|"否"| B["递归翻转左子树得 newRight"]
    B --> D["递归翻转右子树得 newLeft"]
    D --> E["令 root.left = newLeft, root.right = newRight"]
    E --> Z(["返回 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[226 Invert Binary Tree.js](./226%20Invert%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/invert-binary-tree/description/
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
var invertTree = function (root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
};
```

### Go

> 源码：[226 Invert Binary Tree.go](./226%20Invert%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/invert-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return root
	}
	l, r := invertTree(root.Left), invertTree(root.Right)
	root.Left, root.Right = r, l
	return root
}
```

### Rust

> 源码：[226 Invert Binary Tree.rs](./226%20Invert%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/invert-binary-tree/description/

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
    pub fn invert_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        if let Some(node) = root.clone() {
            let mut node = node.borrow_mut();
            let left = node.left.take();
            let right = node.right.take();
            node.left = Self::invert_tree(right);
            node.right = Self::invert_tree(left);
        }
        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #226](https://leetcode.cn/problems/invert-binary-tree/description/) · [LeetCode #226](https://leetcode.com/problems/invert-binary-tree/description/)。
