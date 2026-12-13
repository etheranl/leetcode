# [404. 左叶子之和 (Sum of Left Leaves)](https://leetcode.cn/problems/sum-of-left-leaves/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-left-leaves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-left-leaves/description/) | 源码：[JavaScript](./404%20Sum%20of%20Left%20Leaves.js) · [Go](./404%20Sum%20of%20Left%20Leaves.go) · [Rust](./404%20Sum%20of%20Left%20Leaves.rs)

## 题目描述

<p>给定二叉树的根节点&nbsp;<code>root</code>&nbsp;，返回所有左叶子之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/leftsum-tree.jpg" /></p>

<pre>
<strong>输入:</strong> root = [3,9,20,null,null,15,7] 
<strong>输出:</strong> 24 
<strong>解释:</strong> 在这个二叉树中，有两个左叶子，分别是 9 和 15，所以返回 24
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> root = [1]
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点数在&nbsp;<code>[1, 1000]</code>&nbsp;范围内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 需要把「左孩子且为叶子」与普通左子树分开。若对每个节点都再扫一遍子树，会重复访问。
>
> 一次递归即可：右子树一律下探；左孩子若无子女则累加其值，否则继续递归。空树返回 $0$。判定叶子用左右指针同为空，避免额外遍历。

我们首先判断 `root` 是否为空，如果为空则返回 $0$。

否则，我们递归调用 `sumOfLeftLeaves` 函数计算 `root` 的右子树中所有左叶子之和，并将结果赋给答案变量 $\textit{ans}$。然后我们判断 `root` 的左子节点是否存在，如果存在，我们判断其是否为叶子节点，如果是叶子节点，则将其值加到答案变量 $\textit{ans}$ 中，否则我们递归调用 `sumOfLeftLeaves` 函数计算 `root` 的左子树中所有左叶子之和，并将结果加到答案变量 $\textit{ans}$ 中。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A left leaf is a left child with no children, not an arbitrary left subtree. Scanning a subtree from every node would revisit nodes.
>
> One recursion suffices: always walk the right child; if the left child is a leaf, add its value, otherwise recurse. An empty tree contributes $0$. Treating a leaf as both children being null avoids an extra walk.

First, we check if `root` is null. If it is, we return $0$.

Otherwise, we recursively call the `sumOfLeftLeaves` function to calculate the sum of all left leaves in `root`'s right subtree, and assign the result to the answer variable $\textit{ans}$. Then we check if `root`'s left child exists. If it does, we check if it is a leaf node. If it is a leaf node, we add its value to the answer variable $\textit{ans}$. Otherwise, we recursively call the `sumOfLeftLeaves` function to calculate the sum of all left leaves in `root`'s left subtree, and add the result to the answer variable $\textit{ans}$.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A{"当前节点 root 是否为空?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["递归累加右子树的左叶子之和"]
    C --> D{"左子节点存在且左右孩子均为空?"}
    D -->|"是"| E["将左子节点值 val 计入总和"]
    D -->|"否"| F["递归累加左子树的左叶子之和"]
    E --> Z(["返回累计的左叶子总和"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[404 Sum of Left Leaves.js](./404%20Sum%20of%20Left%20Leaves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-left-leaves/description/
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
var sumOfLeftLeaves = function (root) {
  let sum = 0;
  const stack = [[root, false]];
  while (stack.length) {
    const [node, isLeft] = stack.pop();
    if (!node) continue;
    if (!node.left && !node.right && isLeft) sum += node.val;
    stack.push([node.left, true], [node.right, false]);
  }
  return sum;
};
```

### Go

> 源码：[404 Sum of Left Leaves.go](./404%20Sum%20of%20Left%20Leaves.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-left-leaves/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sumOfLeftLeaves(root *TreeNode) int {
	if root == nil {
		return 0
	}
	ans := sumOfLeftLeaves(root.Right)
	if root.Left != nil {
		if root.Left.Left == root.Left.Right {
			ans += root.Left.Val
		} else {
			ans += sumOfLeftLeaves(root.Left)
		}
	}
	return ans
}
```

### Rust

> 源码：[404 Sum of Left Leaves.rs](./404%20Sum%20of%20Left%20Leaves.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-left-leaves/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, is_left: bool) -> i32 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        let left = &node.left;
        let right = &node.right;
        if left.is_none() && right.is_none() {
            if is_left {
                return node.val;
            }
            return 0;
        }
        Self::dfs(left, true) + Self::dfs(right, false)
    }

    pub fn sum_of_left_leaves(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        Self::dfs(&root, false)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #404](https://leetcode.cn/problems/sum-of-left-leaves/description/) · [LeetCode #404](https://leetcode.com/problems/sum-of-left-leaves/description/)。
