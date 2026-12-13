# [230. 二叉搜索树中第 K 小的元素 (Kth Smallest Element in a BST)](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/) | 源码：[JavaScript](./230%20Kth%20Smallest%20Element%20in%20a%20BST.js) · [Go](./230%20Kth%20Smallest%20Element%20in%20a%20BST.go) · [Rust](./230%20Kth%20Smallest%20Element%20in%20a%20BST.rs)

## 题目描述

<p>给定一个二叉搜索树的根节点 <code>root</code> ，和一个整数 <code>k</code> ，请你设计一个算法查找其中第&nbsp;<code>k</code><strong>&nbsp;</strong>小的元素（<code>k</code> 从 1 开始计数）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/kthtree1.jpg" style="width: 212px; height: 301px;" />
<pre>
<strong>输入：</strong>root = [3,1,4,null,2], k = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/kthtree2.jpg" style="width: 382px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [5,3,6,2,4,null,null,1], k = 3
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数为 <code>n</code> 。</li>
	<li><code>1 &lt;= k &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果二叉搜索树经常被修改（插入/删除操作）并且你需要频繁地查找第 <code>k</code> 小的值，你将如何优化算法？</p>

## 解题思路（中文）

### 方法一：中序遍历

> **思考**
>
> BST 的中序遍历即为升序。只需走到第 $k$ 个被访问的结点，不必列出整棵树。
>
> 用栈模拟一路向左，弹出时将 $k$ 减一，减到 $0$ 即答案。

由于二叉搜索树的性质，中序遍历一定能得到升序序列，因此可以采用中序遍历找出第 k 小的元素。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inorder on a BST is sorted order. We only need the $k$-th visited node, not the full list.
>
> An explicit stack walks left, and each pop decrements $k$; when $k$ hits $0$ we have the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根 root 与整数 k"]) --> A["初始化空栈 stack 与指针 cur = root"]
    A --> B["循环将 cur 及其左孩子持续压栈"]
    B --> C["弹出栈顶节点 node 并令 k 减 1"]
    C --> D{"k 等于 0 ?"}
    D -->|"是"| Z(["返回 node.val"])
    D -->|"否"| E["转向右子树 cur = node.right"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[230 Kth Smallest Element in a BST.js](./230%20Kth%20Smallest%20Element%20in%20a%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/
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
 * @return {number}
 */
var kthSmallest = function (root, k) {
  const stack = [];
  let cur = root;
  while (true) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    if (--k === 0) return cur.val;
    cur = cur.right;
  }
};
```

### Go

> 源码：[230 Kth Smallest Element in a BST.go](./230%20Kth%20Smallest%20Element%20in%20a%20BST.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func kthSmallest(root *TreeNode, k int) int {
	stk := []*TreeNode{}
	for root != nil || len(stk) > 0 {
		if root != nil {
			stk = append(stk, root)
			root = root.Left
		} else {
			root = stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			k--
			if k == 0 {
				return root.Val
			}
			root = root.Right
		}
	}
	return 0
}
```

### Rust

> 源码：[230 Kth Smallest Element in a BST.rs](./230%20Kth%20Smallest%20Element%20in%20a%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/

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
    fn dfs(root: Option<Rc<RefCell<TreeNode>>>, res: &mut Vec<i32>, k: usize) {
        if let Some(node) = root {
            let mut node = node.borrow_mut();
            Self::dfs(node.left.take(), res, k);
            res.push(node.val);
            if res.len() >= k {
                return;
            }
            Self::dfs(node.right.take(), res, k);
        }
    }
    pub fn kth_smallest(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        let k = k as usize;
        let mut res: Vec<i32> = Vec::with_capacity(k);
        Self::dfs(root, &mut res, k);
        res[k - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #230](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/description/) · [LeetCode #230](https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/)。
