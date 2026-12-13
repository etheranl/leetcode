# [1469. 寻找所有的独生节点 (Find All The Lonely Nodes) 🔒](https://leetcode.cn/problems/find-all-the-lonely-nodes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-the-lonely-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-the-lonely-nodes/description/) | 源码：[JavaScript](./1469%20Find%20All%20The%20Lonely%20Nodes.js) · [Go](./1469%20Find%20All%20The%20Lonely%20Nodes.go) · [Rust](./1469%20Find%20All%20The%20Lonely%20Nodes.rs)

## 题目描述

<p>二叉树中，如果一个节点是其父节点的唯一子节点，则称这样的节点为 “<strong>独生节点</strong>” 。二叉树的根节点不会是独生节点，因为它没有父节点。</p>

<p>给定一棵二叉树的根节点&nbsp;<code>root</code> ，返回树中<strong> 所有的独生节点的值所构成的数组</strong> 。数组的顺序<strong> 不限 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="height:202px; width:203px" /></p>

<pre>
<strong>输入：</strong>root = [1,2,3,null,4]
<strong>输出：</strong>[4]
<strong>解释：</strong>浅蓝色的节点是唯一的独生节点。
节点 1 是根节点，不是独生的。
节点 2 和 3 有共同的父节点，所以它们都不是独生的。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/e2.png" style="height:282px; width:442px" /></p>

<pre>
<strong>输入：</strong>root = [7,1,4,6,null,5,3,null,null,null,null,null,2]
<strong>输出：</strong>[6,2]
<strong>输出：</strong>浅蓝色的节点是独生节点。
请谨记，顺序是不限的。 [2,6] 也是一种可接受的答案。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><strong><img alt="" src="./images/tree.png" style="height:202px; width:363px" /> </strong></p>

<pre>
<strong>输入：</strong>root = [11,99,88,77,null,null,66,55,null,null,44,33,null,null,22]
<strong>输出：</strong>[77,55,33,66,44,22]
<strong>解释：</strong>节点 99 和 88 有共同的父节点，节点 11 是根节点。
其他所有节点都是独生节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>tree</code>&nbsp;中节点个数的取值范围是&nbsp;<code>[1, 1000]</code>。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 独生节点是唯一孩子。 $n\le 1000$，DFS 时若仅有左或仅有右，把该孩子的值记下，再继续遍历。叶子与空节点直接返回。

我们可以使用深度优先搜索遍历整棵树，设计一个函数 $\textit{dfs}$，它的作用是遍历树中的每个节点，如果当前节点是独生节点，那么将其值加入答案数组中。函数 $\textit{dfs}$ 的执行过程如下：

1. 如果当前节点为空，或者当前节点是叶子节点，即当前节点的左右子节点都为空，那么直接返回。
2. 如果当前节点的左子节点为空，那么将当前节点的右子节点是独生节点，将其值加入答案数组中。
3. 如果当前节点的右子节点为空，那么将当前节点的左子节点是独生节点，将其值加入答案数组中。
4. 递归遍历当前节点的左子节点和右子节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树中节点的个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A lonely node is an only child. $n\le 1000$. In DFS, if exactly one child exists, record its value, then recurse. Leaves and nulls return immediately.

We can use Depth-First Search (DFS) to traverse the entire tree. We design a function $\textit{dfs}$, which traverses each node in the tree. If the current node is a lone child, we add its value to the answer array. The execution process of the function $\textit{dfs}$ is as follows:

1. If the current node is null, or the current node is a leaf node (i.e., both the left and right children of the current node are null), then return directly.
2. If the left child of the current node is null, then the right child of the current node is a lone child, and we add its value to the answer array.
3. If the right child of the current node is null, then the left child of the current node is a lone child, and we add its value to the answer array.
4. Recursively traverse the left and right children of the current node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["初始化独生节点值列表 ans，调用 dfs(root)"]
    A --> B{"节点为空或左右子节点均为空（叶子）?"}
    B -->|"是"| C["直接返回"]
    B -->|"否"| D{"仅有左子节点或仅有右子节点?"}
    D -->|"是"| E["将唯一存在的子节点值加入 ans"]
    D -->|"否"| F["非独生节点，不记录"]
    E --> G["递归调用 dfs(left) 与 dfs(right)"]
    F --> G
    G --> Z(["遍历完成后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1469 Find All The Lonely Nodes.js](./1469%20Find%20All%20The%20Lonely%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-the-lonely-nodes/description/
 */

function getLonelyNodes(root) {
    const ans = [];
    const dfs = (root)=>{
        if (!root || root.left === root.right) {
            return;
        }
        if (!root.left) {
            ans.push(root.right.val);
        }
        if (!root.right) {
            ans.push(root.left.val);
        }
        dfs(root.left);
        dfs(root.right);
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[1469 Find All The Lonely Nodes.go](./1469%20Find%20All%20The%20Lonely%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/find-all-the-lonely-nodes/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
 func getLonelyNodes(root *TreeNode) (ans []int) {
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil || (root.Left == root.Right) {
			return
		}
		if root.Left == nil {
			ans = append(ans, root.Right.Val)
		}
		if root.Right == nil {
			ans = append(ans, root.Left.Val)
		}
		dfs(root.Left)
		dfs(root.Right)
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[1469 Find All The Lonely Nodes.rs](./1469%20Find%20All%20The%20Lonely%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-the-lonely-nodes/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn get_lonely_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            match (&n.left, &n.right) {
                (None, None) => return,
                (None, Some(r)) => ans.push(r.borrow().val),
                (Some(l), None) => ans.push(l.borrow().val),
                (Some(_), Some(_)) => {}
            }
            dfs(&n.left, ans);
            dfs(&n.right, ans);
        }

        let mut ans = Vec::new();
        dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1469](https://leetcode.cn/problems/find-all-the-lonely-nodes/description/) · [LeetCode #1469](https://leetcode.com/problems/find-all-the-lonely-nodes/description/)。
