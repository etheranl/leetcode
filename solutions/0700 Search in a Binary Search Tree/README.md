# [700. 二叉搜索树中的搜索 (Search in a Binary Search Tree)](https://leetcode.cn/problems/search-in-a-binary-search-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/search-in-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-in-a-binary-search-tree/description/) | 源码：[JavaScript](./700%20Search%20in%20a%20Binary%20Search%20Tree.js) · [Go](./700%20Search%20in%20a%20Binary%20Search%20Tree.go) · [Rust](./700%20Search%20in%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给定二叉搜索树（BST）的根节点<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;和一个整数值<meta charset="UTF-8" />&nbsp;<code>val</code>。</p>

<p>你需要在 BST 中找到节点值等于&nbsp;<code>val</code>&nbsp;的节点。 返回以该节点为根的子树。 如果节点不存在，则返回<meta charset="UTF-8" />&nbsp;<code>null</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/tree1.jpg" style="height: 179px; width: 250px;" /><meta charset="UTF-8" /></p>

<pre>
<b>输入：</b>root = [4,2,7,1,3], val = 2
<b>输出：</b>[2,1,3]
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/tree2.jpg" style="height: 179px; width: 250px;" />
<pre>
<b>输入：</b>root = [4,2,7,1,3], val = 5
<b>输出：</b>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数在&nbsp;<code>[1, 5000]</code>&nbsp;范围内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>7</sup></code></li>
	<li><code>root</code>&nbsp;是二叉搜索树</li>
	<li><code>1 &lt;= val &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 题目要求返回值为 $\textit{val}$ 的节点及其整棵子树。节点数不超过 $5000$，整树扫描在时间上可以接受，但会丢掉二叉搜索树「左小右大」这一结构。
>
> 若当前节点值已经等于目标，答案就是它本身；若更大，目标只可能在左子树，反之只可能在右子树。因此每次比较后只需进入一侧，不必同时展开两棵子树。
>
> 递归自然对应这一过程：空节点或命中则返回当前节点，否则按大小关系进入左或右。最坏仍可能走到一条链，时间与栈空间均为 $O(n)$。

我们判断当前节点是否为空或者当前节点的值是否等于目标值，如果是则返回当前节点。

否则，如果当前节点的值大于目标值，则递归搜索左子树，否则递归搜索右子树。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> We need the subtree rooted at the node whose value is $\textit{val}$. $n \le 5000$ would allow a full scan, but that ignores the BST order.
>
> If the current value equals the target, that node is the answer; if it is larger, the target can only lie in the left subtree, otherwise only in the right. One comparison therefore discards an entire side.
>
> Recursion matches this walk: return the current node when it is empty or a hit, otherwise descend left or right. A degenerate chain still costs $O(n)$ time and stack space.

We check if the current node is null or if the current node's value equals the target value. If so, we return the current node.

Otherwise, if the current node's value is greater than the target value, we recursively search the left subtree; otherwise, we recursively search the right subtree.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root 与目标值 val"]) --> A{"root 为空或 root.val == val?"}
    A -->|"是"| Z(["直接返回当前节点 root"])
    A -->|"否"| B{"val 小于 root.val?"}
    B -->|"是"| C["递归搜索左子树 root.left"]
    B -->|"否"| D["递归搜索右子树 root.right"]
    C --> A
    D --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[700 Search in a Binary Search Tree.js](./700%20Search%20in%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-in-a-binary-search-tree/description/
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
function searchBST(root, val) {
    if (root === null || root.val === val) {
        return root;
    }
    return root.val > val ? searchBST(root.left, val) : searchBST(root.right, val);
}
```

### Go

> 源码：[700 Search in a Binary Search Tree.go](./700%20Search%20in%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/search-in-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
 func searchBST(root *TreeNode, val int) *TreeNode {
    if root == nil || root.Val == val {
        return root
    }
    if root.Val > val {
        return searchBST(root.Left, val)
    }
    return searchBST(root.Right, val)
}
```

### Rust

> 源码：[700 Search in a Binary Search Tree.rs](./700%20Search%20in%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/search-in-a-binary-search-tree/description/

use std::cell::RefCell;
use std::cmp::Ordering;
use std::rc::Rc;

impl Solution {
    pub fn search_bst(root: Option<Rc<RefCell<TreeNode>>>, val: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let mut node = root;

        while let Some(node_rc) = node {
            let node_ref = node_rc.borrow();

            node = match val.cmp(&node_ref.val) {
                Ordering::Less => node_ref.left.clone(),
                Ordering::Equal => {
                    drop(node_ref);

                    return Some(node_rc);
                }
                Ordering::Greater => node_ref.right.clone(),
            };
        }

        None
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #700](https://leetcode.cn/problems/search-in-a-binary-search-tree/description/) · [LeetCode #700](https://leetcode.com/problems/search-in-a-binary-search-tree/description/)。
