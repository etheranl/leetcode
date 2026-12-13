# [776. 拆分二叉搜索树 (Split BST) 🔒](https://leetcode.cn/problems/split-bst/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`递归`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/split-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-bst/description/) | 源码：[JavaScript](./776%20Split%20BST.js) · [Go](./776%20Split%20BST.go) · [Rust](./776%20Split%20BST.rs)

## 题目描述

<p>给你一棵二叉搜索树（BST）的根结点 <code>root</code>&nbsp;和一个整数 <code>target</code> 。请将该树按要求拆分为两个子树：其中第一个子树结点的值都必须小于等于给定的目标值；另一个子树结点的值都必须大于目标值；树中并非一定要存在值为&nbsp;<code>target</code>&nbsp;的结点。</p>

<p>除此之外，树中大部分结构都需要保留，也就是说原始树中父节点 <code>p</code> 的任意子节点 <code>c</code> ，假如拆分后它们仍在同一个子树中，那么结点 <code>p</code>&nbsp;应仍为 <code>c</code>&nbsp;的父结点。</p>

<p>按顺序返回 <em>两个子树的根结点的数组</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/split-tree.jpg" style="height: 193px; width: 600px;" /></p>

<pre>
<strong>输入：</strong>root = [4,2,6,1,3,5,7], target = 2
<strong>输出：</strong>[[2,1],[4,3,6,null,null,5,7]]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [1], target = 1
<strong>输出:</strong> [[1],[]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉搜索树节点个数在&nbsp;<code>[1, 50]</code>&nbsp;范围内</li>
	<li><code>0 &lt;= Node.val, target &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 按阈值把 BST 拆成 $\le \textit{target}$ 与 $>\textit{target}$ 两棵，仍保持 BST。节点很少，递归按根与阈值的关系切开即可。
>
> 根 $\le \textit{target}$ 则整棵左子树都在较小那棵，只需拆右子树，把较小的右半接回根。根较大则对称拆左子树。
>
> 返回一对根指针。空树返回两个空。

判断 `root` 节点的情况：

- 若 `root` 为空，直接返回 `[null, null]`；
- 若 `root.val <= target`，说明 `root` 及其左孩子所有节点的值均小于等于 $\textit{target}$，那么我们递归 `root.right`，得到 `ans`。然后将 `root.right` 指向 `ans[0]`，最后返回 `[root, ans[1]]`；
- 若 `root.val > target`，说明 `root` 及其右孩子所有节点的值均大于 $\textit{target}$，那么我们递归 `root.left`，得到 `ans`。然后将 `root.left` 指向 `ans[1]`，最后返回 `[ans[0], root]`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Split a BST into $\le \textit{target}$ and $>\textit{target}$, both still BSTs. The tree is tiny; recurse on the root versus the target.
>
> If the root is $\le \textit{target}$, the whole left tree stays with it and we split the right, reattaching the smaller piece. The other case is symmetric.
>
> Return the two roots; null yields two nulls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入根 root 与 target"]) --> A{"root 是否为空?"}
    A -->|"是"| Z1(["返回 [null, null]"])
    A -->|"否"| B{"root.val ≤ target?"}
    B -->|"是"| C["递归拆分 root.right 得 [l, r]"]
    C --> D(["令 root.right = l，返回 [root, r]"])
    B -->|"否"| E["递归拆分 root.left 得 [l, r]"]
    E --> F(["令 root.left = r，返回 [l, root]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[776 Split BST.js](./776%20Split%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-bst/description/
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
 * @param {number} target
 * @return {TreeNode[]}
 */
var splitBST = function (root, target) {
    let ans = [null, null];
    if (!root) {
        return ans;
    }
    if (root.val <= target) {
        ans = splitBST(root.right, target);
        root.right = ans[0];
        ans[0] = root;
    } else {
        ans = splitBST(root.left, target);
        root.left = ans[1];
        ans[1] = root;
    }
    return ans;
};
```

### Go

> 源码：[776 Split BST.go](./776%20Split%20BST.go)

```go
// @desc see:https://leetcode.com/problems/split-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func splitBST(root *TreeNode, target int) []*TreeNode {
	if root == nil {
		return []*TreeNode{nil, nil}
	}
	if root.Val <= target {
		ans := splitBST(root.Right, target)
		root.Right = ans[0]
		ans[0] = root
		return ans
	} else {
		ans := splitBST(root.Left, target)
		root.Left = ans[1]
		ans[1] = root
		return ans
	}
}
```

### Rust

> 源码：[776 Split BST.rs](./776%20Split%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/split-bst/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn split_bst(
        root: Option<Rc<RefCell<TreeNode>>>,
        target: i32,
    ) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        let Some(node) = root else {
            return vec![None, None];
        };
        let val = node.borrow().val;
        if val <= target {
            let right = node.borrow_mut().right.take();
            let mut ans = Self::split_bst(right, target);
            node.borrow_mut().right = ans[0].take();
            ans[0] = Some(node);
            ans
        } else {
            let left = node.borrow_mut().left.take();
            let mut ans = Self::split_bst(left, target);
            node.borrow_mut().left = ans[1].take();
            ans[1] = Some(node);
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #776](https://leetcode.cn/problems/split-bst/description/) · [LeetCode #776](https://leetcode.com/problems/split-bst/description/)。
