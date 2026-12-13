# [563. 二叉树的坡度 (Binary Tree Tilt)](https://leetcode.cn/problems/binary-tree-tilt/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-tilt/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-tilt/description/) | 源码：[JavaScript](./563%20Binary%20Tree%20Tilt.js) · [Go](./563%20Binary%20Tree%20Tilt.go) · [Rust](./563%20Binary%20Tree%20Tilt.rs)

## 题目描述

<p>给你一个二叉树的根节点 <code>root</code> ，计算并返回 <strong>整个树 </strong>的坡度 。</p>

<p>一个树的<strong> 节点的坡度 </strong>定义即为，该节点左子树的节点之和和右子树节点之和的 <strong>差的绝对值 </strong>。如果没有左子树的话，左子树的节点之和为 0 ；没有右子树的话也是一样。空结点的坡度是 0 。</p>

<p><strong>整个树</strong> 的坡度就是其所有节点的坡度之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tilt1.jpg" style="width: 712px; height: 182px;" />
<pre>
<strong>输入：</strong>root = [1,2,3]
<strong>输出：</strong>1
<strong>解释：</strong>
节点 2 的坡度：|0-0| = 0（没有子节点）
节点 3 的坡度：|0-0| = 0（没有子节点）
节点 1 的坡度：|2-3| = 1（左子树就是左子节点，所以和是 2 ；右子树就是右子节点，所以和是 3 ）
坡度总和：0 + 0 + 1 = 1
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tilt2.jpg" style="width: 800px; height: 203px;" />
<pre>
<strong>输入：</strong>root = [4,2,9,3,5,null,7]
<strong>输出：</strong>15
<strong>解释：</strong>
节点 3 的坡度：|0-0| = 0（没有子节点）
节点 5 的坡度：|0-0| = 0（没有子节点）
节点 7 的坡度：|0-0| = 0（没有子节点）
节点 2 的坡度：|3-5| = 2（左子树就是左子节点，所以和是 3 ；右子树就是右子节点，所以和是 5 ）
节点 9 的坡度：|0-7| = 7（没有左子树，所以和是 0 ；右子树正好是右子节点，所以和是 7 ）
节点 4 的坡度：|(3+5+2)-(9+7)| = |10-16| = 6（左子树值为 3、5 和 2 ，和是 10 ；右子树值为 9 和 7 ，和是 16 ）
坡度总和：0 + 0 + 0 + 2 + 7 + 6 = 15
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/tilt3.jpg" style="width: 800px; height: 293px;" />
<pre>
<strong>输入：</strong>root = [21,7,14,1,1,2,2,3,3]
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目的范围在 <code>[0, 10<sup>4</sup>]</code> 内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 坡度是左右子树节点和之差的绝对值，整棵树的坡度是各节点坡度之和。每个节点都需要两棵子树的和，适合后序。
>
> DFS 返回子树节点和，回溯时把 $|l-r|$ 加进答案，并向上返回 $l+r+\textit{val}$。一次遍历同时求出所有坡度。

我们设计一个函数 $\textit{dfs}$，用来计算以当前节点为根节点的子树的节点之和。在 $\textit{dfs}$ 函数中，我们首先判断当前节点是否为空，若为空则返回 0。然后递归调用 $\textit{dfs}$ 函数计算左子树的节点之和 $l$ 和右子树的节点之和 $r$。接着计算当前节点的坡度，即 $|l - r|$，并将其加到答案中。最后返回当前节点的节点之和 $l + r + \textit{root}.\textit{val}$。

在主函数中，我们初始化答案为 0，然后调用 $\textit{dfs}$ 函数计算整个树的坡度，并返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点的数量。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Tilt is the absolute difference of the two subtree sums; the tree tilt is the sum of node tilts. Every node needs both subtree sums, so post-order fits.
>
> DFS returns the subtree sum, adds $|l-r|$ to the answer, and returns $l+r+\textit{val}$. One walk computes every tilt.

We design a function $\textit{dfs}$ to calculate the sum of nodes in the subtree rooted at the current node. In the $\textit{dfs}$ function, we first check if the current node is null. If it is, we return 0. Then we recursively call the $\textit{dfs}$ function to calculate the sum of nodes in the left subtree $l$ and the sum of nodes in the right subtree $r$. Next, we calculate the tilt of the current node, which is $|l - r|$, and add it to the answer. Finally, we return the sum of nodes of the current node, which is $l + r + \textit{root}.\textit{val}$.

In the main function, we initialize the answer to 0, then call the $\textit{dfs}$ function to calculate the tilt of the entire tree and return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["初始化全局坡度 tilt = 0"]
    A --> B{"dfs(node) 当前节点为空?"}
    B -->|"是"| C["返回子树和 0"]
    B -->|"否"| D["递归求左子树和 l 与右子树和 r"]
    D --> E["tilt += |l - r|"]
    E --> F["向上返回 l + r + node.val"]
    F --> Z(["遍历完成返回 tilt"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[563 Binary Tree Tilt.js](./563%20Binary%20Tree%20Tilt.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-tilt/description/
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
var findTilt = function (root) {
  let tilt = 0;
  const sum = (node) => {
    if (!node) return 0;
    const left = sum(node.left), right = sum(node.right);
    tilt += Math.abs(left - right);
    return node.val + left + right;
  };
  sum(root);
  return tilt;
};
```

### Go

> 源码：[563 Binary Tree Tilt.go](./563%20Binary%20Tree%20Tilt.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-tilt/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findTilt(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := dfs(root.Left), dfs(root.Right)
		ans += abs(l - r)
		return l + r + root.Val
	}
	dfs(root)
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[563 Binary Tree Tilt.rs](./563%20Binary%20Tree%20Tilt.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-tilt/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>) -> (i32, i32) {
        node.map_or((0, 0), |node| {
            let node = node.borrow();
            let (left_sum, left_tilt) = Self::helper(node.left.as_deref());
            let (right_sum, right_tilt) = Self::helper(node.right.as_deref());

            (
                left_sum + right_sum + node.val,
                left_tilt + right_tilt + (right_sum - left_sum).abs(),
            )
        })
    }

    pub fn find_tilt(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        Self::helper(root.as_deref()).1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #563](https://leetcode.cn/problems/binary-tree-tilt/description/) · [LeetCode #563](https://leetcode.com/problems/binary-tree-tilt/description/)。
