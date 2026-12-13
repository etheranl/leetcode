# [95. 不同的二叉搜索树 II (Unique Binary Search Trees II)](https://leetcode.cn/problems/unique-binary-search-trees-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`动态规划`、`回溯`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-binary-search-trees-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-binary-search-trees-ii/description/) | 源码：[JavaScript](./95%20Unique%20Binary%20Search%20Trees%20II.js) · [Go](./95%20Unique%20Binary%20Search%20Trees%20II.go) · [Rust](./95%20Unique%20Binary%20Search%20Trees%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你生成并返回所有由 <code>n</code> 个节点组成且节点值从 <code>1</code> 到 <code>n</code> 互不相同的不同 <strong>二叉搜索树</strong><em> </em>。可以按 <strong>任意顺序</strong> 返回答案。</p>

<p> </p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>
<img alt="" src="./images/uniquebstn3.jpg" style="width: 600px; height: 148px;" />
<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>[[1]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 8</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要枚举 $1..n$ 能构成的全部二叉搜索树。一旦选定根 $v$，左子树只能用 $[1, v-1]$，右子树只能用 $[v+1, n]$，左右彼此独立。因此可以按区间切分：枚举根，递归生成左右所有形态，再做笛卡尔积；空区间对应一棵空树。
>
> $n \le 8$，卡特兰数不大，直接搜索即可。

我们设计一个函数 $\textit{dfs}(i, j)$，返回由 $[i, j]$ 组成的所有可行的二叉搜索树，那么答案就是 $\textit{dfs}(1, n)$。

函数 $\textit{dfs}(i, j)$ 的执行步骤如下：

1. 如果 $i > j$，那么说明此时没有数字可以构成二叉搜索树，返回由一个空节点组成的列表。
2. 如果 $i \leq j$，那么我们枚举 $[i, j]$ 中的数字 $v$ 作为根节点，那么根节点 $v$ 的左子树由 $[i, v - 1]$ 组成，右子树由 $[v + 1, j]$ 组成，最后将左右子树的所有组合笛卡尔积，即 $\textit{left} \times \textit{right}$，加上根节点 $v$，得到以 $v$ 为根节点的所有二叉搜索树。

时间复杂度 $O(n \times G(n))$，空间复杂度 $O(n \times G(n))$。其中 $G(n)$ 是卡特兰数。

## Solution Explanation (English)

### Solution 1: DFS (Depth-First Search)

> **Thinking**
>
> We need every BST on $1..n$. Once the root is $v$, the left subtree uses only $[1,v-1]$ and the right only $[v+1,n]$; the two sides are independent. Split by interval: enumerate the root, generate all left and right shapes, then take the Cartesian product. An empty interval is a null tree. $n \le 8$, Catalan numbers stay small, so search is enough.

We design a function $\textit{dfs}(i, j)$ that returns all feasible binary search trees composed of $[i, j]$, so the answer is $\textit{dfs}(1, n)$.

The execution steps of the function $\textit{dfs}(i, j)$ are as follows:

1. If $i > j$, it means that there are no numbers to form a binary search tree at this time, so return a list consisting of a null node.
2. If $i \leq j$, we enumerate the numbers $v$ in $[i, j]$ as the root node. The left subtree of the root node $v$ is composed of $[i, v - 1]$, and the right subtree is composed of $[v + 1, j]$. Finally, we take the Cartesian product of all combinations of the left and right subtrees, i.e., $\textit{left} \times \textit{right}$, add the root node $v$, and get all binary search trees with $v$ as the root node.

The time complexity is $O(n \times G(n))$, and the space complexity is $O(n \times G(n))$, where $G(n)$ is the Catalan number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点上限 n"]) --> A["调用区间递归 build(1, n)"]
    A --> B{"区间 l 大于 r?"}
    B -->|"是"| C["返回仅含空树 [null] 的列表"]
    B -->|"否"| D["枚举 v 作为根节点值"]
    D --> E["递归生成左子树 [l, v-1] 与右子树 [v+1, r]"]
    E --> F["左右子树列表做笛卡尔积拼成新树"]
    F --> Z(["返回所有构造出的 BST"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[95 Unique Binary Search Trees II.js](./95%20Unique%20Binary%20Search%20Trees%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-binary-search-trees-ii/description/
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
 * @param {number} n
 * @return {TreeNode[]}
 */
var generateTrees = function (n) {
  const build = (lo, hi) => {
    if (lo > hi) return [null];
    const trees = [];
    for (let root = lo; root <= hi; root++) {
      const lefts = build(lo, root - 1), rights = build(root + 1, hi);
      for (const left of lefts) for (const right of rights) trees.push(new TreeNode(root, left, right));
    }
    return trees;
  };
  return build(1, n);
};
```

### Go

> 源码：[95 Unique Binary Search Trees II.go](./95%20Unique%20Binary%20Search%20Trees%20II.go)

```go
// @desc see:https://leetcode.com/problems/unique-binary-search-trees-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func generateTrees(n int) []*TreeNode {
	var dfs func(int, int) []*TreeNode
	dfs = func(i, j int) []*TreeNode {
		if i > j {
			return []*TreeNode{nil}
		}
		ans := []*TreeNode{}
		for v := i; v <= j; v++ {
			left := dfs(i, v-1)
			right := dfs(v+1, j)
			for _, l := range left {
				for _, r := range right {
					ans = append(ans, &TreeNode{v, l, r})
				}
			}
		}
		return ans
	}
	return dfs(1, n)
}
```

### Rust

> 源码：[95 Unique Binary Search Trees II.rs](./95%20Unique%20Binary%20Search%20Trees%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-binary-search-trees-ii/description/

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
    pub fn generate_trees(n: i32) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        Self::dfs(1, n)
    }

    fn dfs(i: i32, j: i32) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        let mut ans = Vec::new();
        if i > j {
            ans.push(None);
            return ans;
        }
        for v in i..=j {
            let left = Self::dfs(i, v - 1);
            let right = Self::dfs(v + 1, j);
            for l in &left {
                for r in &right {
                    ans.push(Some(Rc::new(RefCell::new(TreeNode {
                        val: v,
                        left: l.clone(),
                        right: r.clone(),
                    }))));
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #95](https://leetcode.cn/problems/unique-binary-search-trees-ii/description/) · [LeetCode #95](https://leetcode.com/problems/unique-binary-search-trees-ii/description/)。
