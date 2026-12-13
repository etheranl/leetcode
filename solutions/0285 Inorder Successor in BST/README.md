# [285. 二叉搜索树中的中序后继 (Inorder Successor in BST) 🔒](https://leetcode.cn/problems/inorder-successor-in-bst/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/inorder-successor-in-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/inorder-successor-in-bst/description/) | 源码：[JavaScript](./285%20Inorder%20Successor%20in%20BST.js) · [Go](./285%20Inorder%20Successor%20in%20BST.go) · [Rust](./285%20Inorder%20Successor%20in%20BST.rs)

## 题目描述

<p>给定一棵二叉搜索树和其中的一个节点 <code>p</code> ，找到该节点在树中的中序后继。如果节点没有中序后继，请返回 <code>null</code> 。</p>

<p>节点 <code>p</code> 的后继是值比 <code>p.val</code> 大的节点中键值最小的节点。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/285_example_1.png" style="height: 117px; width: 122px;" /></p>

<pre>
<strong>输入：</strong>root = [2,1,3], p = 1
<strong>输出：</strong>2
<strong>解释：</strong>这里 1 的中序后继是 2。请注意 p 和返回值都应是 TreeNode 类型。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/285_example_2.png" style="height: 229px; width: 246px;" /></p>

<pre>
<strong>输入：</strong>root = [5,3,6,2,4,null,null,1], p = 6
<strong>输出：</strong>null
<strong>解释：</strong>因为给出的节点没有中序后继，所以答案就返回 <code>null 了。</code>
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内。</li>
	<li><code>-10<sup>5</sup> <= Node.val <= 10<sup>5</sup></code></li>
	<li>树中各节点的值均保证唯一。</li>
</ul>

## 解题思路（中文）

### 方法一：二分搜索

> **思考**
>
> 中序后继是值大于 $p$ 的最小结点。BST 上可像二分一样走：当前值大于 $p$ 则它是候选并转向左，否则转向右。
>
> 走完整条路径后记下的候选即为后继，高度时间内完成。

二叉搜索树的中序遍历是一个升序序列，因此可以使用二分搜索的方法。

二叉搜索树节点 $p$ 的中序后继节点满足：

1. 中序后继的节点值大于 $p$ 的节点值
2. 中序后继是所有大于 $p$ 的节点中值最小的节点

因此，对于当前节点 $\textit{root}$，如果 $\textit{root}.\textit{val} \gt p.\textit{val}$，则 $\textit{root}$ 可能是 $p$ 的中序后继节点，将 $\textit{root}$ 记为 $\textit{ans}$，然后搜索左子树，即 $\textit{root} = \textit{root}.\textit{left}$；如果 $\textit{root}.\textit{val} \leq p.\textit{val}$，则 $\textit{root}$ 不能是 $p$ 的中序后继节点，搜索右子树，即 $\textit{root} = \textit{root}.\textit{right}$。

时间复杂度 $O(h)$，空间复杂度 $O(1)$。其中 $h$ 为二叉搜索树的高度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The inorder successor is the smallest key greater than $p$. On a BST we walk as in binary search: if the current key is larger it is a candidate and we go left; otherwise we go right.
>
> The last candidate on that path is the successor, in time proportional to the height.

The in-order traversal of a binary search tree is an ascending sequence, so we can use the binary search method.

The in-order successor node of a binary search tree node $p$ satisfies:

1. The value of the in-order successor node is greater than the value of node $p$.
2. The in-order successor is the node with the smallest value among all nodes greater than $p$.

Therefore, for the current node $\textit{root}$, if $\textit{root}.\textit{val} > p.\textit{val}$, then $\textit{root}$ could be the in-order successor of $p$. We record $\textit{root}$ as $\textit{ans}$ and then search the left subtree, i.e., $\textit{root} = \textit{root}.\textit{left}$. If $\textit{root}.\textit{val} \leq p.\textit{val}$, then $\textit{root}$ cannot be the in-order successor of $p$, and we search the right subtree, i.e., $\textit{root} = \textit{root}.\textit{right}$.

The time complexity is $O(h)$, and the space complexity is $O(1)$, where $h$ is the height of the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root 与目标节点 p"]) --> A["初始化候选后继 ans = null"]
    A --> B{"root 非空?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"root.val 大于 p.val?"}
    C -->|"是"| D["更新候选 ans = root, 向左子树 root = root.left"]
    C -->|"否"| E["向右子树移动 root = root.right"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[285 Inorder Successor in BST.js](./285%20Inorder%20Successor%20in%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/inorder-successor-in-bst/description/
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
 * @return {TreeNode}
 */
var inorderSuccessor = function (root, p) {
    let ans = null;
    while (root) {
        if (root.val > p.val) {
            ans = root;
            root = root.left;
        } else {
            root = root.right;
        }
    }
    return ans;
};
```

### Go

> 源码：[285 Inorder Successor in BST.go](./285%20Inorder%20Successor%20in%20BST.go)

```go
// @desc see:https://leetcode.com/problems/inorder-successor-in-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func inorderSuccessor(root *TreeNode, p *TreeNode) (ans *TreeNode) {
	for root != nil {
		if root.Val > p.Val {
			ans = root
			root = root.Left
		} else {
			root = root.Right
		}
	}
	return
}
```

### Rust

> 源码：[285 Inorder Successor in BST.rs](./285%20Inorder%20Successor%20in%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/inorder-successor-in-bst/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn inorder_successor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let p_val = p?.borrow().val;
        let mut ans = None;
        let mut curr = root;
        while let Some(rc) = curr {
            let (val, left, right) = {
                let n = rc.borrow();
                (n.val, n.left.clone(), n.right.clone())
            };
            if val > p_val {
                ans = Some(rc);
                curr = left;
            } else {
                curr = right;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #285](https://leetcode.cn/problems/inorder-successor-in-bst/description/) · [LeetCode #285](https://leetcode.com/problems/inorder-successor-in-bst/description/)。
