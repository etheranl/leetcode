# [1123. 最深叶节点的最近公共祖先 (Lowest Common Ancestor of Deepest Leaves)](https://leetcode.cn/problems/lowest-common-ancestor-of-deepest-leaves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`、`最近公共祖先`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-deepest-leaves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/) | 源码：[JavaScript](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.js) · [Go](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.go) · [Rust](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.rs)

## 题目描述

<p>给你一个有根节点<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;的二叉树，返回它&nbsp;<em>最深的叶节点的最近公共祖先</em>&nbsp;。</p>

<p>回想一下：</p>

<ul>
	<li><strong>叶节点</strong> 是二叉树中没有子节点的节点</li>
	<li>树的根节点的&nbsp;<strong>深度&nbsp;</strong>为&nbsp;<code>0</code>，如果某一节点的深度为&nbsp;<code>d</code>，那它的子节点的深度就是&nbsp;<code>d+1</code></li>
	<li>如果我们假定 <code>A</code> 是一组节点&nbsp;<code>S</code>&nbsp;的 <strong>最近公共祖先</strong>，<code>S</code>&nbsp;中的每个节点都在以 <code>A</code> 为根节点的子树中，且 <code>A</code>&nbsp;的深度达到此条件下可能的最大值。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/sketch1.png" style="height: 340px; width: 400px;" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4]
<strong>输出：</strong>[2,7,4]
<strong>解释：</strong>我们返回值为 2 的节点，在图中用黄色标记。
在图中用蓝色标记的是树的最深的节点。
注意，节点 6、0 和 8 也是叶节点，但是它们的深度是 2 ，而节点 7 和 4 的深度是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[1]
<strong>解释：</strong>根节点是树中最深的节点，它是它本身的最近公共祖先。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [0,1,3,null,2]
<strong>输出：</strong>[2]
<strong>解释：</strong>树中最深的叶节点是 2 ，最近公共祖先是它自己。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数将在<meta charset="UTF-8" />&nbsp;<code>[1, 1000]</code>&nbsp;的范围内。</li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
	<li>每个节点的值都是&nbsp;<strong>独一无二</strong>&nbsp;的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与力扣 865 重复：<a href="https://leetcode.cn/problems/smallest-subtree-with-all-the-deepest-nodes/">https://leetcode.cn/problems/smallest-subtree-with-all-the-deepest-nodes/</a></p>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 最深叶的 LCA 由左右子树的深度关系决定：较深一侧的答案仍在该侧；两侧深度相同则当前结点即为 LCA。一次后序 DFS 同时返回「该子树最深叶的 LCA」与「深度」，比较左右深度即可上推，无需先找齐最深叶再另求 LCA。

我们设计一个函数 $\textit{dfs}(\textit{root})$，它将返回一个二元组 $(l, d)$，其中 $l$ 是节点 $\textit{root}$ 的最深公共祖先，而 $d$ 是节点 $\textit{root}$ 的深度。函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

- 如果 $\textit{root}$ 为空，则返回二元组 $(\textit{None}, 0)$；
- 否则，我们递归调用 $\textit{dfs}(\textit{root}.\textit{left})$ 和 $\textit{dfs}(\textit{root}.\textit{right})$，得到二元组 $(l, d_1)$ 和 $(r, d_2)$。如果 $d_1 \gt d_2$，则 $\textit{root}$ 的最深公共祖先节点为 $l$，深度为 $d_1 + 1$；如果 $d_1 \lt d_2$，则 $\textit{root}$ 的最深公共祖先节点为 $r$，深度为 $d_2 + 1$；如果 $d_1 = d_2$，则 $\textit{root}$ 的最深公共祖先节点为 $\textit{root}$，深度为 $d_1 + 1$。

我们在主函数中调用 $\textit{dfs}(\textit{root})$，并返回其返回值的第一个元素，即可得到最深公共祖先节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The LCA of the deepest leaves depends on the two subtree depths: the answer stays on the deeper side, or is the current node if the depths match. One post-order DFS returns both that LCA and the depth, so we never collect deepest leaves and then run a second LCA.

