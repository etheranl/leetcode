# [1666. 改变二叉树的根节点 (Change the Root of a Binary Tree) 🔒](https://leetcode.cn/problems/change-the-root-of-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/change-the-root-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/) | 源码：[JavaScript](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.js) · [Go](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.go) · [Rust](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一棵二叉树的根节点&nbsp;<code>root</code>&nbsp;和一个叶节点&nbsp;<code>leaf</code> ，更改二叉树，使得&nbsp;<code>leaf</code>&nbsp;为新的根节点。</p>

<p>你可以按照下列步骤修改<strong>从</strong> <code>leaf</code>&nbsp;<strong>到</strong> <code>root</code>&nbsp;<strong>的路径中除</strong> <code>root</code> <strong>外的每个节点</strong> <code>cur</code>&nbsp;：</p>

<ol>
	<li>如果&nbsp;<code>cur</code>&nbsp;有左子节点，则该子节点变为&nbsp;<code>cur</code>&nbsp;的右子节点。注意我们保证&nbsp;<code>cur</code>&nbsp;至多有一个子节点。</li>
	<li><code>cur</code>&nbsp;的原父节点变为&nbsp;<code>cur</code>&nbsp;的左子节点。</li>
</ol>

<p>返回修改后新树的根节点。</p>

<p><b>注意：</b>确保你的答案在操作后正确地设定了&nbsp;<code>Node.parent</code>&nbsp;（父节点）指针，否则会被判为错误答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/1727138189-YtDgTf-image.png" style="width: 500px; height: 262px;" />
<pre>
<strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], leaf = 7
<strong>输出:</strong> [7,2,null,5,4,3,6,null,null,null,1,null,null,0,8]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], leaf = 0
<strong>输出:</strong> [0,1,null,3,8,5,null,null,null,6,2,null,null,7,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点的个数在范围&nbsp;<code>[2, 100]</code>&nbsp;内。</li>
	<li><code>-10<sup>9</sup> &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li>所有的&nbsp;<code>Node.val</code>&nbsp;都是<strong>唯一</strong>的。</li>
	<li><code>leaf</code>&nbsp;存在于树中。</li>
</ul>

## 解题思路（中文）

### 方法一：自底向上模拟

> **思考**
>
> 要把叶结点提成新根，沿叶到旧根的父链翻转边：孩子变父，父变左子，原左子若存在则改挂到右。
>
> 自底向上走这条链，维护当前结点、父与祖父，切断旧边并改指针，最后把新根的 $\textit{parent}$ 置空。

从叶节点 `leaf` 开始，向上模拟翻转操作。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Promoting a leaf to the root flips edges along the leaf-to-old-root path: the child becomes the parent, the parent becomes the left child, and an existing left child moves to the right.
>
> Walk that chain upward, keeping the current node, parent, and grandparent, rewire pointers, and clear the new root's $\textit{parent}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入旧根 root 与目标新根 leaf"]) --> A["置指针 cur = leaf, p = cur.parent"]
    A --> B{"cur 是否尚未到达 root?"}
    B -->|"是"| C["暂存祖父 gp = p.parent, 断开 p 与 cur 原连接"]
    C --> D["若 cur 有左子则改挂到 cur.right"]
    D --> E["令 cur.left = p 且 p.parent = cur"]
    E --> F["向上推进 cur = p, p = gp"]
    F --> B
    B -->|"否"| Z(["置新根 leaf.parent = null 并返回 leaf"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1666 Change the Root of a Binary Tree.js](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/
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
var flipBinaryTree = function (root, leaf) {
    let cur = leaf;
    let p = cur.parent;
    while (cur != root) {
        const gp = p.parent;
        if (cur.left != null) {
            cur.right = cur.left;
        }
        cur.left = p;
        p.parent = cur;
        if (p.left == cur) {
            p.left = null;
        } else if (p.right == cur) {
            p.right = null;
        }
        cur = p;
        p = gp;
    }
    leaf.parent = null;
    return leaf;
};
```

### Go

> 源码：[1666 Change the Root of a Binary Tree.go](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/

/**
 * // Definition for a Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Parent *Node
 * }
 */

func flipBinaryTree(root *Node, leaf *Node) *Node {
	cur := leaf
	p := cur.Parent
	for cur != root {
		gp := p.Parent
		if cur.Left != nil {
			cur.Right = cur.Left
		}
		cur.Left = p
		p.Parent = cur
		if p.Left == cur {
			p.Left = nil
		} else if p.Right == cur {
			p.Right = nil
		}
		cur = p
		p = gp
	}
	leaf.Parent = nil
	return leaf
}
```

### Rust

> 源码：[1666 Change the Root of a Binary Tree.rs](./1666%20Change%20the%20Root%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/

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
        Node {
            val,
            left: None,
            right: None,
            parent: None,
        }
    }
}

impl Solution {
    pub fn flip_binary_tree(
        root: Option<Rc<RefCell<Node>>>,
        leaf: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let (Some(root_rc), Some(leaf_rc)) = (root, leaf) else {
            return None;
        };
        let mut cur = Rc::clone(&leaf_rc);
        let mut p_opt = cur.borrow().parent.clone();
        while !Rc::ptr_eq(&cur, &root_rc) {
            let p = p_opt.expect("parent must exist before reaching root");
            let gp = p.borrow().parent.clone();
            {
                let mut cur_b = cur.borrow_mut();
                if cur_b.left.is_some() {
                    cur_b.right = cur_b.left.take();
                }
                cur_b.left = Some(Rc::clone(&p));
            }
            {
                let mut p_b = p.borrow_mut();
                p_b.parent = Some(Rc::clone(&cur));
                if p_b.left.as_ref().is_some_and(|l| Rc::ptr_eq(l, &cur)) {
                    p_b.left = None;
                } else if p_b.right.as_ref().is_some_and(|r| Rc::ptr_eq(r, &cur)) {
                    p_b.right = None;
                }
            }
            cur = p;
            p_opt = gp;
        }
        leaf_rc.borrow_mut().parent = None;
        Some(leaf_rc)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1666](https://leetcode.cn/problems/change-the-root-of-a-binary-tree/description/) · [LeetCode #1666](https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/)。
