# [129. 求根节点到叶节点数字之和 (Sum Root to Leaf Numbers)](https://leetcode.cn/problems/sum-root-to-leaf-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-root-to-leaf-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-root-to-leaf-numbers/description/) | 源码：[JavaScript](./129%20Sum%20Root%20to%20Leaf%20Numbers.js) · [Go](./129%20Sum%20Root%20to%20Leaf%20Numbers.go) · [Rust](./129%20Sum%20Root%20to%20Leaf%20Numbers.rs)

## 题目描述

给你一个二叉树的根节点 <code>root</code> ，树中每个节点都存放有一个 <code>0</code> 到 <code>9</code> 之间的数字。
<div class="original__bRMd">
<div>
<p>每条从根节点到叶节点的路径都代表一个数字：</p>

<ul>
	<li>例如，从根节点到叶节点的路径 <code>1 -> 2 -> 3</code> 表示数字 <code>123</code> 。</li>
</ul>

<p>计算从根节点到叶节点生成的 <strong>所有数字之和</strong> 。</p>

<p><strong>叶节点</strong> 是指没有子节点的节点。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/num1tree.jpg" style="width: 212px; height: 182px;" />
<pre>
<strong>输入：</strong>root = [1,2,3]
<strong>输出：</strong>25
<strong>解释：</strong>
从根到叶子节点路径 <code>1->2</code> 代表数字 <code>12</code>
从根到叶子节点路径 <code>1->3</code> 代表数字 <code>13</code>
因此，数字总和 = 12 + 13 = <code>25</code></pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/num2tree.jpg" style="width: 292px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [4,9,0,5,1]
<strong>输出：</strong>1026
<strong>解释：</strong>
从根到叶子节点路径 <code>4->9->5</code> 代表数字 495
从根到叶子节点路径 <code>4->9->1</code> 代表数字 491
从根到叶子节点路径 <code>4->0</code> 代表数字 40
因此，数字总和 = 495 + 491 + 40 = <code>1026</code>
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 1000]</code> 内</li>
	<li><code>0 <= Node.val <= 9</code></li>
	<li>树的深度不超过 <code>10</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 每条根到叶子路径表示一个整数，求这些整数之和。深度不超过 $10$，路径不多，但不必先把数字转成字符串。向下走时用 $s \times 10 + \textit{val}$ 累加当前数，到叶子把该数加入答案，左右子树的和相加即可。

我们可以设计一个函数 $\textit{dfs}(\textit{root}, s)$，表示从当前节点 $\textit{root}$ 出发，且当前路径数字为 $s$，返回从当前节点到叶子节点的所有路径数字之和。那么答案就是 $\textit{dfs}(\textit{root}, 0)$。

函数 $\textit{dfs}(\textit{root}, s)$ 的计算如下：

- 如果当前节点 $\textit{root}$ 为空，则返回 $0$。
- 否则，将当前节点的值加到 $s$ 中，即 $s = s \times 10 + \textit{root}.\textit{val}$。
- 如果当前节点是叶子节点，则返回 $s$。
- 否则，返回 $\textit{dfs}(\textit{root}.\textit{left}, s) + \textit{dfs}(\textit{root}.\textit{right}, s)$。

时间复杂度 $O(n)$，空间复杂度 $O(\log n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Each root-to-leaf path is an integer; we want their sum. Depth is at most $10$, so there are few paths, but we need not build strings. Walking down, accumulate $s \times 10 + \textit{val}$. At a leaf that number is the contribution; add the two subtrees.

We can design a function $\textit{dfs}(\textit{root}, s)$, which represents the sum of all path numbers from the current node $\textit{root}$ to the leaf nodes, given that the current path number is $s$. The answer is $\textit{dfs}(\textit{root}, 0)$.

The calculation of the function $\textit{dfs}(\textit{root}, s)$ is as follows:

- If the current node $\textit{root}$ is null, return $0$.
- Otherwise, add the value of the current node to $s$, i.e., $s = s \times 10 + \textit{root}.\textit{val}$.
- If the current node is a leaf node, return $s$.
- Otherwise, return $\textit{dfs}(\textit{root}.\textit{left}, s) + \textit{dfs}(\textit{root}.\textit{right}, s)$.

The time complexity is $O(n)$, and the space complexity is $O(\log n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["调用先序递归 dfs(root, 0)"]
    A --> B{"当前节点为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["计算当前路径数 cur = s × 10 + node.val"]
    D --> E{"当前为叶子节点?"}
    E -->|"是"| F(["返回 cur"])
    E -->|"否"| G(["返回 dfs(left, cur) + dfs(right, cur)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[129 Sum Root to Leaf Numbers.js](./129%20Sum%20Root%20to%20Leaf%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-root-to-leaf-numbers/description/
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
var sumNumbers = function (root) {
  const dfs = (node, cur) => {
    if (!node) return 0;
    cur = cur * 10 + node.val;
    if (!node.left && !node.right) return cur;
    return dfs(node.left, cur) + dfs(node.right, cur);
  };
  return dfs(root, 0);
};
```

### Go

> 源码：[129 Sum Root to Leaf Numbers.go](./129%20Sum%20Root%20to%20Leaf%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-root-to-leaf-numbers/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sumNumbers(root *TreeNode) int {
	var dfs func(*TreeNode, int) int
	dfs = func(root *TreeNode, s int) int {
		if root == nil {
			return 0
		}
		s = s*10 + root.Val
		if root.Left == nil && root.Right == nil {
			return s
		}
		return dfs(root.Left, s) + dfs(root.Right, s)
	}
	return dfs(root, 0)
}
```

### Rust

> 源码：[129 Sum Root to Leaf Numbers.rs](./129%20Sum%20Root%20to%20Leaf%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-root-to-leaf-numbers/description/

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
    fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, mut num: i32) -> i32 {
        if node.is_none() {
            return 0;
        }
        let node = node.as_ref().unwrap().borrow();
        num = num * 10 + node.val;
        if node.left.is_none() && node.right.is_none() {
            return num;
        }
        Self::dfs(&node.left, num) + Self::dfs(&node.right, num)
    }

    pub fn sum_numbers(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        Self::dfs(&root, 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #129](https://leetcode.cn/problems/sum-root-to-leaf-numbers/description/) · [LeetCode #129](https://leetcode.com/problems/sum-root-to-leaf-numbers/description/)。
