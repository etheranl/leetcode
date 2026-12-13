# [865. 具有所有最深节点的最小子树 (Smallest Subtree with all the Deepest Nodes)](https://leetcode.cn/problems/smallest-subtree-with-all-the-deepest-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`、`最近公共祖先`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-subtree-with-all-the-deepest-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/) | 源码：[JavaScript](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.js) · [Go](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.go) · [Rust](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.rs)

## 题目描述

<p>给定一个根为&nbsp;<code>root</code>&nbsp;的二叉树，每个节点的深度是 <strong>该节点到根的最短距离</strong> 。</p>

<p>返回包含原始树中所有 <strong>最深节点</strong> 的 <em>最小子树</em> 。</p>

<p>如果一个节点在 <strong>整个树 </strong>的任意节点之间具有最大的深度，则该节点是 <strong>最深的</strong> 。</p>

<p>一个节点的 <strong>子树</strong> 是该节点加上它的所有后代的集合。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sketch1.png" style="width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4]
<strong>输出：</strong>[2,7,4]
<strong>解释：</strong>
我们返回值为 2 的节点，在图中用黄色标记。
在图中用蓝色标记的是树的最深的节点。
注意，节点 5、3 和 2 包含树中最深的节点，但节点 2 的子树最小，因此我们返回它。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[1]
<strong>解释：</strong>根节点是树中最深的节点。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [0,1,3,null,2]
<strong>输出：</strong>[2]
<strong>解释：</strong>树中最深的节点为 2 ，有效子树为节点 2、1 和 0 的子树，但节点 2 的子树最小。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在<meta charset="UTF-8" />&nbsp;<code>[1, 500]</code>&nbsp;范围内。</li>
	<li><code>0 &lt;= Node.val &lt;= 500</code></li>
	<li>每个节点的值都是 <strong>独一无二</strong> 的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与力扣 1123 重复：<a href="https://leetcode.cn/problems/lowest-common-ancestor-of-deepest-leaves/" target="_blank">https://leetcode.cn/problems/lowest-common-ancestor-of-deepest-leaves</a></p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 要包含全部最深叶的最小子树，即这些叶的最近公共祖先。先求深度再找 LCA 需要两遍；一次后序即可同时返回「候选根」与深度。
>
> 左右深度不等则答案在更深一侧；相等则当前结点正好盖住两侧最深叶。空结点深度为 $0$。

我们设计一个函数 $\textit{dfs}(\textit{root})$，返回以 $\textit{root}$ 为根的子树中，包含所有最深节点的最小子树，以及以 $\textit{root}$ 为根的子树的深度。

函数 $\textit{dfs}(\textit{root})$ 的执行过程如下：

- 如果 $\textit{root}$ 为空，返回 $\textit{null}$ 和 $0$。
- 否则，递归计算 $\textit{root}$ 的左子树和右子树的最小子树以及深度，分别为 $l$ 和 $l_d$ 以及 $r$ 和 $r_d$。如果 $l_d > r_d$，则以 $\textit{root}$ 的左孩子为根的子树中包含所有最深节点的最小子树就是 $l$，深度为 $l_d + 1$；如果 $l_d < r_d$，则以 $\textit{root}$ 的右孩子为根的子树中包含所有最深节点的最小子树就是 $r$，深度为 $r_d + 1$；如果 $l_d = r_d$，则 $\textit{root}$ 就是包含所有最深节点的最小子树，深度为 $l_d + 1$。

最后，返回 $\textit{dfs}(\textit{root})$ 的结果的第一个元素即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The smallest subtree covering every deepest leaf is their LCA. Computing depths then the LCA needs two passes; one postorder can return both a candidate root and a depth.
>
> If one child is deeper, the answer lives there; if depths tie, the current node covers both sides. A null node has depth $0$.

