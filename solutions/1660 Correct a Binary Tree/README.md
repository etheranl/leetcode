# [1660. 纠正二叉树 (Correct a Binary Tree) 🔒](https://leetcode.cn/problems/correct-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/correct-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/correct-a-binary-tree/description/) | 源码：[JavaScript](./1660%20Correct%20a%20Binary%20Tree.js) · [Go](./1660%20Correct%20a%20Binary%20Tree.go) · [Rust](./1660%20Correct%20a%20Binary%20Tree.rs)

## 题目描述

<p>你有一棵二叉树，这棵二叉树有个小问题，其中<strong>有且只有一个</strong>无效节点，它的右子节点错误地指向了与其在<strong>同一层</strong>且在其<strong>右侧</strong>的一个其他节点。</p>

<p>给定一棵这样的问题二叉树的根节点 <code>root</code> ，将该无效节点<strong>及其所有子节点移除</strong>（除被错误指向的节点外），然后返回新二叉树的根结点。</p>

<p><b>自定义测试用例：</b></p>

<p>测试用例的输入由三行组成：</p>

<ul>
	<li><code>TreeNode root</code></li>
	<li><code>int fromNode</code> （在<strong> </strong><code>correctBinaryTree</code> 中<strong>不可见</strong>）</li>
	<li><code>int toNode</code> （在<strong> </strong><code>correctBinaryTree</code> 中<strong>不可见</strong>）</li>
</ul>

<p>当以 <code>root</code> 为根的二叉树被解析后，值为 <code>fromNode</code> 的节点 <code>TreeNode</code> 将其右子节点指向值为 <code>toNode</code> 的节点 <code>TreeNode</code> 。然后， <code>root</code> 传入 <code>correctBinaryTree</code> 的参数中。</p>

<p> </p>

<p><b>示例 1:</b></p>

<p><strong><img alt="" src="./images/ex1v2.png" style="width: 250px; height: 177px;" /></strong></p>

<pre>
<strong>输入:</strong> root = [1,2,3], fromNode = 2, toNode = 3
<strong>输出:</strong> [1,null,3]
<strong>解释:</strong> 值为 2 的节点是无效的，所以移除之。
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/ex2v3.png" style="width: 350px; height: 255px;" /></strong></p>

<pre>
<strong>输入:</strong> root = [8,3,1,7,null,9,4,2,null,null,null,5,6], fromNode = 7, toNode = 4
<strong>输出:</strong> [8,3,1,null,null,9,4,null,null,5,6]
<strong>解释:</strong> 值为 7 的节点是无效的，所以移除这个节点及其子节点 2。
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是 <code>[3, 10<sup>4</sup>]</code> 。</li>
	<li><code>-10<sup>9</sup> <= Node.val <= 10<sup>9</sup></code></li>
	<li>所有的 <code>Node.val</code> 都是<strong>互不相同</strong>的。</li>
	<li><code>fromNode != toNode</code></li>
	<li><code>fromNode</code> 和 <code>toNode</code> 将出现在树中的同一层。</li>
	<li><code>toNode</code> 在 <code>fromNode</code> 的右侧。</li>
	<li><code>fromNode.right</code> 在测试用例的树中建立后为 <code>null</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 恰好有一个结点的右指针误指向了同层右侧某结点，删掉该错误结点及其整棵子树。从左到右访问时，错误边的终点会在起点之前被看到。
>
> 先序且先右后左：若当前右孩子已在访问集合中，说明当前结点是错误点，返回空以切断。
>
> 集合 $\textit{vis}$ 记录已访问结点，递归写回左右孩子。

我们设计一个函数 $\textit{dfs}(\textit{root})$，用于处理以 $\textit{root}$ 为根的子树。如果 $\textit{root}$ 为 $\textit{null}$ 或者 $\textit{root}.\textit{right}$ 已经被访问过，说明 $\textit{root}$ 为无效节点，返回 $\textit{null}$。否则，递归处理 $\textit{root}.\textit{right}$ 和 $\textit{root}.\textit{left}$，并返回 $\textit{root}$。

最后，返回 $\textit{dfs}(\textit{root})$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Exactly one right pointer wrongly aims at a same-level node to its right; we delete that bad node and its subtree. In a left-to-right visit the target of the bad edge is seen before its source.
>
> A preorder that goes right then left: if the current right child is already in the visited set, this node is the error and we return null to cut it off.
>
> A set $\textit{vis}$ records visited nodes; the recursion writes back the (possibly null) children.

We design a function `dfs(root)` to handle the subtree with `root` as the root. If `root` is `null` or `root.right` has been visited, `root` is an invalid node, so we return `null`. Otherwise, we recursively process `root.right` and `root.left`, and return `root`.

Finally, we return `dfs(root)`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入带错边二叉树 root"]) --> A["初始化已访问结点集合 vis"]
    A --> B["定义先序且先右后左的 dfs(node)"]
    B --> C{"node 为空或其右孩子已在 vis 中?"}
    C -->|"是"| D["返回 null 剪断错误结点及其子树"]
    C -->|"否"| E["将 node 加入 vis"]
    E --> F["先递归更新 node.right 再递归更新 node.left"]
    F --> Z(["返回处理后的根结点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1660 Correct a Binary Tree.js](./1660%20Correct%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/correct-a-binary-tree/description/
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
 * @param {number} from
 * @param {number} to
 * @return {TreeNode}
 */
var correctBinaryTree = function (root) {
    const dfs = root => {
        if (!root || vis.has(root.right)) {
            return null;
        }
        vis.add(root);
        root.right = dfs(root.right);
        root.left = dfs(root.left);
        return root;
    };
    const vis = new Set();
    return dfs(root);
};
```

### Go

> 源码：[1660 Correct a Binary Tree.go](./1660%20Correct%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/correct-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func correctBinaryTree(root *TreeNode) *TreeNode {
	vis := make(map[*TreeNode]bool)
	var dfs func(*TreeNode) *TreeNode
	dfs = func(node *TreeNode) *TreeNode {
		if node == nil || vis[node.Right] {
			return nil
		}
		vis[node] = true
		node.Right = dfs(node.Right)
		node.Left = dfs(node.Left)
		return node
	}
	return dfs(root)
}
```

### Rust

> 源码：[1660 Correct a Binary Tree.rs](./1660%20Correct%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/correct-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn correct_binary_tree(
        root: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: Option<Rc<RefCell<TreeNode>>>,
            vis: &mut HashSet<usize>,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            let rc = node?;
            let right = rc.borrow().right.clone();
            if let Some(ref r) = right
                && vis.contains(&(Rc::as_ptr(r) as usize))
            {
                return None;
            }
            vis.insert(Rc::as_ptr(&rc) as usize);
            let new_right = dfs(right, vis);
            let left = rc.borrow().left.clone();
            let new_left = dfs(left, vis);
            {
                let mut b = rc.borrow_mut();
                b.right = new_right;
                b.left = new_left;
            }
            Some(rc)
        }

        let mut vis = HashSet::new();
        dfs(root, &mut vis)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1660](https://leetcode.cn/problems/correct-a-binary-tree/description/) · [LeetCode #1660](https://leetcode.com/problems/correct-a-binary-tree/description/)。
