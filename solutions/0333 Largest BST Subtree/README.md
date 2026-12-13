# [333. 最大二叉搜索子树 (Largest BST Subtree) 🔒](https://leetcode.cn/problems/largest-bst-subtree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-bst-subtree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-bst-subtree/description/) | 源码：[JavaScript](./333%20Largest%20BST%20Subtree.js) · [Go](./333%20Largest%20BST%20Subtree.go) · [Rust](./333%20Largest%20BST%20Subtree.rs)

## 题目描述

<p>给定一个二叉树，找到其中最大的二叉搜索树（BST）子树，并返回该<span data-keyword="subtree">子树</span>的大小。其中，最大指的是子树节点数最多的。</p>

<p><strong>二叉搜索树（BST）</strong>中的所有节点都具备以下属性：</p>

<ul>
	<li>
	<p>左子树的值小于其父（根）节点的值。</p>
	</li>
	<li>
	<p>右子树的值大于其父（根）节点的值。</p>
	</li>
</ul>

<p><strong>注意：</strong>子树必须包含其所有后代。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/tmp.jpg" /></strong></p>

<pre>
<strong>输入：</strong>root = [10,5,15,1,8,null,7]
<strong>输出：</strong>3
<strong>解释：</strong>本例中最大的 BST 子树是高亮显示的子树。返回值是子树的大小，即 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [4,2,7,2,3,5,null,2,null,null,null,null,null,1]
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树上节点数目的范围是 <code>[0, 10<sup>4</sup>]</code></li>
	<li><code>-10<sup>4</sup> &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶:</strong>&nbsp; 你能想出 O(n) 时间复杂度的解法吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 求最大二叉搜索子树的结点数。对每个结点单独验证 BST 会重复遍历。子树是否为 BST 取决于左右极值与自身大小关系。
>
> 后序返回 $(\text{最小值},\text{最大值},\text{规模})$。若左最大 $<$ 根 $<$ 右最小，则合并规模并更新答案；否则返回哨兵 $(-\infty,\infty,0)$ 使祖先无法再并入。空树返回 $(\infty,-\infty,0)$ 以便叶子成立。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the size of the largest BST subtree. Validating a BST at every node repeats work. A subtree is a BST iff both sides are BSTs and the root sits between their extrema.
>
> Postorder returns $(\min,\max,\textit{size})$. If left-max $<$ root $<$ right-min, merge sizes and update the answer; otherwise return sentinels $(-\infty,\infty,0)$ so ancestors cannot absorb it. An empty tree returns $(\infty,-\infty,0)$ so a leaf succeeds.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序遍历返回 (minVal, maxVal, size)"]
    A --> B{"节点为空?"}
    B -->|"是"| C(["返回 (INF, -INF, 0)"])
    B -->|"否"| D["递归获取左子树 l 与右子树 r 的极值和规模"]
    D --> E{"l.max 小于 val 且 val 小于 r.min?"}
    E -->|"是"| F["合法 BST: 更新全局 ans 并返回合并规模"]
    E -->|"否"| G["非 BST: 返回哨兵 (-INF, INF, 0) 阻断向上合并"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[333 Largest BST Subtree.js](./333%20Largest%20BST%20Subtree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-bst-subtree/description/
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
var largestBSTSubtree = function(root) {
  let maxSize = 0;
  traverse(root);
  return maxSize;

  function traverse(node) {
    if (!node) return { isBST: true, size: 0, min: Infinity, max: -Infinity };

    const left = traverse(node.left);
    const right = traverse(node.right);
    if (left.isBST && right.isBST && node.val > left.max && node.val < right.min) {
      const size = left.size + right.size + 1;
      maxSize = Math.max(maxSize, size);
      return {
        isBST: true,
        size,
        min: Math.min(left.min, node.val),
        max: Math.max(right.max, node.val)
      };
    }

    return { isBST: false, size: 0, min: 0, max: 0 };
  }
};
```

### Go

> 源码：[333 Largest BST Subtree.go](./333%20Largest%20BST%20Subtree.go)

```go
// @desc see:https://leetcode.com/problems/largest-bst-subtree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func largestBSTSubtree(root *TreeNode) int {
	ans := 0
	var dfs func(root *TreeNode) []int
	dfs = func(root *TreeNode) []int {
		if root == nil {
			return []int{math.MaxInt32, math.MinInt32, 0}
		}
		left := dfs(root.Left)
		right := dfs(root.Right)
		if left[1] < root.Val && root.Val < right[0] {
			ans = max(ans, left[2]+right[2]+1)
			return []int{min(root.Val, left[0]), max(root.Val, right[1]), left[2] + right[2] + 1}
		}
		return []int{math.MinInt32, math.MaxInt32, 0}
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[333 Largest BST Subtree.rs](./333%20Largest%20BST%20Subtree.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-bst-subtree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn largest_bst_subtree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> (i32, i32, i32) {
            let Some(rc) = node else {
                return (i32::MAX, i32::MIN, 0);
            };
            let n = rc.borrow();
            let left = dfs(&n.left, ans);
            let right = dfs(&n.right, ans);
            if left.1 < n.val && n.val < right.0 {
                let sz = left.2 + right.2 + 1;
                *ans = (*ans).max(sz);
                (n.val.min(left.0), n.val.max(right.1), sz)
            } else {
                (i32::MIN, i32::MAX, 0)
            }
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
- 题目来源：[力扣中文 #333](https://leetcode.cn/problems/largest-bst-subtree/description/) · [LeetCode #333](https://leetcode.com/problems/largest-bst-subtree/description/)。
