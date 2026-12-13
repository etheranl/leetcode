# [107. 二叉树的层序遍历 II (Binary Tree Level Order Traversal II)](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/) | 源码：[JavaScript](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.js) · [Go](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.go) · [Rust](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.rs)

## 题目描述

<p>给你二叉树的根节点 <code>root</code> ，返回其节点值 <strong>自底向上的层序遍历</strong> 。 （即按从叶子节点所在层到根节点所在的层，逐层从左向右遍历）</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tree1.jpg" style="width: 277px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>[[15,7],[9,20],[3]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[[1]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[0, 2000]</code> 内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 与层序遍历相比，只是要求自底向上输出。先按层收集再整体反转，不必在遍历时插入到数组头部。 $n \le 2000$，BFS 一层一批出队即可，最后将答案数组倒序返回。

我们可以使用 BFS 的方法来解决这道题。首先将根节点入队，然后不断地进行以下操作，直到队列为空：

- 遍历当前队列中的所有节点，将它们的值存储到一个临时数组 $t$ 中，然后将它们的孩子节点入队。
- 将临时数组 $t$ 存储到答案数组中。

最后将答案数组反转后返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> This is ordinary level order, except the layers must be listed from the bottom up. Collect levels as usual and reverse the answer; there is no need to insert at the front while traversing. $n \le 2000$, so BFS by layer and a final reverse suffice.

We can use the BFS (Breadth-First Search) method to solve this problem. First, enqueue the root node, then continuously perform the following operations until the queue is empty:

- Traverse all nodes in the current queue, store their values in a temporary array $t$, and then enqueue their child nodes.
- Store the temporary array $t$ in the answer array.

Finally, return the reversed answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["非空则将 root 入队开始 BFS"]
    A --> B{"队列非空?"}
    B -->|"是"| C["批量出队本层节点收集值数组 t"]
    C --> D["将非空子节点入队并追加 t 至 ans"]
    D --> B
    B -->|"否"| E["将结果数组 ans 整体倒序反转"]
    E --> Z(["返回自底向上层序结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[107 Binary Tree Level Order Traversal II.js](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/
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
 * @return {number[][]}
 */
var levelOrderBottom = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    result.push(level.map((node) => node.val));
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result.reverse();
};
```

### Go

> 源码：[107 Binary Tree Level Order Traversal II.go](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func levelOrderBottom(root *TreeNode) (ans [][]int) {
	if root == nil {
		return
	}
	q := []*TreeNode{root}
	for len(q) > 0 {
		t := []int{}
		for n := len(q); n > 0; n-- {
			node := q[0]
			q = q[1:]
			t = append(t, node.Val)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		ans = append(ans, t)
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return
}
```

### Rust

> 源码：[107 Binary Tree Level Order Traversal II.rs](./107%20Binary%20Tree%20Level%20Order%20Traversal%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/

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
use std::{cell::RefCell, collections::VecDeque, rc::Rc};
impl Solution {
    pub fn level_order_bottom(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        let mut ans = Vec::new();
        if let Some(root_node) = root {
            let mut q = VecDeque::new();
            q.push_back(root_node);
            while !q.is_empty() {
                let mut t = Vec::new();
                for _ in 0..q.len() {
                    if let Some(node) = q.pop_front() {
                        let node_ref = node.borrow();
                        t.push(node_ref.val);
                        if let Some(ref left) = node_ref.left {
                            q.push_back(Rc::clone(left));
                        }
                        if let Some(ref right) = node_ref.right {
                            q.push_back(Rc::clone(right));
                        }
                    }
                }
                ans.push(t);
            }
        }
        ans.reverse();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #107](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/description/) · [LeetCode #107](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/)。
