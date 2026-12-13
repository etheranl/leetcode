# [1008. 前序遍历构造二叉搜索树 (Construct Binary Search Tree from Preorder Traversal)](https://leetcode.cn/problems/construct-binary-search-tree-from-preorder-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`二叉搜索树`、`数组`、`二叉树`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-binary-search-tree-from-preorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/description/) | 源码：[JavaScript](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.js) · [Go](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.go) · [Rust](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.rs)

## 题目描述

<p>给定一个整数数组，它表示BST(即 <strong>二叉搜索树</strong> )的 <strong>先</strong><strong>序遍历</strong> ，构造树并返回其根。</p>

<p><strong>保证</strong> 对于给定的测试用例，总是有可能找到具有给定需求的二叉搜索树。</p>

<p><strong>二叉搜索树</strong> 是一棵二叉树，其中每个节点，&nbsp;<code>Node.left</code>&nbsp;的任何后代的值 <strong>严格小于</strong> <code>Node.val</code>&nbsp;,&nbsp;<code>Node.right</code>&nbsp;的任何后代的值 <strong>严格大于</strong> <code>Node.val</code>。</p>

<p>二叉树的 <strong>前序遍历</strong> 首先显示节点的值，然后遍历<code>Node.left</code>，最后遍历<code>Node.right</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/1266.png" /></p>

<pre>
<strong>输入：</strong>preorder = [8,5,1,7,10,12]
<strong>输出：</strong>[8,5,10,1,7,null,12]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> preorder = [1,3]
<strong>输出:</strong> [1,null,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= preorder.length &lt;= 100</code></li>
	<li><code>1 &lt;= preorder[i]&nbsp;&lt;= 10^8</code></li>
	<li><code>preorder</code> 中的值 <strong>互不相同</strong></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：DFS + 二分查找

> **思考**
>
> 先序首元素为根，其后线性扫描找到第一个更大的值即可划分左右子树， $n\le 100$ 时 $O(n^2)$ 可过，但每次划分都重复走过多段。
>
> 先序在 BST 上的片段仍保持「左子树键均小于根、右子树键均大于根」，且左段之后的元素单调地大于根，因此第一个大于根的下标可以用二分找到。
>
> 递归 $\textit{dfs}(i,j)$ 以 $\textit{preorder}[i]$ 为根，二分得到右子树起点后再构造两侧，总时间 $O(n \log n)$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示构造出从 $\textit{preorder}[i]$ 到 $\textit{preorder}[j]$ 这些节点构成的二叉搜索树。那么答案就是 $\textit{dfs}(0, n - 1)$。

在 $\textit{dfs}(i, j)$ 中，我们首先构造根节点，即 $\textit{preorder}[i]$。然后使用二分查找的方法找到第一个大于 $\textit{preorder}[i]$ 的节点的下标 $\textit{mid}$，将 $\textit{dfs}(i + 1, \textit{mid} - 1)$ 作为根节点的左子树，将 $\textit{dfs}(\textit{mid}, j)$ 作为根节点的右子树。

最后返回根节点即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{preorder}$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS + Binary Search

> **Thinking**
>
> The first preorder value is the root; a linear scan finds the first larger key and splits the left and right subtrees. $n\le 100$ makes $O(n^2)$ acceptable, yet each split walks the same ranges again.
>
> A BST preorder segment still has every left-subtree key below the root and every right-subtree key above it, so the first index greater than the root can be found by binary search.
>
> $\textit{dfs}(i,j)$ builds a node from $\textit{preorder}[i]$, bisects to the right-subtree start, and recurses on both sides in $O(n \log n)$.

We design a function $\textit{dfs}(i, j)$ to construct a binary search tree from the nodes $\textit{preorder}[i]$ to $\textit{preorder}[j]$. The answer is $\textit{dfs}(0, n - 1)$.

In $\textit{dfs}(i, j)$, we first construct the root node, which is $\textit{preorder}[i]$. Then, we use binary search to find the first node greater than $\textit{preorder}[i]$ and get its index $\textit{mid}$. We set $\textit{dfs}(i + 1, \textit{mid} - 1)$ as the left subtree of the root node and $\textit{dfs}(\textit{mid}, j)$ as the right subtree of the root node.

Finally, we return the root node.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{preorder}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入先序数组 preorder"]) --> A["定义递归函数 dfs(i, j)"]
    A --> B{"i 大于 j?"}
    B -->|"是"| C(["返回 null"])
    B -->|"否"| D["以 preorder[i] 创建根节点"]
    D --> E["在 [i+1, j] 中二分查找首个大于根的下标 idx"]
    E --> F["递归构造左子树 dfs(i+1, idx-1) 与右子树 dfs(idx, j)"]
    F --> Z(["返回根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1008 Construct Binary Search Tree from Preorder Traversal.js](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/description/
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
 * @param {number[]} preorder
 * @return {TreeNode}
 */
function bstFromPreorder(preorder) {
    const dfs = (i, j)=>{
        if (i > j) {
            return null;
        }
        const root = new TreeNode(preorder[i]);
        let [l, r] = [
            i + 1,
            j + 1
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (preorder[mid] > preorder[i]) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        root.left = dfs(i + 1, l - 1);
        root.right = dfs(l, j);
        return root;
    };
    return dfs(0, preorder.length - 1);
}
```

### Go

> 源码：[1008 Construct Binary Search Tree from Preorder Traversal.go](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func bstFromPreorder(preorder []int) *TreeNode {
	var dfs func(i, j int) *TreeNode
	dfs = func(i, j int) *TreeNode {
		if i > j {
			return nil
		}
		root := &TreeNode{Val: preorder[i]}
		l, r := i+1, j+1
		for l < r {
			mid := (l + r) >> 1
			if preorder[mid] > preorder[i] {
				r = mid
			} else {
				l = mid + 1
			}
		}
		root.Left = dfs(i+1, l-1)
		root.Right = dfs(l, j)
		return root
	}
	return dfs(0, len(preorder)-1)
}
```

### Rust

> 源码：[1008 Construct Binary Search Tree from Preorder Traversal.rs](./1008%20Construct%20Binary%20Search%20Tree%20from%20Preorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/description/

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
    pub fn bst_from_preorder(preorder: Vec<i32>) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(preorder: &Vec<i32>, i: usize, j: usize) -> Option<Rc<RefCell<TreeNode>>> {
            if i > j {
                return None;
            }
            let root = Rc::new(RefCell::new(TreeNode::new(preorder[i])));
            let mut l = i + 1;
            let mut r = j + 1;
            while l < r {
                let mid = (l + r) >> 1;
                if preorder[mid] > preorder[i] {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            let mut root_ref = root.borrow_mut();
            root_ref.left = dfs(preorder, i + 1, l - 1);
            root_ref.right = dfs(preorder, l, j);
            Some(root.clone())
        }

        dfs(&preorder, 0, preorder.len() - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1008](https://leetcode.cn/problems/construct-binary-search-tree-from-preorder-traversal/description/) · [LeetCode #1008](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/description/)。
