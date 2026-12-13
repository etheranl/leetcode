# [968. 监控二叉树 (Binary Tree Cameras)](https://leetcode.cn/problems/binary-tree-cameras/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-cameras/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-cameras/description/) | 源码：[JavaScript](./968%20Binary%20Tree%20Cameras.js) · [Go](./968%20Binary%20Tree%20Cameras.go) · [Rust](./968%20Binary%20Tree%20Cameras.rs)

## 题目描述

<p>给定一个二叉树，我们在树的节点上安装摄像头。</p>

<p>节点上的每个摄影头都可以监视<strong>其父对象、自身及其直接子对象。</strong></p>

<p>计算监控树的所有节点所需的最小摄像头数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/bst_cameras_01.png" style="height: 163px; width: 138px;"></p>

<pre><strong>输入：</strong>[0,0,null,0,0]
<strong>输出：</strong>1
<strong>解释：</strong>如图所示，一台摄像头足以监控所有节点。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/bst_cameras_02.png" style="height: 312px; width: 139px;"></p>

<pre><strong>输入：</strong>[0,0,null,0,null,0,null,null,0]
<strong>输出：</strong>2
<strong>解释：</strong>需要至少两个摄像头来监视树的所有节点。 上图显示了摄像头放置的有效位置之一。
</pre>

<p><br>
<strong>提示：</strong></p>

<ol>
	<li>给定树的节点数的范围是&nbsp;<code>[1, 1000]</code>。</li>
	<li>每个节点的值都是 0。</li>
</ol>

## 解题思路（中文）

### 方法一：动态规划（树形 DP）

> **思考**
>
> 摄像头覆盖自身、父与子，求最少个数。每个结点的最优依赖于子树状态，需区分“本结点有摄像头 / 被子覆盖 / 未被覆盖”。树形 DP 自底向上返回三种最小值，根不能处于未被覆盖状态。

对于每个节点，我们定义三种状态：

- `a`：当前节点有摄像头
- `b`：当前节点无摄像头，但被子节点监控
- `c`：当前节点无摄像头，也没被子节点监控

接下来，我们设计一个函数 $\textit{dfs}(\textit{root})$，它将返回一个长度为 3 的数组，表示以 $\textit{root}$ 为根的子树中，三种状态下的最小摄像头数量。那么答案就是 $\min(\textit{dfs}(\textit{root})[0], \textit{dfs}(\textit{root})[1])$。

函数 $\textit{dfs}(\textit{root})$ 的计算过程如下：

如果 $\textit{root}$ 为空，则返回 $[\textit{inf}, 0, 0]$，其中 $\textit{inf}$ 表示一个很大的数，它用于表示不可能的情况。

否则，我们递归计算 $\textit{root}$ 的左右子树，分别得到 $[la, lb, lc]$ 和 $[ra, rb, rc]$。

- 如果当前节点有摄像头，那么它的左右节点必须都是被监控的状态，即 $a = \min(la, lb, lc) + \min(ra, rb, rc) + 1$。
- 如果当前节点无摄像头，但被子节点监控，那么子节点可以是其中之一或者两个都有摄像头，即 $b = \min(la + rb, lb + ra, la + ra)$。
- 如果当前节点无摄像头，也没被子节点监控，那么子节点必须被其子节点监控，即 $c = lb + rb$。

最后，我们返回 $[a, b, c]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Tree DP)

> **Thinking**
>
> A camera covers itself, its parent, and its children; we want as few as possible. The optimum at a node depends on the children, so we distinguish “has a camera / covered by a child / uncovered”. Tree DP returns the three minima bottom-up; the root may not stay uncovered.

For each node, we define three states:

- `a`: The current node has a camera
- `b`: The current node does not have a camera, but is monitored by its children
- `c`: The current node does not have a camera and is not monitored by its children

Next, we design a function $\textit{dfs}(\textit{root})$, which will return an array of length 3, representing the minimum number of cameras in the subtree rooted at $\textit{root}$ for the three states. The answer is $\min(\textit{dfs}(\textit{root})[0], \textit{dfs}(\textit{root})[1])$.

The calculation process of the function $\textit{dfs}(\textit{root})$ is as follows:

