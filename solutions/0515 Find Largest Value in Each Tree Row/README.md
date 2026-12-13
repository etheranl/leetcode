# [515. 在每个树行中找最大值 (Find Largest Value in Each Tree Row)](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/) | 源码：[JavaScript](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.js) · [Go](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.go) · [Rust](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.rs)

## 题目描述

<p>给定一棵二叉树的根节点&nbsp;<code>root</code> ，请找出该二叉树中每一层的最大值。</p>

<p>&nbsp;</p>

<p><strong>示例1：</strong></p>

<p><img alt="" src="./images/largest_e1.jpg" style="height: 172px; width: 300px;" /></p>

<pre>
<strong>输入: </strong>root = [1,3,2,5,3,null,9]
<strong>输出: </strong>[1,3,9]
</pre>

<p><strong>示例2：</strong></p>

<pre>
<strong>输入: </strong>root = [1,2,3]
<strong>输出: </strong>[1,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树的节点个数的范围是 <code>[0,10<sup>4</sup>]</code></li>
	<li><meta charset="UTF-8" /><code>-2<sup>31</sup>&nbsp;&lt;= Node.val &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 每一层的最大值可在层序遍历时当场求出。将根入队，按层弹出，维护本层最大值并加入孩子。
>
> 一层处理完就得到一个答案。空树直接返回空列表。时间与节点数成正比。

我们定义一个队列 $q$，将根节点放入队列中。每次从队列中取出当前层的所有节点，找出最大值，然后将下一层的所有节点放入队列中，直到队列为空。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The maximum of each level can be taken during a level-order walk. Enqueue the root, pop a whole level, track its maximum, and push children.
>
> Each finished level yields one answer. An empty tree returns an empty list. Time is linear in the number of nodes.

We define a queue $q$ and put the root node into the queue. Each time, we take out all the nodes of the current level from the queue, find the maximum value, and then put all the nodes of the next level into the queue until the queue is empty.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A{"root 是否为空?"}
    A -->|"是"| Z(["返回空列表 []"])
    A -->|"否"| B["根节点入队, 每次取本层节点数循环出队"]
    B --> C["维护本层最大值 maxVal 并把非空左右子入队"]
    C --> D["本层结束后将 maxVal 加入答案数组"]
    D --> E(["队列为空返回各行最大值列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[515 Find Largest Value in Each Tree Row.js](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/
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
 * @return {number[]}
 */
var largestValues = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    let max = -Infinity;
    for (const node of level) {
      max = Math.max(max, node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(max);
    level = next;
  }
  return result;
};
```

### Go

> 源码：[515 Find Largest Value in Each Tree Row.go](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.go)

```go
// @desc see:https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func largestValues(root *TreeNode) (ans []int) {
	if root == nil {
		return
	}
	q := []*TreeNode{root}
	for len(q) > 0 {
		x := q[0].Val
		for i := len(q); i > 0; i-- {
			node := q[0]
			q = q[1:]
			x = max(x, node.Val)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		ans = append(ans, x)
	}
	return
}
```

### Rust

> 源码：[515 Find Largest Value in Each Tree Row.rs](./515%20Find%20Largest%20Value%20in%20Each%20Tree%20Row.rs)

```rust
// @desc see:https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/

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
    pub fn largest_values(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        let mut ans = Vec::new();
        let mut q = VecDeque::new();
        if root.is_some() {
            q.push_back(root.clone());
        }
        while !q.is_empty() {
            let mut x = i32::MIN;
            for _ in 0..q.len() {
                let node = q.pop_front().unwrap();
                let node = node.as_ref().unwrap().borrow();
                x = x.max(node.val);
                if node.left.is_some() {
                    q.push_back(node.left.clone());
                }
                if node.right.is_some() {
                    q.push_back(node.right.clone());
                }
            }
            ans.push(x);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #515](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/description/) · [LeetCode #515](https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/)。
