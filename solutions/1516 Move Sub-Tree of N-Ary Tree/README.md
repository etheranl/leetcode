# [1516. 移动 N 叉树的子树 (Move Sub-Tree of N-Ary Tree) 🔒](https://leetcode.cn/problems/move-sub-tree-of-n-ary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/move-sub-tree-of-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/) | 源码：[JavaScript](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.js) · [Go](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.go) · [Rust](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.rs)

## 题目描述

<p>给定一棵没有重复值的 <span data-keyword="n-ary-tree">N 叉树</span> 的根节点&nbsp;<code>root</code>&nbsp;，以及其中的两个节点&nbsp;<code>p</code> 和&nbsp;<code>q</code>。</p>

<p>移动节点&nbsp;<code>p</code>&nbsp;及其子树，使节点 <code>p</code>&nbsp;成为节点&nbsp;<code>q</code>&nbsp;的直接子节点。如果&nbsp;<code>p</code>&nbsp;已经是&nbsp;<code>q</code>&nbsp;的直接子节点，则请勿改动任何节点。节点&nbsp;<code>p</code> <strong>必须</strong>是节点&nbsp;<code>q</code>&nbsp;的子节点列表的最后一项。</p>

<p>返回改动后的<em>树的根节点</em>。</p>

<p>&nbsp;</p>

<p>节点&nbsp;<code>p</code>&nbsp;和&nbsp;<code>q</code>&nbsp;可能是下列三种情况之一：</p>

<ol>
	<li>节点&nbsp;<code>q</code>&nbsp;在节点&nbsp;<code>p</code>&nbsp;的子树中。</li>
	<li>节点&nbsp;<code>p</code>&nbsp;在节点&nbsp;<code>q</code>&nbsp;的子树中。</li>
	<li>节点&nbsp;<code>p</code>&nbsp;不在节点&nbsp;<code>q</code>&nbsp;的子树中，且节点&nbsp;<code>q</code> 也不在节点&nbsp;<code>p</code>&nbsp;的子树中。</li>
</ol>

<p>在第 2 种和第 3 种情况中，你只需要移动&nbsp;<code>p</code>&nbsp;（及其子树），使 <code>p</code>&nbsp;成为&nbsp;<code>q</code>&nbsp;的子节点。但是在第 1 种情况中，树的节点可能会断连，因此你还需要重新连接这些节点。<strong>请在解题前仔细阅读示例。</strong></p>

<p>&nbsp;</p>

<p><em>N 叉树的输入序列以层序遍历的形式给出，每组子节点用 null 分隔（见示例）。</em></p>

<p><img alt="" src="./images/sample_4_964.png" style="height: 269px; width: 296px;" /></p>

