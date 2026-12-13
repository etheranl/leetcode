# [1373. 二叉搜索子树的最大键值和 (Maximum Sum BST in Binary Tree)](https://leetcode.cn/problems/maximum-sum-bst-in-binary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-bst-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/) | 源码：[JavaScript](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.js) · [Go](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.go) · [Rust](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵以 <code>root</code> 为根的 <strong>二叉树</strong> ，请你返回 <strong>任意</strong> 二叉搜索子树的最大键值和。</p>

<p>二叉搜索树的定义如下：</p>

<ul>
	<li>任意节点的左子树中的键值都 <strong>小于</strong> 此节点的键值。</li>
	<li>任意节点的右子树中的键值都 <strong>大于</strong> 此节点的键值。</li>
	<li>任意节点的左子树和右子树都是二叉搜索树。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_1_1709.png" style="height: 250px; width: 320px;" /></p>

<pre>
<strong>输入：</strong>root = [1,4,3,2,4,2,5,null,null,null,null,null,null,4,6]
<strong>输出：</strong>20
<strong>解释：</strong>键值为 3 的子树是和最大的二叉搜索树。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1709.png" style="height: 180px; width: 134px;" /></p>

<pre>
<strong>输入：</strong>root = [4,3,null,1,2]
<strong>输出：</strong>2
<strong>解释：</strong>键值为 2 的单节点子树是和最大的二叉搜索树。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [-4,-2,-5]
<strong>输出：</strong>0
<strong>解释：</strong>所有节点键值都为负数，和最大的二叉搜索树为空。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>root = [2,1,3]
<strong>输出：</strong>6
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>root = [5,4,8,3,null,6,3]
<strong>输出：</strong>7
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树有 <code>1</code> 到 <code>40000</code> 个节点。</li>
	<li>每个节点的键值在 <code>[-4 * 10^4 , 4 * 10^4]</code> 之间。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 求任意子树中，本身为 BST 的那些子树的最大节点和。自顶向下验证 BST 会对同一子树重复判断。后序返回四元组：是否为 BST、最小、最大、子树和。左右都是 BST 且 $l_{mx}<\textit{root}.\textit{val}<r_{mi}$ 时，当前树合法，用其和更新答案。空树视为合法，最小为正无穷、最大为负无穷。

判断一棵树是否是二叉搜索树，需要满足以下四个条件：

- 左子树是二叉搜索树；
- 右子树是二叉搜索树；
- 左子树的最大值小于根节点的值；
- 右子树的最小值大于根节点的值。

因此，我们设计一个函数 $\textit{dfs}(\textit{root})$，函数的返回值是一个四元组 $(\textit{bst}, mi, mx, s)$，其中：

- 数字 $\textit{bst}$ 表示以 $\textit{root}$ 为根的树是否是二叉搜索树。如果是二叉搜索树，则 $\textit{bst} = 1$；否则 $\textit{bst} = 0$；
- 数字 $mi$ 表示以 $\textit{root}$ 为根的树的最小值；
- 数字 $mx$ 表示以 $\textit{root}$ 为根的树的最大值；
- 数字 $s$ 表示以 $\textit{root}$ 为根的树的所有节点的和。

函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

如果 $\textit{root}$ 为空节点，则返回 $(1, +\infty, -\infty, 0)$，表示空树是二叉搜索树，最小值和最大值分别为正无穷和负无穷，节点和为 $0$。

否则，递归计算 $\textit{root}$ 的左子树和右子树，分别得到 $(\textit{lbst}, \textit{lmi}, \textit{lmx}, ls)$ 和 $(\textit{rbst}, \textit{rmi}, \textit{rmx}, rs)$，然后判断 $\textit{root}$ 节点是否满足二叉搜索树的条件。

如果满足 $\textit{lbst} = 1$ 且 $\textit{rbst} = 1$ 且 $\textit{lmx} \lt \textit{root}.\textit{val} \lt \textit{rmi}$，则以 $\textit{root}$ 为根的树是二叉搜索树，节点和 $s= ls + rs + \textit{root}.\textit{val}$。我们更新答案 $\textit{ans} = \max(\textit{ans}, s)$，并返回 $(1, \min(\textit{lmi}, \textit{root}.\textit{val}), \max(\textit{rmx}, \textit{root}.\textit{val}), s)$。

否则，以 $\textit{root}$ 为根的树不是二叉搜索树，我们返回 $(0, 0, 0, 0)$。

我们在主函数中调用 $\textit{dfs}(\textit{root})$，执行完毕后，答案即为 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Among subtrees that are themselves BSTs, maximize the node sum. Checking BST-ness from the top repeats work. A postorder returns a quadruple: BST flag, min, max, and sum. When both children are BSTs and $l_{mx}<\textit{root}.\textit{val}<r_{mi}$, the current tree is valid and its sum updates the answer. An empty tree is a BST with min $+\infty$ and max $-\infty$.

To determine whether a tree is a binary search tree, it needs to meet the following four conditions:

- The left subtree is a binary search tree;
- The right subtree is a binary search tree;
- The maximum value of the left subtree is less than the value of the root node;
- The minimum value of the right subtree is greater than the value of the root node.

