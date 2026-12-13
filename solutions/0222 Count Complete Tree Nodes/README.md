# [222. 完全二叉树的节点个数 (Count Complete Tree Nodes)](https://leetcode.cn/problems/count-complete-tree-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`二分查找`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-complete-tree-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-complete-tree-nodes/description/) | 源码：[JavaScript](./222%20Count%20Complete%20Tree%20Nodes.js) · [Go](./222%20Count%20Complete%20Tree%20Nodes.go) · [Rust](./222%20Count%20Complete%20Tree%20Nodes.rs)

## 题目描述

<p>给你一棵<strong> 完全二叉树</strong> 的根节点 <code>root</code> ，求出该树的节点个数。</p>

<p><a href="https://baike.baidu.com/item/%E5%AE%8C%E5%85%A8%E4%BA%8C%E5%8F%89%E6%A0%91/7773232?fr=aladdin">完全二叉树</a> 的定义如下：在完全二叉树中，除了最底层节点可能没填满外，其余每层节点数都达到最大值，并且最下面一层的节点都集中在该层最左边的若干位置。若最底层为第 <code>h</code> 层（从第 0 层开始），则该层包含 <code>1~&nbsp;2<sup>h</sup></code>&nbsp;个节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/complete.jpg" style="width: 372px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6]
<strong>输出：</strong>6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目范围是<code>[0, 5 * 10<sup>4</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 5 * 10<sup>4</sup></code></li>
	<li>题目数据保证输入的树是 <strong>完全二叉树</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>遍历树来统计节点是一种时间复杂度为 <code>O(n)</code> 的简单解决方案。你可以设计一个更快的算法吗？</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 完全二叉树仍可用普通递归统计左右子树规模。结点总数为 $1$ 加上两棵子树的结点数，遍历每个结点一次即可。

递归遍历整棵树，统计结点个数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为树的结点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A complete tree can still be counted by ordinary recursion: the size is $1$ plus the sizes of the two subtrees, visiting every node once.

We recursively traverse the entire tree and count the number of nodes.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入完全二叉树根 root"]) --> A["调用递归函数 countNodes(node)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["递归计算左子树节点数 leftCount"]
    D --> E["递归计算右子树节点数 rightCount"]
    E --> Z(["返回 1 + leftCount + rightCount"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[222 Count Complete Tree Nodes.js](./222%20Count%20Complete%20Tree%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-complete-tree-nodes/description/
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
var countNodes = function (root) {
  if (!root) return 0;
  let left = 0, right = 0;
  for (let node = root; node; node = node.left) left++;
  for (let node = root; node; node = node.right) right++;
  if (left === right) return 2 ** left - 1;
  return 1 + countNodes(root.left) + countNodes(root.right);
};
```

### Go

> 源码：[222 Count Complete Tree Nodes.go](./222%20Count%20Complete%20Tree%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/count-complete-tree-nodes/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + countNodes(root.Left) + countNodes(root.Right)
}
```

### Rust

> 源码：[222 Count Complete Tree Nodes.rs](./222%20Count%20Complete%20Tree%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-complete-tree-nodes/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn count_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        if let Some(node) = root {
            let node = node.borrow();
            let left = Self::depth(&node.left);
            let right = Self::depth(&node.right);
            if left == right {
                Self::count_nodes(node.right.clone()) + (1 << left)
            } else {
                Self::count_nodes(node.left.clone()) + (1 << right)
            }
        } else {
            0
        }
    }

    fn depth(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
        if let Some(node) = root {
            Self::depth(&node.borrow().left) + 1
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #222](https://leetcode.cn/problems/count-complete-tree-nodes/description/) · [LeetCode #222](https://leetcode.com/problems/count-complete-tree-nodes/description/)。
