# [1315. 祖父节点值为偶数的节点和 (Sum of Nodes with Even-Valued Grandparent)](https://leetcode.cn/problems/sum-of-nodes-with-even-valued-grandparent/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-nodes-with-even-valued-grandparent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/description/) | 源码：[JavaScript](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.js) · [Go](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.go) · [Rust](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.rs)

## 题目描述

<p>给你一棵二叉树，请你返回满足以下条件的所有节点的值之和：</p>

<ul>
	<li>该节点的祖父节点的值为偶数。（一个节点的祖父节点是指该节点的父节点的父节点。）</li>
</ul>

<p>如果不存在祖父节点值为偶数的节点，那么返回&nbsp;<code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<p><strong><img alt="" src="./images/1473_ex1.png" style="height: 214px; width: 350px;"></strong></p>

<pre><strong>输入：</strong>root = [6,7,8,2,7,1,3,9,null,1,4,null,null,null,5]
<strong>输出：</strong>18
<strong>解释：</strong>图中红色节点的祖父节点的值为偶数，蓝色节点为这些红色节点的祖父节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在&nbsp;<code>1</code> 到&nbsp;<code>10^4</code>&nbsp;之间。</li>
	<li>每个节点的值在&nbsp;<code>1</code> 到&nbsp;<code>100</code> 之间。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 累加「祖父为偶数」的节点值。自底向上再回头找祖父，需要额外存父指针。自顶向下传递父节点的值：当前节点的父值为偶数时，其两个孩子恰为祖父为偶数的节点，直接加到答案里，再把自身值传给子树。根没有祖父，传入奇数占位即可。

我们设计一个函数 $\textit{dfs}(\textit{root}, x)$，表示以 $\textit{root}$ 为根节点，并且 $\textit{root}$ 的父节点的值为 $x$ 的子树中，满足条件的节点的值之和。那么答案就是 $\textit{dfs}(\textit{root}, 1)$。

函数 $\textit{dfs}(\textit{root}, x)$ 的执行过程如下：

- 如果 $\textit{root}$ 为空，返回 $0$。
- 否则，我们递归计算 $\textit{root}$ 的左子树和右子树的答案，即 $\textit{dfs}(\textit{root}.\textit{left}, \textit{root}.\textit{val})$ 和 $\textit{dfs}(\textit{root}.\textit{right}, \textit{root}.\textit{val})$，累加到答案中。如果 $x$ 为偶数，此时我们判断 $\textit{root}$ 的左孩子和右孩子是否存在，如果存在，我们将它们的值累加到答案中。
- 最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> We sum nodes whose grandparent is even. Walking up from a child needs parent pointers. Passing the parent's value downward is enough: when that value is even, the current node's children are exactly the nodes with an even grandparent, so we add them and recurse with the current value. The root has no grandparent; an odd placeholder is fine.

We design a function $\textit{dfs}(\textit{root}, x)$, which represents the sum of the values of the nodes that meet the conditions in the subtree with $\textit{root}$ as the root node and $x$ as the value of the parent node of $\textit{root}$. The answer is $\textit{dfs}(\textit{root}, 1)$.

The execution process of the function $\textit{dfs}(\textit{root}, x)$ is as follows:

- If $\textit{root}$ is null, return $0$.
- Otherwise, we recursively calculate the answers of the left and right subtrees of $\textit{root}$, that is, $\textit{dfs}(\textit{root}.\textit{left}, \textit{root}.\textit{val})$ and $\textit{dfs}(\textit{root}.\textit{right}, \textit{root}.\textit{val})$, and add them to the answer. If $x$ is even, we check whether the left and right children of $\textit{root}$ exist. If they exist, we add their values to the answer.
- Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["调用 dfs(root, 1), 用奇数 1 占位无祖父"]
    A --> B{"当前节点 node 为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D{"传入的父节点值 p 为偶数?"}
    D -->|"是"| E["累加左右子节点的值到本层和"]
    D -->|"否"| F["本层累加为 0"]
    E --> G["向下传递 node.val 递归累加左右子树"]
    F --> G
    G --> Z(["返回总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1315 Sum of Nodes with Even-Valued Grandparent.js](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/description/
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
function sumEvenGrandparent(root) {
    const dfs = (root, x)=>{
        if (!root) {
            return 0;
        }
        const { val, left, right } = root;
        let ans = dfs(left, val) + dfs(right, val);
        if (x % 2 === 0) {
            ans += left?.val ?? 0;
            ans += right?.val ?? 0;
        }
        return ans;
    };
    return dfs(root, 1);
}
```

### Go

> 源码：[1315 Sum of Nodes with Even-Valued Grandparent.go](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sumEvenGrandparent(root *TreeNode) int {
	var dfs func(*TreeNode, int) int
	dfs = func(root *TreeNode, x int) int {
		if root == nil {
			return 0
		}
		ans := dfs(root.Left, root.Val) + dfs(root.Right, root.Val)
		if x%2 == 0 {
			if root.Left != nil {
				ans += root.Left.Val
			}
			if root.Right != nil {
				ans += root.Right.Val
			}
		}
		return ans
	}
	return dfs(root, 1)
}
```

### Rust

> 源码：[1315 Sum of Nodes with Even-Valued Grandparent.rs](./1315%20Sum%20of%20Nodes%20with%20Even-Valued%20Grandparent.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn no_op(_: &mut i32, _: i32) {}

    fn add_to_result(result: &mut i32, value: i32) {
        *result += value;
    }

    fn helper(
        node: Option<&RefCell<TreeNode>>,
        result: &mut i32,
        f1: impl FnOnce(&mut i32, i32) + Copy,
        f2: impl FnOnce(&mut i32, i32) + Copy,
    ) {
        if let Some(node) = node.map(RefCell::borrow) {
            f1(result, node.val);

            let left = node.left.as_deref();
            let right = node.right.as_deref();

            if node.val % 2 == 0 {
                Self::helper(left, result, f2, Self::add_to_result);
                Self::helper(right, result, f2, Self::add_to_result);
            } else {
                Self::helper(left, result, f2, Self::no_op);
                Self::helper(right, result, f2, Self::no_op);
            }
        }
    }

    pub fn sum_even_grandparent(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(root.as_deref(), &mut result, Self::no_op, Self::no_op);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1315](https://leetcode.cn/problems/sum-of-nodes-with-even-valued-grandparent/description/) · [LeetCode #1315](https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/description/)。
