# [545. 二叉树的边界 (Boundary of Binary Tree) 🔒](https://leetcode.cn/problems/boundary-of-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/boundary-of-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/boundary-of-binary-tree/description/) | 源码：[JavaScript](./545%20Boundary%20of%20Binary%20Tree.js) · [Go](./545%20Boundary%20of%20Binary%20Tree.go) · [Rust](./545%20Boundary%20of%20Binary%20Tree.rs)

## 题目描述

<p>二叉树的 <strong>边界</strong> 是由 <strong>根节点 </strong>、<strong>左边界</strong> 、按从左到右顺序的<strong> 叶节点</strong> 和 <strong>逆序的右边界</strong> ，按顺序依次连接组成。</p>

<p><strong>左边界 </strong>是满足下述定义的节点集合：</p>

<ul>
	<li>根节点的左子节点在左边界中。如果根节点不含左子节点，那么左边界就为 <strong>空</strong> 。</li>
	<li>如果一个节点在左边界中，并且该节点有左子节点，那么它的左子节点也在左边界中。</li>
	<li>如果一个节点在左边界中，并且该节点 <strong>不含</strong> 左子节点，那么它的右子节点就在左边界中。</li>
	<li>最左侧的叶节点 <strong>不在</strong> 左边界中。</li>
</ul>

<p><strong>右边界</strong> 定义方式与 <strong>左边界</strong> 相同，只是将左替换成右。即，右边界是根节点右子树的右侧部分；叶节点 <strong>不是</strong> 右边界的组成部分；如果根节点不含右子节点，那么右边界为 <strong>空</strong> 。</p>

<p><strong>叶节点</strong> 是没有任何子节点的节点。对于此问题，根节点 <strong>不是</strong> 叶节点。</p>

<p>给你一棵二叉树的根节点 <code>root</code> ，按顺序返回组成二叉树 <strong>边界</strong> 的这些值。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/boundary1.jpg" style="width: 299px; height: 290px;" />
<pre>
<strong>输入：</strong>root = [1,null,2,3,4]
<strong>输出：</strong>[1,3,4,2]
<b>解释：</b>
- 左边界为空，因为二叉树不含左子节点。
- 右边界是 [2] 。从根节点的右子节点开始的路径为 2 -> 4 ，但 4 是叶节点，所以右边界只有 2 。
- 叶节点从左到右是 [3,4] 。
按题目要求依序连接得到结果 [1] + [] + [3,4] + [2] = [1,3,4,2] 。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/boundary2.jpg" style="width: 599px; height: 411px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6,null,null,null,7,8,9,10]
<strong>输出：</strong>[1,2,4,7,8,9,10,6,3]
<b>解释：</b>
- 左边界为 [2] 。从根节点的左子节点开始的路径为 2 -> 4 ，但 4 是叶节点，所以左边界只有 2 。
- 右边界是 [3,6] ，逆序为 [6,3] 。从根节点的右子节点开始的路径为 3 -> 6 -> 10 ，但 10 是叶节点。
- 叶节点从左到右是 [4,7,8,9,10]
按题目要求依序连接得到结果 [1] + [2] + [4,7,8,9,10] + [6,3] = [1,2,4,7,8,9,10,6,3] 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>-1000 <= Node.val <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 边界由逆时针的左边界、底端叶子、右边界组成，根只计一次，叶子不与左右边界重复。一次遍历难以同时满足三种方向与去重。
>
> 分三次 DFS：左链优先走左（无左走右）且不含叶子；叶子单独收集；右链优先走右且事后反转。根若不是叶子则先放入答案，再拼接三段。三种角色用参数 $i$ 区分。

首先，如果树只有一个节点，那么直接返回这个节点的值的列表。

否则，我们可以通过深度优先搜索，找到二叉树的左边界、叶节点和右边界。

具体地，我们可以通过一个递归函数 $\textit{dfs}$ 来找到这三个部分。在 $\textit{dfs}$ 函数中，我们需要传入一个列表 $\textit{nums}$，一个节点 $\textit{root}$ 和一个整数 $i$，其中 $\textit{nums}$ 用来存储当前部分的节点值，而 $\textit{root}$ 和 $i$ 分别表示当前节点和当前部分的类型（左边界, 叶节点或右边界）。

函数的具体实现如下：

