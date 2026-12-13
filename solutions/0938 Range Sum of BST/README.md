# [938. 二叉搜索树的范围和 (Range Sum of BST)](https://leetcode.cn/problems/range-sum-of-bst/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/range-sum-of-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-sum-of-bst/description/) | 源码：[JavaScript](./938%20Range%20Sum%20of%20BST.js) · [Go](./938%20Range%20Sum%20of%20BST.go) · [Rust](./938%20Range%20Sum%20of%20BST.rs)

## 题目描述

<p>给定二叉搜索树的根结点 <code>root</code>，返回值位于范围 <em><code>[low, high]</code></em> 之间的所有结点的值的和。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/bst1.jpg" style="width: 400px; height: 222px;" />
<pre>
<strong>输入：</strong>root = [10,5,15,3,7,null,18], low = 7, high = 15
<strong>输出：</strong>32
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/bst2.jpg" style="width: 400px; height: 335px;" />
<pre>
<strong>输入：</strong>root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10
<strong>输出：</strong>23
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 2 * 10<sup>4</sup>]</code> 内</li>
	<li><code>1 <= Node.val <= 10<sup>5</sup></code></li>
	<li><code>1 <= low <= high <= 10<sup>5</sup></code></li>
	<li>所有 <code>Node.val</code> <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 求 BST 中落在 $[\textit{low},\textit{high}]$ 的结点值和。中序遍历整棵树可行，但可用有序性剪枝：当前值已 $\le \textit{low}$ 则左子树不必看，已 $\ge \textit{high}$ 则右子树不必看。递归累加落在区间内的结点。

我们设计一个函数 $\textit{dfs}(\textit{root})$，表示求以 $\textit{root}$ 为根的子树中，值位于范围 $[\textit{low}, \textit{high}]$ 之间的所有结点的值的和。那么答案就是 $\textit{dfs}(\textit{root})$。

函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

- 如果 $\textit{root}$ 为空，返回 $0$。
- 如果 $\textit{root}$ 的值 $x$ 在范围 $[\textit{low}, \textit{high}]$ 之间，那么函数 $\textit{dfs}(\textit{root})$ 的初始答案就是 $x$，否则为 $0$。
- 如果 $x > \textit{low}$，说明 $\textit{root}$ 的左子树中可能有值在范围 $[\textit{low}, \textit{high}]$ 之间的结点，所以我们需要递归调用 $\textit{dfs}(\textit{root}.\textit{left})$，并将结果加到答案上。
- 如果 $x < \textit{high}$，说明 $\textit{root}$ 的右子树中可能有值在范围 $[\textit{low}, \textit{high}]$ 之间的结点，所以我们需要递归调用 $\textit{dfs}(\textit{root}.\textit{right})$，并将结果加到答案上。
- 最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的结点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Sum BST nodes whose values lie in $[\textit{low},\textit{high}]$. A full traversal works, but the search-tree order prunes: skip the left subtree when the current value is already $\le \textit{low}$, and skip the right when it is already $\ge \textit{high}$. Recurse and add nodes that fall inside the interval.

We design a function $\textit{dfs}(\textit{root})$, which represents the sum of the values of all nodes in the subtree with $\textit{root}$ as the root, and the values are within the range $[\textit{low}, \textit{high}]$. The answer is $\textit{dfs}(\textit{root})$.

The execution logic of the function $\textit{dfs}(\textit{root})$ is as follows:

