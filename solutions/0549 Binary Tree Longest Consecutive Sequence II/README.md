# [549. 二叉树最长连续序列 II (Binary Tree Longest Consecutive Sequence II) 🔒](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/) | 源码：[JavaScript](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.js) · [Go](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.go) · [Rust](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.rs)

## 题目描述

<p>给定二叉树的根&nbsp;<code>root</code>&nbsp;，返回树中<strong>最长连续路径</strong>的长度。<br />
<strong>连续路径</strong>是路径中相邻节点的值相差 <code>1</code> 的路径。此路径可以是增加或减少。</p>

<ul>
	<li>例如，&nbsp;<code>[1,2,3,4]</code> 和 <code>[4,3,2,1]</code> 都被认为有效，但路径 <code>[1,2,4,3]</code> 无效。</li>
</ul>

<p>另一方面，路径可以是子-父-子顺序，不一定是父子顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/consec2-1-tree.jpg" /></p>

<pre>
<strong>输入: </strong>root = [1,2,3]
<strong>输出:</strong> 2
<strong>解释:</strong> 最长的连续路径是 [1, 2] 或者 [2, 1]。
</pre>

<p>&nbsp;</p>

<p><strong>示例 2:</strong></p>

<p><img src="./images/consec2-2-tree.jpg" /></p>

<pre>
<strong>输入: </strong>root = [2,1,3]
<strong>输出:</strong> 3
<strong>解释:</strong> 最长的连续路径是 [1, 2, 3] 或者 [3, 2, 1]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树上所有节点的值都在&nbsp;<code>[1, 3 * 10<sup>4</sup>]</code>&nbsp;范围内。</li>
	<li><code>-3 * 10<sup>4</sup>&nbsp;&lt;= Node.val &lt;= 3 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 路径可以在节点处拐弯，既可递增也可递减，因此不是单向的「父到子」链。对每个节点若再搜索整条路径会重复。
>
> DFS 返回「以该节点为端点、向父方向能延伸的最长递增 / 递减长度」。根据子节点值与当前值的差 $1$ 更新两段长度，答案取 $\textit{incr}+\textit{decr}-1$（节点本身计了两次）。向上只回传单侧长度，供父节点拼接。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A path may bend at a node and may increase or decrease, so it is not a one-way parent-to-child chain. Restarting a search at every node repeats work.
>
> DFS returns the longest increasing and decreasing runs that start at this node and go toward the parent. A child whose value differs by $1$ extends the matching run. The answer is $\textit{incr}+\textit{decr}-1$ (the node is counted twice). Only one-sided lengths go upward.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序 DFS 返回节点起向下最长递增与递减链长 [incr, decr]"]
    A --> B["初值 incr = 1, decr = 1"]
    B --> C{"子节点值等于当前值 ± 1?"}
    C -->|"是"| D["用子节点对应方向链长 + 1 更新 incr 或 decr"]
    C -->|"否"| E["保持当前链长"]
    D --> F["用可拐弯连续路径长度 incr + decr - 1 更新全局答案"]
    E --> F
    F --> Z(["遍历完毕返回最大长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[549 Binary Tree Longest Consecutive Sequence II.js](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/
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
var longestConsecutive = function(root) {
  let maxLength = 0;
  traverse(root);
  return maxLength;

  function traverse(node) {
    if (!node) return [0, 0];

    let inc = 1;
    let dec = 1;

    if (node.left) {
      const [leftInc, leftDec] = traverse(node.left);
      if (node.val === node.left.val + 1) {
        dec = Math.max(dec, leftDec + 1);
      } else if (node.val === node.left.val - 1) {
        inc = Math.max(inc, leftInc + 1);
      }
    }

    if (node.right) {
      const [rightInc, rightDec] = traverse(node.right);
      if (node.val === node.right.val + 1) {
        dec = Math.max(dec, rightDec + 1);
      } else if (node.val === node.right.val - 1) {
        inc = Math.max(inc, rightInc + 1);
      }
    }

    maxLength = Math.max(maxLength, inc + dec - 1);
    return [inc, dec];
  }
};
```

### Go

> 源码：[549 Binary Tree Longest Consecutive Sequence II.go](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func longestConsecutive(root *TreeNode) int {
	ans := 0
	var dfs func(root *TreeNode) []int
	dfs = func(root *TreeNode) []int {
		if root == nil {
			return []int{0, 0}
		}
		incr, decr := 1, 1
		left := dfs(root.Left)
		right := dfs(root.Right)
		if root.Left != nil {
			if root.Left.Val+1 == root.Val {
				incr = left[0] + 1
			}
			if root.Left.Val-1 == root.Val {
				decr = left[1] + 1
			}
		}
		if root.Right != nil {
			if root.Right.Val+1 == root.Val {
				incr = max(incr, right[0]+1)
			}
			if root.Right.Val-1 == root.Val {
				decr = max(decr, right[1]+1)
			}
		}
		ans = max(ans, incr+decr-1)
		return []int{incr, decr}
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[549 Binary Tree Longest Consecutive Sequence II.rs](./549%20Binary%20Tree%20Longest%20Consecutive%20Sequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn longest_consecutive(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> (i32, i32) {
            let Some(rc) = node else {
                return (0, 0);
            };
            let n = rc.borrow();
            let left = dfs(&n.left, ans);
            let right = dfs(&n.right, ans);
            let mut incr = 1;
            let mut decr = 1;
            if let Some(l) = &n.left {
                let l_val = l.borrow().val;
                if l_val + 1 == n.val {
                    incr = left.0 + 1;
                }
                if l_val - 1 == n.val {
                    decr = left.1 + 1;
                }
            }
            if let Some(r) = &n.right {
                let r_val = r.borrow().val;
                if r_val + 1 == n.val {
                    incr = incr.max(right.0 + 1);
                }
                if r_val - 1 == n.val {
                    decr = decr.max(right.1 + 1);
                }
            }
            *ans = (*ans).max(incr + decr - 1);
            (incr, decr)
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
- 题目来源：[力扣中文 #549](https://leetcode.cn/problems/binary-tree-longest-consecutive-sequence-ii/description/) · [LeetCode #549](https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/)。
