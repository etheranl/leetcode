# [105. 从前序与中序遍历序列构造二叉树 (Construct Binary Tree from Preorder and Inorder Traversal)](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`数组`、`哈希表`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/) | 源码：[JavaScript](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.js) · [Go](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.go) · [Rust](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.rs)

## 题目描述

<p>给定两个整数数组&nbsp;<code>preorder</code> 和 <code>inorder</code>&nbsp;，其中&nbsp;<code>preorder</code> 是二叉树的<strong>先序遍历</strong>， <code>inorder</code>&nbsp;是同一棵树的<strong>中序遍历</strong>，请构造二叉树并返回其根节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/tree.jpg" style="height: 302px; width: 277px;" />
<pre>
<strong>输入</strong><strong>:</strong> preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
<strong>输出:</strong> [3,9,20,null,null,15,7]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> preorder = [-1], inorder = [-1]
<strong>输出:</strong> [-1]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= preorder.length &lt;= 3000</code></li>
	<li><code>inorder.length == preorder.length</code></li>
	<li><code>-3000 &lt;= preorder[i], inorder[i] &lt;= 3000</code></li>
	<li><code>preorder</code>&nbsp;和&nbsp;<code>inorder</code>&nbsp;均 <strong>无重复</strong> 元素</li>
	<li><code>inorder</code>&nbsp;均出现在&nbsp;<code>preorder</code></li>
	<li><code>preorder</code>&nbsp;<strong>保证</strong> 为二叉树的前序遍历序列</li>
	<li><code>inorder</code>&nbsp;<strong>保证</strong> 为二叉树的中序遍历序列</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 递归

> **思考**
>
> 前序给出根的出现顺序，中序给出每个根左右子树的分界。每次在中序里线性扫描根的位置，总时间可达 $O(n^2)$； $n \le 3000$ 偏紧。
>
> 题目保证节点值互不相同，因此中序位置可以预处理进哈希表，查找变为 $O(1)$。前序区间的首元素是根，中序中该值左侧是左子树、右侧是右子树，长度确定后再递归构造两段。

前序序列的第一个节点 $\textit{preorder}[0]$ 为根节点，我们在中序序列中找到根节点的位置 $k$，可以将中序序列划分为左子树 $\textit{inorder}[0..k]$ 、右子树 $\textit{inorder}[k+1..]$。

通过左右子树的区间，可以计算出左、右子树节点的个数，假设为 $a$ 和 $b$。然后在前序节点中，从根节点往后的 $a$ 个节点为左子树，再往后的 $b$ 个节点为右子树。

因此，我们设计一个函数 $\textit{dfs}(i, j, n)$，其中 $i$ 和 $j$ 分别表示前序序列和中序序列的起始位置，而 $n$ 表示节点个数。函数的返回值是以 $\textit{preorder}[i..i+n-1]$ 为前序序列，以 $\textit{inorder}[j..j+n-1]$ 为中序序列构造出的二叉树。

函数 $\textit{dfs}(i, j, n)$ 的执行过程如下：

- 如果 $n \leq 0$，说明没有节点，返回空节点。
- 取出前序序列的第一个节点 $v = \textit{preorder}[i]$ 作为根节点，然后利用哈希表 $d$ 找到根节点在中序序列中的位置 $k$，那么左子树的节点个数为 $k - j$，右子树的节点个数为 $n - k + j - 1$。
- 递归构造左子树 $l = \textit{dfs}(i + 1, j, k - j)$ 和右子树 $r = \textit{dfs}(i + 1 + k - j, k + 1, n - k + j - 1)$。
- 最后返回以 $v$ 为根节点且左右子树分别为 $l$ 和 $r$ 的二叉树。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Recursion

> **Thinking**
>
> Preorder gives the root order; inorder splits each root into left and right subtrees. Scanning inorder for the root every time can cost $O(n^2)$; $n \le 3000$ is tight.
>
> Values are unique, so we map each inorder value to its index once. The first value of the current preorder slice is the root; everything left of it in inorder is the left subtree, the rest the right. Those lengths fix the next two recursive slices.

