# [298. 二叉树最长连续序列 (Binary Tree Longest Consecutive Sequence) 🔒](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/) | 源码：[JavaScript](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.js) · [Go](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.go) · [Rust](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.rs)

## 题目描述

<p>给你一棵指定的二叉树的根节点 <code>root</code> ，请你计算其中 <strong>最长连续序列路径</strong> 的长度。</p>

<p><strong>最长连续序列路径</strong> 是依次递增 1 的路径。该路径，可以是从某个初始节点到树中任意节点，通过「父 - 子」关系连接而产生的任意路径。且必须从父节点到子节点，反过来是不可以的。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/consec1-1-tree.jpg" style="width: 306px; height: 400px;" />
<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,null,null,5]
<strong>输出：</strong>3
<strong>解释：</strong>当中，最长连续序列是 <code>3-4-5 ，所以</code>返回结果为 <code>3 。</code>
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/consec1-2-tree.jpg" style="width: 249px; height: 400px;" />
<pre>
<strong>输入：</strong>root = [2,null,3,2,null,1]
<strong>输出：</strong>2
<strong>解释：</strong>当中，最长连续序列是 <code>2-3 。注意，不是</code> <code>3-2-1，所以</code>返回 <code>2 。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 3 * 10<sup>4</sup>]</code> 内</li>
	<li><code>-3 * 10<sup>4</sup> &lt;= Node.val &lt;= 3 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 连续路径是父到子相差 $1$ 的下行链。后序得到左右连续长度，仅当孩子值恰好比根大 $1$ 时才能接上，否则从本结点重新计 $1$。
>
> $\textit{dfs}$ 返回以当前结点开头的最长连续长度，并全局更新答案。

我们设计一个函数 $\textit{dfs}(\textit{root})$，表示以 $\textit{root}$ 为连续序列的第一个节点的最长连续序列路径长度。

函数 $\textit{dfs}(\textit{root})$ 的执行过程如下：

如果 $\textit{root}$ 为空，那么返回 $0$。

否则，我们递归计算 $\textit{root}$ 的左右子节点，分别得到 $l$ 和 $r$，如果 $\textit{root}$ 的左子节点和 $\textit{root}$ 连续，那么 $l$ 的值加 $1$，否则置 $l$ 为 $1$；如果 $\textit{root}$ 的右子节点和 $\textit{root}$ 连续，那么 $r$ 的值加 $1$，否则置 $r$ 为 $1$。

然后我们更新答案为 $\textit{ans} = \max(\textit{ans}, l, r)$，并返回 $\max(l, r)$。

最后，我们调用 $\textit{dfs}(\textit{root})$，返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A consecutive path is a downward chain whose values increase by $1$. Postorder yields the lengths from each child; we extend only when the child is exactly one larger, otherwise restart at $1$.
>
> $\textit{dfs}$ returns the longest consecutive length starting at the current node and updates a global answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序遍历 dfs(node) 计算向下最长连续长度"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["递归得左右子长度 l, r 并各加 1"]
    D --> E{"子值是否等于 node.val + 1?"}
    E -->|"否"| F["对应方向重置为 1"]
    E -->|"是"| G["保留连续长度并更新全局 max(l, r)"]
    F --> G
    G --> Z(["返回当前最长连续长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[298 Binary Tree Longest Consecutive Sequence.js](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/
 */

function longestConsecutive(root) {
    let ans = 0;
    const dfs = (root)=>{
        if (root === null) {
            return 0;
        }
        let l = dfs(root.left) + 1;
        let r = dfs(root.right) + 1;
        if (root.left && root.left.val - root.val !== 1) {
            l = 1;
        }
        if (root.right && root.right.val - root.val !== 1) {
            r = 1;
        }
        const t = Math.max(l, r);
        ans = Math.max(ans, t);
        return t;
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[298 Binary Tree Longest Consecutive Sequence.go](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func longestConsecutive(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l := dfs(root.Left) + 1
		r := dfs(root.Right) + 1
		if root.Left != nil && root.Left.Val-root.Val != 1 {
			l = 1
		}
		if root.Right != nil && root.Right.Val-root.Val != 1 {
			r = 1
		}
		t := max(l, r)
		ans = max(ans, t)
		return t
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[298 Binary Tree Longest Consecutive Sequence.rs](./298%20Binary%20Tree%20Longest%20Consecutive%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn longest_consecutive(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> i32 {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let mut l = dfs(&n.left, ans) + 1;
            let mut r = dfs(&n.right, ans) + 1;
            if n.left.as_ref().is_some_and(|ch| ch.borrow().val - n.val != 1) {
                l = 1;
            }
            if n.right.as_ref().is_some_and(|ch| ch.borrow().val - n.val != 1) {
                r = 1;
            }
            let best = l.max(r);
            *ans = (*ans).max(best);
            best
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #298](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence/description/) · [LeetCode #298](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/)。
