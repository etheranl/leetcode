# [235. 二叉搜索树的最近公共祖先 (Lowest Common Ancestor of a Binary Search Tree)](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/) | 源码：[JavaScript](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.js) · [Go](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.go) · [Rust](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给定一个二叉搜索树, 找到该树中两个指定节点的最近公共祖先。</p>

<p><a href="https://baike.baidu.com/item/%E6%9C%80%E8%BF%91%E5%85%AC%E5%85%B1%E7%A5%96%E5%85%88/8918834?fr=aladdin" target="_blank">百度百科</a>中最近公共祖先的定义为：&ldquo;对于有根树 T 的两个结点 p、q，最近公共祖先表示为一个结点 x，满足 x 是 p、q 的祖先且 x 的深度尽可能大（<strong>一个节点也可以是它自己的祖先</strong>）。&rdquo;</p>

<p>例如，给定如下二叉搜索树:&nbsp; root =&nbsp;[6,2,8,0,4,7,9,null,null,3,5]</p>

<p><img alt="" src="./images/binarysearchtree_improved.png" style="height: 190px; width: 200px;"></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
<strong>输出:</strong> 6 
<strong>解释: </strong>节点 <code>2 </code>和节点 <code>8 </code>的最近公共祖先是 <code>6。</code>
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
<strong>输出:</strong> 2
<strong>解释: </strong>节点 <code>2</code> 和节点 <code>4</code> 的最近公共祖先是 <code>2</code>, 因为根据定义最近公共祖先节点可以为节点本身。</pre>

<p>&nbsp;</p>

<p><strong>说明:</strong></p>

<ul>
	<li>所有节点的值都是唯一的。</li>
	<li>p、q 为不同节点且均存在于给定的二叉搜索树中。</li>
</ul>

## 解题思路（中文）

### 方法一：迭代

> **思考**
>
> BST 上 $p,q$ 的 LCA 必落在二者值之间的分岔点。从根下行：二者都小于当前结点则走左，都大于则走右，否则当前即为分岔。
>
> 迭代即可，无需递归栈。

我们从根节点开始遍历，如果当前节点的值小于 $p$ 和 $q$ 的值，说明 $p$ 和 $q$ 应该在当前节点的右子树，因此将当前节点移动到右子节点；如果当前节点的值大于 $p$ 和 $q$ 的值，说明 $p$ 和 $q$ 应该在当前节点的左子树，因此将当前节点移动到左子节点；否则说明当前节点就是 $p$ 和 $q$ 的最近公共祖先，返回当前节点即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1: Iteration

> **Thinking**
>
> In a BST the LCA of $p$ and $q$ is the fork between their values. Walk from the root: go left if both are smaller, right if both are larger, otherwise the current node is the fork.
>
> The walk is iterative and needs no call stack.

Starting from the root node, we traverse the tree. If the current node's value is less than both $p$ and $q$ values, it means that $p$ and $q$ should be in the right subtree of the current node, so we move to the right child. If the current node's value is greater than both $p$ and $q$ values, it means that $p$ and $q$ should be in the left subtree, so we move to the left child. Otherwise, it means the current node is the lowest common ancestor of $p$ and $q$, so we return the current node.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根与节点 p, q"]) --> A["初始化指针 cur = root"]
    A --> B{"p, q 值均小于 cur.val ?"}
    B -->|"是"| C["cur 移向左子节点"]
    B -->|"否"| D{"p, q 值均大于 cur.val ?"}
    D -->|"是"| E["cur 移向右子节点"]
    D -->|"否"| Z(["cur 即为分岔点, 返回 cur"])
    C --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[235 Lowest Common Ancestor of a Binary Search Tree.js](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;
  }
  return null;
};
```

### Go

> 源码：[235 Lowest Common Ancestor of a Binary Search Tree.go](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val   int
 *     Left  *TreeNode
 *     Right *TreeNode
 * }
 */

func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	for {
		if root.Val < min(p.Val, q.Val) {
			root = root.Right
		} else if root.Val > max(p.Val, q.Val) {
			root = root.Left
		} else {
			return root
		}
	}
}
```

### Rust

> 源码：[235 Lowest Common Ancestor of a Binary Search Tree.rs](./235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/

use std::cell::RefCell;
use std::mem;
use std::rc::Rc;

impl Solution {
    #[expect(clippy::single_option_map, reason = "required")]
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
        q: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        root.map(|mut root| {
            let mut p = p.unwrap().borrow().val;
            let mut q = q.unwrap().borrow().val;

            if p > q {
                mem::swap(&mut p, &mut q);
            }

            loop {
                root = {
                    let root_ref = root.borrow();

                    if q < root_ref.val {
                        root_ref.left.clone().unwrap()
                    } else if p > root_ref.val {
                        root_ref.right.clone().unwrap()
                    } else {
                        break;
                    }
                }
            }

            root
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #235](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/description/) · [LeetCode #235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/)。