The first node $\textit{preorder}[0]$ in the pre-order sequence is the root node. We find the position $k$ of the root node in the in-order sequence, which can divide the in-order sequence into the left subtree $\textit{inorder}[0..k]$ and the right subtree $\textit{inorder}[k+1..]$.

Through the intervals of the left and right subtrees, we can calculate the number of nodes in the left and right subtrees, assumed to be $a$ and $b$. Then in the pre-order nodes, the $a$ nodes after the root node are the left subtree, and the $b$ nodes after that are the right subtree.

Therefore, we design a function $\textit{dfs}(i, j, n)$, where $i$ and $j$ represent the starting positions of the pre-order sequence and the in-order sequence, respectively, and $n$ represents the number of nodes. The return value of the function is the binary tree constructed with $\textit{preorder}[i..i+n-1]$ as the pre-order sequence and $\textit{inorder}[j..j+n-1]$ as the in-order sequence.

The execution process of the function $\textit{dfs}(i, j, n)$ is as follows:

- If $n \leq 0$, it means there are no nodes, return a null node.
- Take out the first node $v = \textit{preorder}[i]$ of the pre-order sequence as the root node, and then use the hash table $d$ to find the position $k$ of the root node in the in-order sequence. Then the number of nodes in the left subtree is $k - j$, and the number of nodes in the right subtree is $n - k + j - 1$.
- Recursively construct the left subtree $l = \textit{dfs}(i + 1, j, k - j)$ and the right subtree $r = \textit{dfs}(i + 1 + k - j, k + 1, n - k + j - 1)$.
- Finally, return the binary tree with $v$ as the root node and $l$ and $r$ as the left and right subtrees, respectively.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入前序与中序遍历数组"]) --> A["用哈希表预处理中序值到下标映射"]
    A --> B["取当前前序首元素建根节点 root"]
    B --> C["查哈希表定位根在中序位置 k"]
    C --> D["计算左子树长度 leftLen = k - inL"]
    D --> E["切分前后两段递归构造左右子树"]
    E --> Z(["返回重构二叉树根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[105 Construct Binary Tree from Preorder and Inorder Traversal.js](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/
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
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  const index = new Map();
  inorder.forEach((val, i) => index.set(val, i));
  let pre = 0;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const node = new TreeNode(preorder[pre++]);
    const mid = index.get(node.val);
    node.left = build(lo, mid - 1);
    node.right = build(mid + 1, hi);
    return node;
  };
  return build(0, inorder.length - 1);
};
```

### Go

> 源码：[105 Construct Binary Tree from Preorder and Inorder Traversal.go](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func buildTree(preorder []int, inorder []int) *TreeNode {
	d := map[int]int{}
	for i, x := range inorder {
		d[x] = i
	}
	var dfs func(i, j, n int) *TreeNode
	dfs = func(i, j, n int) *TreeNode {
		if n <= 0 {
			return nil
		}
		v := preorder[i]
		k := d[v]
		l := dfs(i+1, j, k-j)
		r := dfs(i+1+k-j, k+1, n-1-(k-j))
		return &TreeNode{v, l, r}
	}
	return dfs(0, 0, len(preorder))
}
```

### Rust

> 源码：[105 Construct Binary Tree from Preorder and Inorder Traversal.rs](./105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/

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
use std::collections::HashMap;
use std::rc::Rc;
impl Solution {
    pub fn build_tree(preorder: Vec<i32>, inorder: Vec<i32>) -> Option<Rc<RefCell<TreeNode>>> {
        let mut d = HashMap::new();
        for (i, &x) in inorder.iter().enumerate() {
            d.insert(x, i);
        }
        Self::dfs(&preorder, &d, 0, 0, preorder.len())
    }

    pub fn dfs(
        preorder: &Vec<i32>,
        d: &HashMap<i32, usize>,
        i: usize,
        j: usize,
        n: usize,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        if n <= 0 {
            return None;
        }
        let v = preorder[i];
        let k = d[&v];
        let mut root = TreeNode::new(v);
        root.left = Self::dfs(preorder, d, i + 1, j, k - j);
        root.right = Self::dfs(preorder, d, i + k - j + 1, k + 1, n - k + j - 1);
        Some(Rc::new(RefCell::new(root)))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #105](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/) · [LeetCode #105](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/)。
