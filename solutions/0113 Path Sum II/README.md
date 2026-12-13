# [113. 路径总和 II (Path Sum II)](https://leetcode.cn/problems/path-sum-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`回溯`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/path-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-sum-ii/description/) | 源码：[JavaScript](./113%20Path%20Sum%20II.js) · [Go](./113%20Path%20Sum%20II.go) · [Rust](./113%20Path%20Sum%20II.rs)

## 题目描述

<p>给你二叉树的根节点 <code>root</code> 和一个整数目标和 <code>targetSum</code> ，找出所有 <strong>从根节点到叶子节点</strong> 路径总和等于给定目标和的路径。</p>

<p><strong>叶子节点</strong> 是指没有子节点的节点。</p>

<div class="original__bRMd">
<div>
<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pathsumii1.jpg" style="width: 500px; height: 356px;" />
<pre>
<strong>输入：</strong>root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
<strong>输出：</strong>[[5,4,11,2],[5,8,4,5]]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/pathsum2.jpg" style="width: 212px; height: 181px;" />
<pre>
<strong>输入：</strong>root = [1,2,3], targetSum = 5
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1,2], targetSum = 0
<strong>输出：</strong>[]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点总数在范围 <code>[0, 5000]</code> 内</li>
	<li><code>-1000 <= Node.val <= 1000</code></li>
	<li><code>-1000 <= targetSum <= 1000</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 与「路径总和」不同，这里要列出每一条和为 $\textit{targetSum}$ 的根到叶子路径。 $n \le 5000$，最坏每条路径都要复制进答案，时间可达 $O(n^2)$。
>
> 深度优先向下走时把节点压入当前路径并累加和，到达叶子且和相等则拷贝一份；回溯时弹出，以便左右分支共用同一缓冲区。

我们从根节点开始，递归遍历所有从根节点到叶子节点的路径，并记录路径和。当遍历到叶子节点时，如果此时路径和等于 $\textit{targetSum}$，则将此路径加入答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Unlike Path Sum, we must list every root-to-leaf path that sums to $\textit{targetSum}$. $n \le 5000$; copying every path into the answer can cost $O(n^2)$.
>
> DFS pushes the node onto a shared path and adds its value. At a matching leaf we copy the path; on the way back we pop, so both children reuse the same buffer.

We start from the root node, recursively traverse all paths from the root node to the leaf nodes, and record the path sum. When we traverse to a leaf node, if the current path sum equals $\textit{targetSum}$, then we add this path to the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root 与 targetSum"]) --> A["压入 node.val 到 path 且扣减剩余和"]
    A --> B{"到达叶子节点且剩余和为 0?"}
    B -->|"是"| C["拷贝当前 path 加入答案集 res"]
    B -->|"否"| D["递归深搜非空左右子节点"]
    C --> E["回溯弹出 path 末尾节点"]
    D --> E
    E --> Z(["返回全部合法路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[113 Path Sum II.js](./113%20Path%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-sum-ii/description/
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
 * @param {number} targetSum
 * @return {number[][]}
 */
var pathSum = function (root, targetSum) {
  const result = [], path = [];
  const dfs = (node, remain) => {
    if (!node) return;
    path.push(node.val);
    if (!node.left && !node.right && remain === node.val) result.push(path.slice());
    dfs(node.left, remain - node.val);
    dfs(node.right, remain - node.val);
    path.pop();
  };
  dfs(root, targetSum);
  return result;
};
```

### Go

> 源码：[113 Path Sum II.go](./113%20Path%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/path-sum-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func pathSum(root *TreeNode, targetSum int) (ans [][]int) {
	t := []int{}
	var dfs func(*TreeNode, int)
	dfs = func(root *TreeNode, s int) {
		if root == nil {
			return
		}
		s -= root.Val
		t = append(t, root.Val)
		if root.Left == nil && root.Right == nil && s == 0 {
			ans = append(ans, slices.Clone(t))
		}
		dfs(root.Left, s)
		dfs(root.Right, s)
		t = t[:len(t)-1]
	}
	dfs(root, targetSum)
	return
}
```

### Rust

> 源码：[113 Path Sum II.rs](./113%20Path%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/path-sum-ii/description/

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
    fn dfs(
        root: Option<Rc<RefCell<TreeNode>>>,
        paths: &mut Vec<i32>,
        mut target_sum: i32,
        res: &mut Vec<Vec<i32>>,
    ) {
        if let Some(node) = root {
            let mut node = node.borrow_mut();
            target_sum -= node.val;
            paths.push(node.val);
            if node.left.is_none() && node.right.is_none() {
                if target_sum == 0 {
                    res.push(paths.clone());
                }
            } else {
                if node.left.is_some() {
                    Self::dfs(node.left.take(), paths, target_sum, res);
                }
                if node.right.is_some() {
                    Self::dfs(node.right.take(), paths, target_sum, res);
                }
            }
            paths.pop();
        }
    }

    pub fn path_sum(root: Option<Rc<RefCell<TreeNode>>>, target_sum: i32) -> Vec<Vec<i32>> {
        let mut res = vec![];
        let mut paths = vec![];
        Self::dfs(root, &mut paths, target_sum, &mut res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #113](https://leetcode.cn/problems/path-sum-ii/description/) · [LeetCode #113](https://leetcode.com/problems/path-sum-ii/description/)。
