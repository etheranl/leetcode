# [617. 合并二叉树 (Merge Two Binary Trees)](https://leetcode.cn/problems/merge-two-binary-trees/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-two-binary-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-two-binary-trees/description/) | 源码：[JavaScript](./617%20Merge%20Two%20Binary%20Trees.js) · [Go](./617%20Merge%20Two%20Binary%20Trees.go) · [Rust](./617%20Merge%20Two%20Binary%20Trees.rs)

## 题目描述

<p>给你两棵二叉树： <code>root1</code> 和 <code>root2</code> 。</p>

<p>想象一下，当你将其中一棵覆盖到另一棵之上时，两棵树上的一些节点将会重叠（而另一些不会）。你需要将这两棵树合并成一棵新二叉树。合并的规则是：如果两个节点重叠，那么将这两个节点的值相加作为合并后节点的新值；否则，<strong>不为</strong> null 的节点将直接作为新二叉树的节点。</p>

<p>返回合并后的二叉树。</p>

<p><strong>注意:</strong> 合并过程必须从两个树的根节点开始。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/merge.jpg" style="height: 163px; width: 600px;" />
<pre>
<strong>输入：</strong>root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]
<strong>输出：</strong>[3,4,5,5,4,null,7]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root1 = [1], root2 = [1,2]
<strong>输出：</strong>[2,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>两棵树中的节点数目在范围 <code>[0, 2000]</code> 内</li>
	<li><code>-10<sup>4</sup> &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 对应节点相加，缺的一侧整棵保留。结构与递归定义一致。
>
> 一侧为空则返回另一侧；否则新建节点，值为两节点之和，再递归合并左右子树。

递归合并两棵树的节点。

- 如果其中一棵树的当前节点为空，则返回另一棵树的当前节点作为合并后节点。
- 如果两棵树的当前节点都不为空，则将它们的值相加作为合并后节点的新值，然后递归合并它们的左右子节点。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是两棵树的节点数的最小值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Aligned nodes add their values; a missing side keeps the other subtree intact. That is exactly a recursive definition.
>
> If one root is null, return the other; otherwise create a node with the sum and merge the left and right children.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵二叉树 root1, root2"]) --> A{"其中一棵当前节点为空?"}
    A -->|"是"| B(["返回另一棵非空节点"])
    A -->|"否"| C["创建新节点, 值为 root1.val + root2.val"]
    C --> D["递归合并左子树挂接至 left"]
    D --> E["递归合并右子树挂接至 right"]
    E --> Z(["返回合并后的根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[617 Merge Two Binary Trees.js](./617%20Merge%20Two%20Binary%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-two-binary-trees/description/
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
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {TreeNode}
 */
var mergeTrees = function (root1, root2) {
    if (!root1) {
        return root2;
    }
    if (!root2) {
        return root1;
    }
    const node = new TreeNode(root1.val + root2.val);
    node.left = mergeTrees(root1.left, root2.left);
    node.right = mergeTrees(root1.right, root2.right);
    return node;
};
```

### Go

> 源码：[617 Merge Two Binary Trees.go](./617%20Merge%20Two%20Binary%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/merge-two-binary-trees/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func mergeTrees(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	if root1 == nil {
		return root2
	}
	if root2 == nil {
		return root1
	}
	node := &TreeNode{Val: root1.Val + root2.Val}
	node.Left = mergeTrees(root1.Left, root2.Left)
	node.Right = mergeTrees(root1.Right, root2.Right)
	return node
}
```

### Rust

> 源码：[617 Merge Two Binary Trees.rs](./617%20Merge%20Two%20Binary%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-two-binary-trees/description/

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
    pub fn merge_trees(
        root1: Option<Rc<RefCell<TreeNode>>>,
        root2: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        match (root1.is_some(), root2.is_some()) {
            (false, false) => None,
            (true, false) => root1,
            (false, true) => root2,
            (true, true) => {
                {
                    let mut r1 = root1.as_ref().unwrap().borrow_mut();
                    let mut r2 = root2.as_ref().unwrap().borrow_mut();
                    r1.val += r2.val;
                    r1.left = Self::merge_trees(r1.left.take(), r2.left.take());
                    r1.right = Self::merge_trees(r1.right.take(), r2.right.take());
                }
                root1
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #617](https://leetcode.cn/problems/merge-two-binary-trees/description/) · [LeetCode #617](https://leetcode.com/problems/merge-two-binary-trees/description/)。
