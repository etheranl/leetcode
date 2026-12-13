# [1325. 删除给定值的叶子节点 (Delete Leaves With a Given Value)](https://leetcode.cn/problems/delete-leaves-with-a-given-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-leaves-with-a-given-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-leaves-with-a-given-value/description/) | 源码：[JavaScript](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.js) · [Go](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.go) · [Rust](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.rs)

## 题目描述

<p>给你一棵以&nbsp;<code>root</code>&nbsp;为根的二叉树和一个整数&nbsp;<code>target</code>&nbsp;，请你删除所有值为&nbsp;<code>target</code> 的&nbsp;<strong>叶子节点</strong> 。</p>

<p>注意，一旦删除值为&nbsp;<code>target</code>&nbsp;的叶子节点，它的父节点就可能变成叶子节点；如果新叶子节点的值恰好也是&nbsp;<code>target</code> ，那么这个节点也应该被删除。</p>

<p>也就是说，你需要重复此过程直到不能继续删除。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1684.png" style="width: 500px; height: 112px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,2,null,2,4], target = 2
<strong>输出：</strong>[1,null,3,null,4]
<strong>解释：
</strong>上面左边的图中，绿色节点为叶子节点，且它们的值与 target 相同（同为 2 ），它们会被删除，得到中间的图。
有一个新的节点变成了叶子节点且它的值与 target 相同，所以将再次进行删除，从而得到最右边的图。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1684.png" style="width: 400px; height: 154px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,3,3,3,2], target = 3
<strong>输出：</strong>[1,3,null,null,2]
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/sample_3_1684.png" style="width: 450px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,null,2,null,2], target = 2
<strong>输出：</strong>[1]
<strong>解释：</strong>每一步都删除一个绿色的叶子节点（值为 2）。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数量的范围是 <code>[1, 3000]</code>。</li>
	<li><code>1 &lt;= Node.val, target &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 删除值为 $\textit{target}$ 的叶子，删除后新产生的同类叶子也要删。先序直接判断会漏掉「删子树后自身才成为叶子」的节点。因此后序处理：先递归左右子树，再判断当前节点是否变为目标叶子；若是则返回空，否则保留。一次后序即可把连锁删除做完。

我们先判断 $\textit{root}$ 节点是否为空，若为空，则返回空。

否则，递归地处理 $\textit{root}$ 的左右子树，即调用 `root.left = removeLeafNodes(root.left, target)` 和 `root.right = removeLeafNodes(root.right, target)`。

然后判断 $\textit{root}$ 节点是否为叶子节点，即判断 $\textit{root}.\textit{left}$ 和 $\textit{root}.\textit{right}$ 是否为空，且 $\textit{root}.\textit{val}$ 是否等于 $\textit{target}$。若是，则返回空，否则返回 $\textit{root}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Leaves equal to $\textit{target}$ must go, including those that become leaves after a child is removed. A preorder check misses a node that turns into a leaf only after its children disappear. Postorder fixes this: recurse on both children, then drop the node if it is now a target leaf. One walk performs the whole cascade.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 root 与 target"]) --> A{"root 为空?"}
    A -->|"是"| B(["返回 null"])
    A -->|"否"| C["后序递归更新左右子树 left 与 right"]
    C --> D{"root 无左右子且 root.val = target?"}
    D -->|"是"| B
    D -->|"否"| Z(["保留并返回 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1325 Delete Leaves With a Given Value.js](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-leaves-with-a-given-value/description/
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
 * @param {number} target
 * @return {TreeNode}
 */
function removeLeafNodes(root, target) {
    if (!root) {
        return null;
    }
    root.left = removeLeafNodes(root.left, target);
    root.right = removeLeafNodes(root.right, target);
    if (!root.left && !root.right && root.val == target) {
        return null;
    }
    return root;
}
```

### Go

> 源码：[1325 Delete Leaves With a Given Value.go](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.go)

```go
// @desc see:https://leetcode.com/problems/delete-leaves-with-a-given-value/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func removeLeafNodes(root *TreeNode, target int) *TreeNode {
	if root == nil {
		return nil
	}
	root.Left = removeLeafNodes(root.Left, target)
	root.Right = removeLeafNodes(root.Right, target)
	if root.Left == nil && root.Right == nil && root.Val == target {
		return nil
	}
	return root
}
```

### Rust

> 源码：[1325 Delete Leaves With a Given Value.rs](./1325%20Delete%20Leaves%20With%20a%20Given%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-leaves-with-a-given-value/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &mut Option<Rc<RefCell<TreeNode>>>, target: i32) {
        if let Some(node_cell) = node.as_deref() {
            let mut node_borrow = node_cell.borrow_mut();
            let node_ref = &mut *node_borrow;

            Self::helper(&mut node_ref.left, target);
            Self::helper(&mut node_ref.right, target);

            let need_to_delete = node_ref.val == target && node_ref.left.is_none() && node_ref.right.is_none();

            drop(node_borrow);

            if need_to_delete {
                *node = None;
            }
        }
    }

    pub fn remove_leaf_nodes(root: Option<Rc<RefCell<TreeNode>>>, target: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let mut root = root;

        Self::helper(&mut root, target);

        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1325](https://leetcode.cn/problems/delete-leaves-with-a-given-value/description/) · [LeetCode #1325](https://leetcode.com/problems/delete-leaves-with-a-given-value/description/)。