Therefore, we design a function $\textit{dfs}(\textit{root})$, the return value of the function is a quadruple $(\textit{bst}, mi, mx, s)$, where:

- The number $\textit{bst}$ indicates whether the tree with $\textit{root}$ as the root is a binary search tree. If it is a binary search tree, then $\textit{bst} = 1$; otherwise $\textit{bst} = 0$;
- The number $mi$ represents the minimum value of the tree with $\textit{root}$ as the root;
- The number $mx$ represents the maximum value of the tree with $\textit{root}$ as the root;
- The number $s$ represents the sum of all nodes of the tree with $\textit{root}$ as the root.

The execution logic of the function $\textit{dfs}(\textit{root})$ is as follows:

If $\textit{root}$ is an empty node, return $(1, +\infty, -\infty, 0)$, indicating that the empty tree is a binary search tree, the minimum value and maximum value are positive infinity and negative infinity respectively, and the sum of nodes is $0$.

Otherwise, recursively calculate the left subtree and right subtree of $\textit{root}$, and get $(\textit{lbst}, \textit{lmi}, \textit{lmx}, ls)$ and $(\textit{rbst}, \textit{rmi}, \textit{rmx}, rs)$ respectively, then judge whether the $\textit{root}$ node meets the conditions of the binary search tree.

If $\textit{lbst} = 1$ and $\textit{rbst} = 1$ and $\textit{lmx} < \textit{root}.\textit{val} < \textit{rmi}$, then the tree with $\textit{root}$ as the root is a binary search tree, and the sum of nodes $s= ls + rs + \textit{root}.\textit{val}$. We update the answer $\textit{ans} = \max(\textit{ans}, s)$, and return $(1, \min(\textit{lmi}, \textit{root}.\textit{val}), \max(\textit{rmx}, \textit{root}.\textit{val}), s)$.

Otherwise, the tree with $\textit{root}$ as the root is not a binary search tree, we return $(0, 0, 0, 0)$.

We call $\textit{dfs}(\textit{root})$ in the main function. After execution, the answer is $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序 DFS 返回四元组 (isBST, min, max, sum)"]
    A --> B{"左右子树均是 BST 且 lMax 小于 val 小于 rMin?"}
    B -->|"是"| C["更新答案 ans = max(ans, sum)"]
    B -->|"否"| D["标记当前子树非 BST 并向上返回"]
    C --> E["返回更新后的四元组给父节点"]
    D --> E
    E --> Z(["遍历结束返回最大键值和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1373 Maximum Sum BST in Binary Tree.js](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/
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
function maxSumBST(root) {
    const inf = 1 << 30;
    let ans = 0;
    const dfs = (root)=>{
        if (!root) {
            return [
                true,
                inf,
                -inf,
                0
            ];
        }
        const [lbst, lmi, lmx, ls] = dfs(root.left);
        const [rbst, rmi, rmx, rs] = dfs(root.right);
        if (lbst && rbst && lmx < root.val && root.val < rmi) {
            const s = ls + rs + root.val;
            ans = Math.max(ans, s);
            return [
                true,
                Math.min(lmi, root.val),
                Math.max(rmx, root.val),
                s
            ];
        }
        return [
            false,
            0,
            0,
            0
        ];
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[1373 Maximum Sum BST in Binary Tree.go](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxSumBST(root *TreeNode) (ans int) {
	const inf = 1 << 30
	var dfs func(root *TreeNode) [4]int
	dfs = func(root *TreeNode) [4]int {
		if root == nil {
			return [4]int{1, inf, -inf, 0}
		}
		l, r := dfs(root.Left), dfs(root.Right)
		if l[0] == 1 && r[0] == 1 && l[2] < root.Val && root.Val < r[1] {
			s := l[3] + r[3] + root.Val
			ans = max(ans, s)
			return [4]int{1, min(l[1], root.Val), max(r[2], root.Val), s}
		}
		return [4]int{}
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[1373 Maximum Sum BST in Binary Tree.rs](./1373%20Maximum%20Sum%20BST%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &RefCell<TreeNode>, max_sum: &mut i32) -> Option<(i32, i32, i32)> {
        let node = node.borrow();
        let value = node.val;
        let left_result = node.left.as_deref().map(|left| Self::helper(left, max_sum));
        let right_result = node.right.as_deref().map(|right| Self::helper(right, max_sum));

        drop(node);

        let result = match (left_result, right_result) {
            (None, None) => (value, value, value),
            (None, Some(Some((right_low, right_high, right_sum)))) if value < right_low => {
                (value, right_high, value + right_sum)
            }
            (Some(Some((left_low, left_high, left_sum))), None) if left_high < value => {
                (left_low, value, left_sum + value)
            }
            (Some(Some((left_low, left_high, left_sum))), Some(Some((right_low, right_high, right_sum))))
                if left_high < value && value < right_low =>
            {
                (left_low, right_high, left_sum + value + right_sum)
            }
            _ => return None,
        };

        *max_sum = (*max_sum).max(result.2);

        Some(result)
    }

    pub fn max_sum_bst(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(&root.unwrap(), &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1373](https://leetcode.cn/problems/maximum-sum-bst-in-binary-tree/description/) · [LeetCode #1373](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/)。