<p>例如，上面的树会被序列化为&nbsp;[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/move_e1.jpg" style="height: 188px; width: 450px;" /></p>

<pre>
<strong>输入:</strong> root = [1,null,2,3,null,4,5,null,6,null,7,8], p = 4, q = 1
<strong>输出:</strong> [1,null,2,3,4,null,5,null,6,null,7,8]
<strong>解释:</strong> 该示例属于第二种情况，节点 p 在节点 q 的子树中。我们可以移动节点 p 及其子树，使 p 成为节点 q 的直接子节点。
注意，节点 4 是节点 1 的最后一个子节点。</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/move_e2.jpg" style="height: 281px; width: 281px;" /></p>

<pre>
<strong>输入:</strong> root = [1,null,2,3,null,4,5,null,6,null,7,8], p = 7, q = 4
<strong>输出:</strong> [1,null,2,3,null,4,5,null,6,null,7,8]
<strong>解释:</strong> 节点 7 已经是节点 4 的直接子节点，因此我们不改动任何节点。
</pre>

<p><strong>示例 3:</strong></p>

<p><img alt="" src="./images/move_e3.jpg" style="height: 331px; width: 450px;" /></p>

<pre>
<strong>输入:</strong> root = [1,null,2,3,null,4,5,null,6,null,7,8], p = 3, q = 8
<strong>输出:</strong> [1,null,2,null,4,5,null,7,8,null,null,null,3,null,6]
<strong>解释:</strong> 该示例属于第三种情况，节点 p 不在节点 q 的子树中，反之亦然。我们可以移动节点 3 及其子树，使之成为节点 8 的子节点。
</pre>

<p><strong class="example">示例 4：</strong></p>
<img alt="" src="./images/untitled-diagramdrawio.png" style="width: 500px; height: 175px;" />
<pre>
<strong>输入：</strong>root = [1,null,2,3,null,4], p = 1, q = 4
<b>输出：</b>[4,null,1,null,2,3]
<strong>解释：</strong>该示例属于第一种情况，因为节点 q 在节点 p 的子树中。断开节点 4 与其父节点，并将节点 1 及其子树移动，使其成为节点 4 的子节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点的总数在&nbsp;<code>[2,&nbsp;1000]</code>&nbsp;间。</li>
	<li>每个节点都有&nbsp;<strong>唯一&nbsp;</strong>的值。</li>
	<li><code>p != null</code></li>
	<li><code>q != null</code></li>
	<li><code>p</code>&nbsp;和&nbsp;<code>q</code>&nbsp;是两个不同的节点（即&nbsp;<code>p != q</code>&nbsp;）。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要把以 $p$ 为根的子树挪到 $q$ 之下。若直接改指针而不处理祖先关系，当 $q$ 落在 $p$ 的子树内时， $p$ 会被从原树断开， $q$ 也随之失去与其余部分的连接。
>
> 先定位 $p$、 $q$ 及其父节点，并判断二者的祖先关系。若 $q$ 在 $p$ 的子树中，须先把 $q$ 接到 $p$ 原来的父节点上，再把 $p$ 接到 $q$ 之下；否则只需从 $p$ 的父节点断开并挂到 $q$。整树规模有限，两次遍历足以完成定位与改接。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must move the subtree rooted at $p$ so that $p$ becomes a child of $q$. Rewiring pointers without regard to ancestry breaks the tree when $q$ lies inside $p$'s subtree: detaching $p$ also disconnects $q$ from the rest of the tree.
>
> Locate $p$, $q$, and their parents, and test the ancestor relation. If $q$ is under $p$, first attach $q$ to $p$'s original parent, then attach $p$ under $q$; otherwise detach $p$ from its parent and hang it under $q$. The tree is small enough that a couple of traversals suffice to find the nodes and rewrite the links.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root, p, q"]) --> A{"p 是否已是 q 的直接子节点?"}
    A -->|"是"| B(["无需移动，返回 root"])
    A -->|"否"| C["DFS 定位 pParent, qParent 并判定 q 是否在 p 子树中"]
    C --> D{"q 在 p 的子树中?"}
    D -->|"是"| E["从 qParent 断开 q 并替换 p 原位置，再把 p 挂到 q 下"]
    D -->|"否"| F["直接从 pParent 断开 p 并挂入 q.children"]
    E --> Z(["返回新树根"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1516 Move Sub-Tree of N-Ary Tree.js](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/
 */

/**
 * // Definition for a Node.
 * function Node(val, children) {
 *    this.val = val === undefined ? 0 : val;
 *    this.children = children === undefined ? [] : children;
 * };
 */

/**
 * @param {Node} root
 * @param {Node} p
 * @param {Node} q
 * @return {Node}
 */
var moveSubTree = function(root, p, q) {
  if (q.children.includes(p)) return root;

  const pParent = findParent(root, p);
  const qParent = findParent(root, q);

  if (isDescendant(q, p)) {
    qParent.children = qParent.children.filter(child => child !== q);
    q.children.push(p);

    if (!pParent) return q;

    pParent.children[pParent.children.indexOf(p)] = q;
  } else {
    q.children.push(p);
    pParent.children = pParent.children.filter(child => child !== p);
  }

  return root;

  function findParent(node, target) {
    if (!node) return null;
    for (const child of node.children) {
      if (child === target) return node;
      const parent = findParent(child, target);
      if (parent) return parent;
    }
    return null;
  }

  function isDescendant(target, node) {
    if (!node) return false;
    if (node === target) return true;
    return node.children.some(child => isDescendant(target, child));
  }
};
```

### Go

> 源码：[1516 Move Sub-Tree of N-Ary Tree.go](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func moveSubTree(root *Node, p *Node, q *Node) *Node {
	for _, child := range q.Children {
		if child == p {
			return root
		}
	}

	var findParent func(node, target *Node) *Node
	findParent = func(node, target *Node) *Node {
		if node == nil {
			return nil
		}
		for _, child := range node.Children {
			if child == target {
				return node
			}
			if parent := findParent(child, target); parent != nil {
				return parent
			}
		}
		return nil
	}

	var isDescendant func(target, node *Node) bool
	isDescendant = func(target, node *Node) bool {
		if node == nil {
			return false
		}
		if node == target {
			return true
		}
		for _, child := range node.Children {
			if isDescendant(target, child) {
				return true
			}
		}
		return false
	}

	removeChild := func(parent, target *Node) {
		next := make([]*Node, 0, len(parent.Children))
		for _, child := range parent.Children {
			if child != target {
				next = append(next, child)
			}
		}
		parent.Children = next
	}

	pParent := findParent(root, p)
	qParent := findParent(root, q)

	if isDescendant(q, p) {
		removeChild(qParent, q)
		q.Children = append(q.Children, p)
		if pParent == nil {
			return q
		}
		for i, child := range pParent.Children {
			if child == p {
				pParent.Children[i] = q
				break
			}
		}
	} else {
		q.Children = append(q.Children, p)
		removeChild(pParent, p)
	}

	return root
}
```

### Rust

> 源码：[1516 Move Sub-Tree of N-Ary Tree.rs](./1516%20Move%20Sub-Tree%20of%20N-Ary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn move_sub_tree(
        root: Option<Rc<RefCell<Node>>>,
        p: Option<Rc<RefCell<Node>>>,
        q: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        fn find_parent(
            node: &Rc<RefCell<Node>>,
            target: &Rc<RefCell<Node>>,
        ) -> Option<Rc<RefCell<Node>>> {
            let borrowed = node.borrow();
            for child_opt in &borrowed.children {
                if let Some(child) = child_opt {
                    if Rc::ptr_eq(child, target) {
                        return Some(Rc::clone(node));
                    }
                    if let Some(found) = find_parent(child, target) {
                        return Some(found);
                    }
                }
            }
            None
        }

        fn is_descendant(target: &Rc<RefCell<Node>>, node: &Rc<RefCell<Node>>) -> bool {
            if Rc::ptr_eq(node, target) {
                return true;
            }
            let borrowed = node.borrow();
            borrowed
                .children
                .iter()
                .flatten()
                .any(|child| is_descendant(target, child))
        }

        let (Some(root_rc), Some(p_rc), Some(q_rc)) = (root.clone(), p, q) else {
            return root;
        };

        if q_rc
            .borrow()
            .children
            .iter()
            .flatten()
            .any(|c| Rc::ptr_eq(c, &p_rc))
        {
            return Some(root_rc);
        }

        let p_parent = find_parent(&root_rc, &p_rc);
        let q_parent = find_parent(&root_rc, &q_rc);

        if is_descendant(&q_rc, &p_rc) {
            if let Some(qp) = q_parent {
                qp.borrow_mut()
                    .children
                    .retain(|c| !c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &q_rc)));
            }
            q_rc.borrow_mut().children.push(Some(Rc::clone(&p_rc)));
            let Some(pp) = p_parent else {
                return Some(q_rc);
            };
            let mut pp_mut = pp.borrow_mut();
            for c in &mut pp_mut.children {
                if c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &p_rc)) {
                    *c = Some(Rc::clone(&q_rc));
                    break;
                }
            }
        } else {
            q_rc.borrow_mut().children.push(Some(Rc::clone(&p_rc)));
            if let Some(pp) = p_parent {
                pp.borrow_mut()
                    .children
                    .retain(|c| !c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &p_rc)));
            }
        }

        Some(root_rc)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1516](https://leetcode.cn/problems/move-sub-tree-of-n-ary-tree/description/) · [LeetCode #1516](https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/)。