We design a function `dfs(root)` that returns a tuple `(l, d)`, where `l` is the deepest common ancestor of node `root`, and `d` is the depth of node `root`. The execution logic of the function `dfs(root)` is as follows:

- If `root` is null, return the tuple `(None, 0)`;
- Otherwise, we recursively call `dfs(root.left)` and `dfs(root.right)`, obtaining tuples `(l, d1)` and `(r, d2)`. If `d1 > d2`, the deepest common ancestor of `root` is `l`, and the depth is `d1 + 1`; if `d1 < d2`, the deepest common ancestor of `root` is `r`, and the depth is `d2 + 1`; if `d1 = d2`, the deepest common ancestor of `root` is `root`, and the depth is `d1 + 1`.

In the main function, we call `dfs(root)` and return the first element of its return value to get the deepest common ancestor node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序递归 dfs 返回 lca 与深度"]
    A --> B{"当前节点为空?"}
    B -->|"是"| C(["返回 null 与深度 0"])
    B -->|"否"| D["递归求左子树 dl 与右子树 dr"]
    D --> E{"dl 与 dr 的大小关系?"}
    E -->|"dl 大于 dr"| F(["返回左 lca 与 dl + 1"])
    E -->|"dr 大于 dl"| G(["返回右 lca 与 dr + 1"])
    E -->|"dl = dr"| Z(["返回当前节点与 dl + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1123 Lowest Common Ancestor of Deepest Leaves.js](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/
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
function lcaDeepestLeaves(root) {
    const dfs = (root)=>{
        if (root === null) {
            return [
                null,
                0
            ];
        }
        const [l, d1] = dfs(root.left);
        const [r, d2] = dfs(root.right);
        if (d1 > d2) {
            return [
                l,
                d1 + 1
            ];
        }
        if (d1 < d2) {
            return [
                r,
                d2 + 1
            ];
        }
        return [
            root,
            d1 + 1
        ];
    };
    return dfs(root)[0];
}
```

### Go

> 源码：[1123 Lowest Common Ancestor of Deepest Leaves.go](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
type pair struct {
	first  *TreeNode
	second int
}

func lcaDeepestLeaves(root *TreeNode) *TreeNode {
	var dfs func(root *TreeNode) pair
	dfs = func(root *TreeNode) pair {
		if root == nil {
			return pair{nil, 0}
		}
		l, r := dfs(root.Left), dfs(root.Right)
		d1, d2 := l.second, r.second
		if d1 > d2 {
			return pair{l.first, d1 + 1}
		}
		if d1 < d2 {
			return pair{r.first, d2 + 1}
		}
		return pair{root, d1 + 1}
	}
	return dfs(root).first
}
```

### Rust

> 源码：[1123 Lowest Common Ancestor of Deepest Leaves.rs](./1123%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/

use std::cell::RefCell;
use std::cmp::Ordering;
use std::rc::Rc;

impl Solution {
    #[expect(clippy::ref_option, reason = "by-design")]
    fn helper(node: &Option<Rc<RefCell<TreeNode>>>) -> (Option<Rc<RefCell<TreeNode>>>, usize) {
        if let Some(node_ref) = node.as_deref().map(RefCell::borrow) {
            let (left_node, left_height) = Self::helper(&node_ref.left);
            let (right_node, right_height) = Self::helper(&node_ref.right);

            drop(node_ref);

            match left_height.cmp(&right_height) {
                Ordering::Less => (right_node, right_height + 1),
                Ordering::Equal => (node.clone(), left_height + 1),
                Ordering::Greater => (left_node, left_height + 1),
            }
        } else {
            (None, 0)
        }
    }

    pub fn lca_deepest_leaves(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        Self::helper(&root).0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1123](https://leetcode.cn/problems/lowest-common-ancestor-of-deepest-leaves/description/) · [LeetCode #1123](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/)。
