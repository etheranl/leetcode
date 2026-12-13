# [1367. 二叉树中的链表 (Linked List in Binary Tree)](https://leetcode.cn/problems/linked-list-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`链表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/linked-list-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/linked-list-in-binary-tree/description/) | 源码：[JavaScript](./1367%20Linked%20List%20in%20Binary%20Tree.js) · [Go](./1367%20Linked%20List%20in%20Binary%20Tree.go) · [Rust](./1367%20Linked%20List%20in%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵以&nbsp;<code>root</code>&nbsp;为根的二叉树和一个&nbsp;<code>head</code>&nbsp;为第一个节点的链表。</p>

<p>如果在二叉树中，存在一条一直向下的路径，且每个点的数值恰好一一对应以&nbsp;<code>head</code>&nbsp;为首的链表中每个节点的值，那么请你返回 <code>True</code> ，否则返回 <code>False</code> 。</p>

<p>一直向下的路径的意思是：从树中某个节点开始，一直连续向下的路径。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1720.png" style="height: 280px; width: 220px;"></strong></p>

<pre><strong>输入：</strong>head = [4,2,8], root = [1,4,4,null,2,2,null,1,null,6,8,null,null,null,null,1,3]
<strong>输出：</strong>true
<strong>解释：</strong>树中蓝色的节点构成了与链表对应的子路径。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1720.png" style="height: 280px; width: 220px;"></strong></p>

<pre><strong>输入：</strong>head = [1,4,2,6], root = [1,4,4,null,2,2,null,1,null,6,8,null,null,null,null,1,3]
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>head = [1,4,2,6,8], root = [1,4,4,null,2,2,null,1,null,6,8,null,null,null,null,1,3]
<strong>输出：</strong>false
<strong>解释：</strong>二叉树中不存在一一对应链表的路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树和链表中的每个节点的值都满足&nbsp;<code>1 &lt;= node.val&nbsp;&lt;= 100</code>&nbsp;。</li>
	<li>链表包含的节点数目在&nbsp;<code>1</code>&nbsp;到&nbsp;<code>100</code>&nbsp;之间。</li>
	<li>二叉树包含的节点数目在&nbsp;<code>1</code>&nbsp;到&nbsp;<code>2500</code>&nbsp;之间。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 判断链表是否沿某条向下路径连续出现。链表与树规模不大，可在每个树节点尝试一次匹配。 $\textit{dfs}(\textit{head},\textit{root})$ 要求从当前格起一路相等；主函数则对每个起点调用它，并递归左右子树换起点。链表空则匹配成功，树空或值不等则失败。

我们设计一个递归函数 $\textit{dfs}(\textit{head}, \textit{root})$，表示链表 $\textit{head}$ 是否是以 $\textit{root}$ 为起点的路径上的节点值一一对应的子路径。函数 $\textit{dfs}(\textit{head}, \textit{root})$ 的逻辑如下：

- 如果链表 $\textit{head}$ 为空，说明链表已经遍历完了，返回 `true`；
- 如果二叉树 $\textit{root}$ 为空，说明二叉树已经遍历完了，但链表还没遍历完，返回 `false`；
- 如果二叉树 $\textit{root}$ 的值与链表 $\textit{head}$ 的值不相等，返回 `false`；
- 否则，返回 $\textit{dfs}(\textit{head}.\textit{next}, \textit{root}.\textit{left})$ 或 $\textit{dfs}(\textit{head}.\textit{next}, \textit{root}.\textit{right})$。

我们在主函数中，对二叉树的每个节点调用 $\textit{dfs}(\textit{head}, \textit{root})$，只要有一个返回 `true`，就说明链表是二叉树的子路径，返回 `true`；如果所有节点都返回 `false`，说明链表不是二叉树的子路径，返回 `false`。

时间复杂度 $O(n^2))$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Decide whether the list appears as a downward path. Both structures are small enough to try a match from every tree node. $\textit{dfs}(\textit{head},\textit{root})$ requires a consecutive equal walk; the wrapper retries from every node via the two children. An empty list succeeds; an empty tree or a value mismatch fails.

We design a recursive function $\textit{dfs}(\textit{head}, \textit{root})$, which indicates whether the linked list $\textit{head}$ corresponds to a subpath on the path starting with $\textit{root}$ in the binary tree. The logic of the function $\textit{dfs}(\textit{head}, \textit{root})$ is as follows:

