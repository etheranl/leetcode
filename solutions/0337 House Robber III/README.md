# [337. 打家劫舍 III (House Robber III)](https://leetcode.cn/problems/house-robber-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/house-robber-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/house-robber-iii/description/) | 源码：[JavaScript](./337%20House%20Robber%20III.js) · [Go](./337%20House%20Robber%20III.go) · [Rust](./337%20House%20Robber%20III.rs)

## 题目描述

<p>小偷又发现了一个新的可行窃的地区。这个地区只有一个入口，我们称之为<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;。</p>

<p>除了<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;之外，每栋房子有且只有一个“父“房子与之相连。一番侦察之后，聪明的小偷意识到“这个地方的所有房屋的排列类似于一棵二叉树”。 如果 <strong>两个直接相连的房子在同一天晚上被打劫</strong> ，房屋将自动报警。</p>

<p>给定二叉树的&nbsp;<code>root</code>&nbsp;。返回&nbsp;<em><strong>在不触动警报的情况下</strong>&nbsp;，小偷能够盗取的最高金额</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/rob1-tree.jpg" /></p>

<pre>
<strong>输入: </strong>root = [3,2,3,null,3,null,1]
<strong>输出:</strong> 7 
<strong>解释:</strong>&nbsp;小偷一晚能够盗取的最高金额 3 + 3 + 1 = 7</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/rob2-tree.jpg" /></p>

<pre>
<strong>输入: </strong>root = [3,4,5,1,3,null,1]
<strong>输出:</strong> 9
<strong>解释:</strong>&nbsp;小偷一晚能够盗取的最高金额 4 + 5 = 9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li>树的节点数在&nbsp;<code>[1, 10<sup>4</sup>]</code> 范围内</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 树上相邻结点不能同时偷。若对每个结点分别计算「偷/不偷」再重复遍历子树，同一子树会被多次展开。
>
> 后序返回二元组：偷根、不偷根。偷根则左右只能取不偷；不偷根则左右各自取较大者。根处再取二者最大。每个结点只访问一次。

我们定义一个函数 $\textit{dfs}(\textit{root})$，表示偷取以 $\textit{root}$ 为根的二叉树的最大金额。该函数返回一个二元组 $(a, b)$，其中 $a$ 表示偷取 $\textit{root}$ 节点时能得到的最大金额，而 $b$ 表示不偷取 $\textit{root}$ 节点时能得到的最大金额。

函数 $\textit{dfs}(\textit{root})$ 的计算过程如下：

如果 $\textit{root}$ 为空，那么显然有 $\textit{dfs}(\textit{root}) = (0, 0)$。

否则，我们首先计算出左右子节点的结果，即 $\textit{dfs}(\textit{root}.\textit{left})$ 和 $\textit{dfs}(\textit{root}.\textit{right})$，这样就得到了两对值 $(l_a, l_b)$ 以及 $(r_a, r_b)$。对于 $\textit{dfs}(\textit{root})$ 的结果，我们可以分为两种情况：

- 如果偷取 $\textit{root}$ 节点，那么不能偷取其左右子节点，结果为 $\textit{root}.\textit{val} + l_b + r_b$；
- 如果不偷取 $\textit{root}$ 节点，那么可以偷取其左右子节点，结果为 $\max(l_a, l_b) + \max(r_a, r_b)$。

在主函数中，我们可以直接返回 $\textit{dfs}(\textit{root})$ 的较大值，即 $\max(\textit{dfs}(\textit{root}))$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent nodes cannot both be robbed. Computing steal/skip separately and walking each subtree twice repeats work.
>
> Postorder returns (rob root, skip root). Robbing the root forces both children to skip; skipping takes the better of each child. The answer is the max at the root. Each node is visited once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序遍历返回 [偷当前最大, 不偷当前最大]"]
    A --> B["递归计算左子树 L 与右子树 R 的二元组"]
    B --> C["偷当前节点: val + L[1] + R[1]"]
    B --> D["不偷当前节点: max(L[0], L[1]) + max(R[0], R[1])"]
    C --> E["向上返回二元组"]
    D --> E
    E --> Z(["根节点取二元组最大值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[337 House Robber III.js](./337%20House%20Robber%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/house-robber-iii/description/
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
var rob = function (root) {
  const visit = (node) => {
    if (!node) return [0, 0];
    const left = visit(node.left), right = visit(node.right);
    return [node.val + left[1] + right[1], Math.max(left[0], left[1]) + Math.max(right[0], right[1])];
  };
  return Math.max(...visit(root));
};
```

### Go

> 源码：[337 House Robber III.go](./337%20House%20Robber%20III.go)

```go
// @desc see:https://leetcode.com/problems/house-robber-iii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func rob(root *TreeNode) int {
	var dfs func(*TreeNode) (int, int)
	dfs = func(root *TreeNode) (int, int) {
		if root == nil {
			return 0, 0
		}
		la, lb := dfs(root.Left)
		ra, rb := dfs(root.Right)
		return root.Val + lb + rb, max(la, lb) + max(ra, rb)
	}
	a, b := dfs(root)
	return max(a, b)
}
```

### Rust

> 源码：[337 House Robber III.rs](./337%20House%20Robber%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/house-robber-iii/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn rob_helper(root: Option<&RefCell<TreeNode>>) -> (i32, i32) {
        root.map(RefCell::borrow).map_or((0, 0), |root| {
            let (rob_root_1, rob_children_1) = Self::rob_helper(root.left.as_deref());
            let (rob_root_2, rob_children_2) = Self::rob_helper(root.right.as_deref());

            (
                root.val + rob_children_1 + rob_children_2,
                rob_root_1.max(rob_children_1) + rob_root_2.max(rob_children_2),
            )
        })
    }

    pub fn rob(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let (rob_root, rob_children) = Self::rob_helper(root.as_deref());

        rob_root.max(rob_children)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #337](https://leetcode.cn/problems/house-robber-iii/description/) · [LeetCode #337](https://leetcode.com/problems/house-robber-iii/description/)。
