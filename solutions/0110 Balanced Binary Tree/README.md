# [110. 平衡二叉树 (Balanced Binary Tree)](https://leetcode.cn/problems/balanced-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/balanced-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/balanced-binary-tree/description/) | 源码：[JavaScript](./110%20Balanced%20Binary%20Tree.js) · [Go](./110%20Balanced%20Binary%20Tree.go) · [Rust](./110%20Balanced%20Binary%20Tree.rs)

## 题目描述

<p>给定一个二叉树，判断它是否是 <span data-keyword="height-balanced">平衡二叉树</span> &nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/balance_1.jpg" style="width: 342px; height: 221px;" />
<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/balance_2.jpg" style="width: 452px; height: 301px;" />
<pre>
<strong>输入：</strong>root = [1,2,2,3,3,null,null,4,4]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在范围 <code>[0, 5000]</code> 内</li>
	<li><code>-10<sup>4</sup> &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：自底向上的递归

> **思考**
>
> 若对每个节点单独再算一遍左右高度，同一子树会被重复访问，最坏 $O(n^2)$； $n \le 5000$ 偏紧。
>
> 平衡性可以由高度顺便判定：自底向上返回高度，若某棵子树已不平衡则向上传递失败标记。一次后序遍历即可同时得到高度与是否平衡。

定义函数 $\textit{height}(\textit{root})$ 计算二叉树的高度，处理逻辑如下：

- 如果二叉树 $\textit{root}$ 为空，返回 $0$。
- 否则，递归计算左右子树的高度，分别为 $l$ 和 $r$。如果 $l$ 或 $r$ 为 $-1$，或者 $l$ 和 $r$ 的差的绝对值大于 $1$，则返回 $-1$，否则返回 $\max(l, r) + 1$。

那么，如果函数 $\textit{height}(\textit{root})$ 返回的是 $-1$，则说明二叉树 $\textit{root}$ 不是平衡二叉树，否则是平衡二叉树。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Bottom-Up Recursion

> **Thinking**
>
> Computing left and right heights from scratch at every node revisits the same subtrees and can hit $O(n^2)$; $n \le 5000$ is tight.
>
> Balance can be decided while computing height. A bottom-up pass returns the height, or a failure sentinel if a subtree is already unbalanced. One postorder walk answers both questions.

We define a function $\textit{height}(\textit{root})$ to calculate the height of a binary tree, with the following logic:

- If the binary tree $\textit{root}$ is null, return $0$.
- Otherwise, recursively calculate the heights of the left and right subtrees, denoted as $l$ and $r$ respectively. If either $l$ or $r$ is $-1$, or the absolute difference between $l$ and $r$ is greater than $1$, then return $-1$. Otherwise, return $\max(l, r) + 1$.

Therefore, if the function $\textit{height}(\textit{root})$ returns $-1$, it means the binary tree $\textit{root}$ is not balanced. Otherwise, it is balanced.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["自底向上调用 height(node)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回高度 0"])
    B -->|"否"| D["递归求左右子树高度 l 与 r"]
    D --> E{"l 或 r 为 -1 或 |l - r| 大于 1?"}
    E -->|"是"| F(["向上返回失衡标记 -1"])
    E -->|"否"| G(["返回高度 max(l, r) + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[110 Balanced Binary Tree.js](./110%20Balanced%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/balanced-binary-tree/description/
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
var isBalanced = function (root) {
  const height = (node) => {
    if (!node) return 0;
    const left = height(node.left);
    if (left < 0) return -1;
    const right = height(node.right);
    if (right < 0 || Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  };
  return height(root) >= 0;
};
```

### Go

> 源码：[110 Balanced Binary Tree.go](./110%20Balanced%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/balanced-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isBalanced(root *TreeNode) bool {
	var height func(*TreeNode) int
	height = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := height(root.Left), height(root.Right)
		if l == -1 || r == -1 || abs(l-r) > 1 {
			return -1
		}
		if l > r {
			return 1 + l
		}
		return 1 + r
	}
	return height(root) >= 0
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[110 Balanced Binary Tree.rs](./110%20Balanced%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/balanced-binary-tree/description/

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
    pub fn is_balanced(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        Self::dfs(&root) > -1
    }

    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        let left = Self::dfs(&node.left);
        let right = Self::dfs(&node.right);
        if left == -1 || right == -1 || (left - right).abs() > 1 {
            return -1;
        }
        1 + left.max(right)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #110](https://leetcode.cn/problems/balanced-binary-tree/description/) · [LeetCode #110](https://leetcode.com/problems/balanced-binary-tree/description/)。
