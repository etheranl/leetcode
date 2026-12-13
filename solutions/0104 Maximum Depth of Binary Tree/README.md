# [104. 二叉树的最大深度 (Maximum Depth of Binary Tree)](https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-depth-of-binary-tree/description/) | 源码：[JavaScript](./104%20Maximum%20Depth%20of%20Binary%20Tree.js) · [Go](./104%20Maximum%20Depth%20of%20Binary%20Tree.go) · [Rust](./104%20Maximum%20Depth%20of%20Binary%20Tree.rs)

## 题目描述

<p>给定一个二叉树 <code>root</code> ，返回其最大深度。</p>

<p>二叉树的 <strong>最大深度</strong> 是指从根节点到最远叶子节点的最长路径上的节点数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/tmp-tree.jpg" style="width: 400px; height: 277px;" /></p>

<p>&nbsp;</p>

<pre>
<b>输入：</b>root = [3,9,20,null,null,15,7]
<b>输出：</b>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>root = [1,null,2]
<b>输出：</b>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在&nbsp;<code>[0, 10<sup>4</sup>]</code>&nbsp;区间内。</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 树的深度是根到最远叶子的边数加一。层序统计层数可行， $n \le 10^4$ 时间足够。树本身按递归定义，当前树的深度等于左右子树深度的较大值再加一，空树深度为 $0$。为此对左右子树递归求深度后取最大即可。

递归遍历左右子树，求左右子树的最大深度，然后取最大值加 $1$ 即可。

时间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。每个节点在递归中只被遍历一次。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Depth is the number of nodes on the longest root-to-leaf path. Level-order counting of layers works, and $n \le 10^4$ is fine. A tree is recursive: the depth is one plus the larger of the two subtree depths, and the empty tree has depth $0$. Recurse on both children and take the max.

Recursively traverse the left and right subtrees, calculate the maximum depth of the left and right subtrees, and then take the maximum value plus $1$.

The time complexity is $O(n)$, where $n$ is the number of nodes in the binary tree. Each node is traversed only once in the recursion.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A{"当前节点 root 为空?"}
    A -->|"是"| B(["返回深度 0"])
    A -->|"否"| C["递归计算左子树最大深度 l"]
    C --> D["递归计算右子树最大深度 r"]
    D --> E["取 max(l, r) + 1"]
    E --> Z(["返回当前子树最大深度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[104 Maximum Depth of Binary Tree.js](./104%20Maximum%20Depth%20of%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-depth-of-binary-tree/description/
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
 * @return {number}
 */
var maxDepth = function (root) {
  return root ? 1 + Math.max(maxDepth(root.left), maxDepth(root.right)) : 0;
};
```

### Go

> 源码：[104 Maximum Depth of Binary Tree.go](./104%20Maximum%20Depth%20of%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-depth-of-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	l, r := maxDepth(root.Left), maxDepth(root.Right)
	return 1 + max(l, r)
}
```

### Rust

> 源码：[104 Maximum Depth of Binary Tree.rs](./104%20Maximum%20Depth%20of%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-depth-of-binary-tree/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        1 + Self::dfs(&node.left).max(Self::dfs(&node.right))
    }

    pub fn max_depth(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        Self::dfs(&root)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #104](https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/) · [LeetCode #104](https://leetcode.com/problems/maximum-depth-of-binary-tree/description/)。
