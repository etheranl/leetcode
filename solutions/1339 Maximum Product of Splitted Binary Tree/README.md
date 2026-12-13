# [1339. 分裂二叉树的最大乘积 (Maximum Product of Splitted Binary Tree)](https://leetcode.cn/problems/maximum-product-of-splitted-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-splitted-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/description/) | 源码：[JavaScript](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.js) · [Go](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.go) · [Rust](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树，它的根为&nbsp;<code>root</code> 。请你删除 1 条边，使二叉树分裂成两棵子树，且它们子树和的乘积尽可能大。</p>

<p>由于答案可能会很大，请你将结果对 10^9 + 7 取模后再返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1699.png" style="height: 200px; width: 495px;"></strong></p>

<pre><strong>输入：</strong>root = [1,2,3,4,5,6]
<strong>输出：</strong>110
<strong>解释：</strong>删除红色的边，得到 2 棵子树，和分别为 11 和 10 。它们的乘积是 110 （11*10）
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1699.png" style="height: 200px; width: 495px;"></p>

<pre><strong>输入：</strong>root = [1,null,2,3,4,null,null,5,6]
<strong>输出：</strong>90
<strong>解释：</strong>移除红色的边，得到 2 棵子树，和分别是 15 和 6 。它们的乘积为 90 （15*6）
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>root = [2,3,9,10,7,8,6,5,4,11,1]
<strong>输出：</strong>1025
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>root = [1,1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树最多有&nbsp;<code>50000</code>&nbsp;个节点，且至少有&nbsp;<code>2</code>&nbsp;个节点。</li>
	<li>每个节点的值在&nbsp;<code>[1, 10000]</code>&nbsp;之间。</li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 删一条边把树分成两棵，最大化子树和之积。枚举边时若每次重算两棵和，会到平方级。整树和 $s$ 固定后，一条边对应的乘积就是 $t \times (s-t)$，其中 $t$ 是一侧子树和。先 DFS 求 $s$，再 DFS 枚举每个子树和并更新乘积。

我们可以用两次 DFS 来解决这个问题。

第一次，我们用一个 $\textit{sum}(\textit{root})$ 函数递归求出整棵树所有节点的和，记为 $s$。

第二次，我们用一个 $\textit{dfs}(\textit{root})$ 函数递归遍历每个节点，求出以当前节点为根的子树的节点和 $t$，那么当前节点与其父节点分裂后两棵子树的节点和分别为 $t$ 和 $s - t$，它们的乘积为 $t \times (s - t)$，我们遍历所有节点，求出乘积的最大值，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Two DFS

> **Thinking**
>
> Deleting one edge splits the tree; we want the maximum product of the two subtree sums. Recomputing both sides per edge is quadratic. With the total sum $s$ fixed, an edge yields $t \times (s-t)$ for a subtree sum $t$. One DFS computes $s$, a second enumerates every $t$ and updates the product.

We can solve this problem with two DFS traversals.

In the first traversal, we use a $\textit{sum}(\textit{root})$ function to recursively calculate the sum of all nodes in the entire tree, denoted as $s$.

In the second traversal, we use a $\textit{dfs}(\textit{root})$ function to recursively traverse each node and calculate the sum of nodes in the subtree rooted at the current node, denoted as $t$. After splitting at the current node and its parent, the sums of the two subtrees are $t$ and $s - t$ respectively, and their product is $t \times (s - t)$. We traverse all nodes to find the maximum product, which is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["第一次 DFS 计算整树节点和 s"]
    A --> B["第二次 DFS 计算每个子树的和 t"]
    B --> C["用 t * (s - t) 更新最大乘积 ans"]
    C --> D{"遍历完所有子树?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回 ans 对 1e9+7 取模"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1339 Maximum Product of Splitted Binary Tree.js](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/description/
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
function maxProduct(root) {
    const sum = (root)=>{
        if (!root) {
            return 0;
        }
        return root.val + sum(root.left) + sum(root.right);
    };
    const s = sum(root);
    let ans = 0n;
    const mod = 1000000007n;
    const dfs = (root)=>{
        if (!root) {
            return 0;
        }
        const t = root.val + dfs(root.left) + dfs(root.right);
        if (t < s) {
            const prod = BigInt(t) * BigInt(s - t);
            if (prod > ans) {
                ans = prod;
            }
        }
        return t;
    };
    dfs(root);
    return Number(ans % mod);
}
```

### Go

> 源码：[1339 Maximum Product of Splitted Binary Tree.go](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxProduct(root *TreeNode) (ans int) {
	const mod = 1e9 + 7
	var sum func(*TreeNode) int
	sum = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		return root.Val + sum(root.Left) + sum(root.Right)
	}
	s := sum(root)
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		t := root.Val + dfs(root.Left) + dfs(root.Right)
		if t < s {
			ans = max(ans, t*(s-t))
		}
		return t
	}
	dfs(root)
	ans %= mod
	return
}
```

### Rust

> 源码：[1339 Maximum Product of Splitted Binary Tree.rs](./1339%20Maximum%20Product%20of%20Splitted%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/description/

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
    pub fn max_product(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans: i64 = 0;
        let s = Self::sum(&root);
        Self::dfs(&root, s, &mut ans);
        (ans % MOD) as i32
    }

    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, s: i64, ans: &mut i64) -> i64 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        let t = node.val as i64 + Self::dfs(&node.left, s, ans) + Self::dfs(&node.right, s, ans);
        if t < s {
            *ans = (*ans).max(t * (s - t));
        }
        t
    }

    fn sum(root: &Option<Rc<RefCell<TreeNode>>>) -> i64 {
        if root.is_none() {
            return 0;
        }
        let node = root.as_ref().unwrap().borrow();
        node.val as i64 + Self::sum(&node.left) + Self::sum(&node.right)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1339](https://leetcode.cn/problems/maximum-product-of-splitted-binary-tree/description/) · [LeetCode #1339](https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/description/)。
