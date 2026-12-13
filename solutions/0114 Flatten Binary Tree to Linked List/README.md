# [114. 二叉树展开为链表 (Flatten Binary Tree to Linked List)](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`链表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/) | 源码：[JavaScript](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.js) · [Go](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.go) · [Rust](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.rs)

## 题目描述

<p>给你二叉树的根结点 <code>root</code> ，请你将它展开为一个单链表：</p>

<ul>
	<li>展开后的单链表应该同样使用 <code>TreeNode</code> ，其中 <code>right</code> 子指针指向链表中下一个结点，而左子指针始终为 <code>null</code> 。</li>
	<li>展开后的单链表应该与二叉树 <a href="https://baike.baidu.com/item/%E5%85%88%E5%BA%8F%E9%81%8D%E5%8E%86/6442839?fr=aladdin" target="_blank"><strong>先序遍历</strong></a> 顺序相同。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/flaten.jpg" style="width: 500px; height: 226px;" />
<pre>
<strong>输入：</strong>root = [1,2,5,3,4,null,6]
<strong>输出：</strong>[1,null,2,null,3,null,4,null,5,null,6]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [0]
<strong>输出：</strong>[0]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中结点数在范围 <code>[0, 2000]</code> 内</li>
	<li><code>-100 <= Node.val <= 100</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你可以使用原地算法（<code>O(1)</code> 额外空间）展开这棵树吗？</p>

## 解题思路（中文）

### 方法一：寻找前驱节点

> **思考**
>
> 先序展开可以用递归或栈先建出新链，但进阶要求 $O(1)$ 额外空间且原地修改。 $n \le 2000$。
>
> 先序中，左子树走完后的下一个节点就是原右子树的根。左子树最右节点恰是这段的前驱：把它的右指针接到原右子树，再把左子树整体接到当前右指针上并清空左指针。沿右链继续，无需递归栈。

先序遍历的访问顺序是“根、左子树、右子树”，左子树最后一个节点访问完后，接着会访问根节点的右子树节点。

因此，对于当前节点，如果其左子节点不为空，我们找到左子树的最右节点，作为前驱节点，然后将当前节点的右子节点赋给前驱节点的右子节点。然后将当前节点的左子节点赋给当前节点的右子节点，并将当前节点的左子节点置为空。然后将当前节点的右子节点作为下一个节点，继续处理，直至所有节点处理完毕。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是树中节点的个数。

## Solution Explanation (English)

### Solution 1: Find Predecessor Node

> **Thinking**
>
> A preorder flatten can build a new list with recursion or a stack, but the follow-up asks for $O(1)$ extra space in place. $n \le 2000$.
>
> After the left subtree in preorder comes the original right subtree. The rightmost node of the left subtree is that predecessor: splice the old right onto it, move the left subtree to `right`, and clear `left`. Walk the right spine; no recursion stack is needed.

The visit order of preorder traversal is "root, left subtree, right subtree". After the last node of the left subtree is visited, the right subtree node of the root node will be visited next.

Therefore, for the current node, if its left child node is not null, we find the rightmost node of the left subtree as the predecessor node, and then assign the right child node of the current node to the right child node of the predecessor node. Then assign the left child node of the current node to the right child node of the current node, and set the left child node of the current node to null. Then take the right child node of the current node as the next node and continue processing until all nodes are processed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["设当前指针 cur = root"]
    A --> B{"cur 非空?"}
    B -->|"否"| Z(["原地展开为右斜单链完成"])
    B -->|"是"| C{"cur.left 非空?"}
    C -->|"否"| F["cur 移向 cur.right"]
    C -->|"是"| D["寻找 cur.left 最右前驱节点 pre"]
    D --> E["pre.right 接 cur.right 且左子树移作右子树"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[114 Flatten Binary Tree to Linked List.js](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/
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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var flatten = function (root) {
  let cur = root;
  while (cur) {
    if (cur.left) {
      let tail = cur.left;
      while (tail.right) tail = tail.right;
      tail.right = cur.right;
      cur.right = cur.left;
      cur.left = null;
    }
    cur = cur.right;
  }
};
```

### Go

> 源码：[114 Flatten Binary Tree to Linked List.go](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func flatten(root *TreeNode) {
	for root != nil {
		if root.Left != nil {
			pre := root.Left
			for pre.Right != nil {
				pre = pre.Right
			}
			pre.Right = root.Right
			root.Right = root.Left
			root.Left = nil
		}
		root = root.Right
	}
}
```

### Rust

> 源码：[114 Flatten Binary Tree to Linked List.rs](./114%20Flatten%20Binary%20Tree%20to%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/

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
    #[allow(dead_code)]
    pub fn flatten(root: &mut Option<Rc<RefCell<TreeNode>>>) {
        if root.is_none() {
            return;
        }
        let mut v: Vec<Option<Rc<RefCell<TreeNode>>>> = Vec::new();
        // Initialize the vector
        Self::pre_order_traverse(&mut v, root);
        // Traverse the vector
        let n = v.len();
        for i in 0..n - 1 {
            v[i].as_ref().unwrap().borrow_mut().left = None;
            v[i].as_ref().unwrap().borrow_mut().right = v[i + 1].clone();
        }
    }

    #[allow(dead_code)]
    fn pre_order_traverse(
        v: &mut Vec<Option<Rc<RefCell<TreeNode>>>>,
        root: &Option<Rc<RefCell<TreeNode>>>,
    ) {
        if root.is_none() {
            return;
        }
        v.push(root.clone());
        let left = root.as_ref().unwrap().borrow().left.clone();
        let right = root.as_ref().unwrap().borrow().right.clone();
        Self::pre_order_traverse(v, &left);
        Self::pre_order_traverse(v, &right);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #114](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/description/) · [LeetCode #114](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/)。
