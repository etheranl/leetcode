# [173. 二叉搜索树迭代器 (Binary Search Tree Iterator)](https://leetcode.cn/problems/binary-search-tree-iterator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`设计`、`二叉搜索树`、`二叉树`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-search-tree-iterator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-search-tree-iterator/description/) | 源码：[JavaScript](./173%20Binary%20Search%20Tree%20Iterator.js) · [Go](./173%20Binary%20Search%20Tree%20Iterator.go) · [Rust](./173%20Binary%20Search%20Tree%20Iterator.rs)

## 题目描述

实现一个二叉搜索树迭代器类<code>BSTIterator</code> ，表示一个按中序遍历二叉搜索树（BST）的迭代器：
<div class="original__bRMd">
<div>
<ul>
	<li><code>BSTIterator(TreeNode root)</code> 初始化 <code>BSTIterator</code> 类的一个对象。BST 的根节点 <code>root</code> 会作为构造函数的一部分给出。指针应初始化为一个不存在于 BST 中的数字，且该数字小于 BST 中的任何元素。</li>
	<li><code>boolean hasNext()</code> 如果向指针右侧遍历存在数字，则返回 <code>true</code> ；否则返回 <code>false</code> 。</li>
	<li><code>int next()</code>将指针向右移动，然后返回指针处的数字。</li>
</ul>

<p>注意，指针初始化为一个不存在于 BST 中的数字，所以对 <code>next()</code> 的首次调用将返回 BST 中的最小元素。</p>
</div>
</div>

<p>你可以假设 <code>next()</code> 调用总是有效的，也就是说，当调用 <code>next()</code> 时，BST 的中序遍历中至少存在一个下一个数字。</p>

<p> </p>

<p><strong>示例：</strong></p>
<img alt="" src="./images/bst-tree.png" style="width: 189px; height: 178px;" />
<pre>
<strong>输入</strong>
["BSTIterator", "next", "next", "hasNext", "next", "hasNext", "next", "hasNext", "next", "hasNext"]
[[[7, 3, 15, null, null, 9, 20]], [], [], [], [], [], [], [], [], []]
<strong>输出</strong>
[null, 3, 7, true, 9, true, 15, true, 20, false]

<strong>解释</strong>
BSTIterator bSTIterator = new BSTIterator([7, 3, 15, null, null, 9, 20]);
bSTIterator.next(); // 返回 3
bSTIterator.next(); // 返回 7
bSTIterator.hasNext(); // 返回 True
bSTIterator.next(); // 返回 9
bSTIterator.hasNext(); // 返回 True
bSTIterator.next(); // 返回 15
bSTIterator.hasNext(); // 返回 True
bSTIterator.next(); // 返回 20
bSTIterator.hasNext(); // 返回 False
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>0 <= Node.val <= 10<sup>6</sup></code></li>
	<li>最多调用 <code>10<sup>5</sup></code> 次 <code>hasNext</code> 和 <code>next</code> 操作</li>
</ul>

<p> </p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你可以设计一个满足下述条件的解决方案吗？<code>next()</code> 和 <code>hasNext()</code> 操作均摊时间复杂度为 <code>O(1)</code> ，并使用 <code>O(h)</code> 内存。其中 <code>h</code> 是树的高度。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 中序遍历 BST 得到升序。节点可达 $10^5$，调用次数同阶。构造时一次性递归中序放入数组， $\textit{next}/\textit{hasNext}$ 只移动下标，均摊 $O(1)$，但空间是 $O(n)$。进阶希望空间降到树高。

初始化数据时，递归中序遍历，将二叉搜索树每个结点的值保存在列表 `vals` 中。用 `cur` 指针记录外部即将遍历的位置，初始化为 0。

调用 `next()` 时，返回 `vals[cur]`，同时 `cur` 指针自增。调用 `hasNext()` 时，判断 `cur` 指针是否已经达到 `len(vals)` 个数，若是，说明已经遍历结束，返回 false，否则返回 true。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inorder on a BST is sorted. Up to $10^5$ nodes and as many calls. A full inorder into an array makes $\textit{next}/\textit{hasNext}$ a cursor move — amortized $O(1)$ — but $O(n)$ space. The follow-up wants $O(h)$ memory.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root"]) --> A["初始化栈 stack, 沿 root 左链全部压栈"]
    A --> B{"调用方法?"}
    B -->|"hasNext()"| C(["判断 stack 非空返回布尔值"])
    B -->|"next()"| D["弹出栈顶节点 node"]
    D --> E["若 node.right 非空, 将其左链压入 stack"]
    E --> F(["返回 node.val"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[173 Binary Search Tree Iterator.js](./173%20Binary%20Search%20Tree%20Iterator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-search-tree-iterator/description/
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
var BSTIterator = function (root) {
  this.stack = [];
  this.pushLeft(root);
};

BSTIterator.prototype.pushLeft = function (node) {
  for (; node; node = node.left) this.stack.push(node);
};

/**
 * @return {number}
 */
BSTIterator.prototype.next = function () {
  const node = this.stack.pop();
  this.pushLeft(node.right);
  return node.val;
};

/**
 * @return {boolean}
 */
BSTIterator.prototype.hasNext = function () {
  return this.stack.length > 0;
};
```

### Go

> 源码：[173 Binary Search Tree Iterator.go](./173%20Binary%20Search%20Tree%20Iterator.go)

```go
// @desc see:https://leetcode.com/problems/binary-search-tree-iterator/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
type BSTIterator struct {
	cur  int
	vals []int
}

func Constructor(root *TreeNode) BSTIterator {
	it := BSTIterator{vals: []int{}}
	var inorder func(*TreeNode)
	inorder = func(root *TreeNode) {
		if root != nil {
			inorder(root.Left)
			it.vals = append(it.vals, root.Val)
			inorder(root.Right)
		}
	}
	inorder(root)
	return it
}

func (this *BSTIterator) Next() int {
	res := this.vals[this.cur]
	this.cur++
	return res
}

func (this *BSTIterator) HasNext() bool {
	return this.cur < len(this.vals)
}

/**
 * Your BSTIterator object will be instantiated and called as such:
 * obj := Constructor(root);
 * param_1 := obj.Next();
 * param_2 := obj.HasNext();
 */
```

### Rust

> 源码：[173 Binary Search Tree Iterator.rs](./173%20Binary%20Search%20Tree%20Iterator.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-search-tree-iterator/description/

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
struct BSTIterator {
    vals: Vec<i32>,
    index: usize,
}

use std::cell::RefCell;
use std::rc::Rc;
/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl BSTIterator {
    fn inorder(root: &Option<Rc<RefCell<TreeNode>>>, res: &mut Vec<i32>) {
        if let Some(node) = root {
            let node = node.as_ref().borrow();
            Self::inorder(&node.left, res);
            res.push(node.val);
            Self::inorder(&node.right, res);
        }
    }

    fn new(root: Option<Rc<RefCell<TreeNode>>>) -> Self {
        let mut vals = vec![];
        Self::inorder(&root, &mut vals);
        BSTIterator { vals, index: 0 }
    }

    fn next(&mut self) -> i32 {
        self.index += 1;
        self.vals[self.index - 1]
    }

    fn has_next(&self) -> bool {
        self.index != self.vals.len()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #173](https://leetcode.cn/problems/binary-search-tree-iterator/description/) · [LeetCode #173](https://leetcode.com/problems/binary-search-tree-iterator/description/)。
