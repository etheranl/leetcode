# [701. 二叉搜索树中的插入操作 (Insert into a Binary Search Tree)](https://leetcode.cn/problems/insert-into-a-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-into-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-into-a-binary-search-tree/description/) | 源码：[JavaScript](./701%20Insert%20into%20a%20Binary%20Search%20Tree.js) · [Go](./701%20Insert%20into%20a%20Binary%20Search%20Tree.go) · [Rust](./701%20Insert%20into%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给定二叉搜索树（BST）的根节点<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;和要插入树中的值<meta charset="UTF-8" />&nbsp;<code>value</code>&nbsp;，将值插入二叉搜索树。 返回插入后二叉搜索树的根节点。 输入数据 <strong>保证</strong> ，新值和原始二叉搜索树中的任意节点值都不同。</p>

<p><strong>注意</strong>，可能存在多种有效的插入方式，只要树在插入后仍保持为二叉搜索树即可。 你可以返回 <strong>任意有效的结果</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/insertbst.jpg" />
<pre>
<strong>输入：</strong>root = [4,2,7,1,3], val = 5
<strong>输出：</strong>[4,2,7,1,3,5]
<strong>解释：</strong>另一个满足题目要求可以通过的树是：
<img alt="" src="./images/bst.jpg" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [40,20,60,10,30,50,70], val = 25
<strong>输出：</strong>[40,20,60,10,30,50,70,null,null,25]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [4,2,7,1,3,null,null,null,null,null,null], val = 5
<strong>输出：</strong>[4,2,7,1,3,5]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数将在<meta charset="UTF-8" />&nbsp;<code>[0,&nbsp;10<sup>4</sup>]</code>的范围内。<meta charset="UTF-8" /></li>
	<li><code>-10<sup>8</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>8</sup></code></li>
	<li>所有值&nbsp;<meta charset="UTF-8" /><code>Node.val</code>&nbsp;是&nbsp;<strong>独一无二</strong>&nbsp;的。</li>
	<li><code>-10<sup>8</sup>&nbsp;&lt;= val &lt;= 10<sup>8</sup></code></li>
	<li><strong>保证</strong>&nbsp;<code>val</code>&nbsp;在原始BST中不存在。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 需要在二叉搜索树中插入一个尚未出现的值，并返回新的根。节点数不超过 $10^4$，任意正确的插入路径都可以通过。
>
> 插入位置由 BST 的有序性唯一确定：沿比较路径走到空位，在该处挂上新节点即可，无需旋转或重构。空树则新节点自身即为根。
>
> 因此按当前值与 $\textit{val}$ 的大小递归进入左或右子树，并把返回的子树根接回当前节点。最坏沿一条链下降，时间与栈空间均为 $O(n)$。

如果根节点为空，我们直接创建一个新节点，值为 $\textit{val}$，并返回。

如果根节点的值大于 $\textit{val}$，我们递归地将 $\textit{val}$ 插入到左子树中，并将左子树的根节点更新为返回后的根节点。

如果根节点的值小于 $\textit{val}$，我们递归地将 $\textit{val}$ 插入到右子树中，并将右子树的根节点更新为返回后的根节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Insert a fresh value into a BST and return the new root. $n \le 10^4$, so any correct insertion path is fine.
>
> BST order pins down a unique empty slot: walk by comparison and hang a new node there; no rotation is required. An empty tree becomes that single node.
>
> Recurse into the left or right child according to $\textit{val}$, then attach the returned subtree. A chain still costs $O(n)$ time and stack.

If the root node is null, we directly create a new node with the value $\textit{val}$ and return it.

If the root node's value is greater than $\textit{val}$, we recursively insert $\textit{val}$ into the left subtree and update the root of the left subtree with the returned root node.

If the root node's value is less than $\textit{val}$, we recursively insert $\textit{val}$ into the right subtree and update the root of the right subtree with the returned root node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root 与 val"]) --> A{"root 为空?"}
    A -->|"是"| B(["创建 val 新节点并返回"])
    A -->|"否"| C{"root.val 大于 val?"}
    C -->|"是"| D["递归插入左子树并接回 root.left"]
    C -->|"否"| E["递归插入右子树并接回 root.right"]
    D --> Z(["返回 root"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[701 Insert into a Binary Search Tree.js](./701%20Insert%20into%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-into-a-binary-search-tree/description/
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
function insertIntoBST(root, val) {
    if (!root) {
        return new TreeNode(val);
    }
    if (root.val > val) {
        root.left = insertIntoBST(root.left, val);
    } else {
        root.right = insertIntoBST(root.right, val);
    }
    return root;
}
```

### Go

> 源码：[701 Insert into a Binary Search Tree.go](./701%20Insert%20into%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/insert-into-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func insertIntoBST(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return &TreeNode{Val: val}
	}
	if root.Val > val {
		root.Left = insertIntoBST(root.Left, val)
	} else {
		root.Right = insertIntoBST(root.Right, val)
	}
	return root
}
```

### Rust

> 源码：[701 Insert into a Binary Search Tree.rs](./701%20Insert%20into%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-into-a-binary-search-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn insert_into_bst(root: Option<Rc<RefCell<TreeNode>>>, val: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let new_node = Some(Rc::new(RefCell::new(TreeNode::new(val))));

        if let Some(mut node) = root.clone() {
            loop {
                let mut node_ref = node.borrow_mut();

                if val < node_ref.val {
                    if let Some(left) = node_ref.left.clone() {
                        drop(node_ref);

                        node = left;
                    } else {
                        node_ref.left = new_node;

                        break;
                    }
                } else if let Some(right) = node_ref.right.clone() {
                    drop(node_ref);

                    node = right;
                } else {
                    node_ref.right = new_node;

                    break;
                }
            }

            root
        } else {
            new_node
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #701](https://leetcode.cn/problems/insert-into-a-binary-search-tree/description/) · [LeetCode #701](https://leetcode.com/problems/insert-into-a-binary-search-tree/description/)。
