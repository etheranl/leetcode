# [889. 从前序与后序遍历序列构造二叉树 (Construct Binary Tree from Preorder and Postorder Traversal)](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`数组`、`哈希表`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/) | 源码：[JavaScript](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.js) · [Go](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.go) · [Rust](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.rs)

## 题目描述

<p>给定两个整数数组，<code>preorder</code>&nbsp;和 <code>postorder</code> ，其中 <code>preorder</code> 是一个具有 <strong>无重复</strong> 值的二叉树的前序遍历，<code>postorder</code> 是同一棵树的后序遍历，重构并返回二叉树。</p>

<p>如果存在多个答案，您可以返回其中 <strong>任何</strong> 一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/lc-prepost.jpg" style="height: 265px; width: 304px;" /></p>

<pre>
<strong>输入：</strong>preorder = [1,2,4,5,3,6,7], postorder = [4,5,2,6,7,3,1]
<strong>输出：</strong>[1,2,3,4,5,6,7]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> preorder = [1], postorder = [1]
<strong>输出:</strong> [1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= preorder.length &lt;= 30</code></li>
	<li><code>1 &lt;= preorder[i] &lt;= preorder.length</code></li>
	<li><code>preorder</code>&nbsp;中所有值都 <strong>不同</strong></li>
	<li><code>postorder.length == preorder.length</code></li>
	<li><code>1 &lt;= postorder[i] &lt;= postorder.length</code></li>
	<li><code>postorder</code>&nbsp;中所有值都 <strong>不同</strong></li>
	<li>保证 <code>preorder</code>&nbsp;和 <code>postorder</code>&nbsp;是同一棵二叉树的前序遍历和后序遍历</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 前序与后序可确定一棵二叉树（题目保证唯一）。前序下一元素是左子根，它在后序中的位置划出左子区间。结点数 $\le 30$，递归分治即可。
>
> 预处理后序值到下标。每次用左子根切出左右区间，再递归左右子树。单结点或空区间直接返回。

前序遍历的顺序是：根节点 -> 左子树 -> 右子树，后序遍历的顺序是：左子树 -> 右子树 -> 根节点。

因此，二叉树的根节点一定是前序遍历的第一个节点，也是后序遍历的最后一个节点。

接下来，我们需要确定二叉树的左子树范围和右子树范围。

如果二叉树有左子树，那么左子树的根节点一定是前序遍历的第二个节点；如果二叉树没有左子树，那么前序遍历的第二个节点一定是右子树的根节点。由于这两种情况下，后序遍历的结果是一样的，因此，我们可以把前序遍历的第二个节点作为左子树的根节点，然后找到它在后序遍历中的位置，这样就确定了左子树的范围。

具体地，我们设计一个递归函数 $\textit{dfs}(a, b, c, d)$，其中 $[a, b]$ 表示前序遍历的范围，而 $[c, d]$ 表示后序遍历的范围。这个函数的功能是根据前序遍历 $[a, b]$ 和后序遍历 $[c, d]$ 构造出二叉树的根节点。那么答案就是 $\textit{dfs}(0, n - 1, 0, n - 1)$，其中 $n$ 是前序遍历的长度。

函数 $\textit{dfs}(a, b, c, d)$ 的执行步骤如下：

1. 如果 $a > b$，说明范围为空，直接返回空节点。
1. 否则，我们构造一个新的节点 $\textit{root}$，它的值为前序遍历中的第一个节点的值，也就是 $\textit{preorder}[a]$。
1. 如果 $a$ 等于 $b$，说明 $\textit{root}$ 没有左子树也没有右子树，直接返回 $\textit{root}$。
1. 否则，左子树的根节点的值为 $\textit{preorder}[a + 1]$，我们在后序遍历中找到 $\textit{preorder}[a + 1]$ 的位置，记为 $i$。那么左子树的节点个数 $m = i - c + 1$，由此可知左子树在前序遍历中的范围是 $[a + 1, a + m]$，后序遍历中的范围是 $[c, i]$，右子树在前序遍历中的范围是 $[a + m + 1, b]$，后序遍历中的范围是 $[i + 1, d - 1]$。
1. 知道了左右子树的范围，我们就可以递归地重建左右子树，然后将左右子树的根节点分别作为 $\textit{root}$ 的左右子节点。最后返回 $\textit{root}$。

在函数 $\textit{dfs}(a, b, c, d)$ 中，我们需要用到一个哈希表 $\textit{pos}$，它存储了后序遍历中每个节点的位置。在函数的开头，我们可以先计算出这个哈希表，这样就可以在 $O(1)$ 的时间内找到任意节点在后序遍历中的位置。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Preorder plus postorder determine the tree (uniqueness is given). The next preorder value is the left root; its index in postorder splits the left interval. At most $30$ nodes, so recurse.
>
> Map postorder values to indices. Each call splits left and right intervals with that left root. A single node or an empty range returns immediately.

The order of pre-order traversal is: root node -> left subtree -> right subtree, and the order of post-order traversal is: left subtree -> right subtree -> root node.

Therefore, the root node of the binary tree must be the first node of the pre-order traversal and the last node of the post-order traversal.

Next, we need to determine the range of the left and right subtrees of the binary tree.

If the binary tree has a left subtree, then the root node of the left subtree must be the second node of the pre-order traversal; if the binary tree does not have a left subtree, then the second node of the pre-order traversal must be the root node of the right subtree. Since the results of post-order traversal in these two cases are the same, we can take the second node of the pre-order traversal as the root node of the left subtree, and then find its position in the post-order traversal, so as to determine the range of the left subtree.

Specifically, we design a recursive function $\textit{dfs}(a, b, c, d)$, where $[a, b]$ represents the range of pre-order traversal, and $[c, d]$ represents the range of post-order traversal. The function of this function is to construct the root node of the binary tree based on the pre-order traversal $[a, b]$ and the post-order traversal $[c, d]$. The answer is $\textit{dfs}(0, n - 1, 0, n - 1)$, where $n$ is the length of the pre-order traversal.

The execution steps of the function $\textit{dfs}(a, b, c, d)$ are as follows:

1. If $a > b$, the range is empty, return a null node directly.
1. Otherwise, we construct a new node $\textit{root}$, its value is the value of the first node in the pre-order traversal, which is $\textit{preorder}[a]$.
1. If $a$ equals $b$, it means that $\textit{root}$ has neither a left subtree nor a right subtree, return $\textit{root}$ directly.
1. Otherwise, the value of the root node of the left subtree is $\textit{preorder}[a + 1]$, we find the position of $\textit{preorder}[a + 1]$ in the post-order traversal, denoted as $i$. The number of nodes in the left subtree $m = i - c + 1$, from this we know that the range of the left subtree in the pre-order traversal is $[a + 1, a + m]$, the range in the post-order traversal is $[c, i]$, the range of the right subtree in the pre-order traversal is $[a + m + 1, b]$, and the range in the post-order traversal is $[i + 1, d - 1]$.
1. Knowing the range of the left and right subtrees, we can recursively rebuild the left and right subtrees, and then make the root nodes of the left and right subtrees as the left and right child nodes of $\textit{root}$ respectively. Finally return $\textit{root}$.

In the function $\textit{dfs}(a, b, c, d)$, we need to use a hash table $\textit{pos}$, which stores the position of each node in the post-order traversal. At the beginning of the function, we can calculate this hash table first, so that we can find the position of any node in the post-order traversal in $O(1)$ time.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入前序 preorder 与后序 postorder"]) --> A["建后序值到下标映射表 pos"]
    A --> B["递归 dfs(i, j, n) 构造子树根节点 preorder[i]"]
    B --> C{"子树长度 n ≤ 1?"}
    C -->|"是"| D["直接返回空或单节点"]
    C -->|"否"| E["查左根 preorder[i+1] 在后序位置计算左子树长 k"]
    E --> F["递归构造左子树与右子树并挂接返回"]
    F --> Z(["返回重构的二叉树根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[889 Construct Binary Tree from Preorder and Postorder Traversal.js](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/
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
 * @param {number[]} preorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
function constructFromPrePost(preorder, postorder) {
    const pos = new Map();
    const n = postorder.length;
    for(let i = 0; i < n; ++i){
        pos.set(postorder[i], i);
    }
    const dfs = (a, b, c, d)=>{
        if (a > b) {
            return null;
        }
        const root = new TreeNode(preorder[a]);
        if (a === b) {
            return root;
        }
        const i = pos.get(preorder[a + 1]);
        const m = i - c + 1;
        root.left = dfs(a + 1, a + m, c, i);
        root.right = dfs(a + m + 1, b, i + 1, d - 1);
        return root;
    };
    return dfs(0, n - 1, 0, n - 1);
}
```

### Go

> 源码：[889 Construct Binary Tree from Preorder and Postorder Traversal.go](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func constructFromPrePost(preorder []int, postorder []int) *TreeNode {
	pos := map[int]int{}
	for i, x := range postorder {
		pos[x] = i
	}
	var dfs func(int, int, int, int) *TreeNode
	dfs = func(a, b, c, d int) *TreeNode {
		if a > b {
			return nil
		}
		root := &TreeNode{Val: preorder[a]}
		if a == b {
			return root
		}
		i := pos[preorder[a+1]]
		m := i - c + 1
		root.Left = dfs(a+1, a+m, c, i)
		root.Right = dfs(a+m+1, b, i+1, d-1)
		return root
	}
	return dfs(0, len(preorder)-1, 0, len(postorder)-1)
}
```

### Rust

> 源码：[889 Construct Binary Tree from Preorder and Postorder Traversal.rs](./889%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Postorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

impl Solution {
    fn helper(
        root: i32,
        preorder: &[i32],
        postorder: &[i32],
        offset: usize,
        indices: &HashMap<i32, usize>,
    ) -> Rc<RefCell<TreeNode>> {
        let (left, right) = preorder.split_first().map_or((None, None), |(&left_root, rest)| {
            let i = indices[&left_root] - offset;
            let left = Self::helper(left_root, &rest[..i], postorder, offset, indices);

            let right = rest[i..].split_first().map(|(&right_root, rest)| {
                Self::helper(right_root, rest, &postorder[i + 1..], offset + i + 1, indices)
            });

            (Some(left), right)
        });

        Rc::new(RefCell::new(TreeNode { val: root, left, right }))
    }

    pub fn construct_from_pre_post(preorder: Vec<i32>, postorder: Vec<i32>) -> Option<Rc<RefCell<TreeNode>>> {
        preorder.split_first().map(|(&root, rest)| {
            let indices = postorder.iter().copied().zip(0..).collect::<HashMap<_, _>>();

            Self::helper(root, rest, &postorder, 0, &indices)
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #889](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/) · [LeetCode #889](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/description/)。
