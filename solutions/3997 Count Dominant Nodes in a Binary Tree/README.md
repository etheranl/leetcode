# [3997. 统计二叉树中支配节点的数量 (Count Dominant Nodes in a Binary Tree)](https://leetcode.cn/problems/count-dominant-nodes-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-dominant-nodes-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/description/) | 源码：[JavaScript](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.js) · [Go](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.go) · [Rust](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵&nbsp;<strong>完全二叉树</strong>&nbsp;的根节点 <code>root</code>。</p>

<p>如果节点 <code>x</code> 的值等于以 <code>x</code> 为根的子树中所有节点值的<strong>&nbsp;最大值</strong>，则称节点 <code>x</code> 为&nbsp;<strong>支配节点</strong>&nbsp;。</p>

<p>返回给定树中<strong>&nbsp;支配节点</strong>&nbsp;的数量。</p>

<p><strong>完全二叉树&nbsp;</strong>是指除最后一层外，其余各层都被完全填满，并且最后一层的所有节点都尽可能靠左排列的二叉树。</p>

<p>树中以节点 <code>x</code> 为根的<strong>&nbsp;子树&nbsp;</strong>由节点 <code>x</code> 及其所有后代节点组成。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/tnew.png" style="width: 300px; height: 193px;" /></p>

<p><strong>输入：</strong> <span class="example-io">root = [5,3,8,2,4,7,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>值为 2、4、7 和 1 的叶节点都是支配节点。</li>
	<li>值为 8 的节点是支配节点，因为它的值是其子树 <code>[8, 7, 1]</code> 中的最大值。</li>
	<li>因此，答案为 5。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/t9.png" style="width: 250px; height: 183px;" /></p>

<p><strong>输入：</strong> <span class="example-io">root = [1,2,3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>值为 1、2 和 3 的叶节点都是支配节点。</li>
	<li>子树为 <code>[2, 1, 2]</code> 的值为 2 的节点是支配节点，因为它的值是该子树中的最大值。</li>
	<li>因此，答案为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数量在范围 <code>[1, 10<sup>5</sup>]</code> 内。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li>保证给定的树是一棵完全二叉树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 支配结点等于「自身是子树最大值」。自底向上一次 DFS 即可同时得到左右子树最大与自身比较。
>
> 空结点返回 $-\infty$，当前最大为三者之最大；若等于自身则计数加一，并把该最大返回给父结点。 $n\le 10^5$，不能对每个结点再扫子树。

支配节点的定义是：该节点的值等于以其为根的子树中所有节点值的最大值。因此，对每个节点，只需知道其左右子树的最大值，再与自身比较即可判断。

自底向上进行 DFS：对空节点返回 $-\infty$（实现中可用语言对应的最小整型值），对当前节点计算 $mx = \max(\textit{leftMax}, \textit{rightMax}, \textit{node}.\textit{val})$。若 $mx = \textit{node}.\textit{val}$，则该节点为支配节点，答案加一。最后返回 $mx$ 供父节点使用。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中节点的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A dominant node is one whose value equals the subtree maximum. One bottom-up DFS computes both children’s maxima and compares them with the node.
>
> A null child returns $-\infty$; the current maximum is the max of the three. Equality with the node increments the answer, and that maximum is returned to the parent. $n\le 10^5$ forbids rescanning each subtree.

A node is dominant if its value equals the maximum value in the subtree rooted at it. Therefore, for each node, we only need the maximum values of its left and right subtrees, then compare them with the node itself.

Perform a bottom-up DFS: return $-\infty$ for a null node (implemented with the language's minimum integer value), and for the current node compute $mx = \max(\textit{leftMax}, \textit{rightMax}, \textit{node}.\textit{val})$. If $mx = \textit{node}.\textit{val}$, the node is dominant and the answer is incremented by one. Finally return $mx$ for the parent node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["初始化计数 ans = 0, 从 root 开始递归"]
    A --> B{"当前节点 node 为空?"}
    B -->|"是"| C["当前分支返回 -∞"]
    B -->|"否"| D["递归计算左子树最大 l 与右子树最大 r"]
    D --> E["令 mx = max(l, r, node.val), 若等于 node.val 则 ans 加 1"]
    E --> F["向上层父节点返回 mx"]
    F --> Z(["整棵树遍历完毕, 返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3997 Count Dominant Nodes in a Binary Tree.js](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/description/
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
function countDominantNodes(root) {
    let ans = 0;
    const dfs = (node)=>{
        if (!node) {
            return -Infinity;
        }
        const l = dfs(node.left);
        const r = dfs(node.right);
        const mx = Math.max(l, r, node.val);
        if (mx === node.val) {
            ++ans;
        }
        return mx;
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[3997 Count Dominant Nodes in a Binary Tree.go](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func countDominantNodes(root *TreeNode) int {
	ans := 0
	var dfs func(*TreeNode) int
	dfs = func(node *TreeNode) int {
		if node == nil {
			return math.MinInt32
		}
		l := dfs(node.Left)
		r := dfs(node.Right)
		mx := max(l, r, node.Val)
		if mx == node.Val {
			ans++
		}
		return mx
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[3997 Count Dominant Nodes in a Binary Tree.rs](./3997%20Count%20Dominant%20Nodes%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn dfs(node: &RefCell<TreeNode>) -> (u32, u32) {
        let node = &*node.borrow();
        let (left_count, left_max) = node.left.as_deref().map_or((0, 0), Self::dfs);
        let (right_count, right_max) = node.right.as_deref().map_or((0, 0), Self::dfs);
        let child_count = left_count + right_count;
        let child_max = left_max.max(right_max);
        let val = node.val.cast_unsigned();

        if val < child_max {
            (child_count, child_max)
        } else {
            (child_count + 1, val)
        }
    }

    pub fn count_dominant_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        root.as_deref().map_or((0, 0), Self::dfs).0.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3997](https://leetcode.cn/problems/count-dominant-nodes-in-a-binary-tree/description/) · [LeetCode #3997](https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/description/)。
