# [919. 完全二叉树插入器 (Complete Binary Tree Inserter)](https://leetcode.cn/problems/complete-binary-tree-inserter/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`设计`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/complete-binary-tree-inserter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/complete-binary-tree-inserter/description/) | 源码：[JavaScript](./919%20Complete%20Binary%20Tree%20Inserter.js) · [Go](./919%20Complete%20Binary%20Tree%20Inserter.go) · [Rust](./919%20Complete%20Binary%20Tree%20Inserter.rs)

## 题目描述

<p><strong>完全二叉树</strong> 是每一层（除最后一层外）都是完全填充（即，节点数达到最大）的，并且所有的节点都尽可能地集中在左侧。</p>

<p>设计一种算法，将一个新节点插入到一棵完全二叉树中，并在插入后保持其完整。</p>

<p>实现 <code>CBTInserter</code> 类:</p>

<ul>
	<li><code>CBTInserter(TreeNode root)</code>&nbsp;使用头节点为&nbsp;<code>root</code>&nbsp;的给定树初始化该数据结构；</li>
	<li><code>CBTInserter.insert(int v)</code>&nbsp; 向树中插入一个值为&nbsp;<code>Node.val == val</code>的新节点&nbsp;<code>TreeNode</code>。使树保持完全二叉树的状态，<strong>并返回插入节点</strong>&nbsp;<code>TreeNode</code>&nbsp;<strong>的父节点的值</strong>；</li>
	<li><code>CBTInserter.get_root()</code> 将返回树的头节点。</li>
</ul>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><img src="./images/lc-treeinsert.jpg" style="height: 143px; width: 500px;" /></p>

<pre>
<strong>输入</strong>
["CBTInserter", "insert", "insert", "get_root"]
[[[1, 2]], [3], [4], []]
<strong>输出</strong>
[null, 1, 2, [1, 2, 3, 4]]

<strong>解释</strong>
CBTInserter cBTInserter = new CBTInserter([1, 2]);
cBTInserter.insert(3);  // 返回 1
cBTInserter.insert(4);  // 返回 2
cBTInserter.get_root(); // 返回 [1, 2, 3, 4]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数量范围为&nbsp;<code>[1, 1000]</code>&nbsp;</li>
	<li><code>0 &lt;= Node.val &lt;= 5000</code></li>
	<li><code>root</code>&nbsp;是完全二叉树</li>
	<li><code>0 &lt;= val &lt;= 5000</code>&nbsp;</li>
	<li>每个测试用例最多调用&nbsp;<code>insert</code>&nbsp;和&nbsp;<code>get_root</code>&nbsp;操作&nbsp;<code>10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 完全二叉树插入总是填最左空位。每次从根层序寻找空位，插入次数较多时会重复遍历已满的节点。层序把节点存进数组后，下标满足堆性质：新节点的父节点在 $(sz-1)//2$，插入与取根均为常数时间。

我们可以使用一个数组 $\textit{tree}$ 来存储完全二叉树的所有节点。在初始化时，我们使用一个队列 $q$ 来层序遍历给定的树，并将所有节点存储到数组 $\textit{tree}$ 中。

在插入节点时，我们可以通过数组 $\textit{tree}$ 来找到新节点的父节点 $p$。然后我们创建一个新节点 $\textit{node}$，将其插入到数组 $\textit{tree}$ 中，并将 $\textit{node}$ 作为 $p$ 的左子节点或右子节点。最后返回 $p$ 的值。

在获取根节点时，我们直接返回数组 $\textit{tree}$ 的第一个元素。

时间复杂度方面，初始化时需要 $O(n)$ 的时间，插入节点和获取根节点的时间复杂度均为 $O(1)$。空间复杂度为 $O(n)$。其中 $n$ 为树中节点的数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Insertion into a complete binary tree always fills the leftmost vacancy. Searching from the root every time repeats work on already-full nodes. After a BFS stores nodes in an array, heap indexing applies: the parent of a new node is at $(sz-1)//2$. Insert and `get_root` are then constant time.

We can use an array $\textit{tree}$ to store all nodes of the complete binary tree. During initialization, we use a queue $q$ to perform level-order traversal of the given tree and store all nodes into the array $\textit{tree}$.

When inserting a node, we can find the parent node $p$ of the new node through the array $\textit{tree}$. Then we create a new node $\textit{node}$, insert it into the array $\textit{tree}$, and make $\textit{node}$ as the left child or right child of $p$. Finally, we return the value of $p$.

When getting the root node, we directly return the first element of the array $\textit{tree}$.

