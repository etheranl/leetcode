# [156. 上下翻转二叉树 (Binary Tree Upside Down) 🔒](https://leetcode.cn/problems/binary-tree-upside-down/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-upside-down/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-upside-down/description/) | 源码：[JavaScript](./156%20Binary%20Tree%20Upside%20Down.js) · [Go](./156%20Binary%20Tree%20Upside%20Down.go) · [Rust](./156%20Binary%20Tree%20Upside%20Down.rs)

## 题目描述

<p>给你一个二叉树的根节点 <code>root</code> ，请你将此二叉树上下翻转，并返回新的根节点。</p>

<p>你可以按下面的步骤翻转一棵二叉树：</p>

<ol>
	<li>原来的左子节点变成新的根节点</li>
	<li>原来的根节点变成新的右子节点</li>
	<li>原来的右子节点变成新的左子节点</li>
</ol>
<img alt="" src="./images/main.jpg" style="width: 600px; height: 95px;" />
<p>上面的步骤逐层进行。题目数据保证每个右节点都有一个同级节点（即共享同一父节点的左节点）且不存在子节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/updown.jpg" style="width: 800px; height: 161px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5]
<strong>输出：</strong>[4,5,2,null,null,3,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[0, 10]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10</code></li>
	<li>树中的每个右节点都有一个同级节点（即共享同一父节点的左节点）</li>
	<li>树中的每个右节点都没有子节点</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 题目保证右孩子要么不存在，要么是叶子且必有左兄弟，树呈「左链 + 右叶子」。 $n\le 10$。翻转后原最左叶子成为新根，原根变成它的右孩子，原右孩子变成左孩子。沿左链递归到底，回溯时按这个规则改指针并清空原根的左右，返回新根。

若根节点为空，或者根节点左子树为空，直接返回根节点。

递归处理左子树，返回的根节点 newRoot，也就是二叉树上下翻转后的根节点。

然后处理根节点 root，根节点变成左子节点的右子节点，而根节点的右子节点变成左子节点的左子节点。

接着将根节点 root 的左右子节点置为空，最后返回 newRoot 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every right child is a leaf with a left sibling, so the tree is a left spine plus right leaves. $n\le 10$. After the flip the leftmost leaf is the new root, the old root becomes its right child, and the old right child becomes the left. Recurse down the left spine, rewire on the way back, and clear the old root's children.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树节点 root"]) --> A{"root 或 root.left 为空?"}
    A -->|"是"| Z(["直接返回 root"])
    A -->|"否"| B["沿左链递归得新根 newRoot"]
    B --> C["令 root.left.left = root.right"]
    C --> D["令 root.left.right = root"]
    D --> E["清空 root 左右子指针并返回 newRoot"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[156 Binary Tree Upside Down.js](./156%20Binary%20Tree%20Upside%20Down.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-upside-down/description/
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
var upsideDownBinaryTree = function(root) {
  if (!root || !root.left) return root;

  const newRoot = upsideDownBinaryTree(root.left);
  root.left.left = root.right;
  root.left.right = root;
  root.left = null;
  root.right = null;

  return newRoot;
};
```

### Go

> 源码：[156 Binary Tree Upside Down.go](./156%20Binary%20Tree%20Upside%20Down.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-upside-down/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func upsideDownBinaryTree(root *TreeNode) *TreeNode {
	if root == nil || root.Left == nil {
		return root
	}
	newRoot := upsideDownBinaryTree(root.Left)
	root.Left.Right = root
	root.Left.Left = root.Right
	root.Left = nil
	root.Right = nil
	return newRoot
}
```

### Rust

> 源码：[156 Binary Tree Upside Down.rs](./156%20Binary%20Tree%20Upside%20Down.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-upside-down/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn upside_down_binary_tree(
        root: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let root_rc = root?;
        let left = root_rc.borrow_mut().left.take();
        let Some(left_rc) = left else {
            return Some(root_rc);
        };
        let right = root_rc.borrow_mut().right.take();
        let new_root = Self::upside_down_binary_tree(Some(left_rc.clone()));
        {
            let mut left_mut = left_rc.borrow_mut();
            left_mut.left = right;
            left_mut.right = Some(root_rc);
        }
        new_root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #156](https://leetcode.cn/problems/binary-tree-upside-down/description/) · [LeetCode #156](https://leetcode.com/problems/binary-tree-upside-down/description/)。
