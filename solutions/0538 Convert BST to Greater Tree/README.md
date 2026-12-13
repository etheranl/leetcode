# [538. 把二叉搜索树转换为累加树 (Convert BST to Greater Tree)](https://leetcode.cn/problems/convert-bst-to-greater-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-bst-to-greater-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-bst-to-greater-tree/description/) | 源码：[JavaScript](./538%20Convert%20BST%20to%20Greater%20Tree.js) · [Go](./538%20Convert%20BST%20to%20Greater%20Tree.go) · [Rust](./538%20Convert%20BST%20to%20Greater%20Tree.rs)

## 题目描述

<p>给出二叉<strong> 搜索 </strong>树的根节点 <code>root</code>，该树的节点值各不相同，请你将其转换为累加树（Greater Sum Tree），将其转换为一个更大的树，使得原始二叉搜索树中的每个节点值都变为原本值加上原本二叉搜索树中所有比该节点值大的节点值的总和。</p>

<p>提醒一下，二叉搜索树满足下列约束条件：</p>

<ul>
	<li>节点的左子树仅包含键<strong> 小于 </strong>节点键的节点。</li>
	<li>节点的右子树仅包含键<strong> 大于</strong> 节点键的节点。</li>
	<li>左右子树也必须是二叉搜索树。</li>
</ul>

<p><strong>注意：</strong>本题和 1038:&nbsp;<a href="https://leetcode.cn/problems/binary-search-tree-to-greater-sum-tree/">https://leetcode.cn/problems/binary-search-tree-to-greater-sum-tree/</a> 相同</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/tree.png" style="height: 364px; width: 534px;" /></strong></p>

<pre>
<strong>输入：</strong>[4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]
<strong>输出：</strong>[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [0,null,1]
<strong>输出：</strong>[1,null,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1,0,2]
<strong>输出：</strong>[3,3,2]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>root = [3,2,4,1]
<strong>输出：</strong>[7,9,4,10]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数介于 <code>0</code>&nbsp;和 <code>10<sup>4</sup></code><sup>&nbsp;</sup>之间。</li>
	<li>每个节点的值介于 <code>-10<sup>4</sup></code>&nbsp;和&nbsp;<code>10<sup>4</sup></code>&nbsp;之间。</li>
	<li>树中的所有值 <strong>互不相同</strong> 。</li>
	<li>给定的树为二叉搜索树。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 把每个节点改成「不小于它的所有值之和」。BST 中这些值正好是反中序（右-根-左）已经走过的节点。
>
> 反中序累加到 $s$，再写回当前节点。右子树先于左子树处理，保证用到的都是更大的键。一次遍历完成。

按照“右根左”的顺序，递归遍历二叉搜索树，累加遍历到的所有节点值到 $s$ 中，然后每次赋值给对应的 `node` 节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each node should become the sum of all keys not smaller than itself. In a BST those keys are exactly the nodes already seen in reverse inorder.
>
> Walk right-root-left, accumulate into $s$, and write $s$ back. The right subtree is processed first, so larger keys are already included. One traversal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root"]) --> A["初始化全局累加和 sum = 0"]
    A --> B["按 右 - 根 - 左 反中序递归遍历树节点"]
    B --> C["将当前 node.val 累加至 sum 并写回 node.val = sum"]
    C --> D["继续递归左子树"]
    D --> Z(["遍历结束返回累加树 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[538 Convert BST to Greater Tree.js](./538%20Convert%20BST%20to%20Greater%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-bst-to-greater-tree/description/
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
 * @return {TreeNode}
 */
var convertBST = function (root) {
  const stack = [];
  let cur = root, sum = 0;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.right;
    }
    cur = stack.pop();
    sum += cur.val;
    cur.val = sum;
    cur = cur.left;
  }
  return root;
};
```

### Go

> 源码：[538 Convert BST to Greater Tree.go](./538%20Convert%20BST%20to%20Greater%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/convert-bst-to-greater-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func convertBST(root *TreeNode) *TreeNode {
	s := 0
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Right)
		s += root.Val
		root.Val = s
		dfs(root.Left)
	}
	dfs(root)
	return root
}
```

### Rust

> 源码：[538 Convert BST to Greater Tree.rs](./538%20Convert%20BST%20to%20Greater%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-bst-to-greater-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>, sum: &mut i32) {
        if let Some(mut node) = node.map(RefCell::borrow_mut) {
            Self::helper(node.right.as_deref(), sum);

            *sum += node.val;
            node.val = *sum;

            Self::helper(node.left.as_deref(), sum);
        }
    }

    pub fn convert_bst(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        Self::helper(root.as_deref(), &mut 0);

        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #538](https://leetcode.cn/problems/convert-bst-to-greater-tree/description/) · [LeetCode #538](https://leetcode.com/problems/convert-bst-to-greater-tree/description/)。
