# [1026. 节点与其祖先之间的最大差值 (Maximum Difference Between Node and Ancestor)](https://leetcode.cn/problems/maximum-difference-between-node-and-ancestor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-between-node-and-ancestor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/description/) | 源码：[JavaScript](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.js) · [Go](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.go) · [Rust](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.rs)

## 题目描述

<p>给定二叉树的根节点 <code>root</code>，找出存在于 <strong>不同</strong> 节点 <code>A</code> 和 <code>B</code> 之间的最大值 <code>V</code>，其中 <code>V = |A.val - B.val|</code>，且 <code>A</code> 是 <code>B</code> 的祖先。</p>

<p>（如果 A 的任何子节点之一为 B，或者 A 的任何子节点是 B 的祖先，那么我们认为 A 是 B 的祖先）</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/tmp-tree.jpg" style="width: 400px; height: 390px;" /></p>

<pre>
<strong>输入：</strong>root = [8,3,10,1,6,null,14,null,null,4,7,13]
<strong>输出：</strong>7
<strong>解释： </strong>
我们有大量的节点与其祖先的差值，其中一些如下：
|8 - 3| = 5
|3 - 7| = 4
|8 - 1| = 7
|10 - 13| = 3
在所有可能的差值中，最大值 7 由 |8 - 1| = 7 得出。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tmp-tree-1.jpg" style="width: 250px; height: 349px;" />
<pre>
<strong>输入：</strong>root = [1,null,2,null,0,3]
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在 <code>2</code> 到 <code>5000</code> 之间。</li>
	<li><code>0 <= Node.val <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 对每个节点向上收集全部祖先再求最大差， $n\le 5000$ 时路径重复、时间偏大。路径上真正用到的只有祖先的最小值与最大值。
>
> 下行时把当前路径的 $mi,mx$ 传给子节点，在每个节点用 $|\textit{val}-mi|$ 与 $|\textit{val}-mx|$ 更新全局答案，再把本节点纳入区间后继续。
>
> 一次 DFS 遍历整棵树即可。

对于每个节点，求其与祖先节点的最大差值，我们只需要求出该节点与祖先节点最大值和最小值的差值。取所有节点与祖先节点差值的最大值即可。

因此，我们设计一个函数 $\textit{dfs}(\textit{root}, mi, mx)$，表示当前搜索到的节点为 $\textit{root}$，其祖先节点的最大值为 $mx$，最小值为 $mi$，函数内更新最大差值 $\textit{ans}$。

函数 $\textit{dfs}(\textit{root}, mi, mx)$ 的逻辑如下：

- 若 $\textit{root}$ 为空，直接返回。
- 否则，我们更新 $\textit{ans} = \max(\textit{ans}, |mi - \textit{root}.\textit{val}|, |mx - \textit{root}.\textit{val}|)$。
- 然后更新 $mi = \min(mi, \textit{root}.\textit{val})$, $mx = \max(mx, \textit{root}.\textit{val})$，并且递归搜索左右子树。

在主函数中，我们调用 $\textit{dfs}(\textit{root}, \textit{root}.\textit{val}, \textit{root}.\textit{val})$，最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Collecting every ancestor at each node repeats paths and is heavy for $n\le 5000$. Only the minimum and maximum on the path matter.
>
> DFS carries $(mi,mx)$ downward, updates the answer with $|\textit{val}-mi|$ and $|\textit{val}-mx|$, then includes the current value in the range.
>
> One traversal of the tree is enough.

For each node, to find the maximum difference with its ancestor nodes, we only need to find the difference between the maximum and minimum values of the ancestor nodes. The maximum difference among all nodes and their ancestor nodes is the answer.

Therefore, we design a function $\textit{dfs}(\textit{root}, mi, mx)$, where the current node being searched is $\textit{root}$, the maximum value of its ancestor nodes is $mx$, and the minimum value is $mi$. The function updates the maximum difference $\textit{ans}$.

The logic of the function $\textit{dfs}(\textit{root}, mi, mx)$ is as follows:

- If $\textit{root}$ is null, return directly.
- Otherwise, we update $\textit{ans} = \max(\textit{ans}, |mi - \textit{root}.\textit{val}|, |mx - \textit{root}.\textit{val}|)$.
- Then update $mi = \min(mi, \textit{root}.\textit{val})$, $mx = \max(mx, \textit{root}.\textit{val})$, and recursively search the left and right subtrees.

In the main function, we call $\textit{dfs}(\textit{root}, \textit{root}.\textit{val}, \textit{root}.\textit{val})$, and finally return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["定义 dfs(node, mi, mx) 传入路径最值"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["计算当前差值 max(|val - mi|, |val - mx|) 更新答案"]
    D --> E["更新 mi = min(mi, val) 与 mx = max(mx, val)"]
    E --> F["递归左右子树并取最大差值"]
    F --> Z(["返回全局最大差值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1026 Maximum Difference Between Node and Ancestor.js](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/description/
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
var maxAncestorDiff = function (root) {
    let ans = 0;
    const dfs = (root, mi, mx) => {
        if (!root) {
            return;
        }
        ans = Math.max(ans, Math.abs(mi - root.val), Math.abs(mx - root.val));
        mi = Math.min(mi, root.val);
        mx = Math.max(mx, root.val);
        dfs(root.left, mi, mx);
        dfs(root.right, mi, mx);
    };
    dfs(root, root.val, root.val);
    return ans;
};
```

### Go

> 源码：[1026 Maximum Difference Between Node and Ancestor.go](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxAncestorDiff(root *TreeNode) (ans int) {
	var dfs func(*TreeNode, int, int)
	dfs = func(root *TreeNode, mi, mx int) {
		if root == nil {
			return
		}
		ans = max(ans, max(abs(mi-root.Val), abs(mx-root.Val)))
		mi = min(mi, root.Val)
		mx = max(mx, root.Val)
		dfs(root.Left, mi, mx)
		dfs(root.Right, mi, mx)
	}
	dfs(root, root.Val, root.Val)
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1026 Maximum Difference Between Node and Ancestor.rs](./1026%20Maximum%20Difference%20Between%20Node%20and%20Ancestor.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &RefCell<TreeNode>, result: &mut i32) -> (i32, i32) {
        let node = node.borrow();
        let mut min = node.val;
        let mut max = node.val;

        if let Some(left) = node.left.as_deref() {
            let (left_min, left_max) = Self::helper(left, result);

            min = min.min(left_min);
            max = max.max(left_max);
        }

        if let Some(right) = node.right.as_deref() {
            let (right_min, right_max) = Self::helper(right, result);

            min = min.min(right_min);
            max = max.max(right_max);
        }

        *result = (*result).max(node.val - min);
        *result = (*result).max(max - node.val);

        (min, max)
    }

    pub fn max_ancestor_diff(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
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
- 题目来源：[力扣中文 #1026](https://leetcode.cn/problems/maximum-difference-between-node-and-ancestor/description/) · [LeetCode #1026](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/description/)。
