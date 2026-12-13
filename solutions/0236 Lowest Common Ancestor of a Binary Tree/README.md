# [236. 二叉树的最近公共祖先 (Lowest Common Ancestor of a Binary Tree)](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/) | 源码：[JavaScript](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.js) · [Go](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.go) · [Rust](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一个二叉树, 找到该树中两个指定节点的最近公共祖先。</p>

<p><a href="https://baike.baidu.com/item/%E6%9C%80%E8%BF%91%E5%85%AC%E5%85%B1%E7%A5%96%E5%85%88/8918834?fr=aladdin" target="_blank">百度百科</a>中最近公共祖先的定义为：“对于有根树 T 的两个节点 p、q，最近公共祖先表示为一个节点 x，满足 x 是 p、q 的祖先且 x 的深度尽可能大（<strong>一个节点也可以是它自己的祖先</strong>）。”</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/binarytree.png" style="width: 200px; height: 190px;" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
<strong>输出：</strong>3
<strong>解释：</strong>节点 <code>5 </code>和节点 <code>1 </code>的最近公共祖先是节点 <code>3 。</code>
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/binarytree.png" style="width: 200px; height: 190px;" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
<strong>输出：</strong>5
<strong>解释：</strong>节点 <code>5 </code>和节点 <code>4 </code>的最近公共祖先是节点 <code>5 。</code>因为根据定义最近公共祖先节点可以为节点本身。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1,2], p = 1, q = 2
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[2, 10<sup>5</sup>]</code> 内。</li>
	<li><code>-10<sup>9</sup> <= Node.val <= 10<sup>9</sup></code></li>
	<li>所有 <code>Node.val</code> <code>互不相同</code> 。</li>
	<li><code>p != q</code></li>
	<li><code>p</code> 和 <code>q</code> 均存在于给定的二叉树中。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 普通二叉树没有有序性，不能按值决定方向。LCA 是同时覆盖 $p$ 与 $q$ 的最深结点。
>
> 后序递归：子树中找到目标则上送该结点；左右都非空则当前根为 LCA，否则上送非空一侧。

我们递归遍历二叉树：

如果当前节点为空或者等于 $p$ 或者 $q$，则返回当前节点；

否则，我们递归遍历左右子树，将返回的结果分别记为 $\textit{left}$ 和 $\textit{right}$。如果 $\textit{left}$ 和 $\textit{right}$ 都不为空，则说明 $p$ 和 $q$ 分别在左右子树中，因此当前节点即为最近公共祖先；如果 $\textit{left}$ 和 $\textit{right}$ 中只有一个不为空，返回不为空的那个。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A general binary tree has no key order, so we cannot walk by value. The LCA is the deepest node that covers both $p$ and $q$.
>
> A postorder recursion returns a found node from a subtree. If both sides are non-empty the current root is the LCA; otherwise we pass up the non-empty side.

We recursively traverse the binary tree:

If the current node is null or equals to $p$ or $q$, then we return the current node;

Otherwise, we recursively traverse the left and right subtrees, and record the returned results as $\textit{left}$ and $\textit{right}$. If both $\textit{left}$ and $\textit{right}$ are not null, it means that $p$ and $q$ are in the left and right subtrees respectively, so the current node is the nearest common ancestor; If only one of $\textit{left}$ and $\textit{right}$ is not null, we return the one that is not null.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根与节点 p, q"]) --> A{"root 为空或等于 p 或 q ?"}
    A -->|"是"| B(["直接返回 root"])
    A -->|"否"| C["后序递归左右子树得 left 与 right"]
    C --> D{"left 与 right 均非空?"}
    D -->|"是"| Z(["p, q 分居两侧, 返回 root"])
    D -->|"否"| E(["返回 left 与 right 中非空的一侧"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[236 Lowest Common Ancestor of a Binary Tree.js](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q), right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
};
```

### Go

> 源码：[236 Lowest Common Ancestor of a Binary Tree.go](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}
	left := lowestCommonAncestor(root.Left, p, q)
	right := lowestCommonAncestor(root.Right, p, q)
	if left != nil && right != nil {
		return root
	}
	if left != nil {
		return left
	}
	return right
}
```

### Rust

> 源码：[236 Lowest Common Ancestor of a Binary Tree.rs](./236%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/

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
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
        q: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        if root.is_none() || root == p || root == q {
            return root;
        }
        let left = Self::lowest_common_ancestor(
            root.as_ref().unwrap().borrow().left.clone(),
            p.clone(),
            q.clone(),
        );
        let right = Self::lowest_common_ancestor(
            root.as_ref().unwrap().borrow().right.clone(),
            p.clone(),
            q.clone(),
        );
        if left.is_some() && right.is_some() {
            return root;
        }
        if left.is_none() {
            return right;
        }
        return left;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #236](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/description/) · [LeetCode #236](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/)。
