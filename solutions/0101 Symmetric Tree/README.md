# [101. 对称二叉树 (Symmetric Tree)](https://leetcode.cn/problems/symmetric-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/symmetric-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/symmetric-tree/description/) | 源码：[JavaScript](./101%20Symmetric%20Tree.js) · [Go](./101%20Symmetric%20Tree.go) · [Rust](./101%20Symmetric%20Tree.rs)

## 题目描述

<p>给你一个二叉树的根节点 <code>root</code> ， 检查它是否轴对称。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1698026966-JDYPDU-image.png" style="width: 354px; height: 291px;" />
<pre>
<strong>输入：</strong>root = [1,2,2,3,4,4,3]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1698027008-nPFLbM-image.png" style="width: 308px; height: 258px;" />
<pre>
<strong>输入：</strong>root = [1,2,2,null,3,null,3]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 1000]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以运用递归和迭代两种方法解决这个问题吗？</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 镜像对称要求左子树与右子树互为镜像，而不是各自与自身相同。进阶同时要求递归与迭代都能做； $n \le 1000$，一次遍历即可。
>
> 一对节点对称，当且仅当取值相同，且一方的左孩子与另一方的右孩子对称、一方的右孩子与另一方的左孩子对称。因此从根的左右孩子出发做交叉递归即可。

我们设计一个函数 $\textit{dfs}(\textit{root1}, \textit{root2})$，用于判断两个二叉树是否对称。答案即为 $\textit{dfs}(\textit{root}.\textit{left}, \textit{root}.\textit{right})$。

函数 $\textit{dfs}(\textit{root1}, \textit{root2})$ 的逻辑如下：

- 如果 $\textit{root1}$ 和 $\textit{root2}$ 都为空，则两个二叉树对称，返回 `true`；
- 如果 $\textit{root1}$ 和 $\textit{root2}$ 中只有一个为空，或者 $\textit{root1}.\textit{val} \neq \textit{root2}.\textit{val}$
- 否则，判断 $\textit{root1}$ 的左子树和 $\textit{root2}$ 的右子树是否对称，以及 $\textit{root1}$ 的右子树和 $\textit{root2}$ 的左子树是否对称，这里使用了递归。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Symmetry means the left subtree mirrors the right, not that each subtree matches itself. The follow-up asks for both recursion and iteration; $n \le 1000$, so one pass is enough.
>
> A pair of nodes is symmetric iff their values match and the left child of one mirrors the right child of the other (and vice versa). We therefore start from the root's two children and recurse crosswise.

We design a function $\textit{dfs}(\textit{root1}, \textit{root2})$ to determine whether two binary trees are symmetric. The answer is $\textit{dfs}(\textit{root}.\textit{left}, \textit{root}.\textit{right})$.

The logic of the function $\textit{dfs}(\textit{root1}, \textit{root2})$ is as follows:

- If both $\textit{root1}$ and $\textit{root2}$ are null, the two binary trees are symmetric, and we return `true`;
- If only one of $\textit{root1}$ and $\textit{root2}$ is null, or $\textit{root1}.\textit{val} \neq \textit{root2}.\textit{val}$, we return `false`;
- Otherwise, we check whether the left subtree of $\textit{root1}$ is symmetric with the right subtree of $\textit{root2}$, and whether the right subtree of $\textit{root1}$ is symmetric with the left subtree of $\textit{root2}$, using recursion.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["调用交叉递归 dfs(root.left, root.right)"]
    A --> B{"两节点均为空?"}
    B -->|"是"| Z(["返回 true"])
    B -->|"否"| C{"单侧为空或两节点值不等?"}
    C -->|"是"| F(["返回 false"])
    C -->|"否"| D["交叉比较 (n1.left, n2.right) 与 (n1.right, n2.left)"]
    D --> E(["返回两侧镜像判定之逻辑与"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[101 Symmetric Tree.js](./101%20Symmetric%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/symmetric-tree/description/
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
 * @return {boolean}
 */
var isSymmetric = function (root) {
  const mirror = (a, b) => {
    if (!a || !b) return a === b;
    return a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left);
  };
  return !root || mirror(root.left, root.right);
};
```

### Go

> 源码：[101 Symmetric Tree.go](./101%20Symmetric%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/symmetric-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isSymmetric(root *TreeNode) bool {
	var dfs func(root1, root2 *TreeNode) bool
	dfs = func(root1, root2 *TreeNode) bool {
		if root1 == root2 {
			return true
		}
		if root1 == nil || root2 == nil || root1.Val != root2.Val {
			return false
		}
		return dfs(root1.Left, root2.Right) && dfs(root1.Right, root2.Left)
	}
	return dfs(root.Left, root.Right)
}
```

### Rust

> 源码：[101 Symmetric Tree.rs](./101%20Symmetric%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/symmetric-tree/description/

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
    pub fn is_symmetric(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        fn dfs(root1: Option<Rc<RefCell<TreeNode>>>, root2: Option<Rc<RefCell<TreeNode>>>) -> bool {
            match (root1, root2) {
                (Some(node1), Some(node2)) => {
                    let node1 = node1.borrow();
                    let node2 = node2.borrow();
                    node1.val == node2.val
                        && dfs(node1.left.clone(), node2.right.clone())
                        && dfs(node1.right.clone(), node2.left.clone())
                }
                (None, None) => true,
                _ => false,
            }
        }

        match root {
            Some(root) => dfs(root.borrow().left.clone(), root.borrow().right.clone()),
            None => true,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #101](https://leetcode.cn/problems/symmetric-tree/description/) · [LeetCode #101](https://leetcode.com/problems/symmetric-tree/description/)。
