# [687. 最长同值路径 (Longest Univalue Path)](https://leetcode.cn/problems/longest-univalue-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-univalue-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-univalue-path/description/) | 源码：[JavaScript](./687%20Longest%20Univalue%20Path.js) · [Go](./687%20Longest%20Univalue%20Path.go) · [Rust](./687%20Longest%20Univalue%20Path.rs)

## 题目描述

<p>给定一个二叉树的<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;，返回&nbsp;<em>最长的路径的长度</em> ，这个路径中的&nbsp;<em>每个节点具有相同值</em>&nbsp;。 这条路径可以经过也可以不经过根节点。</p>

<p><strong>两个节点之间的路径长度</strong>&nbsp;由它们之间的边数表示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/ex1.jpg" /></p>

<pre>
<strong>输入：</strong>root = [5,4,5,1,1,5]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/ex2.jpg" /></p>

<pre>
<strong>输入：</strong>root = [1,4,5,4,4,5]
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树的节点数的范围是<meta charset="UTF-8" />&nbsp;<code>[0, 10<sup>4</sup>]</code>&nbsp;</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
	<li>树的深度将不超过 <code>1000</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 同值路径可以在某节点拐弯，长度按边计。只做根到叶会漏掉「左右拼起来」的路径。
>
> DFS 返回向下延伸的最长同值边数：孩子同值才加一，否则置 $0$。用 $l+r$ 更新全局答案，向上只传 $\max(l,r)$。

我们设计一个函数 $\textit{dfs}(\textit{root})$，表示以 $\textit{root}$ 节点作为路径的其中一个端点，向下延伸的最长同值路径长度。

在 $\textit{dfs}(\textit{root})$ 中，我们首先递归调用 $\textit{dfs}(\textit{root}.\textit{left})$ 和 $\textit{dfs}(\textit{root}.\textit{right})$，得到两个返回值 $l$ 和 $r$。这两个返回值分别代表了以 $\textit{root}$ 节点的左孩子和右孩子为路径的其中一个端点，向下延伸的最长同值路径长度。

如果 $\textit{root}$ 存在左孩子且 $\textit{root}.\textit{val} = \textit{root}.\textit{left}.\textit{val}$，那么在 $\textit{root}$ 的左孩子为路径的其中一个端点，向下延伸的最长同值路径长度应为 $l + 1$；否则，这个长度为 $0$。如果 $\textit{root}$ 存在右孩子且 $\textit{root}.\textit{val} = \textit{root}.\textit{right}.\textit{val}$，那么在 $\textit{root}$ 的右孩子为路径的其中一个端点，向下延伸的最长同值路径长度应为 $r + 1$；否则，这个长度为 $0$。

在递归调用完左右孩子之后，我们更新答案为 $\max(\textit{ans}, l + r)$，即以 $\textit{root}$ 为端点的路径经过 $\textit{root}$ 的最长同值路径长度。

最后， $\textit{dfs}(\textit{root})$ 函数返回以 $\textit{root}$ 为端点的向下延伸的最长同值路径长度，即 $\max(l, r)$。

在主函数中，我们调用 $\textit{dfs}(\textit{root})$，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A univalue path may bend at a node and is counted in edges. Root-to-leaf walks miss a left-plus-right combination.
>
> DFS returns the longest same-value downward run: increment only if the child matches. Update the answer with $l+r$ and return $\max(l,r)$.

We design a function $\textit{dfs}(\textit{root})$, which represents the longest univalue path length extending downward with the $\textit{root}$ node as one endpoint of the path.

In $\textit{dfs}(\textit{root})$, we first recursively call $\textit{dfs}(\textit{root}.\textit{left})$ and $\textit{dfs}(\textit{root}.\textit{right})$ to get two return values $l$ and $r$. These two return values represent the longest univalue path lengths extending downward with the left and right children of the $\textit{root}$ node as one endpoint of the path, respectively.

If the $\textit{root}$ has a left child and $\textit{root}.\textit{val} = \textit{root}.\textit{left}.\textit{val}$, then the longest univalue path length extending downward with the left child of the $\textit{root}$ as one endpoint of the path should be $l + 1$; otherwise, this length is $0$. If the $\textit{root}$ has a right child and $\textit{root}.\textit{val} = \textit{root}.\textit{right}.\textit{val}$, then the longest univalue path length extending downward with the right child of the $\textit{root}$ as one endpoint of the path should be $r + 1$; otherwise, this length is $0$.

After recursively calling the left and right children, we update the answer to $\max(\textit{ans}, l + r)$, which is the longest univalue path length passing through the $\textit{root}$ with the $\textit{root}$ as one endpoint of the path.

Finally, the $\textit{dfs}(\textit{root})$ function returns the longest univalue path length extending downward with the $\textit{root}$ as one endpoint of the path, which is $\max(l, r)$.

In the main function, we call $\textit{dfs}(\textit{root})$ to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["启动后序递归 dfs(node)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["向上返回长度 0"])
    B -->|"否"| D["递归求左、右向下同值边数 l 与 r"]
    D --> E["子与当前同值则对应长度加 1，否则置 0"]
    E --> F["用 l + r 更新全局最长路径 ans"]
    F --> Z(["向上返回单侧最长 max(l, r)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[687 Longest Univalue Path.js](./687%20Longest%20Univalue%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-univalue-path/description/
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
var longestUnivaluePath = function (root) {
    let ans = 0;
    const dfs = root => {
        if (!root) {
            return 0;
        }
        let [l, r] = [dfs(root.left), dfs(root.right)];
        l = root.left && root.left.val === root.val ? l + 1 : 0;
        r = root.right && root.right.val === root.val ? r + 1 : 0;
        ans = Math.max(ans, l + r);
        return Math.max(l, r);
    };
    dfs(root);
    return ans;
};
```

### Go

> 源码：[687 Longest Univalue Path.go](./687%20Longest%20Univalue%20Path.go)

```go
// @desc see:https://leetcode.com/problems/longest-univalue-path/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func longestUnivaluePath(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := dfs(root.Left), dfs(root.Right)
		if root.Left != nil && root.Left.Val == root.Val {
			l++
		} else {
			l = 0
		}
		if root.Right != nil && root.Right.Val == root.Val {
			r++
		} else {
			r = 0
		}
		ans = max(ans, l+r)
		return max(l, r)
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[687 Longest Univalue Path.rs](./687%20Longest%20Univalue%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-univalue-path/description/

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
    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, target: i32, ans: &mut i32) -> i32 {
        if root.is_none() {
            return 0;
        }

        let root = root.as_ref().unwrap().borrow();
        let left = Self::dfs(&root.left, root.val, ans);
        let right = Self::dfs(&root.right, root.val, ans);

        *ans = (*ans).max(left + right);

        if root.val == target {
            return left.max(right) + 1;
        }

        0
    }

    pub fn longest_univalue_path(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        if root.is_none() {
            return 0;
        }

        let mut ans = 0;
        Self::dfs(&root, root.as_ref().unwrap().borrow().val, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #687](https://leetcode.cn/problems/longest-univalue-path/description/) · [LeetCode #687](https://leetcode.com/problems/longest-univalue-path/description/)。
