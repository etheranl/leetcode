# [109. 有序链表转换二叉搜索树 (Convert Sorted List to Binary Search Tree)](https://leetcode.cn/problems/convert-sorted-list-to-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`链表`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-sorted-list-to-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/) | 源码：[JavaScript](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.js) · [Go](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.go) · [Rust](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给定一个单链表的头节点 &nbsp;<code>head</code>&nbsp;，其中的元素 <strong>按升序排序</strong> ，将其转换为 <span data-keyword="height-balanced">平衡</span> 二叉搜索树。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/linked.jpg" style="height: 388px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> head = [-10,-3,0,5,9]
<strong>输出:</strong> [0,-3,9,-10,null,5]
<strong>解释:</strong> 一个可能的答案是[0，-3,9，-10,null,5]，它表示所示的高度平衡的二叉搜索树。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> head = []
<strong>输出:</strong> []
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>head</code>&nbsp;中的节点数在<code>[0, 2 * 10<sup>4</sup>]</code>&nbsp;范围内</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 链表不能按下标 $O(1)$ 取中点，若每次快慢指针找中点再递归，时间是 $O(n \log n)$。节点数可达 $2\times 10^4$。
>
> 有序链表与有序数组一样对应中序序列。先线性扫成数组，之后与「有序数组建平衡 BST」相同：取区间中点为根并递归两侧。额外 $O(n)$ 空间换来每次 $O(1)$ 定位中点。

我们先将链表转换为数组 $\textit{nums}$，然后使用深度优先搜索构造二叉搜索树。

我们定义一个函数 $\textit{dfs}(i, j)$，其中 $i$ 和 $j$ 表示当前区间为 $[i, j]$。每次我们选择区间中间位置 $\textit{mid}$ 的数字作为根节点，递归地构造左侧区间 $[i, \textit{mid} - 1]$ 的子树，以及右侧区间 $[\textit{mid} + 1, j]$ 的子树。最后返回 $\textit{mid}$ 对应的节点作为当前子树的根节点。

在主函数中，我们只需要调用 $\textit{dfs}(0, n - 1)$ 并返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A list cannot access the midpoint in $O(1)$. Finding it with two pointers at every recursive step costs $O(n \log n)$. There are up to $2\times 10^4$ nodes.
>
> A sorted list is still an inorder sequence. Flatten it into an array, then build a balanced BST as with a sorted array: midpoint as root, recurse on both sides. $O(n)$ extra space buys $O(1)$ midpoint access.

We first convert the linked list to an array $\textit{nums}$, and then use depth-first search to construct the binary search tree.

We define a function $\textit{dfs}(i, j)$, where $i$ and $j$ represent the current interval $[i, j]$. Each time, we choose the number at the middle position $\textit{mid}$ of the interval as the root node, recursively construct the left subtree for the interval $[i, \textit{mid} - 1]$, and the right subtree for the interval $[\textit{mid} + 1, j]$. Finally, we return the node corresponding to $\textit{mid}$ as the root node of the current subtree.

In the main function, we just need to call $\textit{dfs}(0, n - 1)$ and return the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序链表 head"]) --> A["线性扫描链表转为有序数组 nums"]
    A --> B["调用分治递归 dfs(0, len - 1)"]
    B --> C{"区间 l 大于 r?"}
    C -->|"是"| D(["返回 null"])
    C -->|"否"| E["取中点 mid 建根节点并递归左右半区"]
    E --> Z(["返回平衡 BST 根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[109 Convert Sorted List to Binary Search Tree.js](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/
 */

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
 * @return {TreeNode}
 */
var sortedListToBST = function (head) {
  let length = 0;
  for (let node = head; node; node = node.next) length++;
  let cur = head;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = (lo + hi + 1) >> 1;
    const left = build(lo, mid - 1);
    const node = new TreeNode(cur.val, left);
    cur = cur.next;
    node.right = build(mid + 1, hi);
    return node;
  };
  return build(0, length - 1);
};
```

### Go

> 源码：[109 Convert Sorted List to Binary Search Tree.go](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/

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
func sortedListToBST(head *ListNode) *TreeNode {
	nums := []int{}
	for ; head != nil; head = head.Next {
		nums = append(nums, head.Val)
	}
	var dfs func(i, j int) *TreeNode
	dfs = func(i, j int) *TreeNode {
		if i > j {
			return nil
		}
		mid := (i + j) >> 1
		left := dfs(i, mid-1)
		right := dfs(mid+1, j)
		return &TreeNode{nums[mid], left, right}
	}
	return dfs(0, len(nums)-1)
}
```

### Rust

> 源码：[109 Convert Sorted List to Binary Search Tree.rs](./109%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/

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
    pub fn sorted_list_to_bst(head: Option<Box<ListNode>>) -> Option<Rc<RefCell<TreeNode>>> {
        let mut nums = Vec::new();
        let mut current = head;
        while let Some(node) = current {
            nums.push(node.val);
            current = node.next;
        }

        fn dfs(nums: &[i32]) -> Option<Rc<RefCell<TreeNode>>> {
            if nums.is_empty() {
                return None;
            }
            let mid = nums.len() / 2;
            Some(Rc::new(RefCell::new(TreeNode {
                val: nums[mid],
                left: dfs(&nums[..mid]),
                right: dfs(&nums[mid + 1..]),
            })))
        }

        dfs(&nums)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #109](https://leetcode.cn/problems/convert-sorted-list-to-binary-search-tree/description/) · [LeetCode #109](https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/)。
