# [623. 在二叉树中增加一行 (Add One Row to Tree)](https://leetcode.cn/problems/add-one-row-to-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/add-one-row-to-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-one-row-to-tree/description/) | 源码：[JavaScript](./623%20Add%20One%20Row%20to%20Tree.js) · [Go](./623%20Add%20One%20Row%20to%20Tree.go) · [Rust](./623%20Add%20One%20Row%20to%20Tree.rs)

## 题目描述

<p>给定一个二叉树的根&nbsp;<code>root</code>&nbsp;和两个整数 <code>val</code> 和&nbsp;<code>depth</code>&nbsp;，在给定的深度&nbsp;<code>depth</code>&nbsp;处添加一个值为 <code>val</code> 的节点行。</p>

<p>注意，根节点&nbsp;<code>root</code>&nbsp;位于深度&nbsp;<code>1</code>&nbsp;。</p>

<p>加法规则如下:</p>

<ul>
	<li>给定整数&nbsp;<code>depth</code>，对于深度为&nbsp;<code>depth - 1</code> 的每个非空树节点 <code>cur</code> ，创建两个值为 <code>val</code> 的树节点作为 <code>cur</code> 的左子树根和右子树根。</li>
	<li><code>cur</code> 原来的左子树应该是新的左子树根的左子树。</li>
	<li><code>cur</code> 原来的右子树应该是新的右子树根的右子树。</li>
	<li>如果 <code>depth == 1 </code>意味着&nbsp;<code>depth - 1</code>&nbsp;根本没有深度，那么创建一个树节点，值 <code>val </code>作为整个原始树的新根，而原始树就是新根的左子树。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/addrow-tree.jpg" style="height: 231px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> root = [4,2,6,3,1,5], val = 1, depth = 2
<strong>输出:</strong> [4,1,1,2,null,null,6,3,1,5]</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/add2-tree.jpg" style="height: 277px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> root = [4,2,null,3,1], val = 1, depth = 3
<strong>输出:</strong>  [4,2,null,1,1,3,null,null,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点数在&nbsp;<code>[1, 10<sup>4</sup>]</code>&nbsp;范围内</li>
	<li>树的深度在&nbsp;<code>[1, 10<sup>4</sup>]</code>范围内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= val &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= depth &lt;= the depth of tree + 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要在第 $\textit{depth}$ 层插入新行，原第 $\textit{depth}$ 层变为新节点的孩子。整树重建代价过高。
>
> $\textit{depth}=1$ 时新节点直接作为根。否则 DFS 走到深度 $\textit{depth}-1$，把原左右孩子挂到新建节点上即可，更深的子树不用动。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A new row must be inserted at depth $\textit{depth}$, pushing the old nodes one level down. Rebuilding the whole tree is unnecessary.
>
> If $\textit{depth}=1$, wrap the old root. Otherwise DFS to depth $\textit{depth}-1$ and hang the previous children under the new nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 root, 插入值 val 与深度 depth"]) --> A{"depth 等于 1?"}
    A -->|"是"| B(["新建根 val 并挂接原 root 返回"])
    A -->|"否"| C["DFS 携带当前深度 d 向下遍历"]
    C --> D{"d 等于 depth - 1?"}
    D -->|"是"| E["创建新左右节点分别接管原左右子树"]
    D -->|"否"| C
    E --> Z(["返回修改后的根节点 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[623 Add One Row to Tree.js](./623%20Add%20One%20Row%20to%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-one-row-to-tree/description/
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
 * @param {number} depth
 * @return {TreeNode}
 */
function addOneRow(root, val, depth) {
    function dfs(root, d) {
        if (!root) {
            return;
        }
        if (d == depth - 1) {
            root.left = new TreeNode(val, root.left, null);
            root.right = new TreeNode(val, null, root.right);
            return;
        }
        dfs(root.left, d + 1);
        dfs(root.right, d + 1);
    }
    if (depth == 1) {
        return new TreeNode(val, root);
    }
    dfs(root, 1);
    return root;
}
```

### Go

> 源码：[623 Add One Row to Tree.go](./623%20Add%20One%20Row%20to%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/add-one-row-to-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func addOneRow(root *TreeNode, val int, depth int) *TreeNode {
	if depth == 1 {
		return &TreeNode{Val: val, Left: root}
	}
	var dfs func(root *TreeNode, d int)
	dfs = func(root *TreeNode, d int) {
		if root == nil {
			return
		}
		if d == depth-1 {
			l, r := &TreeNode{Val: val, Left: root.Left}, &TreeNode{Val: val, Right: root.Right}
			root.Left, root.Right = l, r
			return
		}
		dfs(root.Left, d+1)
		dfs(root.Right, d+1)
	}
	dfs(root, 1)
	return root
}
```

### Rust

> 源码：[623 Add One Row to Tree.rs](./623%20Add%20One%20Row%20to%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/add-one-row-to-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn new_node_with_left_child(val: i32, node: Option<Rc<RefCell<TreeNode>>>) -> TreeNode {
        TreeNode {
            val,
            left: node,
            right: None,
        }
    }

    fn new_node_with_right_child(val: i32, node: Option<Rc<RefCell<TreeNode>>>) -> TreeNode {
        TreeNode {
            val,
            left: None,
            right: node,
        }
    }

    fn helper(
        node: &mut Option<Rc<RefCell<TreeNode>>>,
        val: i32,
        depth: i32,
        make_child: impl FnOnce(i32, Option<Rc<RefCell<TreeNode>>>) -> TreeNode,
    ) {
        if depth == 1 {
            *node = Some(Rc::new(RefCell::new(make_child(val, node.take()))));
        } else if let Some(mut node) = node.as_deref().map(RefCell::borrow_mut) {
            Self::helper(&mut node.left, val, depth - 1, Self::new_node_with_left_child);
            Self::helper(&mut node.right, val, depth - 1, Self::new_node_with_right_child);
        }
    }

    pub fn add_one_row(root: Option<Rc<RefCell<TreeNode>>>, val: i32, depth: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let mut root = root;

        Self::helper(&mut root, val, depth, Self::new_node_with_left_child);

        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #623](https://leetcode.cn/problems/add-one-row-to-tree/description/) · [LeetCode #623](https://leetcode.com/problems/add-one-row-to-tree/description/)。