If $\textit{root}$ is null, return $[\textit{inf}, 0, 0]$, where $\textit{inf}$ represents a very large number, used to indicate an impossible situation.

Otherwise, we recursively calculate the left and right subtrees of $\textit{root}$, obtaining $[la, lb, lc]$ and $[ra, rb, rc]$ respectively.

- If the current node has a camera, then its left and right children must be in a monitored state, i.e., $a = \min(la, lb, lc) + \min(ra, rb, rc) + 1$.
- If the current node does not have a camera but is monitored by its children, then one or both of the children must have a camera, i.e., $b = \min(la + rb, lb + ra, la + ra)$.
- If the current node does not have a camera and is not monitored by its children, then the children must be monitored by their children, i.e., $c = lb + rb$.

Finally, we return $[a, b, c]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["后序 DFS 返回三状态 (a有摄, b被子覆, c未覆)"]
    A --> B{"当前节点为空?"}
    B -->|"是"| C(["返回 (∞, 0, 0)"])
    B -->|"否"| D["递归获取左子树 (la,lb,lc) 与右子树 (ra,rb,rc)"]
    D --> E["a = 1 + min(la,lb,lc) + min(ra,rb,rc)"]
    E --> F["b = min(la+min(ra,rb), ra+min(la,lb))"]
    F --> G["c = lb + rb"]
    G --> Z(["根节点返回 min(a, b)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[968 Binary Tree Cameras.js](./968%20Binary%20Tree%20Cameras.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-cameras/description/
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
 * @return {number}
 */
function minCameraCover(root) {
    const dfs = (root)=>{
        if (!root) {
            return [
                1 << 29,
                0,
                0
            ];
        }
        const [la, lb, lc] = dfs(root.left);
        const [ra, rb, rc] = dfs(root.right);
        const a = 1 + Math.min(la, lb, lc) + Math.min(ra, rb, rc);
        const b = Math.min(la + ra, la + rb, lb + ra);
        const c = lb + rb;
        return [
            a,
            b,
            c
        ];
    };
    const [a, b, _] = dfs(root);
    return Math.min(a, b);
}
```

### Go

> 源码：[968 Binary Tree Cameras.go](./968%20Binary%20Tree%20Cameras.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-cameras/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func minCameraCover(root *TreeNode) int {
	var dfs func(*TreeNode) (int, int, int)
	dfs = func(root *TreeNode) (int, int, int) {
		if root == nil {
			return 1 << 29, 0, 0
		}
		la, lb, lc := dfs(root.Left)
		ra, rb, rc := dfs(root.Right)
		a := 1 + min(la, min(lb, lc)) + min(ra, min(rb, rc))
		b := min(la+ra, min(la+rb, lb+ra))
		c := lb + rb
		return a, b, c
	}
	a, b, _ := dfs(root)
	return min(a, b)
}
```

### Rust

> 源码：[968 Binary Tree Cameras.rs](./968%20Binary%20Tree%20Cameras.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-cameras/description/

use std::cell::RefCell;
use std::rc::Rc;

struct State {
    directly: u32,
    indirectly: u32,
    children_only: u32,
}

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>) -> State {
        node.map_or(
            State {
                directly: u32::MAX / 2,
                indirectly: 0,
                children_only: 0,
            },
            |node| {
                let node = node.borrow();
                let left_state = Self::helper(node.left.as_deref());
                let left_monitored = left_state.directly.min(left_state.indirectly);
                let right_state = Self::helper(node.right.as_deref());
                let right_monitored = right_state.directly.min(right_state.indirectly);

                State {
                    directly: left_monitored.min(left_state.children_only)
                        + right_monitored.min(right_state.children_only)
                        + 1,
                    indirectly: (left_state.directly + right_monitored).min(right_state.directly + left_monitored),
                    children_only: (left_state.indirectly + right_state.indirectly),
                }
            },
        )
    }

    pub fn min_camera_cover(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let state = Self::helper(root.as_deref());

        state.directly.min(state.indirectly) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #968](https://leetcode.cn/problems/binary-tree-cameras/description/) · [LeetCode #968](https://leetcode.com/problems/binary-tree-cameras/description/)。
