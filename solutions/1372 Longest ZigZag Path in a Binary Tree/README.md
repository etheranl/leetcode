# [1372. 二叉树中的最长交错路径 (Longest ZigZag Path in a Binary Tree)](https://leetcode.cn/problems/longest-zigzag-path-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-zigzag-path-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/) | 源码：[JavaScript](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.js) · [Go](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.go) · [Rust](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵以&nbsp;<code>root</code>&nbsp;为根的二叉树，二叉树中的交错路径定义如下：</p>

<ul>
	<li>选择二叉树中 <strong>任意</strong>&nbsp;节点和一个方向（左或者右）。</li>
	<li>如果前进方向为右，那么移动到当前节点的的右子节点，否则移动到它的左子节点。</li>
	<li>改变前进方向：左变右或者右变左。</li>
	<li>重复第二步和第三步，直到你在树中无法继续移动。</li>
</ul>

<p>交错路径的长度定义为：<strong>访问过的节点数目 - 1</strong>（单个节点的路径长度为 0 ）。</p>

<p>请你返回给定树中最长 <strong>交错路径</strong>&nbsp;的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1702.png" style="height: 283px; width: 151px;"></strong></p>

<pre><strong>输入：</strong>root = [1,null,1,1,1,null,null,1,1,null,1,null,null,null,1,null,1]
<strong>输出：</strong>3
<strong>解释：</strong>蓝色节点为树中最长交错路径（右 -&gt; 左 -&gt; 右）。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1702.png" style="height: 253px; width: 120px;"></strong></p>

<pre><strong>输入：</strong>root = [1,1,1,null,1,null,null,1,1,null,1]
<strong>输出：</strong>4
<strong>解释：</strong>蓝色节点为树中最长交错路径（左 -&gt; 右 -&gt; 左 -&gt; 右）。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>root = [1]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树最多有&nbsp;<code>50000</code>&nbsp;个节点。</li>
	<li>每个节点的值在&nbsp;<code>[1, 100]</code> 之间。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 之字形路径须左右交替下降。从每个节点、每种方向重新搜索会重复子树。DFS 时携带「若下一步向左/向右，当前已有的交错长度」： $l$ 表示到达本节点时最后一步向左的长度， $r$ 同理向右。进入左孩子时新的向左长度是 $r+1$，向右长度清零；右孩子对称。全程维护最大值。

时间复杂度 $O(n)$。其中 $n$ 是树中节点的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A zigzag must alternate left and right while descending. Restarting from every node and direction repeats subtrees. DFS carries the length already obtained if the last step was left ($l$) or right ($r$). The left child continues with $r+1$ and resets the right length; the right child is symmetric. A global maximum is kept.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["DFS 携带状态 (node, l, r): 末步向左/向右交错长"]
    A --> B["用 max(l, r) 更新全局最长路径 ans"]
    B --> C["递归左子树: 新向左长 r+1, 向右长归 0"]
    C --> D["递归右子树: 新向左长归 0, 向右长 l+1"]
    D --> Z(["返回最长交错路径长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1372 Longest ZigZag Path in a Binary Tree.js](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/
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
var longestZigZag = function(root) {
  let result = 0;

  dfs(root, true, 0);
  dfs(root, false, 0);

  return result;

  function dfs(node, isLeft, total) {
    if (!node) return;
    result = Math.max(result, total);
    dfs(node.left, true, isLeft ? 1 : total + 1);
    dfs(node.right, false, isLeft ? total + 1 : 1);
  }
};
```

### Go

> 源码：[1372 Longest ZigZag Path in a Binary Tree.go](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func longestZigZag(root *TreeNode) int {
	ans := 0
	var dfs func(root *TreeNode, l, r int)
	dfs = func(root *TreeNode, l, r int) {
		if root == nil {
			return
		}
		ans = max(ans, max(l, r))
		dfs(root.Left, r+1, 0)
		dfs(root.Right, 0, l+1)
	}
	dfs(root, 0, 0)
	return ans
}
```

### Rust

> 源码：[1372 Longest ZigZag Path in a Binary Tree.rs](./1372%20Longest%20ZigZag%20Path%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &RefCell<TreeNode>, max_length: &mut u32) -> (u32, u32) {
        let node = node.borrow();

        let result = match (node.left.as_deref(), node.right.as_deref()) {
            (None, None) => (0, 0),
            (None, Some(right)) => (0, Self::helper(right, max_length).0 + 1),
            (Some(left), None) => (Self::helper(left, max_length).1 + 1, 0),
            (Some(left), Some(right)) => (
                Self::helper(left, max_length).1 + 1,
                Self::helper(right, max_length).0 + 1,
            ),
        };

        *max_length = (*max_length).max(result.0.max(result.1));

        result
    }

    pub fn longest_zig_zag(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(&root.unwrap(), &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1372](https://leetcode.cn/problems/longest-zigzag-path-in-a-binary-tree/description/) · [LeetCode #1372](https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/)。
