# [1038. 从二叉搜索树到更大和树 (Binary Search Tree to Greater Sum Tree)](https://leetcode.cn/problems/binary-search-tree-to-greater-sum-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-search-tree-to-greater-sum-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/description/) | 源码：[JavaScript](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.js) · [Go](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.go) · [Rust](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.rs)

## 题目描述

<p>给定一个二叉搜索树&nbsp;<code>root</code>&nbsp;(BST)，请将它的每个节点的值替换成树中大于或者等于该节点值的所有节点值之和。</p>

<p>提醒一下， <em>二叉搜索树</em> 满足下列约束条件：</p>

<ul>
	<li>节点的左子树仅包含键<strong> 小于 </strong>节点键的节点。</li>
	<li>节点的右子树仅包含键<strong> 大于</strong> 节点键的节点。</li>
	<li>左右子树也必须是二叉搜索树。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/tree.png" style="height:273px; width:400px" /></strong></p>

<pre>
<strong>输入：</strong>[4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]
<strong>输出：</strong>[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [0,null,1]
<strong>输出：</strong>[1,null,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在&nbsp;<code>[1, 100]</code>&nbsp;范围内。</li>
	<li><code>0 &lt;= Node.val &lt;= 100</code></li>
	<li>树中的所有值均 <strong>不重复</strong>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>该题目与 538:&nbsp;<a href="https://leetcode.cn/problems/convert-bst-to-greater-tree/">https://leetcode.cn/problems/convert-bst-to-greater-tree/&nbsp; </a>相同</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 每个节点应换成不小于它的所有键之和。BST 的反序中序（右、根、左）恰按键从大到小访问，沿途累加即可就地改写。 $n\le 100$，递归深度可接受。
>
> 先递归右子树，把当前值加入总和 $s$ 并写回，再递归左子树。
>
> 一遍遍历完成转换。

按照“右根左”的顺序，递归遍历二叉搜索树，累加遍历到的所有节点值到 $s$ 中，然后每次赋值给对应的 `node` 节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Each node must become the sum of keys no smaller than itself. Reverse inorder (right, root, left) visits a BST from large to small, so a running total can overwrite values in place. $n\le 100$ makes recursion acceptable.
>
> Recurse on the right subtree, add the current value into $s$ and write it back, then recurse on the left.
>
> One traversal converts the tree.

Traverse the binary search tree in the order of "right-root-left". Accumulate all the node values encountered into $s$, and assign the accumulated value to the corresponding `node`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root"]) --> A["初始化累加器 s = 0"]
    A --> B["定义逆中序遍历 dfs(node)"]
    B --> C["先递归右子树 dfs(node.right)"]
    C --> D["累加 s += node.val 并覆写 node.val = s"]
    D --> E["再递归左子树 dfs(node.left)"]
    E --> Z(["遍历结束返回 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1038 Binary Search Tree to Greater Sum Tree.js](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/description/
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
var bstToGst = function (root) {
    let s = 0;
    function dfs(root) {
        if (!root) {
            return;
        }
        dfs(root.right);
        s += root.val;
        root.val = s;
        dfs(root.left);
    }
    dfs(root);
    return root;
};
```

### Go

> 源码：[1038 Binary Search Tree to Greater Sum Tree.go](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func bstToGst(root *TreeNode) *TreeNode {
	s := 0
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Right)
		s += root.Val
		root.Val = s
		dfs(root.Left)
	}
	dfs(root)
	return root
}
```

### Rust

> 源码：[1038 Binary Search Tree to Greater Sum Tree.rs](./1038%20Binary%20Search%20Tree%20to%20Greater%20Sum%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/description/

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
    pub fn bst_to_gst(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let mut s = 0;
        Self::dfs(&root, &mut s);
        root
    }

    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, s: &mut i32) {
        if let Some(node) = root {
            let mut node = node.borrow_mut();
            Self::dfs(&node.right, s);
            *s += node.val;
            node.val = *s;
            Self::dfs(&node.left, s);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1038](https://leetcode.cn/problems/binary-search-tree-to-greater-sum-tree/description/) · [LeetCode #1038](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/description/)。
