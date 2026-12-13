# [1457. 二叉树中的伪回文路径 (Pseudo-Palindromic Paths in a Binary Tree)](https://leetcode.cn/problems/pseudo-palindromic-paths-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/pseudo-palindromic-paths-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/description/) | 源码：[JavaScript](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.js) · [Go](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.go) · [Rust](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树，每个节点的值为 1 到 9 。我们称二叉树中的一条路径是 「<strong>伪回文</strong>」的，当它满足：路径经过的所有节点值的排列中，存在一个回文序列。</p>

<p>请你返回从根到叶子节点的所有路径中&nbsp;<strong>伪回文&nbsp;</strong>路径的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/palindromic_paths_1.png" style="height: 201px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [2,3,1,3,1,null,1]
<strong>输出：</strong>2 
<strong>解释：</strong>上图为给定的二叉树。总共有 3 条从根到叶子的路径：红色路径 [2,3,3] ，绿色路径 [2,1,1] 和路径 [2,3,1] 。
     在这些路径中，只有红色和绿色的路径是伪回文路径，因为红色路径 [2,3,3] 存在回文排列 [3,2,3] ，绿色路径 [2,1,1] 存在回文排列 [1,2,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/palindromic_paths_2.png" style="height: 314px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [2,1,1,1,3,null,null,null,null,null,1]
<strong>输出：</strong>1 
<strong>解释：</strong>上图为给定二叉树。总共有 3 条从根到叶子的路径：绿色路径 [2,1,1] ，路径 [2,1,3,1] 和路径 [2,1] 。
     这些路径中只有绿色路径是伪回文路径，因为 [2,1,1] 存在回文排列 [1,2,1] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [9]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定二叉树的节点数目在范围&nbsp;<code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 位运算

> **思考**
>
> 路径可重排成回文，当且仅当奇数次字符至多一个。节点值在 $1$～ $9$， $n\le 10^5$，用 $10$ 位掩码的异或记录奇偶。
>
> 走到叶子时若 $\textit{mask}$ 至多一位为 $1$（即 $\textit{mask}\&(\textit{mask}-1)=0$）则计一条。DFS 下传掩码，左右子树方案相加。

一条路径是伪回文路径，当且仅当该路径经过的节点值的出现次数为奇数的数字为 $0$ 个或 $1$ 个。

由于二叉树节点值的范围为 $1$ 到 $9$，因此对于每一条从根到叶子的路径，我们可以用一个长度为 $10$ 的二进制数 $\textit{mask}$ 表示当前路径经过的节点值的出现状态，其中 $\textit{mask}$ 的第 $i$ 位为 $1$，表示当前路径上节点值 $i$ 的出现次数为奇数，否则表示其出现次数为偶数。那么，如果一条路径是伪回文路径，需要满足 $\textit{mask} \&(\textit{mask} - 1) = 0$，其中 $\&$ 表示按位与运算。

基于以上分析，我们可以使用深度优先搜索的方法计算路径数。我们定义一个函数 $\textit{dfs}(\textit{root}, \textit{mask})$，表示从当前 $\textit{root}$ 节点开始，且当前节点的状态为 $\textit{mask}$ 的所有伪回文路径的个数。那么答案就是 $\textit{dfs}(\textit{root}, 0)$。

函数 $\textit{dfs}(\textit{root}, \textit{mask})$ 的执行逻辑如下：

如果 $\textit{root}$ 为空，则返回 $0$；

否则，令 $\textit{mask} = \textit{mask} \oplus 2^{\textit{root}.\textit{val}}$，其中 $\oplus$ 表示按位异或运算。

如果 $\textit{root}$ 是叶子节点，那么如果 $\textit{mask} \&(\textit{mask} - 1) = 0$，返回 $1$，否则返回 $0$；

如果 $\textit{root}$ 不是叶子节点，返回 $\textit{dfs}(\textit{root}.\textit{left}, \textit{mask}) + \textit{dfs}(\textit{root}.\textit{right}, \textit{mask})$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Bit Manipulation

> **Thinking**
>
> A path is pseudo-palindromic iff at most one value occurs an odd number of times. Values are $1$– $9$ and $n\le 10^5$, so XOR a 10-bit mask along the path.
>
> At a leaf, count the path when $\textit{mask}$ has at most one bit set. Recurse with the updated mask and sum both children.

A path is a pseudo-palindromic path if and only if the number of nodes with odd occurrences in the path is $0$ or $1$.

Since the range of the binary tree node values is from $1$ to $9$, for each path from root to leaf, we can use a $10$-bit binary number $\textit{mask}$ to represent the occurrence status of the node values in the current path. The $i$th bit of $\textit{mask}$ is $1$ if the node value $i$ appears an odd number of times in the current path, and $0$ if it appears an even number of times. Therefore, a path is a pseudo-palindromic path if and only if $\textit{mask} \&(\textit{mask} - 1) = 0$, where $\&$ represents the bitwise AND operation.

Based on the above analysis, we can use the depth-first search method to calculate the number of paths. We define a function $\textit{dfs}(\textit{root}, \textit{mask})$, which represents the number of pseudo-palindromic paths starting from the current $\textit{root}$ node and with the current state $\textit{mask}$. The answer is $\textit{dfs}(\textit{root}, 0)$.

The execution logic of the function $\textit{dfs}(\textit{root}, \textit{mask})$ is as follows:

If $\textit{root}$ is null, return $0$;

Otherwise, let $\textit{mask} = \textit{mask} \oplus 2^{\textit{root}.\textit{val}}$, where $\oplus$ represents the bitwise XOR operation.

If $\textit{root}$ is a leaf node, return $1$ if $\textit{mask} \&(\textit{mask} - 1) = 0$, otherwise return $0$;

If $\textit{root}$ is not a leaf node, return $\textit{dfs}(\textit{root}.\textit{left}, \textit{mask}) + \textit{dfs}(\textit{root}.\textit{right}, \textit{mask})$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["从根启动 DFS，携带 10 位异或奇偶掩码 mask = 0"]
    A --> B["异或翻转当前节点值对应位：mask ^= (1 左移 node.val)"]
    B --> C{"当前节点为叶子节点?"}
    C -->|"是"| D["若 mask & (mask - 1) = 0（至多一位为 1）返回 1，否则 0"]
    C -->|"否"| E["递归统计左子树与右子树的伪回文路径数之和"]
    D --> Z(["汇总所有叶子结果返回"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1457 Pseudo-Palindromic Paths in a Binary Tree.js](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/description/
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
function pseudoPalindromicPaths(root) {
    const dfs = (root, mask)=>{
        if (!root) {
            return 0;
        }
        mask ^= 1 << root.val;
        if (!root.left && !root.right) {
            return (mask & mask - 1) === 0 ? 1 : 0;
        }
        return dfs(root.left, mask) + dfs(root.right, mask);
    };
    return dfs(root, 0);
}
```

### Go

> 源码：[1457 Pseudo-Palindromic Paths in a Binary Tree.go](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func pseudoPalindromicPaths(root *TreeNode) int {
	var dfs func(*TreeNode, int) int
	dfs = func(root *TreeNode, mask int) int {
		if root == nil {
			return 0
		}
		mask ^= 1 << root.Val
		if root.Left == nil && root.Right == nil {
			if mask&(mask-1) == 0 {
				return 1
			}
			return 0
		}
		return dfs(root.Left, mask) + dfs(root.Right, mask)
	}
	return dfs(root, 0)
}
```

### Rust

> 源码：[1457 Pseudo-Palindromic Paths in a Binary Tree.rs](./1457%20Pseudo-Palindromic%20Paths%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/description/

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
    pub fn pseudo_palindromic_paths(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(root: Option<Rc<RefCell<TreeNode>>>, mask: i32) -> i32 {
            if let Some(node) = root {
                let mut mask = mask;
                let val = node.borrow().val;
                mask ^= 1 << val;

                if node.borrow().left.is_none() && node.borrow().right.is_none() {
                    return if (mask & (mask - 1)) == 0 { 1 } else { 0 };
                }

                return (dfs(node.borrow().left.clone(), mask)
                    + dfs(node.borrow().right.clone(), mask));
            }
            0
        }

        dfs(root, 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1457](https://leetcode.cn/problems/pseudo-palindromic-paths-in-a-binary-tree/description/) · [LeetCode #1457](https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/description/)。