- 如果 $\textit{root}$ 为空，那么直接返回。
- 如果 $i = 0$，那么我们需要找到左边界。如果 $\textit{root}$ 不是叶节点，那么我们将 $\textit{root}$ 的值加入到 $\textit{nums}$ 中。如果 $\textit{root}$ 有左子节点，那么我们递归地调用 $\textit{dfs}$ 函数，传入 $\textit{nums}$, $\textit{root}$ 的左子节点和 $i$。否则，我们递归地调用 $\textit{dfs}$ 函数，传入 $\textit{nums}$, $\textit{root}$ 的右子节点和 $i$。
- 如果 $i = 1$，那么我们需要找到叶节点。如果 $\textit{root}$ 是叶节点，那么我们将 $\textit{root}$ 的值加入到 $\textit{nums}$ 中。否则，我们递归地调用 $\textit{dfs}$ 函数，传入 $\textit{nums}$, $\textit{root}$ 的左子节点和 $i$，以及 $\textit{nums}$, $\textit{root}$ 的右子节点和 $i$。
- 如果 $i = 2$，那么我们需要找到右边界。如果 $\textit{root}$ 不是叶节点，那么我们将 $\textit{root}$ 的值加入到 $\textit{nums}$ 中，如果 $\textit{root}$ 有右子节点，那么我们递归地调用 $\textit{dfs}$ 函数，传入 $\textit{nums}$, $\textit{root}$ 的右子节点和 $i$。否则，我们递归地调用 $\textit{dfs}$ 函数，传入 $\textit{nums}$, $\textit{root}$ 的左子节点和 $i$。

我们分别调用 $\textit{dfs}$ 函数，找到左边界、叶节点和右边界，然后将这三个部分连接起来，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The boundary is the left side, the leaves, and the right side in counterclockwise order. The root is listed once and leaves must not repeat. One mixed walk struggles with direction and deduplication.
>
> Three DFS passes: left edge prefers left (else right) and skips leaves; a second pass collects leaves; the right edge prefers right and is reversed. The root is emitted first if it is not a leaf. A flag $i$ selects the role.

First, if the tree has only one node, we directly return a list with the value of that node.

Otherwise, we can use depth-first search (DFS) to find the left boundary, leaf nodes, and right boundary of the binary tree.

Specifically, we can use a recursive function $\textit{dfs}$ to find these three parts. In the $\textit{dfs}$ function, we need to pass in a list $\textit{nums}$, a node $\textit{root}$, and an integer $i$, where $\textit{nums}$ is used to store the current part's node values, and $\textit{root}$ and $i$ represent the current node and the type of the current part (left boundary, leaf nodes, or right boundary), respectively.

The function implementation is as follows:

- If $\textit{root}$ is null, then directly return.
- If $i = 0$, we need to find the left boundary. If $\textit{root}$ is not a leaf node, we add the value of $\textit{root}$ to $\textit{nums}$. If $\textit{root}$ has a left child, we recursively call the $\textit{dfs}$ function, passing in $\textit{nums}$, the left child of $\textit{root}$, and $i$. Otherwise, we recursively call the $\textit{dfs}$ function, passing in $\textit{nums}$, the right child of $\textit{root}$, and $i$.
- If $i = 1$, we need to find the leaf nodes. If $\textit{root}$ is a leaf node, we add the value of $\textit{root}$ to $\textit{nums}$. Otherwise, we recursively call the $\textit{dfs}$ function, passing in $\textit{nums}$, the left child of $\textit{root}$ and $i$, as well as $\textit{nums}$, the right child of $\textit{root}$ and $i$.
- If $i = 2$, we need to find the right boundary. If $\textit{root}$ is not a leaf node, we add the value of $\textit{root}$ to $\textit{nums}$. If $\textit{root}$ has a right child, we recursively call the $\textit{dfs}$ function, passing in $\textit{nums}$, the right child of $\textit{root}$, and $i$. Otherwise, we recursively call the $\textit{dfs}$ function, passing in $\textit{nums}$, the left child of $\textit{root}$, and $i$.

