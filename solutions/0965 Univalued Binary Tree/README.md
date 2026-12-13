# [965. 单值二叉树 (Univalued Binary Tree)](https://leetcode.cn/problems/univalued-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/univalued-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/univalued-binary-tree/description/) | 源码：[JavaScript](./965%20Univalued%20Binary%20Tree.js) · [Go](./965%20Univalued%20Binary%20Tree.go) · [Rust](./965%20Univalued%20Binary%20Tree.rs)

## 题目描述

<p>如果二叉树每个节点都具有相同的值，那么该二叉树就是<em>单值</em>二叉树。</p>

<p>只有给定的树是单值二叉树时，才返回&nbsp;<code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/screen-shot-2018-12-25-at-50104-pm.png" style="height: 159px; width: 200px;"></p>

<pre><strong>输入：</strong>[1,1,1,1,1,null,1]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/screen-shot-2018-12-25-at-50050-pm.png" style="height: 158px; width: 200px;"></p>

<pre><strong>输入：</strong>[2,2,2,5,2]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li>给定树的节点数范围是&nbsp;<code>[1, 100]</code>。</li>
	<li>每个节点的值都是整数，范围为&nbsp;<code>[0, 99]</code>&nbsp;。</li>
</ol>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 判断整棵树结点值是否全相同。记下根值 $x$，DFS 要求每个结点都等于 $x$，空结点视为成立。

我们记根节点的值为 $x$，然后设计一个函数 $\textit{dfs}(\textit{root})$，它表示当前节点的值是否等于 $x$，并且它的左右子树也是单值二叉树。

在函数 $\textit{dfs}(\textit{root})$ 中，如果当前节点为空，那么返回 $\textit{true}$，否则，如果当前节点的值等于 $x$，并且它的左右子树也是单值二叉树，那么返回 $\textit{true}$，否则返回 $\textit{false}$。

在主函数中，我们调用 $\textit{dfs}(\textit{root})$，并返回结果。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中的节点数目。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Check that every node shares one value. Remember the root $x$ and DFS, requiring each node to equal $x$. A null child is vacuously true.

We denote the value of the root node as $x$, and then design a function $\textit{dfs}(\textit{root})$, which indicates whether the current node's value is equal to $x$ and its left and right subtrees are also univalued binary trees.

In the function $\textit{dfs}(\textit{root})$, if the current node is null, return $\textit{true}$; otherwise, if the current node's value is equal to $x$ and its left and right subtrees are also univalued binary trees, return $\textit{true}$; otherwise, return $\textit{false}$.

In the main function, we call $\textit{dfs}(\textit{root})$ and return the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["记录基准值 x = root.val"]
    A --> B{"当前节点 node 为空?"}
    B -->|"是"| T(["返回 true"])
    B -->|"否"| C{"node.val == x?"}
    C -->|"否"| F(["返回 false"])
    C -->|"是"| D["递归检验左子树与右子树均单值"]
    D --> Z(["返回左右子树校验结果的逻辑与"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[965 Univalued Binary Tree.js](./965%20Univalued%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/univalued-binary-tree/description/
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
function isUnivalTree(root) {
    const x = root.val;
    const dfs = (root)=>{
        if (!root) {
            return true;
        }
        return root.val === x && dfs(root.left) && dfs(root.right);
    };
    return dfs(root);
}
```

### Go

> 源码：[965 Univalued Binary Tree.go](./965%20Univalued%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/univalued-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isUnivalTree(root *TreeNode) bool {
	x := root.Val
	var dfs func(*TreeNode) bool
	dfs = func(root *TreeNode) bool {
		if root == nil {
			return true
		}
		return root.Val == x && dfs(root.Left) && dfs(root.Right)
	}
	return dfs(root)
}
```

### Rust

> 源码：[965 Univalued Binary Tree.rs](./965%20Univalued%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/univalued-binary-tree/description/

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
    pub fn is_unival_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        let x = root.as_ref().unwrap().borrow().val;

        fn dfs(node: Option<Rc<RefCell<TreeNode>>>, x: i32) -> bool {
            if let Some(n) = node {
                let n = n.borrow();
                n.val == x && dfs(n.left.clone(), x) && dfs(n.right.clone(), x)
            } else {
                true
            }
        }

        dfs(root, x)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #965](https://leetcode.cn/problems/univalued-binary-tree/description/) · [LeetCode #965](https://leetcode.com/problems/univalued-binary-tree/description/)。
