# [958. 二叉树的完全性检验 (Check Completeness of a Binary Tree)](https://leetcode.cn/problems/check-completeness-of-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/check-completeness-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/) | 源码：[JavaScript](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.js) · [Go](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.go) · [Rust](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树的根节点<meta charset="UTF-8" />&nbsp;<code>root</code> ，请你判断这棵树是否是一棵 <strong>完全二叉树</strong>&nbsp;。</p>

<p>在一棵 <strong><a href="https://baike.baidu.com/item/完全二叉树/7773232?fr=aladdin" target="_blank">完全二叉树</a></strong> 中，除了最后一层外，所有层都被完全填满，并且最后一层中的所有节点都尽可能靠左。最后一层（第 <code>h</code> 层）中可以包含<meta charset="UTF-8" />&nbsp;<code>1</code>&nbsp;到<meta charset="UTF-8" />&nbsp;<code>2<sup>h</sup></code> 个节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/complete-binary-tree-1.png" /></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6]
<strong>输出：</strong>true
<strong>解释：</strong>最后一层前的每一层都是满的（即，节点值为 {1} 和 {2,3} 的两层），且最后一层中的所有节点（{4,5,6}）尽可能靠左。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/complete-binary-tree-2.png" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,5,null,7]
<strong>输出：</strong>false
<strong>解释：</strong>值为 7 的节点不满足条件「节点尽可能靠左」。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 100]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 完全二叉树在层序中空结点之后不能再出现非空结点。层序入队时把空孩子也放入；一旦弹出空结点，队列里剩下的必须全空。结点不超过 $100$，一次 BFS 即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> In a complete tree, no non-null node may follow a null in level order. Enqueue null children as well; after the first null is popped, the rest of the queue must be null. The tree has at most $100$ nodes, so one BFS decides it.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["初始化队列 q=[root], 遇空标记 seenNull=false"]
    A --> B{"队列非空?"}
    B -->|"否"| T(["返回 true"])
    B -->|"是"| C["弹出队头节点 node"]
    C --> D{"node 为空?"}
    D -->|"是"| E["设置 seenNull = true"]
    D -->|"否"| F{"之前已遇到空节点 (seenNull)?"}
    F -->|"是"| G(["返回 false"])
    F -->|"否"| H["将左右孩子(含 null)依次入队"]
    E --> B
    H --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[958 Check Completeness of a Binary Tree.js](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/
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
 * @return {boolean}
 */
var isCompleteTree = function(root) {
  const queue = [root];
  let foundNull = false;

  while (queue.length) {
    const node = queue.shift();
    if (!node) {
      foundNull = true;
      continue;
    }
    if (foundNull) return false;
    queue.push(node.left);
    queue.push(node.right);
  }

  return true;
};
```

### Go

> 源码：[958 Check Completeness of a Binary Tree.go](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isCompleteTree(root *TreeNode) bool {
	q := []*TreeNode{root}
	for q[0] != nil {
		root = q[0]
		q = q[1:]
		q = append(q, root.Left)
		q = append(q, root.Right)
	}
	for len(q) > 0 && q[0] == nil {
		q = q[1:]
	}
	return len(q) == 0
}
```

### Rust

> 源码：[958 Check Completeness of a Binary Tree.rs](./958%20Check%20Completeness%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn is_complete_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        root.is_none_or(|mut node| {
            let mut queue = VecDeque::new();

            loop {
                let node_ref = node.borrow();

                if let Some(left) = node_ref.left.clone() {
                    queue.push_back(left);

                    if let Some(right) = node_ref.right.clone() {
                        queue.push_back(right);
                    } else {
                        break;
                    }
                } else {
                    if node_ref.right.is_some() {
                        return false;
                    }

                    break;
                }

                drop(node_ref);

                node = queue.pop_front().unwrap();
            }

            queue.iter().all(|node| {
                let node_ref = node.borrow();

                node_ref.left.is_none() && node_ref.right.is_none()
            })
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #958](https://leetcode.cn/problems/check-completeness-of-a-binary-tree/description/) · [LeetCode #958](https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/)。
