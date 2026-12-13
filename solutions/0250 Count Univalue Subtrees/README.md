# [250. 统计同值子树 (Count Univalue Subtrees) 🔒](https://leetcode.cn/problems/count-univalue-subtrees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/count-univalue-subtrees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-univalue-subtrees/description/) | 源码：[JavaScript](./250%20Count%20Univalue%20Subtrees.js) · [Go](./250%20Count%20Univalue%20Subtrees.go) · [Rust](./250%20Count%20Univalue%20Subtrees.rs)

## 题目描述

<p>给定一个二叉树，统计该二叉树数值相同的 <span data-keyword="subtree">子树</span> 个数。</p>

<p>同值子树是指该子树的所有节点都拥有相同的数值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/unival_e1.jpg" style="width: 450px; height: 258px;" />
<pre>
<strong>输入：</strong>root = [5,1,5,5,5,null,5]
<b>输出：</b>4
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>root = []
<b>输出：</b>0
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>root = [5,5,5,5,5,null,5]
<b>输出：</b>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的编号在 <code>[0, 1000]</code>&nbsp;范围内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 一棵子树是单值，当且仅当左右子树都是单值且根值与孩子相同。自底向上一次遍历即可计数。
>
> $\textit{dfs}$ 返回该子树是否单值：左右皆真且两侧值（空则视作根值）等于根时，答案加一并返回真。

我们设计一个递归函数 $\textit{dfs}(\textit{root})$，该函数返回以 $\textit{root}$ 为根的子树中所有节点的值是否相同。

函数 $\textit{dfs}(\textit{root})$ 的递归过程如下：

- 如果 $\textit{root}$ 为空，则返回 `true`；
- 否则，我们递归地计算 $\textit{root}$ 的左右子树，记为 $l$ 和 $r$；如果 $l$ 为 `false` 或者 $r$ 为 `false`，则返回 `false`；如果 $\textit{root}$ 的左子树不为空且 $\textit{root}$ 的左子树的值不等于 $\textit{root}$ 的值，或者 $\textit{root}$ 的右子树不为空且 $\textit{root}$ 的右子树的值不等于 $\textit{root}$ 的值，则返回 `false`；否则，我们将答案加一，并返回 `true`。

递归结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subtree is univalue iff both children are univalue and the root equals those children. One bottom-up walk can count them.
>
> $\textit{dfs}$ reports whether the subtree is univalue: if both sides succeed and the (possibly missing) child values equal the root, increment and return true.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根 root"]) --> A["调用后序递归 dfs(node) 返回是否同值子树"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回 true"])
    B -->|"否"| D["递归判断左右子树 L, R 是否均为同值"]
    D --> E{"L 与 R 皆真且非空孩子值等于 node.val ?"}
    E -->|"是"| F["全局计数 ans 加 1 并返回 true"]
    E -->|"否"| G(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[250 Count Univalue Subtrees.js](./250%20Count%20Univalue%20Subtrees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-univalue-subtrees/description/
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
var countUnivalSubtrees = function (root) {
    let ans = 0;
    const dfs = root => {
        if (!root) {
            return true;
        }
        const l = dfs(root.left);
        const r = dfs(root.right);
        if (!l || !r) {
            return false;
        }
        if (root.left && root.left.val !== root.val) {
            return false;
        }
        if (root.right && root.right.val !== root.val) {
            return false;
        }
        ++ans;
        return true;
    };
    dfs(root);
    return ans;
};
```

### Go

> 源码：[250 Count Univalue Subtrees.go](./250%20Count%20Univalue%20Subtrees.go)

```go
// @desc see:https://leetcode.com/problems/count-univalue-subtrees/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func countUnivalSubtrees(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) bool
	dfs = func(root *TreeNode) bool {
		if root == nil {
			return true
		}
		l, r := dfs(root.Left), dfs(root.Right)
		if !l || !r {
			return false
		}
		if root.Left != nil && root.Left.Val != root.Val {
			return false
		}
		if root.Right != nil && root.Right.Val != root.Val {
			return false
		}
		ans++
		return true
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[250 Count Univalue Subtrees.rs](./250%20Count%20Univalue%20Subtrees.rs)

```rust
// @desc see:https://leetcode.com/problems/count-univalue-subtrees/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn count_unival_subtrees(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> bool {
            let Some(rc) = node else {
                return true;
            };
            let n = rc.borrow();
            let left_ok = dfs(&n.left, ans);
            let right_ok = dfs(&n.right, ans);
            if !left_ok || !right_ok {
                return false;
            }
            if n.left.as_ref().is_some_and(|l| l.borrow().val != n.val) {
                return false;
            }
            if n.right.as_ref().is_some_and(|r| r.borrow().val != n.val) {
                return false;
            }
            *ans += 1;
            true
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
- 题目来源：[力扣中文 #250](https://leetcode.cn/problems/count-univalue-subtrees/description/) · [LeetCode #250](https://leetcode.com/problems/count-univalue-subtrees/description/)。
