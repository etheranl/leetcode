# [450. 删除二叉搜索树中的节点 (Delete Node in a BST)](https://leetcode.cn/problems/delete-node-in-a-bst/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-node-in-a-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-node-in-a-bst/description/) | 源码：[JavaScript](./450%20Delete%20Node%20in%20a%20BST.js) · [Go](./450%20Delete%20Node%20in%20a%20BST.go) · [Rust](./450%20Delete%20Node%20in%20a%20BST.rs)

## 题目描述

<p>给定一个二叉搜索树的根节点 <strong>root </strong>和一个值 <strong>key</strong>，删除二叉搜索树中的&nbsp;<strong>key&nbsp;</strong>对应的节点，并保证二叉搜索树的性质不变。返回二叉搜索树（有可能被更新）的根节点的引用。</p>

<p>一般来说，删除节点可分为两个步骤：</p>

<ol>
	<li>首先找到需要删除的节点；</li>
	<li>如果找到了，删除它。</li>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/del_node_1.jpg" style="width: 800px;" /></p>

<pre>
<strong>输入：</strong>root = [5,3,6,2,4,null,7], key = 3
<strong>输出：</strong>[5,4,6,2,null,null,7]
<strong>解释：</strong>给定需要删除的节点值是 3，所以我们首先找到 3 这个节点，然后删除它。
一个正确的答案是 [5,4,6,2,null,null,7], 如下图所示。
另一个正确答案是 [5,2,6,null,4,null,7]。

<img src="./images/del_node_supp.jpg" style="width: 350px;" />
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [5,3,6,2,4,null,7], key = 0
<strong>输出:</strong> [5,3,6,2,4,null,7]
<strong>解释:</strong> 二叉树不包含值为 0 的节点
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> root = [], key = 0
<strong>输出:</strong> []</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点数的范围&nbsp;<code>[0, 10<sup>4</sup>]</code>.</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li>节点值唯一</li>
	<li><code>root</code>&nbsp;是合法的二叉搜索树</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= key &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong> 要求算法时间复杂度为&nbsp;O(h)，h 为树的高度。</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> BST 删除要保持中序有序。找到目标后，若只有一侧孩子则提升该孩子；两侧都在时，需选一个后继或前驱顶替。
>
> 按大小关系递归进入左或右。命中后：无左返右、无右返左；否则把整棵左子树挂到右子树最左结点的左侧，再返回右子树。
>
> 右子树的最左结点是中序后继，其左孩子为空，挂上原左子树后中序仍然有序，且只需一次下行。

二叉搜索树有以下性质：

1. 若任意节点的左子树不空，则左子树上所有节点的值均小于它的根节点的值；
1. 若任意节点的右子树不空，则右子树上所有节点的值均大于它的根节点的值；
1. 任意节点的左、右子树也分别为二叉搜索树。

我们可以递归判断当前节点 $\textit{root}$ 与 $\textit{key}$ 的大小关系：

1. 若 $\textit{root}.\textit{val}>\textit{key}$，则递归左子树；
1. 若 $\textit{root}.\textit{val}<\textit{key}$，则递归右子树；
1. 若 $\textit{root}.\textit{val}=\textit{key}$，则进一步判断：
    1. 若 $\textit{root}$ 没有左子树，则 $\textit{root}.\textit{right}$ 顶替 $\textit{root}$ 的位置；
    1. 若 $\textit{root}$ 没有右子树，则 $\textit{root}.\textit{left}$ 顶替 $\textit{root}$ 的位置；
    1. 若 $\textit{root}$ 同时存在左右子树，则将左子树转移至右子树的最左节点的左子树上，然后 $\textit{root}.\textit{right}$ 顶替 $\textit{root}$ 的位置。

时间复杂度 $O(H)$。其中 $H$ 是树的高度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Deletion must keep the BST ordered. A node with one child is replaced by that child; a node with two children needs a successor or predecessor.
>
> Recurse left or right by comparison. On a hit: return the right child if there is no left, the left child if there is no right; otherwise hang the whole left subtree off the leftmost node of the right subtree and return the right subtree.
>
> That leftmost node is the in-order successor and has no left child, so the in-order sequence stays sorted after one descent.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST root 与目标值 key"]) --> A{"root 为空或按大小递归左右子树?"}
    A -->|"小于或大于"| B["递归更新 root.left 或 root.right 并返回"]
    A -->|"命中 root.val == key"| C{"存在左右子树?"}
    C -->|"缺左子树"| D(["返回 root.right"])
    C -->|"缺右子树"| E(["返回 root.left"])
    C -->|"双子树均存在"| F["找到右子树最左节点 succ"]
    F --> G["将 root.left 挂到 succ.left 后返回 root.right"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[450 Delete Node in a BST.js](./450%20Delete%20Node%20in%20a%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-node-in-a-bst/description/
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
 * @param {number} key
 * @return {TreeNode}
 */
var deleteNode = function (root, key) {
  if (!root) return null;
  if (key < root.val) root.left = deleteNode(root.left, key);
  else if (key > root.val) root.right = deleteNode(root.right, key);
  else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let successor = root.right;
    while (successor.left) successor = successor.left;
    root.val = successor.val;
    root.right = deleteNode(root.right, successor.val);
  }
  return root;
};
```

### Go

> 源码：[450 Delete Node in a BST.go](./450%20Delete%20Node%20in%20a%20BST.go)

```go
// @desc see:https://leetcode.com/problems/delete-node-in-a-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func deleteNode(root *TreeNode, key int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Val > key {
		root.Left = deleteNode(root.Left, key)
		return root
	}
	if root.Val < key {
		root.Right = deleteNode(root.Right, key)
		return root
	}
	if root.Left == nil {
		return root.Right
	}
	if root.Right == nil {
		return root.Left
	}
	node := root.Right
	for node.Left != nil {
		node = node.Left
	}
	node.Left = root.Left
	root = root.Right
	return root
}
```

### Rust

> 源码：[450 Delete Node in a BST.rs](./450%20Delete%20Node%20in%20a%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-node-in-a-bst/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let node = root.as_ref().unwrap().borrow();
        if node.left.is_none() {
            return node.val;
        }
        Self::dfs(&node.left)
    }

    pub fn delete_node(
        mut root: Option<Rc<RefCell<TreeNode>>>,
        key: i32,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        if root.is_some() {
            let mut node = root.as_mut().unwrap().borrow_mut();
            match node.val.cmp(&key) {
                std::cmp::Ordering::Less => {
                    node.right = Self::delete_node(node.right.take(), key);
                }
                std::cmp::Ordering::Greater => {
                    node.left = Self::delete_node(node.left.take(), key);
                }
                std::cmp::Ordering::Equal => {
                    match (node.left.is_some(), node.right.is_some()) {
                        (false, false) => {
                            return None;
                        }
                        (true, false) => {
                            return node.left.take();
                        }
                        (false, true) => {
                            return node.right.take();
                        }
                        (true, true) => {
                            if node.right.as_ref().unwrap().borrow().left.is_none() {
                                let mut r = node.right.take();
                                r.as_mut().unwrap().borrow_mut().left = node.left.take();
                                return r;
                            } else {
                                let val = Self::dfs(&node.right);
                                node.val = val;
                                node.right = Self::delete_node(node.right.take(), val);
                            }
                        }
                    };
                }
            }
        }
        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #450](https://leetcode.cn/problems/delete-node-in-a-bst/description/) · [LeetCode #450](https://leetcode.com/problems/delete-node-in-a-bst/description/)。
