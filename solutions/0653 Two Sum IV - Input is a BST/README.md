# [653. 两数之和 IV - 输入二叉搜索树 (Two Sum IV - Input is a BST)](https://leetcode.cn/problems/two-sum-iv-input-is-a-bst/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉搜索树`、`哈希表`、`双指针`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum-iv-input-is-a-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/) | 源码：[JavaScript](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.js) · [Go](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.go) · [Rust](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.rs)

## 题目描述

<p>给定一个二叉搜索树 <code>root</code> 和一个目标结果 <code>k</code>，如果二叉搜索树中存在两个元素且它们的和等于给定的目标结果，则返回 <code>true</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/sum_tree_1.jpg" style="height: 229px; width: 400px;" />
<pre>
<strong>输入:</strong> root = [5,3,6,2,4,null,7], k = 9
<strong>输出:</strong> true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/sum_tree_2.jpg" style="height: 229px; width: 400px;" />
<pre>
<strong>输入:</strong> root = [5,3,6,2,4,null,7], k = 28
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>二叉树的节点个数的范围是&nbsp;&nbsp;<code>[1, 10<sup>4</sup>]</code>.</li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>题目数据保证，输入的 <code>root</code> 是一棵 <strong>有效</strong> 的二叉搜索树</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 在 BST 中找两数之和为 $k$。中序后双指针可以，但要先收集全部值。
>
> 遍历时用集合记下已访节点，若 $k-\textit{val}$ 已出现则成功。不必利用 BST 序，一次 DFS 即可。

DFS 遍历二叉搜索树，对于每个节点，判断 `k - node.val` 是否在哈希表中，如果在，则返回 `true`，否则将 `node.val` 加入哈希表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find two nodes summing to $k$. Inorder plus two pointers works after collecting values.
>
> A set of seen values during a walk is enough: if $k-\textit{val}$ is present, return true. The BST order is not required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点 root 与目标值 k"]) --> A["初始化空集合 vis，启动 DFS"]
    A --> B{"当前节点 node 为空?"}
    B -->|"是"| F(["当前分支返回 false"])
    B -->|"否"| C{"vis 中存在 k - node.val?"}
    C -->|"是"| T(["找到两数，返回 true"])
    C -->|"否"| D["将 node.val 存入 vis，递归左右子节点"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[653 Two Sum IV - Input is a BST.js](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/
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
 * @param {number} k
 * @return {boolean}
 */
function findTarget(root, k) {
    const dfs = (root)=>{
        if (!root) {
            return false;
        }
        if (vis.has(k - root.val)) {
            return true;
        }
        vis.add(root.val);
        return dfs(root.left) || dfs(root.right);
    };
    const vis = new Set();
    return dfs(root);
}
```

### Go

> 源码：[653 Two Sum IV - Input is a BST.go](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.go)

```go
// @desc see:https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findTarget(root *TreeNode, k int) bool {
	vis := map[int]bool{}
	var dfs func(*TreeNode) bool
	dfs = func(root *TreeNode) bool {
		if root == nil {
			return false
		}
		if vis[k-root.Val] {
			return true
		}
		vis[root.Val] = true
		return dfs(root.Left) || dfs(root.Right)
	}
	return dfs(root)
}
```

### Rust

> 源码：[653 Two Sum IV - Input is a BST.rs](./653%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/

// Definition for a binary tree node.
// #[derive(Debug, PartialEq, Eq)]
// pub struct TreeNode {
//   pub val: i32,
//   pub left: Option<Rc<RefCell<TreeNode>>>,
//   pub right: Option<Rc<RefCell<TreeNode>>>,
// }
//
// impl TreeNode {
//   #[inline]
//   pub fn new(val: i32) -> Self {
//     TreeNode {
//       val,
//       left: None,
//       right: None
//     }
//   }
// }
use std::cell::RefCell;
use std::collections::{HashSet, VecDeque};
use std::rc::Rc;
impl Solution {
    pub fn find_target(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> bool {
        let mut set = HashSet::new();
        let mut q = VecDeque::new();
        q.push_back(root);
        while let Some(node) = q.pop_front() {
            if let Some(node) = node {
                let mut node = node.as_ref().borrow_mut();
                if set.contains(&node.val) {
                    return true;
                }
                set.insert(k - node.val);
                q.push_back(node.left.take());
                q.push_back(node.right.take());
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #653](https://leetcode.cn/problems/two-sum-iv-input-is-a-bst/description/) · [LeetCode #653](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/)。
