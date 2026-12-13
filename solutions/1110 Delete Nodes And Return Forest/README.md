# [1110. 删点成林 (Delete Nodes And Return Forest)](https://leetcode.cn/problems/delete-nodes-and-return-forest/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-nodes-and-return-forest/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-nodes-and-return-forest/description/) | 源码：[JavaScript](./1110%20Delete%20Nodes%20And%20Return%20Forest.js) · [Go](./1110%20Delete%20Nodes%20And%20Return%20Forest.go) · [Rust](./1110%20Delete%20Nodes%20And%20Return%20Forest.rs)

## 题目描述

<p>给出二叉树的根节点&nbsp;<code>root</code>，树上每个节点都有一个不同的值。</p>

<p>如果节点值在&nbsp;<code>to_delete</code>&nbsp;中出现，我们就把该节点从树上删去，最后得到一个森林（一些不相交的树构成的集合）。</p>

<p>返回森林中的每棵树。你可以按任意顺序组织答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/screen-shot-2019-07-01-at-53836-pm.png" style="height: 150px; width: 237px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6,7], to_delete = [3,5]
<strong>输出：</strong>[[1,2,null,4],[6],[7]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1,2,4,null,3], to_delete = [3]
<strong>输出：</strong>[[1,2,4]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数最大为&nbsp;<code>1000</code>。</li>
	<li>每个节点都有一个介于&nbsp;<code>1</code> 到&nbsp;<code>1000</code>&nbsp;之间的值，且各不相同。</li>
	<li><code>to_delete.length &lt;= 1000</code></li>
	<li><code>to_delete</code> 包含一些从&nbsp;<code>1</code> 到&nbsp;<code>1000</code>、各不相同的值。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 删除若干结点后，原树裂成森林；新根是「自身未删，且父结点被删（或本为原根）」的结点。后序 DFS 先处理完左右子树，再决定当前结点是否删除：若删除，则仍然存活的孩子各自成为新树的根。
>
> 待删集合放入哈希表，判断为期望常数时间。根若未被删除，最后再加入答案。

我们先用哈希表或者一个长度为 $1001$ 的数组 $s$ 记录所有需要删除的节点。

接下来，设计一个函数 $\textit{dfs}(\textit{root})$，它会返回以 $\textit{root}$ 为根的子树中，删除所有需要删除的节点后的树的根节点。函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

- 如果 $\textit{root}$ 为空，那么我们返回空；
- 否则，我们递归执行 $\textit{dfs}(\textit{root}.\textit{left})$ 和 $\textit{dfs}(\textit{root}.\textit{right})$，并将返回值分别赋给 $\textit{root}.\textit{left}$ 和 $\textit{root}.\textit{right}$。如果 $\textit{root}$ 不需要被删除，那么我们返回 $\textit{root}$；如果 $\textit{root}$ 需要被删除，那么我们分别判断 $\textit{root}.\textit{left}$ 和 $\textit{root}.\textit{right}$ 是否为空，如果它们不为空，那么我们将它们加入答案数组中；最后返回空。

在主函数中，我们调用 $\textit{dfs}(\textit{root})$，如果结果不为空，说明根节点不需要被删除，我们再将根节点加入答案数组中。最后返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Deleting nodes splits the tree into a forest. A new root is a surviving node whose parent was deleted (or the original root if it survives). A post-order DFS processes both children first, then deletes the current node if required, promoting any surviving children to new roots.
>
> A hash set makes the delete-test expected constant time. If the original root survives, it is appended last.

First, we use a hash table or an array of length 1001, `s`, to record all nodes that need to be deleted.

Next, we design a function `dfs(root)` that returns the root of the subtree with `root` as the root after deleting all nodes that need to be deleted. The execution logic of the function `dfs(root)` is as follows:

- If `root` is null, we return null;
- Otherwise, we recursively execute `dfs(root.left)` and `dfs(root.right)`, and assign the return values to `root.left` and `root.right` respectively. If `root` does not need to be deleted, we return `root`; if `root` needs to be deleted, we check whether `root.left` and `root.right` are null. If they are not null, we add them to the answer array; finally, we return null.

In the main function, we call `dfs(root)`. If the result is not null, it means that the root node does not need to be deleted, and we add the root node to the answer array. Finally, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与 to_delete"]) --> A["将待删值存入哈希集合 s"]
    A --> B["后序遍历 dfs(node)，先递归处理左右子树"]
    B --> C{"node.val 在集合 s 中?"}
    C -->|"否"| D["保留 node 并返回给父节点"]
    C -->|"是"| E["将存活的非空左右孩子加入森林 ans，返回 null"]
    D --> F{"遍历结束后根节点未被删除?"}
    E --> F
    F -->|"是"| G["将根节点加入 ans"]
    F -->|"否"| Z(["返回森林列表 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1110 Delete Nodes And Return Forest.js](./1110%20Delete%20Nodes%20And%20Return%20Forest.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-nodes-and-return-forest/description/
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
 * @param {number[]} to_delete
 * @return {TreeNode[]}
 */
var delNodes = function (root, to_delete) {
    const s = Array(1001).fill(false);
    for (const x of to_delete) {
        s[x] = true;
    }
    const ans = [];
    const dfs = root => {
        if (!root) {
            return null;
        }
        root.left = dfs(root.left);
        root.right = dfs(root.right);
        if (!s[root.val]) {
            return root;
        }
        if (root.left) {
            ans.push(root.left);
        }
        if (root.right) {
            ans.push(root.right);
        }
        return null;
    };
    if (dfs(root)) {
        ans.push(root);
    }
    return ans;
};
```

### Go

> 源码：[1110 Delete Nodes And Return Forest.go](./1110%20Delete%20Nodes%20And%20Return%20Forest.go)

```go
// @desc see:https://leetcode.com/problems/delete-nodes-and-return-forest/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func delNodes(root *TreeNode, to_delete []int) (ans []*TreeNode) {
	s := make([]bool, 1001)
	for _, x := range to_delete {
		s[x] = true
	}
	var dfs func(*TreeNode) *TreeNode
	dfs = func(root *TreeNode) *TreeNode {
		if root == nil {
			return nil
		}
		root.Left = dfs(root.Left)
		root.Right = dfs(root.Right)
		if !s[root.Val] {
			return root
		}
		if root.Left != nil {
			ans = append(ans, root.Left)
		}
		if root.Right != nil {
			ans = append(ans, root.Right)
		}
		return nil
	}
	if dfs(root) != nil {
		ans = append(ans, root)
	}
	return
}
```

### Rust

> 源码：[1110 Delete Nodes And Return Forest.rs](./1110%20Delete%20Nodes%20And%20Return%20Forest.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-nodes-and-return-forest/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    fn helper_non_root(
        node: &mut Option<Rc<RefCell<TreeNode>>>,
        to_delete: &mut HashSet<i32>,
        result: &mut Vec<Option<Rc<RefCell<TreeNode>>>>,
    ) {
        if let Some(node_ref) = node.as_deref() {
            let mut node_ref = node_ref.borrow_mut();

            if to_delete.remove(&node_ref.val) {
                Self::helper_root(node_ref.left.take(), to_delete, result);
                Self::helper_root(node_ref.right.take(), to_delete, result);

                drop(node_ref);

                *node = None;
            } else {
                Self::helper_non_root(&mut node_ref.left, to_delete, result);
                Self::helper_non_root(&mut node_ref.right, to_delete, result);
            }
        }
    }

    fn helper_root(
        node: Option<Rc<RefCell<TreeNode>>>,
        to_delete: &mut HashSet<i32>,
        result: &mut Vec<Option<Rc<RefCell<TreeNode>>>>,
    ) {
        if let Some(node) = node {
            let mut node_ref = node.borrow_mut();

            if to_delete.remove(&node_ref.val) {
                Self::helper_root(node_ref.left.take(), to_delete, result);
                Self::helper_root(node_ref.right.take(), to_delete, result);
            } else {
                Self::helper_non_root(&mut node_ref.left, to_delete, result);
                Self::helper_non_root(&mut node_ref.right, to_delete, result);

                drop(node_ref);

                result.push(Some(node));
            }
        }
    }

    pub fn del_nodes(root: Option<Rc<RefCell<TreeNode>>>, to_delete: Vec<i32>) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        let mut to_delete = HashSet::from_iter(to_delete);
        let mut result = Vec::new();

        Self::helper_root(root, &mut to_delete, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1110](https://leetcode.cn/problems/delete-nodes-and-return-forest/description/) · [LeetCode #1110](https://leetcode.com/problems/delete-nodes-and-return-forest/description/)。
