# [1602. 找到二叉树中最近的右侧节点 (Find Nearest Right Node in Binary Tree) 🔒](https://leetcode.cn/problems/find-nearest-right-node-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-nearest-right-node-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/) | 源码：[JavaScript](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.js) · [Go](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.go) · [Rust](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.rs)

## 题目描述

<p>给定一棵二叉树的根节点 <code>root</code> 和树中的一个节点 <code>u</code> ，返回与 <code>u</code> <strong>所在层</strong>中<strong>距离最近</strong>的<strong>右侧</strong>节点，当 <code>u</code> 是所在层中最右侧的节点，返回 <code>null</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/p3.png" style="width: 241px; height: 161px;" /></p>

<pre>
<strong>输入：</strong>root = [1,2,3,null,4,5,6], u = 4
<strong>输出：</strong>5
<strong>解释：</strong>节点 4 所在层中，最近的右侧节点是节点 5。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/p2.png" style="width: 101px; height: 161px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [3,null,4,2], u = 2
<strong>输出：</strong>null
<strong>解释：</strong>2 的右侧没有节点。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1], u = 1
<strong>输出：</strong>null
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>root = [3,4,2,null,null,null,1], u = 4
<strong>输出：</strong>2
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是 <code>[1, 10<sup>5</sup>]</code> 。</li>
	<li><code>1 <= Node.val <= 10<sup>5</sup></code></li>
	<li>树中所有节点的值是<strong>唯一</strong>的。</li>
	<li><code>u</code> 是以 <code>root</code> 为根的二叉树的一个节点。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 所求是与 $u$ 同层且紧邻其右侧的结点。若先求出 $u$ 的深度再扫描整层，需要两次遍历或额外存储各层结点。
>
> 层序遍历本身按从左到右给出同一层的相邻关系：当队列中弹出 $u$ 时，若本层尚未结束，队首即为右邻。
>
> 为此用 BFS，按层弹出；发现 $u$ 后根据本层剩余结点数决定返回队首或 $\textit{null}$。

我们可以使用广度优先搜索，从根节点开始搜索，当搜索到节点 $u$ 时，返回队列中的下一个节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> We need the node on the same level immediately to the right of $u$. Computing $u$'s depth and then scanning that level would take two passes or extra per-level storage.
>
> Level-order already lists a level left to right: when $u$ is dequeued, the front of the queue is its right neighbor if the level has not ended.
>
> BFS by levels; after seeing $u$, return the queue front or $\textit{null}$ according to how many nodes remain on that level.

We can use Breadth-First Search, starting from the root node. When we reach node $u$, we return the next node in the queue.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树根 root 与目标节点 u"]) --> A["根节点入队，开始 BFS 按层遍历"]
    A --> B["记录当前层节点数 sz，循环弹出第 i 个节点 node"]
    B --> C{"node 等于目标 u?"}
    C -->|"是"| D{"i 小于 sz - 1（本层仍有后续节点）?"}
    D -->|"是"| E(["返回当前队首节点"])
    D -->|"否"| F(["u 为本层最右节点，返回 null"])
    C -->|"否"| G["将 node 的非空左右孩子入队，继续遍历"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1602 Find Nearest Right Node in Binary Tree.js](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/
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
 * @param {TreeNode} u
 * @return {TreeNode}
 */
var findNearestRightNode = function (root, u) {
    const q = [root];
    while (q.length) {
        for (let i = q.length; i; --i) {
            root = q.shift();
            if (root == u) {
                return i > 1 ? q[0] : null;
            }
            if (root.left) {
                q.push(root.left);
            }
            if (root.right) {
                q.push(root.right);
            }
        }
    }
    return null;
};
```

### Go

> 源码：[1602 Find Nearest Right Node in Binary Tree.go](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findNearestRightNode(root *TreeNode, u *TreeNode) *TreeNode {
	q := []*TreeNode{root}
	for len(q) > 0 {
		for i := len(q); i > 0; i-- {
			root = q[0]
			q = q[1:]
			if root == u {
				if i > 1 {
					return q[0]
				}
				return nil
			}
			if root.Left != nil {
				q = append(q, root.Left)
			}
			if root.Right != nil {
				q = append(q, root.Right)
			}
		}
	}
	return nil
}
```

### Rust

> 源码：[1602 Find Nearest Right Node in Binary Tree.rs](./1602%20Find%20Nearest%20Right%20Node%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn find_nearest_right_node(
        root: Option<Rc<RefCell<TreeNode>>>,
        u: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let (Some(root_rc), Some(u_rc)) = (root, u) else {
            return None;
        };
        let mut q = VecDeque::new();
        q.push_back(root_rc);

        while !q.is_empty() {
            let size = q.len();
            for i in 0..size {
                let node = q.pop_front().unwrap();
                if Rc::ptr_eq(&node, &u_rc) {
                    return if i + 1 < size { q.pop_front() } else { None };
                }
                let borrowed = node.borrow();
                if let Some(left) = &borrowed.left {
                    q.push_back(Rc::clone(left));
                }
                if let Some(right) = &borrowed.right {
                    q.push_back(Rc::clone(right));
                }
            }
        }
        None
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1602](https://leetcode.cn/problems/find-nearest-right-node-in-binary-tree/description/) · [LeetCode #1602](https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/)。
