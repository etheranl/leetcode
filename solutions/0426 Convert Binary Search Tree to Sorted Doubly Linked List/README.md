# [426. 将二叉搜索树转化为排序的双向链表 (Convert Binary Search Tree to Sorted Doubly Linked List) 🔒](https://leetcode.cn/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉搜索树`、`链表`、`二叉树`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/) | 源码：[JavaScript](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.js) · [Go](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.go) · [Rust](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.rs)

## 题目描述

<p>将一个 <strong>二叉搜索树</strong> 就地转化为一个 <strong>已排序的双向循环链表</strong> 。</p>

<p>对于双向循环列表，你可以将左右孩子指针作为双向循环链表的前驱和后继指针，第一个节点的前驱是最后一个节点，最后一个节点的后继是第一个节点。</p>

<p>特别地，我们希望可以 <strong>原地</strong> 完成转换操作。当转化完成以后，树中节点的左指针需要指向前驱，树中节点的右指针需要指向后继。还需要返回链表中最小元素的指针。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>root = [4,2,5,1,3] 

<img src="./images/bstdllreturndll.png" style="width: 400px;" />
<strong>输出：</strong>[1,2,3,4,5]

<strong>解释：</strong>下图显示了转化后的二叉搜索树，实线表示后继关系，虚线表示前驱关系。
<img src="./images/bstdllreturnbst.png" style="width: 400px;" />
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [2,1,3]
<strong>输出：</strong>[1,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在范围&nbsp;<code>[0, 2000]</code>&nbsp;中</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
	<li>树中的所有值都是 <strong>独一无二</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> BST 的中序遍历即为升序。若先收集节点再连边，需要额外数组。题目要求原地，用 $\textit{left}/\textit{right}$ 充当前驱后继。
>
> 中序遍历时把 $\textit{prev}$ 与当前节点互指，并记下第一个节点为 $\textit{head}$；遍历结束后再把 $\textit{head}$ 与最后一个节点连成环。
>
> 先左后根再右，保证链接顺序与有序序列一致；哑元或空 $\textit{prev}$ 用来识别链表头。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> In-order traversal of a BST is sorted. Collecting nodes into an array then wiring them uses extra memory. The problem asks for an in-place circular list, reusing $\textit{left}/\textit{right}$ as pred/succ.
>
> During in-order, link $\textit{prev}$ with the current node and remember the first node as $\textit{head}$. Afterwards connect $\textit{head}$ with the last node to close the circle.
>
> Left–root–right makes the link order match the sorted sequence; a null $\textit{prev}$ identifies the head.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root"]) --> A{"root 为空?"}
    A -->|"是"| Z(["返回空节点"])
    A -->|"否"| B["中序遍历左子树"]
    B --> C{"prev 非空?"}
    C -->|"是"| D["双向连接 prev.right = cur 与 cur.left = prev"]
    C -->|"否"| E["记录首个节点 head = cur"]
    D --> F["更新 prev = cur 后中序遍历右子树"]
    E --> F
    F -->|"遍历结束"| G(["首尾互连 head 与 prev 成环并返回 head"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[426 Convert Binary Search Tree to Sorted Doubly Linked List.js](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/
 */

/**
 * // Definition for a Node.
 * function Node(val, left, right) {
 *      this.val = val;
 *      this.left = left;
 *      this.right = right;
 *  };
 */

/**
 * @param {Node} root
 * @return {Node}
 */
var treeToDoublyList = function (root) {
    if (!root) return root;
    let prev = null;
    let head = null;

    function dfs(root) {
        if (!root) return;
        dfs(root.left);
        if (prev) {
            prev.right = root;
            root.left = prev;
        } else {
            head = root;
        }
        prev = root;
        dfs(root.right);
    }
    dfs(root);
    prev.right = head;
    head.left = prev;
    return head;
};
```

### Go

> 源码：[426 Convert Binary Search Tree to Sorted Doubly Linked List.go](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 * }
 */

func treeToDoublyList(root *Node) *Node {
	if root == nil {
		return root
	}
	var prev, head *Node

	var dfs func(root *Node)
	dfs = func(root *Node) {
		if root == nil {
			return
		}
		dfs(root.Left)
		if prev != nil {
			prev.Right = root
			root.Left = prev
		} else {
			head = root
		}
		prev = root
		dfs(root.Right)
	}
	dfs(root)
	prev.Right = head
	head.Left = prev
	return head
}
```

### Rust

> 源码：[426 Convert Binary Search Tree to Sorted Doubly Linked List.rs](./426%20Convert%20Binary%20Search%20Tree%20to%20Sorted%20Doubly%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn tree_to_doubly_list(
        root: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        fn dfs(
            node: Option<Rc<RefCell<Node>>>,
            prev: &mut Option<Rc<RefCell<Node>>>,
            head: &mut Option<Rc<RefCell<Node>>>,
        ) {
            let Some(rc) = node else {
                return;
            };
            let (left, right) = {
                let n = rc.borrow();
                (n.left.clone(), n.right.clone())
            };
            dfs(left, prev, head);
            if let Some(p) = prev {
                p.borrow_mut().right = Some(rc.clone());
                rc.borrow_mut().left = Some(p.clone());
            } else {
                *head = Some(rc.clone());
            }
            *prev = Some(rc);
            dfs(right, prev, head);
        }

        let mut prev = None;
        let mut head = None;
        dfs(root, &mut prev, &mut head);
        if let (Some(h), Some(p)) = (&head, &prev) {
            p.borrow_mut().right = Some(h.clone());
            h.borrow_mut().left = Some(p.clone());
        }
        head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #426](https://leetcode.cn/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/) · [LeetCode #426](https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/)。