We design a function $\textit{dfs}(\textit{root})$ that returns the smallest subtree containing all the deepest nodes in the subtree rooted at $\textit{root}$, as well as the depth of the subtree rooted at $\textit{root}$.

The execution process of the function $\textit{dfs}(\textit{root})$ is as follows:

- If $\textit{root}$ is null, return $\textit{null}$ and $0$.
- Otherwise, recursively calculate the smallest subtree and depth of the left and right subtrees of $\textit{root}$, denoted as $l$ and $l_d$, and $r$ and $r_d$, respectively. If $l_d > r_d$, then the smallest subtree containing all the deepest nodes in the subtree rooted at the left child of $\textit{root}$ is $l$, with a depth of $l_d + 1$. If $l_d < r_d$, then the smallest subtree containing all the deepest nodes in the subtree rooted at the right child of $\textit{root}$ is $r$, with a depth of $r_d + 1$. If $l_d = r_d$, then $\textit{root}$ is the smallest subtree containing all the deepest nodes, with a depth of $l_d + 1$.

Finally, return the first element of the result of $\textit{dfs}(\textit{root})$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序递归 dfs(node) 返回 (子树根, 最大深度)"]
    A --> B{"node 为空?"}
    B -->|"是"| C["返回 (null, 0)"]
    B -->|"否"| D["递归求左子树 (l, ld) 与右子树 (r, rd)"]
    D --> E{"比较左右深度 ld 与 rd?"}
    E -->|"ld == rd"| F["返回 (node, ld + 1)"]
    E -->|"ld ≠ rd"| G["返回较深侧子树根及 max(ld, rd) + 1"]
    F --> Z(["返回最深节点最小子树根"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[865 Smallest Subtree with all the Deepest Nodes.js](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/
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
 * @return {TreeNode}
 */
function subtreeWithAllDeepest(root) {
    const dfs = (root)=>{
        if (!root) {
            return [
                null,
                0
            ];
        }
        const [l, ld] = dfs(root.left);
        const [r, rd] = dfs(root.right);
        if (ld > rd) {
            return [
                l,
                ld + 1
            ];
        }
        if (ld < rd) {
            return [
                r,
                rd + 1
            ];
        }
        return [
            root,
            ld + 1
        ];
    };
    return dfs(root)[0];
}
```

### Go

> 源码：[865 Smallest Subtree with all the Deepest Nodes.go](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func subtreeWithAllDeepest(root *TreeNode) *TreeNode {
	type pair struct {
		node  *TreeNode
		depth int
	}
	var dfs func(*TreeNode) pair
	dfs = func(root *TreeNode) pair {
		if root == nil {
			return pair{nil, 0}
		}
		l, r := dfs(root.Left), dfs(root.Right)
		ld, rd := l.depth, r.depth
		if ld > rd {
			return pair{l.node, ld + 1}
		}
		if ld < rd {
			return pair{r.node, rd + 1}
		}
		return pair{root, ld + 1}
	}
	return dfs(root).node
}
```

### Rust

> 源码：[865 Smallest Subtree with all the Deepest Nodes.rs](./865%20Smallest%20Subtree%20with%20all%20the%20Deepest%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/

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
use std::rc::Rc;
impl Solution {
    pub fn subtree_with_all_deepest(
        root: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(root: Option<Rc<RefCell<TreeNode>>>) -> (Option<Rc<RefCell<TreeNode>>>, i32) {
            if let Some(node) = root {
                let left = node.borrow().left.clone();
                let right = node.borrow().right.clone();

                let (l, ld) = dfs(left);
                let (r, rd) = dfs(right);

                if ld > rd {
                    (l, ld + 1)
                } else if ld < rd {
                    (r, rd + 1)
                } else {
                    (Some(node), ld + 1)
                }
            } else {
                (None, 0)
            }
        }

        dfs(root).0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #865](https://leetcode.cn/problems/smallest-subtree-with-all-the-deepest-nodes/description/) · [LeetCode #865](https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/)。
