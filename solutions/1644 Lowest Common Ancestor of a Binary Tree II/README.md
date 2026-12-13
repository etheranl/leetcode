# [1644. 二叉树的最近公共祖先 II (Lowest Common Ancestor of a Binary Tree II) 🔒](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/) | 源码：[JavaScript](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.js) · [Go](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.go) · [Rust](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.rs)

## 题目描述

<p>给定一棵二叉树的根节点 <code>root</code>，返回给定节点 <code>p</code> 和 <code>q</code> 的最近公共祖先（LCA）节点。如果 <code>p</code> 或 <code>q</code> 之一<strong> 不存在</strong> 于该二叉树中，返回 <code>null</code>。树中的每个节点值都是互不相同的。</p>

<p>根据<a href="https://en.wikipedia.org/wiki/Lowest_common_ancestor" target="_blank">维基百科中对最近公共祖先节点的定义</a>：“两个节点 <code>p</code> 和 <code>q</code> 在二叉树 <code>T</code> 中的最近公共祖先节点是<strong> 后代节点 </strong>中既包括 <code>p</code>&nbsp;又包括&nbsp;<code>q</code>&nbsp;的最深节点（我们允许<strong> 一个节点为自身的一个后代节点 </strong>）”。一个节点 <code>x</code>&nbsp;的<strong> 后代节点 </strong>是节点&nbsp;<code>x</code> 到某一叶节点间的路径中的节点 <code>y</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/binarytree.png" />
<pre>
<b>输入：</b> root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
<b>输出：</b> 3
<b>解释：</b> 节点 5 和 1 的共同祖先节点是 3。</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/binarytree.png" /></p>

<pre>
<b>输入：</b> root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
<b>输出：</b> 5
<b>解释：</b> 节点 5 和 4 的共同祖先节点是 5。根据共同祖先节点的定义，一个节点可以是自身的后代节点。</pre>

<p><strong>示例 3:</strong></p>

<p><img alt="" src="./images/binarytree.png" /></p>

<pre>
<strong>输入：</strong> root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 10
<b>输出：</b> null
<b>解释：</b> 节点 10 不存在于树中，所以返回 null。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是&nbsp;<code>[1, 10<sup>4</sup>]</code></li>
	<li><code>-10<sup>9</sup> &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li>所有节点的值&nbsp;<code>Node.val</code> <strong>互不相同</strong></li>
	<li><code>p != q</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong> 在不检查节点是否存在的情况下，你可以遍历树找出最近公共祖先节点吗？</p>

## 解题思路（中文）

### 方法一：递归（后序遍历）

> **思考**
>
> 与普通 LCA 不同， $p$ 或 $q$ 可能不在树中，必须确认两者都出现才能返回祖先，否则返回空。
>
> 后序递归汇报子树是否包含目标：左右都包含，或一侧包含且当前结点本身是另一目标，则当前即为 LCA。
>
> 函数返回布尔「子树是否命中」，真正的答案写在外部变量 $\textit{ans}$，避免把「找到一个点」误当成祖先。

我们设计一个函数 $\textit{dfs}(\textit{root}, p, q)$，该函数返回以 $\textit{root}$ 为根节点的二叉树中是否包含节点 $p$ 或节点 $q$，如果包含，则返回 `true`，否则返回 `false`。

函数 $\textit{dfs}(\textit{root}, p, q)$ 的递归过程如下：

如果当前节点 $\textit{root}$ 为空，则返回 `false`。

否则，我们递归地遍历左子树和右子树，得到 $l$ 和 $r$，分别表示左子树和右子树中是否包含节点 $p$ 或节点 $q$。

如果 $l$ 和 $r$ 都为 `true`，说明当前节点 $\textit{root}$ 就是我们要找的最近公共祖先节点，将其赋值给变量 $\textit{ans}$。

如果 $l$ 或 $r$ 为 `true`，并且当前节点 $\textit{root}$ 的值等于节点 $p$ 或节点 $q$ 的值，说明当前节点 $\textit{root}$ 就是我们要找的最近公共祖先节点，将其赋值给变量 $\textit{ans}$。

