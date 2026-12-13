# [1022. 从根到叶的二进制数之和 (Sum of Root To Leaf Binary Numbers)](https://leetcode.cn/problems/sum-of-root-to-leaf-binary-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-root-to-leaf-binary-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/description/) | 源码：[JavaScript](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.js) · [Go](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.go) · [Rust](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.rs)

## 题目描述

<p>给出一棵二叉树，其上每个结点的值都是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>&nbsp;。每一条从根到叶的路径都代表一个从最高有效位开始的二进制数。</p>

<ul>
	<li>例如，如果路径为&nbsp;<code>0 -&gt; 1 -&gt; 1 -&gt; 0 -&gt; 1</code>，那么它表示二进制数&nbsp;<code>01101</code>，也就是&nbsp;<code>13</code>&nbsp;。</li>
</ul>

<p>对树上的每一片叶子，我们都要找出从根到该叶子的路径所表示的数字。</p>

<p>返回这些数字之和。题目数据保证答案是一个 <strong>32 位 </strong>整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/sum-of-root-to-leaf-binary-numbers.png" />
<pre>
<strong>输入：</strong>root = [1,0,1,0,1,0,1]
<strong>输出：</strong>22
<strong>解释：</strong>(100) + (101) + (110) + (111) = 4 + 5 + 6 + 7 = 22
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [0]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在&nbsp;<code>[1, 1000]</code>&nbsp;范围内</li>
	<li><code>Node.val</code>&nbsp;仅为 <code>0</code> 或 <code>1</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 先列出根到叶的每条路径再把二进制转成整数相加， $n\le 1000$ 可行，但路径要额外存储。从根走下时，路径值满足 $t\leftarrow 2t+\textit{val}$，到达叶子即可结算。
>
> 空节点贡献 $0$；左右皆空视为叶子，返回当前 $t$；否则把同一 $t$ 交给左右子树相加。
>
> 深度优先带着路径值下行，每个节点访问一次。

我们设计一个递归函数 $\textit{dfs}(\textit{root}, t)$，它接收两个参数：当前节点 $\textit{root}$ 和当前节点的父节点对应的二进制数 $t$。函数的返回值是从当前节点到叶子节点的路径所表示的二进制数之和。答案即为 $\textit{dfs}(\textit{root}, 0)$。

递归函数的逻辑如下：

- 如果当前节点 $\textit{root}$ 为空，则返回 $0$，否则计算当前节点对应的二进制数 $t$，即 $t = t \ll 1 | \textit{root}.\textit{val}$。
- 如果当前节点是叶子节点，则返回 $t$，否则返回 $\textit{dfs}(\textit{root}.\textit{left}, t)$ 和 $\textit{dfs}(\textit{root}.\textit{right}, t)$ 的和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。对每个节点访问一次；递归栈需要 $O(n)$ 的空间。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Listing every root-to-leaf path and converting the bits is fine for $n\le 1000$, but the paths need extra storage. Walking downward, the path value updates as $t\leftarrow 2t+\textit{val}$ and is complete at a leaf.
>
> A null node contributes $0$. A node with no children is a leaf and returns the current $t$; otherwise both subtrees receive the same $t$ and we add the results.
>
> DFS carries the path value and visits each node once.

We design a recursive function $\textit{dfs}(\textit{root}, t)$, which takes two parameters: the current node $\textit{root}$ and the binary number $t$ corresponding to the parent node of the current node. The return value of the function is the sum of binary numbers represented by paths from the current node to leaf nodes. The answer is $\textit{dfs}(\textit{root}, 0)$.

The logic of the recursive function is as follows:

- If the current node $\textit{root}$ is null, return $0$; otherwise, calculate the binary number $t$ corresponding to the current node, i.e., $t = t \ll 1 | \textit{root}.\textit{val}$.
- If the current node is a leaf node, return $t$; otherwise, return the sum of $\textit{dfs}(\textit{root}.\textit{left}, t)$ and $\textit{dfs}(\textit{root}.\textit{right}, t)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree. Each node is visited once; the recursion stack requires $O(n)$ space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["定义递归函数 dfs(node, t)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["更新路径二进制值 t = t * 2 + node.val"]
    D --> E{"左右子树均为空?"}
    E -->|"是"| F(["返回当前路径值 t"])
    E -->|"否"| G(["返回 dfs(left, t) + dfs(right, t)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1022 Sum of Root To Leaf Binary Numbers.js](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/description/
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
function sumRootToLeaf(root) {
    const dfs = (node, x)=>{
        if (node === null) {
            return 0;
        }
        x = x << 1 | node.val;
        if (node.left === null && node.right === null) {
            return x;
        }
        return dfs(node.left, x) + dfs(node.right, x);
    };
    return dfs(root, 0);
}
```

### Go

> 源码：[1022 Sum of Root To Leaf Binary Numbers.go](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sumRootToLeaf(root *TreeNode) int {
	var dfs func(*TreeNode, int) int
	dfs = func(root *TreeNode, x int) int {
		if root == nil {
			return 0
		}
		x = x<<1 | root.Val
		if root.Left == root.Right {
			return x
		}
		return dfs(root.Left, x) + dfs(root.Right, x)
	}
	return dfs(root, 0)
}
```

### Rust

> 源码：[1022 Sum of Root To Leaf Binary Numbers.rs](./1022%20Sum%20of%20Root%20To%20Leaf%20Binary%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/description/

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
    pub fn sum_root_to_leaf(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: Option<Rc<RefCell<TreeNode>>>, x: i32) -> i32 {
            if let Some(n) = node {
                let n_ref = n.borrow();
                let x = (x << 1) | n_ref.val;

                if n_ref.left.is_none() && n_ref.right.is_none() {
                    return x;
                }

                dfs(n_ref.left.clone(), x) + dfs(n_ref.right.clone(), x)
            } else {
                0
            }
        }

        dfs(root, 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1022](https://leetcode.cn/problems/sum-of-root-to-leaf-binary-numbers/description/) · [LeetCode #1022](https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/description/)。
