# [951. 翻转等价二叉树 (Flip Equivalent Binary Trees)](https://leetcode.cn/problems/flip-equivalent-binary-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-equivalent-binary-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-equivalent-binary-trees/description/) | 源码：[JavaScript](./951%20Flip%20Equivalent%20Binary%20Trees.js) · [Go](./951%20Flip%20Equivalent%20Binary%20Trees.go) · [Rust](./951%20Flip%20Equivalent%20Binary%20Trees.rs)

## 题目描述

<p>我们可以为二叉树 <strong>T</strong> 定义一个&nbsp;<strong>翻转操作&nbsp;</strong>，如下所示：选择任意节点，然后交换它的左子树和右子树。</p>

<p>只要经过一定次数的翻转操作后，能使 <strong>X</strong> 等于 <strong>Y</strong>，我们就称二叉树 <strong>X</strong> <em>翻转 等价&nbsp;</em>于二叉树 <strong>Y</strong>。</p>

<p>这些树由根节点&nbsp;<code>root1</code> 和 <code>root2</code>&nbsp;给出。如果两个二叉树是<em>翻转 等价&nbsp;</em>的树，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="Flipped Trees Diagram" src="./images/tree_ex.png" style="width: 500px; height: 220px;" />
<pre>
<strong>输入：</strong>root1 = [1,2,3,4,5,6,null,null,null,7,8], root2 = [1,3,2,null,6,4,5,null,null,null,null,8,7]
<strong>输出：</strong>true
<strong>解释：</strong>我们翻转值为 1，3 以及 5 的三个节点。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> root1 = [], root2 = []
<strong>输出:</strong> true
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> root1 = [], root2 = [1]
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树节点数在&nbsp;<code>[0, 100]</code> 范围内</li>
	<li>每棵树中的每个值都是唯一的、在 <code>[0, 99]</code>&nbsp;范围内的整数</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 判断两棵树能否通过翻转左右孩子变得相同。结点值唯一，规模不超过 $100$。根值必须相同；翻转只发生在某一结点的两个孩子之间，因此递归时允许“不翻”或“对调后再比”，两支有一支成立即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether two trees become identical after flipping children. Values are unique and the trees have at most $100$ nodes. Roots must match; a flip only swaps the two children of one node, so the recursion may compare children in order or swapped, and either branch may succeed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵树 root1 与 root2"]) --> A{"两节点均为空?"}
    A -->|"是"| T(["返回 true"])
    A -->|"否"| B{"任一为空或节点值不等?"}
    B -->|"是"| F(["返回 false"])
    B -->|"否"| C["分支1: 递归检验 (左比左 且 右比右)"]
    C --> D["分支2: 递归检验 (左比右 且 右比左)"]
    D --> Z(["两分支任一成立则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[951 Flip Equivalent Binary Trees.js](./951%20Flip%20Equivalent%20Binary%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-equivalent-binary-trees/description/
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
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
function flipEquiv(root1, root2) {
    if (root1 === root2) return true;
    if (!root1 || !root2 || root1?.val !== root2?.val) return false;

    const { left: l1, right: r1 } = root1;
    const { left: l2, right: r2 } = root2;

    return (flipEquiv(l1, l2) && flipEquiv(r1, r2)) || (flipEquiv(l1, r2) && flipEquiv(r1, l2));
}
```

### Go

> 源码：[951 Flip Equivalent Binary Trees.go](./951%20Flip%20Equivalent%20Binary%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/flip-equivalent-binary-trees/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func flipEquiv(root1 *TreeNode, root2 *TreeNode) bool {
	var dfs func(root1, root2 *TreeNode) bool
	dfs = func(root1, root2 *TreeNode) bool {
		if root1 == root2 || (root1 == nil && root2 == nil) {
			return true
		}
		if root1 == nil || root2 == nil || root1.Val != root2.Val {
			return false
		}
		return (dfs(root1.Left, root2.Left) && dfs(root1.Right, root2.Right)) || (dfs(root1.Left, root2.Right) && dfs(root1.Right, root2.Left))
	}
	return dfs(root1, root2)
}
```

### Rust

> 源码：[951 Flip Equivalent Binary Trees.rs](./951%20Flip%20Equivalent%20Binary%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-equivalent-binary-trees/description/

use std::cell::{Ref, RefCell};
use std::rc::Rc;

impl Solution {
    fn sort_children(node: &'_ TreeNode) -> (Option<Ref<'_, TreeNode>>, Option<Ref<'_, TreeNode>>) {
        let left = node.left.as_deref().map(RefCell::borrow);
        let right = node.right.as_deref().map(RefCell::borrow);

        if right.as_deref().map(|right| right.val) < left.as_deref().map(|left| left.val) {
            (right, left)
        } else {
            (left, right)
        }
    }

    fn is_equivalent(lhs: Option<&TreeNode>, rhs: Option<&TreeNode>) -> bool {
        match (lhs, rhs) {
            (None, None) => true,
            (None, Some(_)) | (Some(_), None) => false,
            (Some(lhs), Some(rhs)) => {
                lhs.val == rhs.val && {
                    let (lhs_left, lhs_right) = Self::sort_children(lhs);
                    let (rhs_left, rhs_right) = Self::sort_children(rhs);

                    Self::is_equivalent(lhs_left.as_deref(), rhs_left.as_deref())
                        && Self::is_equivalent(lhs_right.as_deref(), rhs_right.as_deref())
                }
            }
        }
    }

    pub fn flip_equiv(root1: Option<Rc<RefCell<TreeNode>>>, root2: Option<Rc<RefCell<TreeNode>>>) -> bool {
        Self::is_equivalent(
            root1.as_deref().map(RefCell::borrow).as_deref(),
            root2.as_deref().map(RefCell::borrow).as_deref(),
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #951](https://leetcode.cn/problems/flip-equivalent-binary-trees/description/) · [LeetCode #951](https://leetcode.com/problems/flip-equivalent-binary-trees/description/)。