最后，我们判断 $l$ 或 $r$ 是否为 `true`，或者当前节点 $\textit{root}$ 的值是否等于节点 $p$ 或节点 $q$ 的值，如果是，则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion (Postorder Traversal)

> **Thinking**
>
> Unlike the usual LCA, $p$ or $q$ may be absent, so we may return a node only after both are found.
>
> A postorder walk reports whether a subtree contains a target. If both sides do, or one side does and the current node is the other target, the current node is the LCA.
>
> The recursion returns a boolean; the real answer is stored in $\textit{ans}$, so “found one node” is not mistaken for an ancestor.

Define $\textit{dfs}(\textit{root}, p, q)$. It returns whether the subtree rooted at $\textit{root}$ contains node $p$ or node $q$: `true` if either node is present, and `false` otherwise.

The recursion proceeds as follows.

If $\textit{root}$ is null, return `false`.

Otherwise, search the left and right subtrees and obtain $l$ and $r$. They indicate whether the left subtree and the right subtree contain $p$ or $q$.

If both $l$ and $r$ are `true`, $\textit{root}$ is the lowest common ancestor, so assign it to $\textit{ans}$.

If $l$ or $r$ is `true` and the value of $\textit{root}$ equals the value of $p$ or $q$, then $\textit{root}$ is the lowest common ancestor, so assign it to $\textit{ans}$.

Finally, return `true` when $l$ or $r$ is `true`, or when the value of $\textit{root}$ equals the value of $p$ or $q$. Otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树根 root 与结点 p, q"]) --> A["后序 DFS 返回子树是否包含 p 或 q"]
    A --> B["递归遍历左右子树得布尔值 l 与 r"]
    B --> C{"(l 且 r) 或 ((l 或 r) 且当前是 p 或 q)?"}
    C -->|"是"| D["记录外部变量 ans = 当前结点"]
    C -->|"否"| E["不更新 ans"]
    D --> F["向上返回 l 或 r 或当前是否命中 p/q"]
    E --> F
    F --> Z(["若 p 与 q 均出现过返回 ans 否则 null"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1644 Lowest Common Ancestor of a Binary Tree II.js](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/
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
    const dfs = root => {
        if (!root) {
            return false;
        }
        const l = dfs(root.left);
        const r = dfs(root.right);
        if (l && r) {
            ans = root;
        }
        if ((l || r) && (root.val === p?.val || root.val === q?.val)) {
            ans = root;
        }
        return l || r || root.val === p?.val || root.val === q?.val;
    };
    let ans = null;
    dfs(root);
    return ans;
};
```

### Go

> 源码：[1644 Lowest Common Ancestor of a Binary Tree II.go](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func lowestCommonAncestor(root *TreeNode, p *TreeNode, q *TreeNode) *TreeNode {
	var ans *TreeNode
	var dfs func(*TreeNode) bool
	dfs = func(node *TreeNode) bool {
		if node == nil {
			return false
		}
		l := dfs(node.Left)
		r := dfs(node.Right)
		self := (p != nil && node.Val == p.Val) || (q != nil && node.Val == q.Val)
		if (l && r) || ((l || r) && self) {
			ans = node
		}
		return l || r || self
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[1644 Lowest Common Ancestor of a Binary Tree II.rs](./1644%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
        q: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            p_val: i32,
            q_val: i32,
            ans: &mut Option<Rc<RefCell<TreeNode>>>,
        ) -> bool {
            let Some(rc) = node else { return false; };
            let n = rc.borrow();
            let l = dfs(&n.left, p_val, q_val, ans);
            let r = dfs(&n.right, p_val, q_val, ans);
            let is_target = n.val == p_val || n.val == q_val;
            if (l && r) || ((l || r) && is_target) {
                *ans = Some(Rc::clone(rc));
            }
            l || r || is_target
        }

        let (Some(p_rc), Some(q_rc)) = (p, q) else {
            return None;
        };
        let p_val = p_rc.borrow().val;
        let q_val = q_rc.borrow().val;
        let mut ans = None;
        dfs(&root, p_val, q_val, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1644](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/) · [LeetCode #1644](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/)。
