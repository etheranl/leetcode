# [103. 二叉树的锯齿形层序遍历 (Binary Tree Zigzag Level Order Traversal)](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/) | 源码：[JavaScript](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.js) · [Go](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.go) · [Rust](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.rs)

## 题目描述

<p>给你二叉树的根节点 <code>root</code> ，返回其节点值的 <strong>锯齿形层序遍历</strong> 。（即先从左往右，再从右往左进行下一层遍历，以此类推，层与层之间交替进行）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tree1.jpg" style="width: 277px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>[[3],[20,9],[15,7]]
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
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 与普通层序相比，奇数层仍从左到右，偶数层要从右到左。若按层建好后再整体反转部分层，时间仍是 $O(n)$。 $n \le 2000$ 可以接受。
>
> 因此仍用队列做层序，额外用一个方向标志：本层收集完毕后，若当前方向为右到左，则反转该层再写入答案，并翻转标志。孩子始终按从左到右入队，下一层的遍历顺序不受影响。

为了实现锯齿形层序遍历，需要在层序遍历的基础上增加一个标志位 `left`，用于标记当前层的节点值的顺序。如果 `left` 为 `true`，则当前层的节点值按照从左到右的顺序存入结果数组 `ans` 中；如果 `left` 为 `false`，则当前层的节点值按照从右到左的顺序存入结果数组 `ans` 中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Unlike ordinary level order, odd levels stay left-to-right and even levels go right-to-left. Building each level and reversing some of them is still $O(n)$. $n \le 2000$ is fine.
>
> We keep BFS and add a direction flag. After a level is collected, reverse it when the flag says right-to-left, then flip the flag. Children are always enqueued left to right, so the next level's visitation order is unchanged.

To implement zigzag level order traversal, we need to add a flag `left` on the basis of level order traversal. This flag is used to mark the order of the node values in the current level. If `left` is `true`, the node values of the current level are stored in the result array `ans` from left to right. If `left` is `false`, the node values of the current level are stored in the result array `ans` from right to left.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["初始化队列与方向标志 leftToRight = true"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回锯齿形层序结果"])
    B -->|"是"| C["出队本层全部节点收集值 t 并入队孩子"]
    C --> D{"leftToRight 为 false?"}
    D -->|"是"| E["反转数组 t 再存入结果"]
    D -->|"否"| F["直接将 t 存入结果"]
    E --> G["翻转方向标志 leftToRight"]
    F --> G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[103 Binary Tree Zigzag Level Order Traversal.js](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/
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
var zigzagLevelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [], vals = level.map((node) => node.val);
    result.push(result.length % 2 ? vals.reverse() : vals);
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
};
```

### Go

> 源码：[103 Binary Tree Zigzag Level Order Traversal.go](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func zigzagLevelOrder(root *TreeNode) (ans [][]int) {
	if root == nil {
		return
	}
	q := []*TreeNode{root}
	left := true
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
		if !left {
			for i, j := 0, len(t)-1; i < j; i, j = i+1, j-1 {
				t[i], t[j] = t[j], t[i]
			}
		}
		ans = append(ans, t)
		left = !left
	}
	return
}
```

### Rust

> 源码：[103 Binary Tree Zigzag Level Order Traversal.rs](./103%20Binary%20Tree%20Zigzag%20Level%20Order%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/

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
    pub fn zigzag_level_order(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        let mut ans = Vec::new();
        let mut left = true;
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
                if !left {
                    t.reverse();
                }
                ans.push(t);
                left = !left;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #103](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/description/) · [LeetCode #103](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/)。
