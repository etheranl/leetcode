# [979. 在二叉树中分配硬币 (Distribute Coins in Binary Tree)](https://leetcode.cn/problems/distribute-coins-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-coins-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-coins-in-binary-tree/description/) | 源码：[JavaScript](./979%20Distribute%20Coins%20in%20Binary%20Tree.js) · [Go](./979%20Distribute%20Coins%20in%20Binary%20Tree.go) · [Rust](./979%20Distribute%20Coins%20in%20Binary%20Tree.rs)

## 题目描述

<p>给你一个有 <code>n</code> 个结点的二叉树的根结点 <code>root</code> ，其中树中每个结点 <code>node</code> 都对应有 <code>node.val</code> 枚硬币。整棵树上一共有 <code>n</code> 枚硬币。</p>

<p>在一次移动中，我们可以选择两个相邻的结点，然后将一枚硬币从其中一个结点移动到另一个结点。移动可以是从父结点到子结点，或者从子结点移动到父结点。</p>

<p>返回使每个结点上 <strong>只有</strong> 一枚硬币所需的 <strong>最少</strong> 移动次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/tree1.png" style="width: 250px; height: 236px;" />
<pre>
<strong>输入：</strong>root = [3,0,0]
<strong>输出：</strong>2
<strong>解释：</strong>一枚硬币从根结点移动到左子结点，一枚硬币从根结点移动到右子结点。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/tree2.png" style="width: 250px; height: 236px;" />
<pre>
<strong>输入：</strong>root = [0,3,0]
<strong>输出：</strong>3
<strong>解释：</strong>将两枚硬币从根结点的左子结点移动到根结点（两次移动）。然后，将一枚硬币从根结点移动到右子结点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目为 <code>n</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= Node.val &lt;= n</code></li>
	<li>所有 <code>Node.val</code> 的值之和是 <code>n</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 边上流过一枚金币计一次移动，使每结点恰有一枚。全局规划路径复杂，但子树的盈亏必须经过根边：超载量 $=\text{子树金币}-\text{结点数}$，其绝对值即经过该边的次数。DFS 累加左右超载的绝对值并向上返回。

我们定义一个函数 $\textit{dfs}(\textit{node})$，表示以 $\textit{node}$ 为根节点的子树中，金币的超载量，即金币的数量减去节点数。如果 $\textit{dfs}(\textit{node})$ 为正数，表示该子树中金币的数量多于节点数，需要将多余的金币移出该子树；如果 $\textit{dfs}(\textit{node})$ 为负数，表示该子树中金币的数量少于节点数，需要将不足的金币移入该子树。

在函数 $\textit{dfs}(\textit{node})$ 中，我们首先遍历左右子树，获得左右子树的金币超载量 $\textit{left}$ 和 $\textit{right}$。那么当前移动的次数需要加上 $|\textit{left}| + |\textit{right}|$，即将左右子树中的金币移动到当前节点。然后，我们返回整个子树的金币超载量，即 $\textit{left} + \textit{right} + \textit{node}.\textit{val} - 1$。

最后返回移动的次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(h)$。其中 $n$ 和 $h$ 分别是二叉树的节点数和高度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Moving one coin across an edge counts as one step, until every node has exactly one coin. Routing globally is messy, yet a subtree's surplus must cross the edge to its parent: surplus $=\textit{coins}-\textit{nodes}$, and its absolute value is the traffic on that edge. DFS adds the absolute left and right surpluses and returns the combined surplus.

We define a function $\textit{dfs}(\textit{node})$, which represents the coin overload in the subtree rooted at $\textit{node}$, i.e., the number of coins minus the number of nodes. If $\textit{dfs}(\textit{node})$ is positive, it means the subtree has more coins than nodes, and the excess coins need to be moved out of the subtree; if $\textit{dfs}(\textit{node})$ is negative, it means the subtree has fewer coins than nodes, and the shortfall needs to be moved into the subtree.

In the function $\textit{dfs}(\textit{node})$, we first traverse the left and right subtrees to obtain the coin overload $\textit{left}$ and $\textit{right}$ of the left and right subtrees, respectively. Then, the current number of moves needs to be increased by $|\textit{left}| + |\textit{right}|$, which means moving the coins from the left and right subtrees to the current node. After that, we return the coin overload of the entire subtree, which is $\textit{left} + \textit{right} + \textit{node}.\textit{val} - 1$.

Finally, we return the number of moves.

The time complexity is $O(n)$, and the space complexity is $O(h)$, where $n$ and $h$ respectively represent the number of nodes and the height of the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["定义 dfs(node) 返回该子树金币超载量"]
    A --> B{"node 为空?"}
    B -->|"是"| C(["返回超载量 0"])
    B -->|"否"| D["递归计算左子树超载 l 与右子树超载 r"]
    D --> E["移动步数 ans 累加 abs(l) + abs(r)"]
    E --> F["向上返回 node.val + l + r - 1"]
    F --> Z(["DFS 结束后返回总步数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[979 Distribute Coins in Binary Tree.js](./979%20Distribute%20Coins%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-coins-in-binary-tree/description/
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
function distributeCoins(root) {
    let ans = 0;
    const dfs = (root)=>{
        if (!root) {
            return 0;
        }
        const left = dfs(root.left);
        const right = dfs(root.right);
        ans += Math.abs(left) + Math.abs(right);
        return left + right + root.val - 1;
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[979 Distribute Coins in Binary Tree.go](./979%20Distribute%20Coins%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/distribute-coins-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func distributeCoins(root *TreeNode) (ans int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		left, right := dfs(root.Left), dfs(root.Right)
		ans += abs(left) + abs(right)
		return left + right + root.Val - 1
	}
	dfs(root)
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[979 Distribute Coins in Binary Tree.rs](./979%20Distribute%20Coins%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-coins-in-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>, result: &mut i32) -> i32 {
        node.map_or(0, |node| {
            let node = node.borrow();
            let left_diff = Self::helper(node.left.as_deref(), result);
            let right_diff = Self::helper(node.right.as_deref(), result);
            let diff = left_diff + right_diff + node.val - 1;

            *result += diff.abs();

            diff
        })
    }

    pub fn distribute_coins(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(root.as_deref(), &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #979](https://leetcode.cn/problems/distribute-coins-in-binary-tree/description/) · [LeetCode #979](https://leetcode.com/problems/distribute-coins-in-binary-tree/description/)。
