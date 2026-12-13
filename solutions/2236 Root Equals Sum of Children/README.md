# [2236. 判断根结点是否等于子结点之和 (Root Equals Sum of Children)](https://leetcode.cn/problems/root-equals-sum-of-children/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/root-equals-sum-of-children/description/) · [LeetCode 英文题面](https://leetcode.com/problems/root-equals-sum-of-children/description/) | 源码：[JavaScript](./2236%20Root%20Equals%20Sum%20of%20Children.js) · [Go](./2236%20Root%20Equals%20Sum%20of%20Children.go) · [Rust](./2236%20Root%20Equals%20Sum%20of%20Children.rs)

## 题目描述

<p>给你一个 <strong>二叉树 </strong>的根结点&nbsp;<code>root</code>，该二叉树由恰好&nbsp;<code>3</code>&nbsp;个结点组成：根结点、左子结点和右子结点。</p>

<p>如果根结点值等于两个子结点值之和，返回&nbsp;<code>true</code>&nbsp;，否则返回<em>&nbsp;</em><code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/graph3drawio.png" style="width: 281px; height: 199px;" />
<pre>
<strong>输入：</strong>root = [10,4,6]
<strong>输出：</strong>true
<strong>解释：</strong>根结点、左子结点和右子结点的值分别是 10 、4 和 6 。
由于 10 等于 4 + 6 ，因此返回 true 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/graph3drawio-1.png" style="width: 281px; height: 199px;" />
<pre>
<strong>输入：</strong>root = [5,3,1]
<strong>输出：</strong>false
<strong>解释：</strong>根结点、左子结点和右子结点的值分别是 5 、3 和 1 。
由于 5 不等于 3 + 1 ，因此返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树只包含根结点、左子结点和右子结点</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接判断

> **思考**
>
> 树恰好三个节点。只需比较根值是否等于左右孩子之和，常数时间即可，不必遍历或递归。

我们直接判断根节点的值是否等于左右子节点的值之和即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The tree has exactly three nodes. Compare the root with the sum of its two children; no traversal is needed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三节点二叉树 root"]) --> A["分别读取根与左右子节点值"]
    A --> B["计算左右子节点值之和 sum = left.val + right.val"]
    B --> C{"root.val = sum?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2236 Root Equals Sum of Children.js](./2236%20Root%20Equals%20Sum%20of%20Children.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/root-equals-sum-of-children/description/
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
function checkTree(root) {
    return root.val === root.left.val + root.right.val;
}
```

### Go

> 源码：[2236 Root Equals Sum of Children.go](./2236%20Root%20Equals%20Sum%20of%20Children.go)

```go
// @desc see:https://leetcode.com/problems/root-equals-sum-of-children/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func checkTree(root *TreeNode) bool {
	return root.Val == root.Left.Val+root.Right.Val
}
```

### Rust

> 源码：[2236 Root Equals Sum of Children.rs](./2236%20Root%20Equals%20Sum%20of%20Children.rs)

```rust
// @desc see:https://leetcode.com/problems/root-equals-sum-of-children/description/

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
    pub fn check_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        let node = root.as_ref().unwrap().borrow();
        let left = node.left.as_ref().unwrap().borrow().val;
        let right = node.right.as_ref().unwrap().borrow().val;
        node.val == left + right
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2236](https://leetcode.cn/problems/root-equals-sum-of-children/description/) · [LeetCode #2236](https://leetcode.com/problems/root-equals-sum-of-children/description/)。
