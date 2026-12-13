# [1302. 层数最深叶子节点的和 (Deepest Leaves Sum)](https://leetcode.cn/problems/deepest-leaves-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/deepest-leaves-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/deepest-leaves-sum/description/) | 源码：[JavaScript](./1302%20Deepest%20Leaves%20Sum.js) · [Go](./1302%20Deepest%20Leaves%20Sum.go) · [Rust](./1302%20Deepest%20Leaves%20Sum.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，请你返回 <strong>层数最深的叶子节点的和</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1483_ex1.png" style="height: 265px; width: 273px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,5,null,6,7,null,null,null,null,8]
<strong>输出：</strong>15
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [6,7,8,2,7,1,3,9,null,1,4,null,null,null,5]
<strong>输出：</strong>19
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 10<sup>4</sup>]</code> 之间。</li>
	<li><code>1 <= Node.val <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 最深一层叶子的和，可以先求树高再扫一遍累加，但两次遍历并无必要。层序遍历按深度推进，每一层的节点值和都可以在出队时当场求出。
>
> 队列为空时所记录的那一层，恰为最深一层。为此用队列存放当前层，逐层覆盖 $\textit{ans}$，遍历结束时 $\textit{ans}$ 即为最深叶子之和。

我们可以使用广度优先搜索，逐层遍历二叉树，并在遍历到每一层时计算该层的节点值之和。遍历完成后，返回最后一层的节点值之和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中节点的数目。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The sum of the deepest leaves can be obtained by a height pass plus a second walk, but two traversals are unnecessary. Level-order search already processes nodes by depth, so each layer's sum can be accumulated while dequeuing.
>
> The last nonempty layer is exactly the deepest one. We keep a queue of the current level and overwrite $\textit{ans}$ each time; when the queue is empty, $\textit{ans}$ is the answer.

We can use breadth-first search (BFS) to traverse the binary tree level by level, and calculate the sum of the node values at each level. After completing the traversal, return the sum of the node values at the last level.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["队列初始化为 [root]"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回最后一层的节点和 ans"])
    B -->|"是"| C["重置本层和 ans = 0"]
    C --> D["出队当前层所有节点累加值并入队左右子"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1302 Deepest Leaves Sum.js](./1302%20Deepest%20Leaves%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/deepest-leaves-sum/description/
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
function deepestLeavesSum(root) {
    let q = [
        root
    ];
    let ans = 0;
    while(q.length){
        const nq = [];
        ans = 0;
        for (const { val, left, right } of q){
            ans += val;
            left && nq.push(left);
            right && nq.push(right);
        }
        q = nq;
    }
    return ans;
}
```

### Go

> 源码：[1302 Deepest Leaves Sum.go](./1302%20Deepest%20Leaves%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/deepest-leaves-sum/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func deepestLeavesSum(root *TreeNode) (ans int) {
	q := []*TreeNode{root}
	for len(q) > 0 {
		ans = 0
		for k := len(q); k > 0; k-- {
			node := q[0]
			q = q[1:]
			ans += node.Val
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
	}
	return
}
```

### Rust

> 源码：[1302 Deepest Leaves Sum.rs](./1302%20Deepest%20Leaves%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/deepest-leaves-sum/description/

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
use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn deepest_leaves_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut q = VecDeque::new();
        q.push_back(root);
        let mut ans = 0;
        while !q.is_empty() {
            ans = 0;
            for _ in 0..q.len() {
                if let Some(Some(node)) = q.pop_front() {
                    let node = node.borrow();
                    ans += node.val;
                    if node.left.is_some() {
                        q.push_back(node.left.clone());
                    }
                    if node.right.is_some() {
                        q.push_back(node.right.clone());
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1302](https://leetcode.cn/problems/deepest-leaves-sum/description/) · [LeetCode #1302](https://leetcode.com/problems/deepest-leaves-sum/description/)。