- If the linked list $\textit{head}$ is empty, it means that the linked list has been traversed, return `true`;
- If the binary tree $\textit{root}$ is empty, it means that the binary tree has been traversed, but the linked list has not been traversed yet, return `false`;
- If the value of the binary tree $\textit{root}$ is not equal to the value of the linked list $\textit{head}$, return `false`;
- Otherwise, return $\textit{dfs}(\textit{head}.\textit{next}, \textit{root}.\textit{left})$ or $\textit{dfs}(\textit{head}.\textit{next}, \textit{root}.\textit{right})$.

In the main function, we call $\textit{dfs}(\textit{head}, \textit{root})$ for each node of the binary tree. As long as one returns `true`, it means that the linked list is a subpath of the binary tree, return `true`; if all nodes return `false`, it means that the linked list is not a subpath of the binary tree, return `false`.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head 与二叉树 root"]) --> A["主函数遍历二叉树每个节点作为匹配起点"]
    A --> B["调用 dfs(head, node) 尝试向下匹配"]
    B --> C{"head 为空?"}
    C -->|"是"| D(["链表匹配完成, 返回 true"])
    C -->|"否"| E{"node 为空或值不等?"}
    E -->|"是"| F["当前路径失配, 换左或右子树重起"]
    E -->|"否"| G["递归匹配 dfs(head.next, left/right)"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1367 Linked List in Binary Tree.js](./1367%20Linked%20List%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/linked-list-in-binary-tree/description/
 */

const dfs = (head, root)=>{
    if (head == null) {
        return true;
    }
    if (root == null || head.val !== root.val) {
        return false;
    }
    return dfs(head.next, root.left) || dfs(head.next, root.right);
};
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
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
 * @param {ListNode} head
 * @param {TreeNode} root
 * @return {boolean}
 */
function isSubPath(head, root) {
    if (root == null) {
        return false;
    }
    return dfs(head, root) || isSubPath(head, root.left) || isSubPath(head, root.right);
}
```

### Go

> 源码：[1367 Linked List in Binary Tree.go](./1367%20Linked%20List%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/linked-list-in-binary-tree/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isSubPath(head *ListNode, root *TreeNode) bool {
	if root == nil {
		return false
	}
	return dfs(head, root) || isSubPath(head, root.Left) || isSubPath(head, root.Right)
}

func dfs(head *ListNode, root *TreeNode) bool {
	if head == nil {
		return true
	}
	if root == nil || head.Val != root.Val {
		return false
	}
	return dfs(head.Next, root.Left) || dfs(head.Next, root.Right)
}
```

### Rust

> 源码：[1367 Linked List in Binary Tree.rs](./1367%20Linked%20List%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/linked-list-in-binary-tree/description/

// Definition for singly-linked list.
// #[derive(PartialEq, Eq, Clone, Debug)]
// pub struct ListNode {
//   pub val: i32,
//   pub next: Option<Box<ListNode>>
// }
//
// impl ListNode {
//   #[inline]
//   fn new(val: i32) -> Self {
//     ListNode {
//       next: None,
//       val
//     }
//   }
// }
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
use std::rc::Rc;
impl Solution {
    fn dfs(head: &Option<Box<ListNode>>, root: &Option<Rc<RefCell<TreeNode>>>) -> bool {
        if head.is_none() {
            return true;
        }
        if root.is_none() {
            return false;
        }
        let node = head.as_ref().unwrap();
        let root = root.as_ref().unwrap().borrow();
        if node.val != root.val {
            return false;
        }
        Self::dfs(&node.next, &root.left) || Self::dfs(&node.next, &root.right)
    }

    fn my_is_sub_path(head: &Option<Box<ListNode>>, root: &Option<Rc<RefCell<TreeNode>>>) -> bool {
        if root.is_none() {
            return false;
        }
        let node = root.as_ref().unwrap().borrow();
        Self::dfs(head, root)
            || Self::my_is_sub_path(head, &node.left)
            || Self::my_is_sub_path(head, &node.right)
    }

    pub fn is_sub_path(head: Option<Box<ListNode>>, root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        Self::my_is_sub_path(&head, &root)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1367](https://leetcode.cn/problems/linked-list-in-binary-tree/description/) · [LeetCode #1367](https://leetcode.com/problems/linked-list-in-binary-tree/description/)。
