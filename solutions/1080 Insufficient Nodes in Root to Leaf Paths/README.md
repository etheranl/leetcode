# [1080. 根到叶路径上的不足节点 (Insufficient Nodes in Root to Leaf Paths)](https://leetcode.cn/problems/insufficient-nodes-in-root-to-leaf-paths/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/insufficient-nodes-in-root-to-leaf-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/) | 源码：[JavaScript](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.js) · [Go](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.go) · [Rust](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.rs)

## 题目描述

<p>给你二叉树的根节点 <code>root</code> 和一个整数 <code>limit</code> ，请你同时删除树中所有 <strong>不足节点 </strong>，并返回最终二叉树的根节点。</p>

<p>假如通过节点 <code>node</code> 的每种可能的 “根-叶” 路径上值的总和全都小于给定的 <code>limit</code>，则该节点被称之为<strong> 不足节点 </strong>，需要被删除。</p>

<p><strong>叶子节点</strong>，就是没有子节点的节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/insufficient-11.png" style="width: 500px; height: 207px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,-99,-99,7,8,9,-99,-99,12,13,-99,14], limit = 1
<strong>输出：</strong>[1,2,3,4,null,null,7,8,9,null,14]
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/insufficient-3.png" style="width: 400px; height: 274px;" />
<pre>
<strong>输入：</strong>root = [5,4,8,11,null,17,4,7,1,null,null,5,3], limit = 22
<strong>输出：</strong>[5,4,8,11,null,17,4,7,null,null,null,5]
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/screen-shot-2019-06-11-at-83301-pm.png" style="width: 250px; height: 199px;" />
<pre>
<strong>输入：</strong>root = [1,2,-3,-5,null,4,null], limit = -1
<strong>输出：</strong>[1,null,-3,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 5000]</code> 内</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= limit &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 要删掉所有根到叶路径和小于 $\textit{limit}$ 的节点。从叶往上：一条路径的合法性在叶子才能判定，父节点仅当左右都删光时才失去存在意义。 $n\le 5000$，一次后序即可。
>
> 下行时把 $\textit{limit}$ 减去当前值。叶子在剩余 $\textit{limit}>0$ 时删除。内部节点先处理左右孩子，若两边都空则自身也删。
>
> 返回新的子树根，可能为空。

我们递归遍历整棵树，对于当前遍历到的节点 $\textit{root}$：

如果 $\textit{root}$ 为空，那么返回空；否则，我们将 $\textit{limit}$ 减去当前节点的值，即 $\textit{limit} = \textit{limit} - \textit{root}.\textit{val}$，然后继续执行下述步骤。

如果 $\textit{root}$ 为叶子节点（即 $\textit{root}$ 的左右子节点都为空），说明我们已经走完了一条从根节点到叶子节点的路径。如果此时 $\textit{limit} \gt 0$，说明该路径上所有节点的值的和小于 $\textit{limit}$，我们返回空节点，表示删除；否则，说明该路径上所有节点的值的和大于等于 $\textit{limit}$，我们返回 $\textit{root}$。

如果 $\textit{root}$ 不是叶子节点，那么我们递归调用函数 $\textit{sufficientSubset}$，对 $\textit{root}$ 的左右子节点分别进行处理，并将返回值分别赋值给 $\textit{root}$ 的左右子节点。

如果 $\textit{root}$ 的左右子节点在经过递归调用后变成了空节点，那么说明 $\textit{root}$ 的左右子树中所有从根节点到叶子节点的路径上所有节点的值的和都小于 $\textit{limit}$，因此我们返回空节点，表示删除 $\textit{root}$；否则，说明 $\textit{root}$ 的左右子树中存在从根节点到叶子节点上所有节点值的和大于等于 $\textit{limit}$ 的路径，因此我们返回 $\textit{root}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Nodes that lie only on root-to-leaf paths summing to less than $\textit{limit}$ must go. A path is decided at the leaf; a parent stays only if a child survives. $n\le 5000$ allows one postorder.
>
> Descending subtracts the current value from $\textit{limit}$. A leaf is removed when the remainder is still positive. An internal node is removed only after both children become null.
>
> The call returns the new subtree root, which may be empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与 limit"]) --> A{"当前节点为空?"}
    A -->|"是"| B(["返回 null"])
    A -->|"否"| C{"当前为叶子节点?"}
    C -->|"是"| D["若 val 小于 limit 返回 null，否则保留节点"]
    C -->|"否"| E["递归左右子树，传入 limit - root.val"]
    E --> F{"左右子树均为空?"}
    F -->|"是"| G(["当前节点亦不足，返回 null"])
    F -->|"否"| Z(["返回当前子树根 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1080 Insufficient Nodes in Root to Leaf Paths.js](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/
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
 * @param {number} limit
 * @return {TreeNode}
 */
var sufficientSubset = function (root, limit) {
    if (root === null) {
        return null;
    }
    limit -= root.val;
    if (root.left === null && root.right === null) {
        return limit > 0 ? null : root;
    }
    root.left = sufficientSubset(root.left, limit);
    root.right = sufficientSubset(root.right, limit);
    return root.left === null && root.right === null ? null : root;
};
```

### Go

> 源码：[1080 Insufficient Nodes in Root to Leaf Paths.go](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sufficientSubset(root *TreeNode, limit int) *TreeNode {
	if root == nil {
		return nil
	}

	limit -= root.Val
	if root.Left == nil && root.Right == nil {
		if limit > 0 {
			return nil
		}
		return root
	}

	root.Left = sufficientSubset(root.Left, limit)
	root.Right = sufficientSubset(root.Right, limit)

	if root.Left == nil && root.Right == nil {
		return nil
	}
	return root
}
```

### Rust

> 源码：[1080 Insufficient Nodes in Root to Leaf Paths.rs](./1080%20Insufficient%20Nodes%20in%20Root%20to%20Leaf%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &mut Option<Rc<RefCell<TreeNode>>>, limit: i32) -> i32 {
        #[expect(clippy::option_if_let_else, reason = "false positive")]
        if let Some(node_ref) = node.as_deref() {
            let mut node_ref = node_ref.borrow_mut();
            let child_limit = limit - node_ref.val;
            let left_sum = Self::helper(&mut node_ref.left, child_limit);
            let right_sum = Self::helper(&mut node_ref.right, child_limit);
            let mut max_sum = left_sum.max(right_sum);

            if max_sum == i32::MIN {
                max_sum = node_ref.val;
            } else {
                max_sum += node_ref.val;
            }

            drop(node_ref);

            if max_sum != i32::MIN && max_sum < limit {
                *node = None;
            }

            max_sum
        } else {
            i32::MIN
        }
    }

    pub fn sufficient_subset(root: Option<Rc<RefCell<TreeNode>>>, limit: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let mut root = root;

        Self::helper(&mut root, limit);

        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1080](https://leetcode.cn/problems/insufficient-nodes-in-root-to-leaf-paths/description/) · [LeetCode #1080](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/)。
