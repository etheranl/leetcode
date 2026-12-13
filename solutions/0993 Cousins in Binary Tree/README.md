# [993. 二叉树的堂兄弟节点 (Cousins in Binary Tree)](https://leetcode.cn/problems/cousins-in-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/cousins-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cousins-in-binary-tree/description/) | 源码：[JavaScript](./993%20Cousins%20in%20Binary%20Tree.js) · [Go](./993%20Cousins%20in%20Binary%20Tree.go) · [Rust](./993%20Cousins%20in%20Binary%20Tree.rs)

## 题目描述

<p>在二叉树中，根节点位于深度 <code>0</code> 处，每个深度为 <code>k</code> 的节点的子节点位于深度 <code>k+1</code> 处。</p>

<p>如果二叉树的两个节点深度相同，但<strong> 父节点不同</strong> ，则它们是一对<em>堂兄弟节点</em>。</p>

<p>我们给出了具有唯一值的二叉树的根节点 <code>root</code> ，以及树中两个不同节点的值 <code>x</code> 和 <code>y</code> 。</p>

<p>只有与值 <code>x</code> 和 <code>y</code> 对应的节点是堂兄弟节点时，才返回 <code>true</code> 。否则，返回 <code>false</code>。</p>

<p> </p>

<p><strong>示例 1：<br />
<img alt="" src="./images/q1248-01.png" style="height: 160px; width: 180px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4], x = 4, y = 3
<strong>输出：</strong>false
</pre>

<p><strong>示例 2：<br />
<img alt="" src="./images/q1248-02.png" style="height: 160px; width: 201px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,null,4,null,5], x = 5, y = 4
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/q1248-03.png" style="height: 160px; width: 156px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,null,4], x = 2, y = 3
<strong>输出：</strong>false</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树的节点数介于 <code>2</code> 到 <code>100</code> 之间。</li>
	<li>每个节点的值都是唯一的、范围为 <code>1</code> 到 <code>100</code> 的整数。</li>
</ul>

<p> </p>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 堂兄弟深度相同且父结点不同。层序时一并带上父结点，遇到 $x,y$ 记下父与层，整层扫完后比较即可。

我们定义一个队列 $q$，队列中存储的是节点和其父节点。初始时，将根节点和空节点放入队列中。

每次从队列中取出一个节点，如果该节点的值为 $x$ 或 $y$，则记录该节点的父节点和深度。如果该节点的左右子节点不为空，则将左右子节点和该节点放入队列中。

当队列中所有节点都处理完毕后，如果 $x$ 和 $y$ 的深度相同且父节点不同，则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cousins share a depth and have different parents. Level-order the tree while carrying the parent; when $x$ or $y$ appears, record parent and depth, then compare after the walk.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root, x, y"]) --> A["队列初始化 (root, null)"]
    A --> B["按层 BFS 弹出节点并记录深度"]
    B --> C{"当前节点值等于 x 或 y?"}
    C -->|"是"| D["记录其深度与父节点"]
    C -->|"否"| E["将非空左右子节点及当前节点入队"]
    D --> E
    E --> F{"x 与 y 深度相同且父节点不同?"}
    F -->|"是"| G(["返回 true"])
    F -->|"否"| H(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[993 Cousins in Binary Tree.js](./993%20Cousins%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cousins-in-binary-tree/description/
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
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
function isCousins(root, x, y) {
    let [d1, d2] = [
        0,
        0
    ];
    let [p1, p2] = [
        null,
        null
    ];
    const q = [
        [
            root,
            null
        ]
    ];
    for(let depth = 0; q.length > 0; ++depth){
        const t = [];
        for (const [node, parent] of q){
            if (node.val === x) {
                [d1, p1] = [
                    depth,
                    parent
                ];
            } else if (node.val === y) {
                [d2, p2] = [
                    depth,
                    parent
                ];
            }
            if (node.left) {
                t.push([
                    node.left,
                    node
                ]);
            }
            if (node.right) {
                t.push([
                    node.right,
                    node
                ]);
            }
        }
        q.splice(0, q.length, ...t);
    }
    return d1 === d2 && p1 !== p2;
}
```

### Go

> 源码：[993 Cousins in Binary Tree.go](./993%20Cousins%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/cousins-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isCousins(root *TreeNode, x int, y int) bool {
	type pair struct{ node, parent *TreeNode }
	var d1, d2 int
	var p1, p2 *TreeNode
	q := []pair{{root, nil}}
	for depth := 0; len(q) > 0; depth++ {
		for n := len(q); n > 0; n-- {
			node, parent := q[0].node, q[0].parent
			q = q[1:]
			if node.Val == x {
				d1, p1 = depth, parent
			} else if node.Val == y {
				d2, p2 = depth, parent
			}
			if node.Left != nil {
				q = append(q, pair{node.Left, node})
			}
			if node.Right != nil {
				q = append(q, pair{node.Right, node})
			}
		}
	}
	return d1 == d2 && p1 != p2
}
```

### Rust

> 源码：[993 Cousins in Binary Tree.rs](./993%20Cousins%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/cousins-in-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    fn find_node(
        queue: &VecDeque<(Rc<RefCell<TreeNode>>, i32)>,
        remaining: usize,
        value: i32,
        not_parent: i32,
    ) -> bool {
        for (node, parent) in queue.iter().take(remaining) {
            if node.borrow().val == value {
                return *parent != not_parent;
            }
        }

        false
    }

    pub fn is_cousins(root: Option<Rc<RefCell<TreeNode>>>, x: i32, y: i32) -> bool {
        let mut queue = VecDeque::from([(root.unwrap(), -1)]);

        loop {
            let mut remaining = queue.len();

            while remaining != 0 {
                let (node, parent) = queue.pop_front().unwrap();
                let node = node.borrow();

                remaining -= 1;

                if node.val == x {
                    return Self::find_node(&queue, remaining, y, parent);
                } else if node.val == y {
                    return Self::find_node(&queue, remaining, x, parent);
                }

                if let Some(left) = node.left.clone() {
                    queue.push_back((left, node.val));
                }

                if let Some(right) = node.right.clone() {
                    queue.push_back((right, node.val));
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #993](https://leetcode.cn/problems/cousins-in-binary-tree/description/) · [LeetCode #993](https://leetcode.com/problems/cousins-in-binary-tree/description/)。