- If $\textit{root}$ is null, return $0$.
- If the value $x$ of $\textit{root}$ is within the range $[\textit{low}, \textit{high}]$, then the initial answer of the function $\textit{dfs}(\textit{root})$ is $x$, otherwise it is $0$.
- If $x > \textit{low}$, it means that there may be nodes in the left subtree of $\textit{root}$ with values within the range $[\textit{low}, \textit{high}]$, so we need to recursively call $\textit{dfs}(\textit{root}.\textit{left})$ and add the result to the answer.
- If $x < \textit{high}$, it means that there may be nodes in the right subtree of $\textit{root}$ with values within the range $[\textit{low}, \textit{high}]$, so we need to recursively call $\textit{dfs}(\textit{root}.\textit{right})$ and add the result to the answer.
- Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root, low, high"]) --> A{"当前节点 root 为空?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["递归累加满足范围内的节点值"]
    C --> D{"val 大于 low?"}
    D -->|"是"| E["递归累加左子树之和"]
    C --> F{"val 小于 high?"}
    F -->|"是"| G["递归累加右子树之和"]
    E --> Z(["汇总当前值与有效子树和并返回"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[938 Range Sum of BST.js](./938%20Range%20Sum%20of%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-sum-of-bst/description/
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
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
function rangeSumBST(root, low, high) {
    const dfs = (root)=>{
        if (!root) {
            return 0;
        }
        const { val, left, right } = root;
        let ans = low <= val && val <= high ? val : 0;
        if (val > low) {
            ans += dfs(left);
        }
        if (val < high) {
            ans += dfs(right);
        }
        return ans;
    };
    return dfs(root);
}
```

### Go

> 源码：[938 Range Sum of BST.go](./938%20Range%20Sum%20of%20BST.go)

```go
// @desc see:https://leetcode.com/problems/range-sum-of-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func rangeSumBST(root *TreeNode, low int, high int) int {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) (ans int) {
		if root == nil {
			return 0
		}
		x := root.Val
		if low <= x && x <= high {
			ans += x
		}
		if x > low {
			ans += dfs(root.Left)
		}
		if x < high {
			ans += dfs(root.Right)
		}
		return
	}
	return dfs(root)
}
```

### Rust

> 源码：[938 Range Sum of BST.rs](./938%20Range%20Sum%20of%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/range-sum-of-bst/description/

use std::cell::RefCell;
use std::cmp::Ordering;
use std::rc::Rc;

impl Solution {
    fn sum(node: Option<&RefCell<TreeNode>>, result: &mut i32) {
        if let Some(node) = node.map(RefCell::borrow) {
            *result += node.val;

            Self::sum(node.left.as_deref(), result);
            Self::sum(node.right.as_deref(), result);
        }
    }

    fn sum_low(node: Option<&RefCell<TreeNode>>, low: i32, result: &mut i32) {
        if let Some(node) = node.map(RefCell::borrow) {
            match low.cmp(&node.val) {
                Ordering::Less => {
                    *result += node.val;

                    Self::sum(node.right.as_deref(), result);
                    Self::sum_low(node.left.as_deref(), low, result);
                }
                Ordering::Equal => {
                    *result += node.val;

                    Self::sum(node.right.as_deref(), result);
                }
                Ordering::Greater => Self::sum_low(node.right.as_deref(), low, result),
            }
        }
    }

    fn sum_high(node: Option<&RefCell<TreeNode>>, high: i32, result: &mut i32) {
        if let Some(node) = node.map(RefCell::borrow) {
            match high.cmp(&node.val) {
                Ordering::Less => Self::sum_high(node.left.as_deref(), high, result),
                Ordering::Equal => {
                    *result += node.val;

                    Self::sum(node.left.as_deref(), result);
                }
                Ordering::Greater => {
                    *result += node.val;

                    Self::sum(node.left.as_deref(), result);
                    Self::sum_high(node.right.as_deref(), high, result);
                }
            }
        }
    }

    fn sum_range(node: Option<&RefCell<TreeNode>>, low: i32, high: i32, result: &mut i32) {
        if let Some(node) = node.map(RefCell::borrow) {
            match low.cmp(&node.val) {
                Ordering::Less => match high.cmp(&node.val) {
                    Ordering::Less => Self::sum_range(node.left.as_deref(), low, high, result),
                    Ordering::Equal => {
                        *result += node.val;

                        Self::sum_low(node.left.as_deref(), low, result);
                    }
                    Ordering::Greater => {
                        *result += node.val;

                        Self::sum_low(node.left.as_deref(), low, result);
                        Self::sum_high(node.right.as_deref(), high, result);
                    }
                },
                Ordering::Equal => {
                    *result += node.val;

                    if high > node.val {
                        Self::sum_high(node.right.as_deref(), high, result);
                    }
                }
                Ordering::Greater => Self::sum_range(node.right.as_deref(), low, high, result),
            }
        }
    }

    pub fn range_sum_bst(root: Option<Rc<RefCell<TreeNode>>>, low: i32, high: i32) -> i32 {
        let mut result = 0;

        Self::sum_range(root.as_deref(), low, high, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #938](https://leetcode.cn/problems/range-sum-of-bst/description/) · [LeetCode #938](https://leetcode.com/problems/range-sum-of-bst/description/)。
