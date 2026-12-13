# [572. 另一棵树的子树 (Subtree of Another Tree)](https://leetcode.cn/problems/subtree-of-another-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`字符串匹配`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/subtree-of-another-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subtree-of-another-tree/description/) | 源码：[JavaScript](./572%20Subtree%20of%20Another%20Tree.js) · [Go](./572%20Subtree%20of%20Another%20Tree.go) · [Rust](./572%20Subtree%20of%20Another%20Tree.rs)

## 题目描述

<div class="original__bRMd">
<div>
<p>给你两棵二叉树 <code>root</code> 和 <code>subRoot</code> 。检验 <code>root</code> 中是否包含和 <code>subRoot</code> 具有相同结构和节点值的子树。如果存在，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>二叉树 <code>tree</code> 的一棵子树包括 <code>tree</code> 的某个节点和这个节点的所有后代节点。<code>tree</code> 也可以看做它自身的一棵子树。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1724998676-cATjhe-image.png" style="width: 532px; height: 400px;" />
<pre>
<strong>输入：</strong>root = [3,4,5,1,2], subRoot = [4,1,2]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1724998698-sEJWnq-image.png" style="width: 502px; height: 458px;" />
<pre>
<strong>输入：</strong>root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>root</code> 树上的节点数量范围是 <code>[1, 2000]</code></li>
	<li><code>subRoot</code> 树上的节点数量范围是 <code>[1, 1000]</code></li>
	<li><code>-10<sup>4</sup> &lt;= root.val &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= subRoot.val &lt;= 10<sup>4</sup></code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 判断 $\textit{subRoot}$ 是否等于 $\textit{root}$ 的某一棵子树。对每个节点做一次树相等比较，最坏 $O(mn)$，在本题规模下可接受。
>
> $\textit{same}$ 同时走两棵树比较结构与值。外层 DFS 在每个节点调用 $\textit{same}$，命中即返回真。先比根再比左右，短路失败分支。

我们定义一个辅助函数 $\textit{same}(p, q)$，用于判断以 $p$ 为根节点的树和以 $q$ 为根节点的树是否相等。如果两棵树的根节点的值相等，并且它们的左子树和右子树也分别相等，那么这两棵树是相等的。

在 $\textit{isSubtree}(\textit{root}, \textit{subRoot})$ 函数中，我们首先判断 $\textit{root}$ 是否为空，如果为空，则返回 $\textit{false}$。否则，我们判断 $\textit{root}$ 和 $\textit{subRoot}$ 是否相等，如果相等，则返回 $\textit{true}$。否则，我们递归地判断 $\textit{root}$ 的左子树和右子树是否包含 $\textit{subRoot}$。

时间复杂度 $O(nm)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是树 $\textit{root}$ 和树 $\textit{subRoot}$ 的节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Ask whether $\textit{subRoot}$ equals some subtree of $\textit{root}$. Comparing at every node is $O(mn)$ in the worst case and fits the limits.
>
> $\textit{same}$ walks two trees together. The outer DFS invokes $\textit{same}$ at each node and returns on the first hit. Compare the root first so mismatches exit early.

We define a helper function $\textit{same}(p, q)$ to determine whether the tree rooted at $p$ and the tree rooted at $q$ are identical. If the root values of the two trees are equal, and their left and right subtrees are also respectively equal, then the two trees are identical.

In the $\textit{isSubtree}(\textit{root}, \textit{subRoot})$ function, we first check if $\textit{root}$ is null. If it is, we return $\textit{false}$. Otherwise, we check if $\textit{root}$ and $\textit{subRoot}$ are identical. If they are, we return $\textit{true}$. Otherwise, we recursively check if the left or right subtree of $\textit{root}$ contains $\textit{subRoot}$.

The time complexity is $O(nm)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of nodes in the trees $\textit{root}$ and $\textit{subRoot}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 root 与 subRoot"]) --> A{"root 是否为空?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C{"same(root, subRoot) 两树全等?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E["递归检查左子树或右子树是否包含 subRoot"]
    E --> Z(["返回递归匹配结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[572 Subtree of Another Tree.js](./572%20Subtree%20of%20Another%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subtree-of-another-tree/description/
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
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function (root, subRoot) {
  const same = (a, b) => {
    if (!a || !b) return a === b;
    return a.val === b.val && same(a.left, b.left) && same(a.right, b.right);
  };
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (same(node, subRoot)) return true;
    stack.push(node.left, node.right);
  }
  return false;
};
```

### Go

> 源码：[572 Subtree of Another Tree.go](./572%20Subtree%20of%20Another%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/subtree-of-another-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
	var same func(p, q *TreeNode) bool
	same = func(p, q *TreeNode) bool {
		if p == nil || q == nil {
			return p == q
		}
		return p.Val == q.Val && same(p.Left, q.Left) && same(p.Right, q.Right)
	}
	if root == nil {
		return false
	}
	return same(root, subRoot) || isSubtree(root.Left, subRoot) || isSubtree(root.Right, subRoot)
}
```

### Rust

> 源码：[572 Subtree of Another Tree.rs](./572%20Subtree%20of%20Another%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/subtree-of-another-tree/description/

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
    pub fn is_subtree(
        root: Option<Rc<RefCell<TreeNode>>>,
        sub_root: Option<Rc<RefCell<TreeNode>>>,
    ) -> bool {
        if root.is_none() {
            return false;
        }
        Self::same(&root, &sub_root)
            || Self::is_subtree(
                root.as_ref().unwrap().borrow().left.clone(),
                sub_root.clone(),
            )
            || Self::is_subtree(
                root.as_ref().unwrap().borrow().right.clone(),
                sub_root.clone(),
            )
    }

    fn same(p: &Option<Rc<RefCell<TreeNode>>>, q: &Option<Rc<RefCell<TreeNode>>>) -> bool {
        match (p, q) {
            (None, None) => true,
            (Some(p), Some(q)) => {
                let p = p.borrow();
                let q = q.borrow();
                p.val == q.val && Self::same(&p.left, &q.left) && Self::same(&p.right, &q.right)
            }
            _ => false,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #572](https://leetcode.cn/problems/subtree-of-another-tree/description/) · [LeetCode #572](https://leetcode.com/problems/subtree-of-another-tree/description/)。
