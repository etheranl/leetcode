# [669. 修剪二叉搜索树 (Trim a Binary Search Tree)](https://leetcode.cn/problems/trim-a-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/trim-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/trim-a-binary-search-tree/description/) | 源码：[JavaScript](./669%20Trim%20a%20Binary%20Search%20Tree.js) · [Go](./669%20Trim%20a%20Binary%20Search%20Tree.go) · [Rust](./669%20Trim%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给你二叉搜索树的根节点 <code>root</code> ，同时给定最小边界<code>low</code> 和最大边界 <code>high</code>。通过修剪二叉搜索树，使得所有节点的值在<code>[low, high]</code>中。修剪树 <strong>不应该</strong>&nbsp;改变保留在树中的元素的相对结构 (即，如果没有被移除，原有的父代子代关系都应当保留)。 可以证明，存在&nbsp;<strong>唯一的答案</strong>&nbsp;。</p>

<p>所以结果应当返回修剪好的二叉搜索树的新的根节点。注意，根节点可能会根据给定的边界发生改变。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/trim1.jpg" style="height: 126px; width: 450px;" />
<pre>
<strong>输入：</strong>root = [1,0,2], low = 1, high = 2
<strong>输出：</strong>[1,null,2]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/trim2.jpg" style="height: 277px; width: 450px;" />
<pre>
<strong>输入：</strong>root = [3,0,4,null,2,null,null,1], low = 1, high = 3
<strong>输出：</strong>[3,2,null,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>树中每个节点的值都是 <strong>唯一</strong> 的</li>
	<li>题目数据保证输入是一棵有效的二叉搜索树</li>
	<li><code>0 &lt;= low &lt;= high &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> BST 中删掉不在 $[\textit{low},\textit{high}]$ 的节点并保持 BST。因有序，整棵左/右子树可一次性丢弃。
>
> 根偏大则答案全在左子树，偏小则全在右；落在区间内则递归修剪左右并接回。

判断 `root.val` 与 $\textit{low}$ 和 $\textit{high}$ 的大小关系：

- 若 `root.val` 大于 $\textit{high}$，说明当前 `root` 节点与其右子树所有节点的值均大于 $\textit{high}$，那么递归修剪 `root.left` 即可；
- 若 `root.val` 小于 $\textit{low}$，说明当前 `root` 节点与其左子树所有节点的值均小于 $\textit{low}$，那么递归修剪 `root.right` 即可；
- 若 `root.val` 在 `[low, high]` 之间，说明当前 `root` 应该保留，递归修剪 `root.left`, `root.right`，并且返回 `root`。

递归的终止条件是 `root` 节点为空。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Drop BST nodes outside $[\textit{low},\textit{high}]$. Order lets us discard a whole left or right subtree at once.
>
> If the root is too large, recurse only left; if too small, only right; otherwise trim both children and keep the root.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点与区间 [low, high]"]) --> A{"当前节点 root 为空?"}
    A -->|"是"| N(["返回 null"])
    A -->|"否"| B{"root.val 与区间比较?"}
    B -->|"小于 low"| C["丢弃左子树，递归修剪并返回右子树"]
    B -->|"大于 high"| D["丢弃右子树，递归修剪并返回左子树"]
    B -->|"在区间内"| E["分别递归修剪 root.left 与 root.right 并接回"]
    E --> Z(["返回当前节点 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[669 Trim a Binary Search Tree.js](./669%20Trim%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/trim-a-binary-search-tree/description/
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
 * @param {number} low
 * @param {number} high
 * @return {TreeNode}
 */
var trimBST = function (root, low, high) {
    function dfs(root) {
        if (!root) {
            return root;
        }
        if (root.val < low) {
            return dfs(root.right);
        }
        if (root.val > high) {
            return dfs(root.left);
        }
        root.left = dfs(root.left);
        root.right = dfs(root.right);
        return root;
    }
    return dfs(root);
};
```

### Go

> 源码：[669 Trim a Binary Search Tree.go](./669%20Trim%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/trim-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func trimBST(root *TreeNode, low int, high int) *TreeNode {
	if root == nil {
		return root
	}
	if root.Val > high {
		return trimBST(root.Left, low, high)
	}
	if root.Val < low {
		return trimBST(root.Right, low, high)
	}
	root.Left = trimBST(root.Left, low, high)
	root.Right = trimBST(root.Right, low, high)
	return root
}
```

### Rust

> 源码：[669 Trim a Binary Search Tree.rs](./669%20Trim%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/trim-a-binary-search-tree/description/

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
    pub fn trim_bst(
        mut root: Option<Rc<RefCell<TreeNode>>>,
        low: i32,
        high: i32,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        if root.is_none() {
            return root;
        }
        {
            let mut node = root.as_mut().unwrap().borrow_mut();
            if node.val < low {
                return Self::trim_bst(node.right.take(), low, high);
            }
            if node.val > high {
                return Self::trim_bst(node.left.take(), low, high);
            }
            node.left = Self::trim_bst(node.left.take(), low, high);
            node.right = Self::trim_bst(node.right.take(), low, high);
        }
        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #669](https://leetcode.cn/problems/trim-a-binary-search-tree/description/) · [LeetCode #669](https://leetcode.com/problems/trim-a-binary-search-tree/description/)。
