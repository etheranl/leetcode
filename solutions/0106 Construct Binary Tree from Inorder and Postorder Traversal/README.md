# [106. 从中序与后序遍历序列构造二叉树 (Construct Binary Tree from Inorder and Postorder Traversal)](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`数组`、`哈希表`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/) | 源码：[JavaScript](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.js) · [Go](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.go) · [Rust](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.rs)

## 题目描述

<p>给定两个整数数组 <code>inorder</code> 和 <code>postorder</code> ，其中 <code>inorder</code> 是二叉树的中序遍历， <code>postorder</code> 是同一棵树的后序遍历，请你构造并返回这颗&nbsp;<em>二叉树</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/tree.jpg" />
<pre>
<b>输入：</b>inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
<b>输出：</b>[3,9,20,null,null,15,7]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>inorder = [-1], postorder = [-1]
<b>输出：</b>[-1]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= inorder.length &lt;= 3000</code></li>
	<li><code>postorder.length == inorder.length</code></li>
	<li><code>-3000 &lt;= inorder[i], postorder[i] &lt;= 3000</code></li>
	<li><code>inorder</code>&nbsp;和&nbsp;<code>postorder</code>&nbsp;都由 <strong>不同</strong> 的值组成</li>
	<li><code>postorder</code>&nbsp;中每一个值都在&nbsp;<code>inorder</code>&nbsp;中</li>
	<li><code>inorder</code>&nbsp;<strong>保证</strong>是树的中序遍历</li>
	<li><code>postorder</code>&nbsp;<strong>保证</strong>是树的后序遍历</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 递归

> **思考**
>
> 后序的最后一个元素是根，中序同样给出左右子树的分界。每次线性查找根的位置仍可能 $O(n^2)$。值互不相同，因此先把中序下标放入哈希表。当前后序区间的末元素为根，中序中该值左侧长度即左子树规模，据此切分两段后序并递归。

后序遍历的最后一个节点是根节点，我们可以根据这个特点找到根节点在中序遍历中的位置，然后递归地构造左右子树。

具体地，我们先用一个哈希表 $d$ 存储中序遍历中每个节点的位置。然后我们设计一个递归函数 $\textit{dfs}(i, j, n)$，其中 $i$ 和 $j$ 分别表示中序遍历和后序遍历的起点，而 $n$ 表示子树包含的节点数。函数的逻辑如下：

- 如果 $n \leq 0$，说明子树为空，返回空节点。
- 否则，取出后序遍历的最后一个节点 $v$，然后我们在哈希表 $d$ 中找到 $v$ 在中序遍历中的位置，设为 $k$。那么左子树包含的节点数为 $k - i$，右子树包含的节点数为 $n - k + i - 1$。
- 递归构造左子树 $\textit{dfs}(i, j, k - i)$ 和右子树 $\textit{dfs}(k + 1, j + k - i, n - k + i - 1)$，并连接到根节点上，最后返回根节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Recursion

> **Thinking**
>
> The last postorder value is the root; inorder again splits left and right. Linear search for the root each time can be $O(n^2)$. Values are unique, so we index inorder first. The last value of the current postorder slice is the root; the count of inorder values to its left is the left-subtree size, which splits the remaining postorder into two recursive ranges.

The last node in the post-order traversal is the root node. We can find the position of the root node in the in-order traversal, and then recursively construct the left and right subtrees.

Specifically, we first use a hash table $d$ to store the position of each node in the in-order traversal. Then we design a recursive function $\textit{dfs}(i, j, n)$, where $i$ and $j$ represent the starting positions of the in-order and post-order traversals, respectively, and $n$ represents the number of nodes in the subtree. The function logic is as follows:

- If $n \leq 0$, it means the subtree is empty, return a null node.
- Otherwise, take out the last node $v$ of the post-order traversal, and then find the position $k$ of $v$ in the in-order traversal using the hash table $d$. Then the number of nodes in the left subtree is $k - i$, and the number of nodes in the right subtree is $n - k + i - 1$.
- Recursively construct the left subtree $\textit{dfs}(i, j, k - i)$ and the right subtree $\textit{dfs}(k + 1, j + k - i, n - k + i - 1)$, connect them to the root node, and finally return the root node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入中序与后序遍历数组"]) --> A["用哈希表预处理中序值到下标映射"]
    A --> B["取当前后序末元素建根节点 root"]
    B --> C["查哈希表定位根在中序位置 k"]
    C --> D["计算左子树长度 leftLen = k - inL"]
    D --> E["切分中后序区间递归构造左右子树"]
    E --> Z(["返回重构二叉树根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[106 Construct Binary Tree from Inorder and Postorder Traversal.js](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/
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
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  const index = new Map();
  inorder.forEach((val, i) => index.set(val, i));
  let post = postorder.length - 1;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const node = new TreeNode(postorder[post--]);
    const mid = index.get(node.val);
    node.right = build(mid + 1, hi);
    node.left = build(lo, mid - 1);
    return node;
  };
  return build(0, inorder.length - 1);
};
```

### Go

> 源码：[106 Construct Binary Tree from Inorder and Postorder Traversal.go](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func buildTree(inorder []int, postorder []int) *TreeNode {
	d := map[int]int{}
	for i, v := range inorder {
		d[v] = i
	}
	var dfs func(i, j, n int) *TreeNode
	dfs = func(i, j, n int) *TreeNode {
		if n <= 0 {
			return nil
		}
		v := postorder[j+n-1]
		k := d[v]
		l := dfs(i, j, k-i)
		r := dfs(k+1, j+k-i, n-k+i-1)
		return &TreeNode{v, l, r}
	}
	return dfs(0, 0, len(inorder))
}
```

### Rust

> 源码：[106 Construct Binary Tree from Inorder and Postorder Traversal.rs](./106%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/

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
    pub fn build_tree(inorder: Vec<i32>, postorder: Vec<i32>) -> Option<Rc<RefCell<TreeNode>>> {
        let n = inorder.len();
        let mut d: HashMap<i32, usize> = HashMap::new();
        for i in 0..n {
            d.insert(inorder[i], i);
        }
        fn dfs(
            postorder: &[i32],
            d: &HashMap<i32, usize>,
            i: usize,
            j: usize,
            n: usize,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            if n <= 0 {
                return None;
            }
            let val = postorder[j + n - 1];
            let k = *d.get(&val).unwrap();
            let left = dfs(postorder, d, i, j, k - i);
            let right = dfs(postorder, d, k + 1, j + k - i, n - 1 - (k - i));
            Some(Rc::new(RefCell::new(TreeNode { val, left, right })))
        }
        dfs(&postorder, &d, 0, 0, n)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #106](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/) · [LeetCode #106](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/)。
