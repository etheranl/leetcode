# [998. 最大二叉树 II (Maximum Binary Tree II)](https://leetcode.cn/problems/maximum-binary-tree-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-binary-tree-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-binary-tree-ii/description/) | 源码：[JavaScript](./998%20Maximum%20Binary%20Tree%20II.js) · [Go](./998%20Maximum%20Binary%20Tree%20II.go) · [Rust](./998%20Maximum%20Binary%20Tree%20II.rs)

## 题目描述

<p><strong>最大树</strong> 定义：一棵树，并满足：其中每个节点的值都大于其子树中的任何其他值。</p>

<p>给你最大树的根节点 <code>root</code> 和一个整数 <code>val</code> 。</p>

<p>就像 <a href="https://leetcode.cn/problems/maximum-binary-tree/" target="_blank">之前的问题</a> 那样，给定的树是利用 <code>Construct(a)</code>&nbsp;例程从列表&nbsp;<code>a</code>（<code>root = Construct(a)</code>）递归地构建的：</p>

<ul>
	<li>如果 <code>a</code> 为空，返回&nbsp;<code>null</code> 。</li>
	<li>否则，令&nbsp;<code>a[i]</code> 作为 <code>a</code> 的最大元素。创建一个值为&nbsp;<code>a[i]</code>&nbsp;的根节点 <code>root</code> 。</li>
	<li><code>root</code>&nbsp;的左子树将被构建为&nbsp;<code>Construct([a[0], a[1], ..., a[i - 1]])</code> 。</li>
	<li><code>root</code>&nbsp;的右子树将被构建为&nbsp;<code>Construct([a[i + 1], a[i + 2], ..., a[a.length - 1]])</code> 。</li>
	<li>返回&nbsp;<code>root</code> 。</li>
</ul>

<p>请注意，题目没有直接给出 <code>a</code> ，只是给出一个根节点&nbsp;<code>root = Construct(a)</code> 。</p>

<p>假设 <code>b</code> 是 <code>a</code> 的副本，并在末尾附加值 <code>val</code>。题目数据保证 <code>b</code> 中的值互不相同。</p>

<p>返回&nbsp;<code>Construct(b)</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/maximum-binary-tree-1-1.png" style="height: 160px; width: 159px;" /><img alt="" src="./images/maximum-binary-tree-1-2.png" style="height: 160px; width: 169px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [4,1,3,null,null,2], val = 5
<strong>输出：</strong>[5,4,null,1,3,null,null,2]
<strong>解释：</strong>a = [1,4,2,3], b = [1,4,2,3,5]</pre>

<p><strong>示例 2：<br />
<img alt="" src="./images/maximum-binary-tree-2-1.png" style="height: 160px; width: 180px;" /><img alt="" src="./images/maximum-binary-tree-2-2.png" style="height: 160px; width: 214px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [5,2,4,null,1], val = 3
<strong>输出：</strong>[5,2,4,null,1,null,3]
<strong>解释：</strong>a = [2,1,5,4], b = [2,1,5,4,3]</pre>

<p><strong>示例 3：<br />
<img alt="" src="./images/maximum-binary-tree-3-1.png" style="height: 160px; width: 180px;" /><img alt="" src="./images/maximum-binary-tree-3-2.png" style="height: 160px; width: 201px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [5,2,3,null,1], val = 4
<strong>输出：</strong>[5,2,4,null,1,3]
<strong>解释：</strong>a = [2,1,5,3], b = [2,1,5,3,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 100]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 100</code></li>
	<li>树中的所有值 <strong>互不相同</strong></li>
	<li><code>1 &lt;= val &lt;= 100</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 在最大二叉树对应的数组末尾追加 $\textit{val}$ 再重建。 $\textit{val}$ 若大于根则成为新根，原树作左子树；否则 $\textit{val}$ 只可能落在右脊上。沿右子树递归插入即可。

如果 $\textit{val}$ 是最大数，那么将 $\textit{val}$ 作为新的根节点， $\textit{root}$ 作为新的根节点的左子树。

如果 $\textit{val}$ 不是最大数，由于 $\textit{val}$ 是在最后追加的数，那么一定是在 $\textit{root}$ 的右边，所以将 $\textit{val}$ 作为新节点插入 $\textit{root}$ 的右子树即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Append $\textit{val}$ to the array that built this maximum tree and rebuild. If $\textit{val}$ exceeds the root it becomes the new root with the old tree on the left; otherwise $\textit{val}$ can only sit on the right spine. Recurse down the right child.

If $\textit{val}$ is the maximum number, then make $\textit{val}$ the new root node, and $\textit{root}$ the left subtree of the new root node.

If $\textit{val}$ is not the maximum number, since $\textit{val}$ is the last appended number, it must be on the right side of $\textit{root}$. Therefore, we can insert $\textit{val}$ as a new node into the right subtree of $\textit{root}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入最大树 root 与 val"]) --> A{"root 为空或 val 大于 root.val?"}
    A -->|"是"| B["新建节点 node(val), 令 node.left = root"]
    B --> Z(["返回 node"])
    A -->|"否"| C["递归 root.right = insert(root.right, val)"]
    C --> D(["返回 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[998 Maximum Binary Tree II.js](./998%20Maximum%20Binary%20Tree%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-binary-tree-ii/description/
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
 * @param {number} val
 * @return {TreeNode}
 */
function insertIntoMaxTree(root, val) {
    if (!root || root.val < val) {
        return new TreeNode(val, root);
    }
    root.right = insertIntoMaxTree(root.right, val);
    return root;
}
```

### Go

> 源码：[998 Maximum Binary Tree II.go](./998%20Maximum%20Binary%20Tree%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-binary-tree-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func insertIntoMaxTree(root *TreeNode, val int) *TreeNode {
	if root == nil || root.Val < val {
		return &TreeNode{val, root, nil}
	}
	root.Right = insertIntoMaxTree(root.Right, val)
	return root
}
```

### Rust

> 源码：[998 Maximum Binary Tree II.rs](./998%20Maximum%20Binary%20Tree%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-binary-tree-ii/description/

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
    pub fn insert_into_max_tree(
        mut root: Option<Rc<RefCell<TreeNode>>>,
        val: i32,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        if root.is_none() || root.as_ref().unwrap().as_ref().borrow().val < val {
            return Some(Rc::new(RefCell::new(TreeNode {
                val,
                left: root.take(),
                right: None,
            })));
        }
        {
            let mut root = root.as_ref().unwrap().as_ref().borrow_mut();
            root.right = Self::insert_into_max_tree(root.right.take(), val);
        }
        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #998](https://leetcode.cn/problems/maximum-binary-tree-ii/description/) · [LeetCode #998](https://leetcode.com/problems/maximum-binary-tree-ii/description/)。
