# [1382. 将二叉搜索树变平衡 (Balance a Binary Search Tree)](https://leetcode.cn/problems/balance-a-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`树`、`深度优先搜索`、`二叉搜索树`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/balance-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/balance-a-binary-search-tree/description/) | 源码：[JavaScript](./1382%20Balance%20a%20Binary%20Search%20Tree.js) · [Go](./1382%20Balance%20a%20Binary%20Search%20Tree.go) · [Rust](./1382%20Balance%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给你一棵二叉搜索树，请你返回一棵&nbsp;<strong>平衡后</strong>&nbsp;的二叉搜索树，新生成的树应该与原来的树有着相同的节点值。如果有多种构造方法，请你返回任意一种。</p>

<p>如果一棵二叉搜索树中，每个节点的两棵子树高度差不超过 <code>1</code> ，我们就称这棵二叉搜索树是&nbsp;<strong>平衡的</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/balance1-tree.jpg" style="height: 319px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,null,3,null,4,null,null]
<strong>输出：</strong>[2,1,3,null,null,null,4]
<strong>解释：</strong>这不是唯一的正确答案，[3,1,4,null,2,null,null] 也是一个可行的构造方案。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/balanced2-tree.jpg" style="height: 145px; width: 224px;" /></p>

<pre>
<strong>输入:</strong> root = [2,1,3]
<strong>输出:</strong> [2,1,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树节点的数目在&nbsp;<code>[1, 10<sup>4</sup>]</code>&nbsp;范围内。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：中序遍历 + 构造平衡二叉树

> **思考**
>
> 把 BST 改造成平衡树，中序序列不变。中序得到有序数组后，每次取中点为根、左右区间递归建树，高度即为 $\log n$，仍是一棵 BST。

由于原树是一棵二叉搜索树，因此我们可以将其中序遍历的结果保存在一个数组 $\textit{nums}$ 中，然后我们设计一个函数 $\textit{build}(i, j)$，它用来构造 $\textit{nums}$ 中下标范围 $[i, j]$ 内的平衡二叉搜索树，那么答案就是 $\textit{build}(0, |\textit{nums}| - 1)$。

函数 $\textit{build}(i, j)$ 的执行逻辑如下：

- 如果 $i > j$，那么平衡二叉搜索树为空，返回空节点；
- 否则，我们取 $\textit{mid} = (i + j) / 2$ 作为根节点，然后递归构建左子树和右子树，返回根节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点数。

## Solution Explanation (English)

### Solution 1: In-order Traversal + Construct Balanced Binary Search Tree

> **Thinking**
>
> Rebalance a BST without changing the inorder sequence. An inorder walk yields a sorted array; recursively taking the midpoint as the root builds a tree of height $\log n$ that is still a BST.

Since the original tree is a binary search tree, we can save the result of the in-order traversal in an array $\textit{nums}$. Then we design a function $\textit{build}(i, j)$, which is used to construct a balanced binary search tree within the index range $[i, j]$ in $\textit{nums}$. The answer is $\textit{build}(0, |\textit{nums}| - 1)$.

The execution logic of the function $\textit{build}(i, j)$ is as follows:

- If $i > j$, then the balanced binary search tree is empty, return an empty node;
- Otherwise, we take $\textit{mid} = (i + j) / 2$ as the root node, then recursively build the left and right subtrees, and return the root node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root"]) --> A["中序遍历将节点值存入升序数组 nums"]
    A --> B["定义分治建树函数 build(l, r)"]
    B --> C["取区间中点 mid = (l + r) / 2 为当前根节点"]
    C --> D["递归构建左子树 build(l, mid-1) 与右子树 build(mid+1, r)"]
    D --> Z(["返回 build(0, nums.length - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1382 Balance a Binary Search Tree.js](./1382%20Balance%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/balance-a-binary-search-tree/description/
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
 * @return {TreeNode}
 */
function balanceBST(root) {
    const nums = [];
    const dfs = (root)=>{
        if (root == null) {
            return;
        }
        dfs(root.left);
        nums.push(root.val);
        dfs(root.right);
    };
    const build = (i, j)=>{
        if (i > j) {
            return null;
        }
        const mid = i + j >> 1;
        const left = build(i, mid - 1);
        const right = build(mid + 1, j);
        return new TreeNode(nums[mid], left, right);
    };
    dfs(root);
    return build(0, nums.length - 1);
}
```

### Go

> 源码：[1382 Balance a Binary Search Tree.go](./1382%20Balance%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/balance-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func balanceBST(root *TreeNode) *TreeNode {
	ans := []int{}
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		ans = append(ans, root.Val)
		dfs(root.Right)
	}
	var build func(i, j int) *TreeNode
	build = func(i, j int) *TreeNode {
		if i > j {
			return nil
		}
		mid := (i + j) >> 1
		left := build(i, mid-1)
		right := build(mid+1, j)
		return &TreeNode{Val: ans[mid], Left: left, Right: right}
	}
	dfs(root)
	return build(0, len(ans)-1)
}
```

### Rust

> 源码：[1382 Balance a Binary Search Tree.rs](./1382%20Balance%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/balance-a-binary-search-tree/description/

use std::cell::RefCell;
use std::iter;
use std::rc::Rc;

impl Solution {
    fn count_nodes(node: Option<&RefCell<TreeNode>>, result: &mut u32) {
        if let Some(node) = node {
            *result += 1;

            let node = node.borrow();

            Self::count_nodes(node.left.as_deref(), result);
            Self::count_nodes(node.right.as_deref(), result);
        }
    }

    fn iter_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> impl Iterator<Item = Rc<RefCell<TreeNode>>> {
        let mut state = root;
        let mut stack = Vec::new();

        iter::from_fn(move || {
            while let Some(node) = state.take() {
                state.clone_from(&RefCell::borrow(&node).left);
                stack.push(node);
            }

            stack
                .pop()
                .inspect(|node| state.clone_from(&RefCell::borrow(node).right))
        })
    }

    fn balance(iter: &mut impl Iterator<Item = Rc<RefCell<TreeNode>>>, count: u32) -> Option<Rc<RefCell<TreeNode>>> {
        (count != 0).then(|| {
            let child_nodes = count - 1;
            let left_child_nodes = child_nodes / 2;
            let right_child_nodes = child_nodes - left_child_nodes;
            let left = Self::balance(iter, left_child_nodes);
            let parent = iter.next().unwrap();
            let right = Self::balance(iter, right_child_nodes);

            let mut parent_ref = parent.borrow_mut();

            parent_ref.left = left;
            parent_ref.right = right;

            drop(parent_ref);

            parent
        })
    }

    pub fn balance_bst(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let mut total_nodes = 0;

        Self::count_nodes(root.as_deref(), &mut total_nodes);

        Self::balance(&mut Self::iter_nodes(root), total_nodes)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1382](https://leetcode.cn/problems/balance-a-binary-search-tree/description/) · [LeetCode #1382](https://leetcode.com/problems/balance-a-binary-search-tree/description/)。
