# [783. 二叉搜索树节点最小距离 (Minimum Distance Between BST Nodes)](https://leetcode.cn/problems/minimum-distance-between-bst-nodes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-distance-between-bst-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-distance-between-bst-nodes/description/) | 源码：[JavaScript](./783%20Minimum%20Distance%20Between%20BST%20Nodes.js) · [Go](./783%20Minimum%20Distance%20Between%20BST%20Nodes.go) · [Rust](./783%20Minimum%20Distance%20Between%20BST%20Nodes.rs)

## 题目描述

<p>给你一个二叉搜索树的根节点 <code>root</code> ，返回 <strong>树中任意两不同节点值之间的最小差值</strong> 。</p>

<p>差值是一个正数，其数值等于两值之差的绝对值。</p>

<p>&nbsp;</p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>
<img alt="" src="./images/bst1.jpg" style="width: 292px; height: 301px;" />
<pre>
<strong>输入：</strong>root = [4,2,6,1,3]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/bst2.jpg" style="width: 282px; height: 301px;" />
<pre>
<strong>输入：</strong>root = [1,0,48,null,null,12,49]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目范围是 <code>[2, 100]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与 530：<a href="https://leetcode.cn/problems/minimum-absolute-difference-in-bst/">https://leetcode.cn/problems/minimum-absolute-difference-in-bst/</a> 相同</p>
</div>
</div>

## 解题思路（中文）

### 方法一：中序遍历

> **思考**
>
> 求 BST 中任意两节点差的最小值。节点很少，但任意两点比较没有必要：中序是递增序列，最小差只可能出现在相邻中序值之间。
>
> 递归中序，记下前驱 $\textit{pre}$，用当前值减它更新答案。

题目需要我们求任意两个节点值之间的最小差值，而二叉搜索树的中序遍历是一个递增序列，因此我们只需要求中序遍历中相邻两个节点值之间的最小差值即可。

我们可以使用递归的方法来实现中序遍历，过程中用一个变量 $\textit{pre}$ 来保存前一个节点的值，这样我们就可以在遍历的过程中求出相邻两个节点值之间的最小差值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1: Inorder Traversal

> **Thinking**
>
> Minimum difference between any two BST values. Inorder is sorted, so the minimum lies between consecutive inorder values.
>
> Walk inorder, keep $\textit{pre}$, and update $\textit{ans}$ by $\textit{root}.\textit{val}-\textit{pre}$.

The problem requires us to find the minimum difference between the values of any two nodes. Since the inorder traversal of a binary search tree is an increasing sequence, we only need to find the minimum difference between the values of two adjacent nodes in the inorder traversal.

We can use a recursive method to implement the inorder traversal. During the process, we use a variable $\textit{pre}$ to save the value of the previous node. This way, we can calculate the minimum difference between the values of two adjacent nodes during the traversal.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root"]) --> A["初始化前驱值 pre = -∞, ans = +∞"]
    A --> B["中序递归访问左子树"]
    B --> C{"pre 是否已赋值?"}
    C -->|"是"| D["更新 ans = min(ans, node.val - pre)"]
    C -->|"否"| E["跳过首次差值更新"]
    D --> F["令 pre = node.val，再递归访问右子树"]
    E --> F
    F --> Z(["中序遍历完成后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[783 Minimum Distance Between BST Nodes.js](./783%20Minimum%20Distance%20Between%20BST%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-distance-between-bst-nodes/description/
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
var minDiffInBST = function (root) {
    let [ans, pre] = [Infinity, -Infinity];
    const dfs = root => {
        if (!root) {
            return;
        }
        dfs(root.left);
        ans = Math.min(ans, root.val - pre);
        pre = root.val;
        dfs(root.right);
    };
    dfs(root);
    return ans;
};
```

### Go

> 源码：[783 Minimum Distance Between BST Nodes.go](./783%20Minimum%20Distance%20Between%20BST%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/minimum-distance-between-bst-nodes/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func minDiffInBST(root *TreeNode) int {
	const inf int = 1 << 30
	ans, pre := inf, -inf
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		ans = min(ans, root.Val-pre)
		pre = root.Val
		dfs(root.Right)
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[783 Minimum Distance Between BST Nodes.rs](./783%20Minimum%20Distance%20Between%20BST%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-distance-between-bst-nodes/description/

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
    pub fn min_diff_in_bst(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        const inf: i32 = 1 << 30;
        let mut ans = inf;
        let mut pre = -inf;

        fn dfs(node: Option<Rc<RefCell<TreeNode>>>, ans: &mut i32, pre: &mut i32) {
            if let Some(n) = node {
                let n = n.borrow();
                dfs(n.left.clone(), ans, pre);
                *ans = (*ans).min(n.val - *pre);
                *pre = n.val;
                dfs(n.right.clone(), ans, pre);
            }
        }

        dfs(root, &mut ans, &mut pre);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #783](https://leetcode.cn/problems/minimum-distance-between-bst-nodes/description/) · [LeetCode #783](https://leetcode.com/problems/minimum-distance-between-bst-nodes/description/)。
