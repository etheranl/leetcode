# [1430. 判断给定的序列是否是二叉树从根到叶的路径 (Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree) 🔒](https://leetcode.cn/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/) | 源码：[JavaScript](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.js) · [Go](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.go) · [Rust](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一个二叉树，我们称从根节点到任意叶节点的任意路径中的节点值所构成的序列为该二叉树的一个 &ldquo;<strong>有效序列</strong>&rdquo; 。检查一个给定的序列是否是给定二叉树的一个 &ldquo;<strong>有效序列</strong>&rdquo; 。</p>

<p>我们以整数数组 <code>arr</code> 的形式给出这个序列。从根节点到任意叶节点的任意路径中的节点值所构成的序列都是这个二叉树的 &ldquo;<strong>有效序列</strong>&rdquo; 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/leetcode_testcase_1.png" style="height:250px; width:333px" /></strong></p>

<pre>
<strong>输入：</strong>root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,1,0,1]
<strong>输出：</strong>true
<strong>解释：
</strong>路径 0 -&gt; 1 -&gt; 0 -&gt; 1 是一个&ldquo;有效序列&rdquo;（图中的绿色节点）。
其他的&ldquo;有效序列&rdquo;是：
0 -&gt; 1 -&gt; 1 -&gt; 0 
0 -&gt; 0 -&gt; 0
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/leetcode_testcase_2.png" style="height:250px; width:333px" /></strong></p>

<pre>
<strong>输入：</strong>root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,0,1]
<strong>输出：</strong>false 
<strong>解释：</strong>路径 0 -&gt; 0 -&gt; 1 不存在，所以这不是一个&ldquo;序列&rdquo;。
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/leetcode_testcase_3.png" style="height:250px; width:333px" /></strong></p>

<pre>
<strong>输入：</strong>root = [0,1,0,0,1,0,null,null,1,0,0], arr = [0,1,1]
<strong>输出：</strong>false
<strong>解释：</strong>路径 0 -&gt; 1 -&gt; 1 是一个序列，但不是一个&ldquo;有效序列&rdquo;（译者注：因为序列的终点不是叶节点）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 5000</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 9</code></li>
	<li>每个节点的值的取值范围是 <code>[0 - 9]</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要判断 $\textit{arr}$ 是否恰好对应一条根到叶路径。 $n$ 与 $|\textit{arr}|$ 至多 $5000$，从根沿左右孩子各试一次即可，失败分支立即返回。
>
> $\textit{dfs}(\textit{root},u)$ 要求当前值等于 $\textit{arr}[u]$。走到数组末位时必须同时是叶子，否则继续左右子树。空节点或值不匹配则失败。

根据题目，我们设计一个递归函数 $\textit{dfs}(\textit{root}, u)$，表示从当前节点 $\textit{root}$ 开始，且当前已经遍历到数组的第 $u$ 个元素，是否存在一条从根节点到叶子节点的路径，且路径上的元素与数组中的元素一一对应。那么答案就是 $\textit{dfs}(\textit{root}, 0)$。

在递归函数中，如果当前节点为空，或者当前节点的值与数组中的值不相等，那么直接返回 $\textit{false}$。如果当前节点是叶子节点，且当前节点的值与数组中的值相等，那么返回 $u$ 是否等于数组的长度减 $1$。否则，返回 $\textit{dfs}(\textit{root}.\textit{left}, u + 1)$ 或者 $\textit{dfs}(\textit{root}.\textit{right}, u + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(\log n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a root-to-leaf path that equals $\textit{arr}$ exactly. Both the tree and $\textit{arr}$ have size at most $5000$, so a DFS that tries left and right is enough.
>
> $\textit{dfs}(\textit{root},u)$ requires the node value to match $\textit{arr}[u]$. At the last index the node must be a leaf; otherwise recurse. A null node or a mismatch fails.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与序列 arr"]) --> A["调用递归函数 dfs(node, u = 0)"]
    A --> B{"node 为空或 node.val ≠ arr[u]?"}
    B -->|"是"| C(["当前分支失败，返回 false"])
    B -->|"否"| D{"u 已到达序列末位 len - 1?"}
    D -->|"是"| E(["判断是否为叶子节点并返回布尔值"])
    D -->|"否"| F["递归检验左子树或右子树 (u + 1)"]
    F --> Z(["汇总返回匹配结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1430 Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree.js](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/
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
 * @param {number[]} arr
 * @return {boolean}
 */
var isValidSequence = function(root, arr) {
  return dfs(root, 0);

  function dfs(node, index) {
    if (!node || index >= arr.length || node.val !== arr[index]) {
      return false;
    }

    if (index === arr.length - 1) {
      return !node.left && !node.right;
    }

    return dfs(node.left, index + 1) || dfs(node.right, index + 1);
  }
};
```

### Go

> 源码：[1430 Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree.go](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isValidSequence(root *TreeNode, arr []int) bool {
	var dfs func(root *TreeNode, u int) bool
	dfs = func(root *TreeNode, u int) bool {
		if root == nil || root.Val != arr[u] {
			return false
		}
		if u == len(arr)-1 {
			return root.Left == nil && root.Right == nil
		}
		return dfs(root.Left, u+1) || dfs(root.Right, u+1)
	}
	return dfs(root, 0)
}
```

### Rust

> 源码：[1430 Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree.rs](./1430%20Check%20If%20a%20String%20Is%20a%20Valid%20Sequence%20from%20Root%20to%20Leaves%20Path%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn is_valid_sequence(root: Option<Rc<RefCell<TreeNode>>>, arr: Vec<i32>) -> bool {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, arr: &[i32], u: usize) -> bool {
            let Some(rc) = node else { return false; };
            let n = rc.borrow();
            if u >= arr.len() || n.val != arr[u] {
                return false;
            }
            if u == arr.len() - 1 {
                return n.left.is_none() && n.right.is_none();
            }
            dfs(&n.left, arr, u + 1) || dfs(&n.right, arr, u + 1)
        }

        dfs(&root, &arr, 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1430](https://leetcode.cn/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/) · [LeetCode #1430](https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/)。
