# [513. 找树左下角的值 (Find Bottom Left Tree Value)](https://leetcode.cn/problems/find-bottom-left-tree-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-bottom-left-tree-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-bottom-left-tree-value/description/) | 源码：[JavaScript](./513%20Find%20Bottom%20Left%20Tree%20Value.js) · [Go](./513%20Find%20Bottom%20Left%20Tree%20Value.go) · [Rust](./513%20Find%20Bottom%20Left%20Tree%20Value.rs)

## 题目描述

<p>给定一个二叉树的 <strong>根节点</strong> <code>root</code>。</p>

<p>请找出该二叉树的&nbsp;<strong>最底层&nbsp;最左边&nbsp;</strong>节点的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/tree1.jpg" style="width: 182px; " /></p>

<pre>
<strong>输入：</strong>root = [2,1,3]
<strong>输出：</strong>1
<strong>解释</strong><strong>：</strong>最后一行是 [1, 3]，因此最左边的值是 1。
</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/tree2.jpg" style="width: 242px; " /><strong> </strong></p>

<pre>
<strong>输入：</strong>[1,2,3,4,null,5,6,null,null,7]
<strong>输出：</strong>7
<strong>解释：</strong>最后一层只有节点 7。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>二叉树的节点个数的范围是 <code>[1, 10<sup>4</sup>]</code></li>
	<li><meta charset="UTF-8" /><code>-2<sup>31</sup>&nbsp;&lt;= Node.val &lt;= 2<sup>31</sup>&nbsp;- 1</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 最底层最左侧的值，等于层序遍历最后一层的第一个节点。逐层 BFS 时，队列头部就是当前层最左节点。
>
> 每层开始时记下队首值，并展开左右孩子。循环结束时记下的便是最后一层最左值。层序保证深度最大的一层最后被处理。

BFS 找最后一层第一个节点。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The bottom-left value is the first node of the last level in a level-order walk. In BFS the queue front is the leftmost node of the current level.
>
> Record the front at the start of each level and enqueue children. When the queue drains, the last recorded value is the answer. Level order processes the deepest level last.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["根节点入队开启层序 BFS"]
    A --> B{"队列是否非空?"}
    B -->|"否"| Z(["返回记录的 ans"])
    B -->|"是"| C["取本层节点数 sz, 将队首节点值记入 ans"]
    C --> D["依次弹出本层节点并将其左右子节点入队"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[513 Find Bottom Left Tree Value.js](./513%20Find%20Bottom%20Left%20Tree%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-bottom-left-tree-value/description/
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
var findBottomLeftValue = function (root) {
  let level = [root], value = root.val;
  while (level.length) {
    value = level[0].val;
    const next = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return value;
};
```

### Go

> 源码：[513 Find Bottom Left Tree Value.go](./513%20Find%20Bottom%20Left%20Tree%20Value.go)

```go
// @desc see:https://leetcode.com/problems/find-bottom-left-tree-value/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findBottomLeftValue(root *TreeNode) int {
	q := []*TreeNode{root}
	ans := 0
	for len(q) > 0 {
		ans = q[0].Val
		for i := len(q); i > 0; i-- {
			node := q[0]
			q = q[1:]
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[513 Find Bottom Left Tree Value.rs](./513%20Find%20Bottom%20Left%20Tree%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/find-bottom-left-tree-value/description/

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
    pub fn find_bottom_left_value(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut queue = VecDeque::new();
        queue.push_back(root);
        let mut res = 0;
        while !queue.is_empty() {
            res = queue.front().unwrap().as_ref().unwrap().borrow_mut().val;
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();
                let mut node = node.as_ref().unwrap().borrow_mut();
                if node.left.is_some() {
                    queue.push_back(node.left.take());
                }
                if node.right.is_some() {
                    queue.push_back(node.right.take());
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #513](https://leetcode.cn/problems/find-bottom-left-tree-value/description/) · [LeetCode #513](https://leetcode.com/problems/find-bottom-left-tree-value/description/)。
