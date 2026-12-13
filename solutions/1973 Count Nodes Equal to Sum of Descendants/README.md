# [1973. 值等于子节点值之和的节点数量 (Count Nodes Equal to Sum of Descendants) 🔒](https://leetcode.cn/problems/count-nodes-equal-to-sum-of-descendants/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-nodes-equal-to-sum-of-descendants/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/) | 源码：[JavaScript](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.js) · [Go](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.go) · [Rust](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.rs)

## 题目描述

<p>给定一颗二叉树的根节点&nbsp;<code>root</code>&nbsp;，返回满足条件：节点的值等于该节点所有子节点的值之和&nbsp;<em>的节点的数量。</em></p>

<p>一个节点&nbsp;<code>x</code>&nbsp;的&nbsp;<strong>子节点</strong>&nbsp;是指从节点&nbsp;<code>x</code>&nbsp;出发，到所有叶子节点路径上的节点。没有子节点的节点的子节点和视为&nbsp;<code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/screenshot-2021-08-17-at-17-16-50-diagram-drawio-diagrams-net.png" style="width: 250px; height: 207px;" />
<pre>
<strong>输入:</strong> root = [10,3,4,2,1]
<strong>输出:</strong> 2
<strong>解释:</strong>
对于值为10的节点: 其子节点之和为： 3+4+2+1 = 10。
对于值为3的节点：其子节点之和为： 2+1 = 3。
</pre>

<p><strong>示例&nbsp;2:</strong></p>
<img alt="" src="./images/screenshot-2021-08-17-at-17-25-21-diagram-drawio-diagrams-net.png" style="height: 196px; width: 200px;" />
<pre>
<strong>输入:</strong> root = [2,3,null,2,null]
<strong>输出:</strong> 0
<strong>解释:</strong>
没有节点满足其值等于子节点之和。
</pre>

<p><strong>示例&nbsp;3:</strong></p>
<img alt="" src="./images/screenshot-2021-08-17-at-17-23-53-diagram-drawio-diagrams-net.png" style="width: 50px; height: 50px;" />
<pre>
<strong>输入:</strong> root = [0]
<strong>输出:</strong> 1
<strong>解释:</strong>
对于值为0的节点：因为它没有子节点，所以自己点之和为0。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量范围：&nbsp;<code>[1, 10<sup>5</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 每个结点要与其全部子孙之和比较。若对每个结点再遍历子树，总时间为平方级。
>
> 一次后序 DFS 返回子树和：左右之和等于结点值则计数加一，并向上返回「自身加左右」。整树一遍即可。

我们设计一个函数 $\textit{dfs}(\textit{root})$，该函数返回以 $\textit{root}$ 为根节点的子树的所有节点值之和。函数 $\textit{dfs}(\textit{root})$ 的执行过程如下：

- 如果 $\textit{root}$ 为空，返回 $0$；
- 否则，我们递归地计算 $\textit{root}$ 的左子树和右子树的节点值之和，记为 $l$ 和 $r$；如果 $l + r = \textit{root}.\textit{val}$，说明以 $\textit{root}$ 为根节点的子树满足条件，我们将答案加 $1$；最后，返回 $\textit{root}.\textit{val} + l + r$。

然后我们调用函数 $\textit{dfs}(\textit{root})$，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each node is compared with the sum of its descendants. A fresh walk per node is quadratic.
>
> A post-order DFS returns the subtree sum: if left plus right equals the node, increment the answer, then return the node plus both children. One traversal suffices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序遍历 dfs(node)"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["向上返回子树和 0"])
    B -->|"否"| D["递归求左子树和 l 与右子树和 r"]
    D --> E{"node.val == l + r?"}
    E -->|"是"| F["合法节点计数 ans 加 1"]
    E -->|"否"| G["向上返回 node.val + l + r"]
    F --> G
    G --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1973 Count Nodes Equal to Sum of Descendants.js](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/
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
var equalToDescendants = function(root) {
  let count = 0;
  dfs(root);
  return count;

  function dfs(node) {
    if (!node) return 0;

    const leftSum = dfs(node.left);
    const rightSum = dfs(node.right);
    const descendantSum = leftSum + rightSum;

    if (node.val === descendantSum) {
      count++;
    }

    return node.val + descendantSum;
  }
};
```

### Go

> 源码：[1973 Count Nodes Equal to Sum of Descendants.go](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.go)

```go
// @desc see:https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func equalToDescendants(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := dfs(root.Left), dfs(root.Right)
		if l+r == root.Val {
			ans++
		}
		return root.Val + l + r
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[1973 Count Nodes Equal to Sum of Descendants.rs](./1973%20Count%20Nodes%20Equal%20to%20Sum%20of%20Descendants.rs)

```rust
// @desc see:https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn equal_to_descendants(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> i64 {
            let Some(rc) = node else {
                return 0;
            };
            let b = rc.borrow();
            let sum = dfs(&b.left, ans) + dfs(&b.right, ans);
            if sum == b.val as i64 {
                *ans += 1;
            }
            b.val as i64 + sum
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1973](https://leetcode.cn/problems/count-nodes-equal-to-sum-of-descendants/description/) · [LeetCode #1973](https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/)。
