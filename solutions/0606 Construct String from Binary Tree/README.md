# [606. 根据二叉树创建字符串 (Construct String from Binary Tree)](https://leetcode.cn/problems/construct-string-from-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-string-from-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-string-from-binary-tree/description/) | 源码：[JavaScript](./606%20Construct%20String%20from%20Binary%20Tree.js) · [Go](./606%20Construct%20String%20from%20Binary%20Tree.go) · [Rust](./606%20Construct%20String%20from%20Binary%20Tree.rs)

## 题目描述

<p>给定二叉树的根节点 <code>root</code>，你的任务是按照一组特定的格式规则创建该树的字符串表示。该表示应基于二叉树的前序遍历，并且必须遵循以下规则：</p>

<ul>
	<li>
	<p><strong>节点表示</strong>：树中的每个节点都应使用其整数值表示。</p>
	</li>
	<li>
	<p><strong>子节点的括号表示</strong>：如果一个节点至少有一个子节点（左子节点或右子节点），则其子节点应使用括号表示。具体来说：</p>
    <ul>
    	<li>如果一个节点存在左子节点，则应将左子节点的表示放在括号中，并紧跟在当前节点的值之后。</li>
    	<li>如果一个节点存在右子节点，则也应将右子节点的表示放在括号中。右子节点对应的括号应位于左子节点对应括号之后。</li>
    </ul>
    </li>
    <li>
    <p><strong>省略空括号</strong>：最终的树字符串表示中，应省略所有空括号对（即 <code>()</code>），但有一种特殊情况除外：当一个节点存在右子节点但不存在左子节点时，必须保留一对空括号，以表示左子节点缺失。这样可以保证字符串表示与原二叉树结构之间的一一对应关系。</p>

    <p>总而言之，当一个节点只有左子节点或者没有任何子节点时，应省略空括号对。但是，当一个节点只有右子节点而没有左子节点时，必须在右子节点的表示之前添加一对空括号，以准确表示树的结构。</p>
    </li>

</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/cons1-tree.jpg" style="padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong> root = [1,2,3,4]
<strong>输出：</strong> "1(2(4))(3)"
<strong>解释：</strong> 原本需要表示为 "1(2(4)())(3()())"，但需要省略所有空括号对。因此最终得到 "1(2(4))(3)"。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/cons2-tree.jpg" style="padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong> root = [1,2,3,null,4]
<strong>输出：</strong> "1(2()(4))(3)"
<strong>解释：</strong> 与第一个示例基本相同，不同之处在于 <code>2</code> 后面的 <code>()</code> 是必须保留的，因为它表示节点 <code>2</code> 不存在左子节点，但存在右子节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量范围为 <code>[1, 10<sup>4</sup>]</code>。</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 前序遍历加括号可以还原结构，但空括号规则不对称：仅有左子树时要写一对括号，仅有右子树时左侧的空括号不能省。
>
> 因此递归按三种情形输出：叶子只写值；无右子树只包左；否则左右都包。这样省略规则与题意一致。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A preorder walk with parentheses can recover the tree, but the empty-parenthesis rule is asymmetric: a missing right child may omit `()`, a missing left child may not.
>
> Recurse in three cases: a leaf is just the value; no right child wraps only the left; otherwise wrap both. That matches the required omission rule.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树节点 root"]) --> A{"节点是否为空?"}
    A -->|"是"| B(["返回空串"])
    A -->|"否"| C{"左右子树均为空?"}
    C -->|"是"| D(["直接返回 val 字符串"])
    C -->|"否"| E{"右子树为空?"}
    E -->|"是"| F(["返回 val(左子树)"])
    E -->|"否"| Z(["返回 val(左子树)(右子树)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[606 Construct String from Binary Tree.js](./606%20Construct%20String%20from%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-string-from-binary-tree/description/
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
 * @return {string}
 */
function tree2str(root) {
    if (root == null) {
        return '';
    }
    if (root.left == null && root.right == null) {
        return `${root.val}`;
    }
    return `${root.val}(${root.left ? tree2str(root.left) : ''})${root.right ? `(${tree2str(root.right)})` : ''}`;
}
```

### Go

> 源码：[606 Construct String from Binary Tree.go](./606%20Construct%20String%20from%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/construct-string-from-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func tree2str(root *TreeNode) string {
	if root == nil {
		return ""
	}
	if root.Left == nil && root.Right == nil {
		return strconv.Itoa(root.Val)
	}
	if root.Right == nil {
		return strconv.Itoa(root.Val) + "(" + tree2str(root.Left) + ")"
	}
	return strconv.Itoa(root.Val) + "(" + tree2str(root.Left) + ")(" + tree2str(root.Right) + ")"
}
```

### Rust

> 源码：[606 Construct String from Binary Tree.rs](./606%20Construct%20String%20from%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-string-from-binary-tree/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, res: &mut String) {
        if let Some(node) = root {
            let node = node.borrow();
            res.push_str(node.val.to_string().as_str());

            if node.left.is_none() && node.right.is_none() {
                return;
            }
            res.push('(');
            if node.left.is_some() {
                Self::dfs(&node.left, res);
            }
            res.push(')');
            if node.right.is_some() {
                res.push('(');
                Self::dfs(&node.right, res);
                res.push(')');
            }
        }
    }

    pub fn tree2str(root: Option<Rc<RefCell<TreeNode>>>) -> String {
        let mut res = String::new();
        Self::dfs(&root, &mut res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #606](https://leetcode.cn/problems/construct-string-from-binary-tree/description/) · [LeetCode #606](https://leetcode.com/problems/construct-string-from-binary-tree/description/)。
