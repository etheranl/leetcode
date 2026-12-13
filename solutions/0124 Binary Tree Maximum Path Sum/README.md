# [124. 二叉树中的最大路径和 (Binary Tree Maximum Path Sum)](https://leetcode.cn/problems/binary-tree-maximum-path-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-maximum-path-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-maximum-path-sum/description/) | 源码：[JavaScript](./124%20Binary%20Tree%20Maximum%20Path%20Sum.js) · [Go](./124%20Binary%20Tree%20Maximum%20Path%20Sum.go) · [Rust](./124%20Binary%20Tree%20Maximum%20Path%20Sum.rs)

## 题目描述

<p>二叉树中的<strong> 路径</strong> 被定义为一条节点序列，序列中每对相邻节点之间都存在一条边。同一个节点在一条路径序列中 <strong>至多出现一次</strong> 。该路径<strong> 至少包含一个 </strong>节点，且不一定经过根节点。</p>

<p><strong>路径和</strong> 是路径中各节点值的总和。</p>

<p>给你一个二叉树的根节点 <code>root</code> ，返回其 <strong>最大路径和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/exx1.jpg" style="width: 322px; height: 182px;" />
<pre>
<strong>输入：</strong>root = [1,2,3]
<strong>输出：</strong>6
<strong>解释：</strong>最优路径是 2 -&gt; 1 -&gt; 3 ，路径和为 2 + 1 + 3 = 6</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/exx2.jpg" />
<pre>
<strong>输入：</strong>root = [-10,9,20,null,null,15,7]
<strong>输出：</strong>42
<strong>解释：</strong>最优路径是 15 -&gt; 20 -&gt; 7 ，路径和为 15 + 20 + 7 = 42
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目范围是 <code>[1, 3 * 10<sup>4</sup>]</code></li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 路径可以经过任意节点，不必过根，也可以在某节点「拐弯」同时走左右子树。枚举所有路径在 $n \le 3\times 10^4$ 下不可行。
>
> 对每个节点，能向上贡献的只是「节点值加上左右中较大的一条非负链」；左右都接上的和只用于更新全局答案，不能再往上传。负贡献应丢弃，因此递归返回前对子树结果与 $0$ 取最大。

我们思考二叉树递归问题的经典套路：

1. 终止条件（何时终止递归）
2. 递归处理左右子树
3. 合并左右子树的计算结果

对于本题，我们设计一个函数 $\textit{dfs}(\textit{root})$，它返回以 $\textit{root}$ 为根节点的二叉树的最大路径和。

函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

如果 $\textit{root}$ 不存在，那么 $\textit{dfs}(\textit{root})$ 返回 $0$；

否则，我们递归计算 $\textit{root}$ 的左子树和右子树的最大路径和，分别记为 $\textit{left}$ 和 $\textit{right}$。如果 $\textit{left}$ 小于 $0$，那么我们将其置为 $0$，同理，如果 $\textit{right}$ 小于 $0$，那么我们将其置为 $0$。

然后，我们用 $\textit{root}.\textit{val} + \textit{left} + \textit{right}$ 更新答案。最后，函数返回 $\textit{root}.\textit{val} + \max(\textit{left}, \textit{right})$。

在主函数中，我们调用 $\textit{dfs}(\textit{root})$，即可得到每个节点的最大路径和，其中的最大值即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A path may start anywhere, need not pass the root, and may bend at a node to take both children. Enumerating paths is impossible at $n \le 3\times 10^4$.
>
> The value a node can pass upward is its value plus the better non-negative child chain. The sum that uses both children only updates the global answer and cannot propagate. Negative contributions are dropped by taking $\max(0,\cdot)$ before returning.

When thinking about the classic routine of recursion problems in binary trees, we consider:

1. Termination condition (when to terminate recursion)
2. Recursively process the left and right subtrees
3. Merge the calculation results of the left and right subtrees

For this problem, we design a function $\textit{dfs}(\textit{root})$, which returns the maximum path sum of the binary tree with $\textit{root}$ as the root node.

The execution logic of the function $\textit{dfs}(\textit{root})$ is as follows:

If $\textit{root}$ does not exist, then $\textit{dfs}(\textit{root})$ returns $0$;

Otherwise, we recursively calculate the maximum path sum of the left and right subtrees of $\textit{root}$, denoted as $\textit{left}$ and $\textit{right}$. If $\textit{left}$ is less than $0$, then we set it to $0$, similarly, if $\textit{right}$ is less than $0$, then we set it to $0$.

Then, we update the answer with $\textit{root}.\textit{val} + \textit{left} + \textit{right}$. Finally, the function returns $\textit{root}.\textit{val} + \max(\textit{left}, \textit{right})$.

In the main function, we call $\textit{dfs}(\textit{root})$ to get the maximum path sum of each node, and the maximum value among them is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["初始化全局最优 best = -∞ 并调用 dfs(root)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回单边贡献 0"])
    B -->|"否"| D["递归得左右非负贡献 l, r = max(0, dfs)"]
    D --> E["用 node.val + l + r 更新全局最大 best"]
    E --> F(["向上返回单侧链 node.val + max(l, r)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[124 Binary Tree Maximum Path Sum.js](./124%20Binary%20Tree%20Maximum%20Path%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-maximum-path-sum/description/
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
var maxPathSum = function (root) {
  let best = -Infinity;
  const gain = (node) => {
    if (!node) return 0;
    const left = Math.max(gain(node.left), 0), right = Math.max(gain(node.right), 0);
    best = Math.max(best, node.val + left + right);
    return node.val + Math.max(left, right);
  };
  gain(root);
  return best;
};
```

### Go

> 源码：[124 Binary Tree Maximum Path Sum.go](./124%20Binary%20Tree%20Maximum%20Path%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-maximum-path-sum/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxPathSum(root *TreeNode) int {
	ans := -1001
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		left := max(0, dfs(root.Left))
		right := max(0, dfs(root.Right))
		ans = max(ans, left+right+root.Val)
		return max(left, right) + root.Val
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[124 Binary Tree Maximum Path Sum.rs](./124%20Binary%20Tree%20Maximum%20Path%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-maximum-path-sum/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, res: &mut i32) -> i32 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        let left = (0).max(Self::dfs(&node.left, res));
        let right = (0).max(Self::dfs(&node.right, res));
        *res = (node.val + left + right).max(*res);
        node.val + left.max(right)
    }

    pub fn max_path_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut res = -1000;
        Self::dfs(&root, &mut res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #124](https://leetcode.cn/problems/binary-tree-maximum-path-sum/description/) · [LeetCode #124](https://leetcode.com/problems/binary-tree-maximum-path-sum/description/)。