In terms of time complexity, it takes $O(n)$ time for initialization, and the time complexity for inserting a node and getting the root node are both $O(1)$. The space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 CBTInserter(root)"]) --> A["BFS 层序遍历将所有节点存入数组 tree"]
    A --> B["insert(v): 计算父节点 idx = (tree.length-1)/2"]
    B --> C["创建新节点 node(v) 并加入 tree"]
    C --> D{"父节点 tree[idx].left 为空?"}
    D -->|"是"| E["挂为左孩子"]
    D -->|"否"| F["挂为右孩子"]
    E --> Z(["返回父节点 val, get_root 返回 tree[0]"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[919 Complete Binary Tree Inserter.js](./919%20Complete%20Binary%20Tree%20Inserter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/complete-binary-tree-inserter/description/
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
 */
var CBTInserter = function (root) {
    this.tree = [];
    if (root === null) {
        return;
    }
    const q = [root];
    while (q.length) {
        const t = [];
        for (const node of q) {
            this.tree.push(node);
            node.left !== null && t.push(node.left);
            node.right !== null && t.push(node.right);
        }
        q.splice(0, q.length, ...t);
    }
};

/**
 * @param {number} val
 * @return {number}
 */
CBTInserter.prototype.insert = function (val) {
    const p = this.tree[(this.tree.length - 1) >> 1];
    const node = new TreeNode(val);
    this.tree.push(node);
    if (p.left === null) {
        p.left = node;
    } else {
        p.right = node;
    }
    return p.val;
};

/**
 * @return {TreeNode}
 */
CBTInserter.prototype.get_root = function () {
    return this.tree[0];
};

/**
 * Your CBTInserter object will be instantiated and called as such:
 * var obj = new CBTInserter(root)
 * var param_1 = obj.insert(val)
 * var param_2 = obj.get_root()
 */
```

### Go

> 源码：[919 Complete Binary Tree Inserter.go](./919%20Complete%20Binary%20Tree%20Inserter.go)

```go
// @desc see:https://leetcode.com/problems/complete-binary-tree-inserter/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
type CBTInserter struct {
	tree []*TreeNode
}

func Constructor(root *TreeNode) CBTInserter {
	q := []*TreeNode{root}
	tree := []*TreeNode{}
	for len(q) > 0 {
		for i := len(q); i > 0; i-- {
			node := q[0]
			q = q[1:]
			tree = append(tree, node)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
	}
	return CBTInserter{tree}
}

func (this *CBTInserter) Insert(val int) int {
	p := this.tree[(len(this.tree)-1)/2]
	node := &TreeNode{val, nil, nil}
	this.tree = append(this.tree, node)
	if p.Left == nil {
		p.Left = node
	} else {
		p.Right = node
	}
	return p.Val
}

func (this *CBTInserter) Get_root() *TreeNode {
	return this.tree[0]
}

/**
 * Your CBTInserter object will be instantiated and called as such:
 * obj := Constructor(root);
 * param_1 := obj.Insert(val);
 * param_2 := obj.Get_root();
 */
```

### Rust

> 源码：[919 Complete Binary Tree Inserter.rs](./919%20Complete%20Binary%20Tree%20Inserter.rs)

```rust
// @desc see:https://leetcode.com/problems/complete-binary-tree-inserter/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

pub struct CBTInserter {
    root: Rc<RefCell<TreeNode>>,
    slots: VecDeque<Rc<RefCell<TreeNode>>>,
}

impl CBTInserter {
    fn new(root: Option<Rc<RefCell<TreeNode>>>) -> Self {
        let root = root.unwrap();
        let mut slots = VecDeque::from([Rc::clone(&root)]);

        loop {
            let node = slots.front().unwrap();
            let node = node.borrow();
            let left = node.left.clone();
            let right = node.right.clone();

            drop(node);

            if let Some(left) = left {
                slots.push_back(left);
            } else {
                break;
            }

            if let Some(right) = right {
                slots.push_back(right);
            } else {
                break;
            }

            slots.pop_front();
        }

        Self { root, slots }
    }

    fn insert(&mut self, val: i32) -> i32 {
        let node = Rc::new(RefCell::new(TreeNode {
            val,
            left: None,
            right: None,
        }));

        let parent = self.slots.front().unwrap();
        let mut parent_ref = parent.borrow_mut();
        let result = parent_ref.val;

        if parent_ref.left.is_none() {
            parent_ref.left = Some(Rc::clone(&node));

            drop(parent_ref);
        } else {
            parent_ref.right = Some(Rc::clone(&node));

            drop(parent_ref);

            self.slots.pop_front();
        }

        self.slots.push_back(node);

        result
    }

    #[expect(clippy::unnecessary_wraps, reason = "required")]
    fn get_root(&self) -> Option<Rc<RefCell<TreeNode>>> {
        Some(Rc::clone(&self.root))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #919](https://leetcode.cn/problems/complete-binary-tree-inserter/description/) · [LeetCode #919](https://leetcode.com/problems/complete-binary-tree-inserter/description/)。
