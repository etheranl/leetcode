# [145. 二叉树的后序遍历 (Binary Tree Postorder Traversal)](https://leetcode.cn/problems/binary-tree-postorder-traversal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-postorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-postorder-traversal/description/) | 源码：[JavaScript](./145%20Binary%20Tree%20Postorder%20Traversal.js) · [Go](./145%20Binary%20Tree%20Postorder%20Traversal.go) · [Rust](./145%20Binary%20Tree%20Postorder%20Traversal.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，返回其节点值的 <strong>后序遍历 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [1,null,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>[3,2,1]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-2024-08-29-202743.png" style="width: 200px; height: 264px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [1,2,3,4,5,null,8,null,null,6,7,9]</span></p>

<p><span class="example-io"><b>输出：</b>[4,6,7,5,2,9,8,3,1]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tree_2.png" style="width: 350px; height: 286px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = []</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [1]</span></p>

<p><span class="example-io"><b>输出：</b>[1]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[0, 100]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>递归算法很简单，你可以通过迭代算法完成吗？</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 后序是「左、右、根」。递归先走完左右再记录根。 $n\le 100$，递归栈可以接受。进阶要求迭代。

我们先递归左右子树，然后再访问根节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数，空间复杂度主要取决于递归调用的栈空间。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Postorder is left, right, root. Recurse on both children, then record the root. $n\le 100$, so recursion is fine. The follow-up asks for iteration.

We first recursively traverse the left and right subtrees, then visit the root node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree. The space complexity mainly depends on the stack space used for recursive calls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树节点 root"]) --> A{"root 是否为空?"}
    A -->|"是"| Z(["直接返回"])
    A -->|"否"| B["递归后序遍历左子树 root.left"]
    B --> C["递归后序遍历右子树 root.right"]
    C --> D["最后记录根节点值 root.val"]
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[145 Binary Tree Postorder Traversal.js](./145%20Binary%20Tree%20Postorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-postorder-traversal/description/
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
 * @return {number[]}
 */
var postorderTraversal = function (root) {
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return result.reverse();
};
```

### Go

> 源码：[145 Binary Tree Postorder Traversal.go](./145%20Binary%20Tree%20Postorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-postorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func postorderTraversal(root *TreeNode) (ans []int) {
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		dfs(root.Right)
		ans = append(ans, root.Val)
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[145 Binary Tree Postorder Traversal.rs](./145%20Binary%20Tree%20Postorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-postorder-traversal/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, ans: &mut Vec<i32>) {
        if root.is_none() {
            return;
        }
        let node = root.as_ref().unwrap().borrow();
        Self::dfs(&node.left, ans);
        Self::dfs(&node.right, ans);
        ans.push(node.val);
    }

    pub fn postorder_traversal(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        let mut ans = vec![];
        Self::dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #145](https://leetcode.cn/problems/binary-tree-postorder-traversal/description/) · [LeetCode #145](https://leetcode.com/problems/binary-tree-postorder-traversal/description/)。