We call the $\textit{dfs}$ function separately to find the left boundary, leaf nodes, and right boundary, and then concatenate these three parts to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A{"root 非叶节点?"}
    A -->|"是"| B["将 root.val 加入边界结果集"]
    A -->|"否"| C["收集左边界: 优先走左无左走右且不含叶子"]
    B --> C
    C --> D["中序遍历收集全树所有叶子节点"]
    D --> E["递归右边界: 优先走右无右走左, 回溯时倒序加入结果"]
    E --> Z(["返回逆时针边界列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[545 Boundary of Binary Tree.js](./545%20Boundary%20of%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/boundary-of-binary-tree/description/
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
 * @return {number[]}
 */
var boundaryOfBinaryTree = function (root) {
    const ans = [root.val];
    if (root.left === root.right) {
        return ans;
    }

    const left = [];
    const leaves = [];
    const right = [];

    const dfs = function (nums, root, i) {
        if (!root) {
            return;
        }
        if (i === 0) {
            if (root.left !== root.right) {
                nums.push(root.val);
                if (root.left) {
                    dfs(nums, root.left, i);
                } else {
                    dfs(nums, root.right, i);
                }
            }
        } else if (i === 1) {
            if (root.left === root.right) {
                nums.push(root.val);
            } else {
                dfs(nums, root.left, i);
                dfs(nums, root.right, i);
            }
        } else {
            if (root.left !== root.right) {
                nums.push(root.val);
                if (root.right) {
                    dfs(nums, root.right, i);
                } else {
                    dfs(nums, root.left, i);
                }
            }
        }
    };

    dfs(left, root.left, 0);
    dfs(leaves, root, 1);
    dfs(right, root.right, 2);
    return ans.concat(left).concat(leaves).concat(right.reverse());
};
```

### Go

> 源码：[545 Boundary of Binary Tree.go](./545%20Boundary%20of%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/boundary-of-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func boundaryOfBinaryTree(root *TreeNode) []int {
	ans := []int{root.Val}
	if root.Left == root.Right {
		return ans
	}

	left, leaves, right := []int{}, []int{}, []int{}

	var dfs func(nums *[]int, root *TreeNode, i int)
	dfs = func(nums *[]int, root *TreeNode, i int) {
		if root == nil {
			return
		}
		if i == 0 {
			if root.Left != root.Right {
				*nums = append(*nums, root.Val)
				if root.Left != nil {
					dfs(nums, root.Left, i)
				} else {
					dfs(nums, root.Right, i)
				}
			}
		} else if i == 1 {
			if root.Left == root.Right {
				*nums = append(*nums, root.Val)
			} else {
				dfs(nums, root.Left, i)
				dfs(nums, root.Right, i)
			}
		} else {
			if root.Left != root.Right {
				*nums = append(*nums, root.Val)
				if root.Right != nil {
					dfs(nums, root.Right, i)
				} else {
					dfs(nums, root.Left, i)
				}
			}
		}
	}

	dfs(&left, root.Left, 0)
	dfs(&leaves, root, 1)
	dfs(&right, root.Right, 2)

	ans = append(ans, left...)
	ans = append(ans, leaves...)
	for i := len(right) - 1; i >= 0; i-- {
		ans = append(ans, right[i])
	}

	return ans
}
```

### Rust

> 源码：[545 Boundary of Binary Tree.rs](./545%20Boundary%20of%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/boundary-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn boundary_of_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, kind: u8, out: &mut Vec<i32>) {
            let Some(rc) = node else {
                return;
            };
            let n = rc.borrow();
            let is_leaf = n.left.is_none() && n.right.is_none();
            match kind {
                0 => {
                    if !is_leaf {
                        out.push(n.val);
                        if n.left.is_some() {
                            dfs(&n.left, 0, out);
                        } else {
                            dfs(&n.right, 0, out);
                        }
                    }
                }
                1 => {
                    if is_leaf {
                        out.push(n.val);
                    } else {
                        dfs(&n.left, 1, out);
                        dfs(&n.right, 1, out);
                    }
                }
                _ => {
                    if !is_leaf {
                        out.push(n.val);
                        if n.right.is_some() {
                            dfs(&n.right, 2, out);
                        } else {
                            dfs(&n.left, 2, out);
                        }
                    }
                }
            }
        }

        let Some(root_rc) = root else {
            return Vec::new();
        };
        let r = root_rc.borrow();
        let mut ans = vec![r.val];
        if r.left.is_none() && r.right.is_none() {
            return ans;
        }
        let mut left = Vec::new();
        let mut leaves = Vec::new();
        let mut right = Vec::new();
        dfs(&r.left, 0, &mut left);
        dfs(&Some(root_rc.clone()), 1, &mut leaves);
        dfs(&r.right, 2, &mut right);
        ans.extend(left);
        ans.extend(leaves);
        ans.extend(right.into_iter().rev());
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #545](https://leetcode.cn/problems/boundary-of-binary-tree/description/) · [LeetCode #545](https://leetcode.com/problems/boundary-of-binary-tree/description/)。
