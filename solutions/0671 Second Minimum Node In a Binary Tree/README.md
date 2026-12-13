# [671. 二叉树中第二小的节点 (Second Minimum Node In a Binary Tree)](https://leetcode.cn/problems/second-minimum-node-in-a-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/second-minimum-node-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/description/) | 源码：[JavaScript](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.js) · [Go](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.go) · [Rust](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.rs)

## 题目描述

<p>给定一个非空特殊的二叉树，每个节点都是正数，并且每个节点的子节点数量只能为&nbsp;<code>2</code>&nbsp;或&nbsp;<code>0</code>。如果一个节点有两个子节点的话，那么该节点的值等于两个子节点中较小的一个。</p>

<p>更正式地说，即&nbsp;<code>root.val = min(root.left.val, root.right.val)</code> 总成立。</p>

<p>给出这样的一个二叉树，你需要输出所有节点中的&nbsp;<strong>第二小的值 </strong>。</p>

<p>如果第二小的值不存在的话，输出 -1 <strong>。</strong></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/smbt1.jpg" style="height: 210px; width: 300px;" />
<pre>
<strong>输入：</strong>root = [2,2,5,null,null,5,7]
<strong>输出：</strong>5
<strong>解释：</strong>最小的值是 2 ，第二小的值是 5 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/smbt2.jpg" style="height: 113px; width: 200px;" />
<pre>
<strong>输入：</strong>root = [2,2,2]
<strong>输出：</strong>-1
<strong>解释：</strong>最小的值是 2, 但是不存在第二小的值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 25]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 2<sup>31</sup> - 1</code></li>
	<li>对于树中每个节点 <code>root.val == min(root.left.val, root.right.val)</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 特殊二叉树中每个内点等于两子之一的较小者，求严格次小值。不必排序整树。
>
> 根值即全局最小。DFS 收集所有大于根的节点，取其中最小者；没有则返回 $-1$。

直接 DFS 遍历二叉树，找到大于 `root.val` 的最小值。若不存在，则返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every internal node equals the smaller child, so the root is the global minimum. We only need the strict second minimum.
>
> DFS and keep the smallest value strictly larger than the root; return $-1$ if none exists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入特殊二叉树根节点 root"]) --> A["记全局最小 minVal = root.val，ans = -1"]
    A --> B{"DFS 访问非空节点 node?"}
    B -->|"遍历结束"| Z(["返回次小值 ans（无则 -1）"])
    B -->|"是"| C{"node.val 严格大于 minVal?"}
    C -->|"是"| D["更新 ans = min(ans, node.val) 并剪枝"]
    C -->|"否"| E["继续递归左右子树"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[671 Second Minimum Node In a Binary Tree.js](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/description/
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
var findSecondMinimumValue = function (root) {
    let ans = -1;
    const v = root.val;
    function dfs(root) {
        if (!root) {
            return;
        }
        dfs(root.left);
        dfs(root.right);
        if (root.val > v) {
            if (ans == -1 || ans > root.val) {
                ans = root.val;
            }
        }
    }
    dfs(root);
    return ans;
};
```

### Go

> 源码：[671 Second Minimum Node In a Binary Tree.go](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findSecondMinimumValue(root *TreeNode) int {
	ans, v := -1, root.Val
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		dfs(root.Right)
		if root.Val > v {
			if ans == -1 || ans > root.Val {
				ans = root.Val
			}
		}
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[671 Second Minimum Node In a Binary Tree.rs](./671%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>, min_value: i32, result: &mut Option<i32>) {
        if let Some(node) = node {
            let node = node.borrow();

            if node.val == min_value {
                Self::helper(node.left.as_deref(), min_value, result);
                Self::helper(node.right.as_deref(), min_value, result);
            } else if let Some(slot) = result {
                *slot = (*slot).min(node.val);
            } else {
                *result = Some(node.val);
            }
        }
    }

    pub fn find_second_minimum_value(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let root = root.unwrap();
        let root = root.borrow();
        let mut result = None;

        Self::helper(root.left.as_deref(), root.val, &mut result);
        Self::helper(root.right.as_deref(), root.val, &mut result);

        result.unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #671](https://leetcode.cn/problems/second-minimum-node-in-a-binary-tree/description/) · [LeetCode #671](https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/description/)。
