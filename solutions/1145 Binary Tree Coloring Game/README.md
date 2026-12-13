# [1145. 二叉树着色游戏 (Binary Tree Coloring Game)](https://leetcode.cn/problems/binary-tree-coloring-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-coloring-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-coloring-game/description/) | 源码：[JavaScript](./1145%20Binary%20Tree%20Coloring%20Game.js) · [Go](./1145%20Binary%20Tree%20Coloring%20Game.go) · [Rust](./1145%20Binary%20Tree%20Coloring%20Game.rs)

## 题目描述

<p>有两位极客玩家参与了一场「二叉树着色」的游戏。游戏中，给出二叉树的根节点&nbsp;<code>root</code>，树上总共有 <code>n</code> 个节点，且 <code>n</code> 为奇数，其中每个节点上的值从&nbsp;<code>1</code> 到&nbsp;<code>n</code>&nbsp;各不相同。</p>

<p>最开始时：</p>

<ul>
	<li>「一号」玩家从 <code>[1, n]</code>&nbsp;中取一个值&nbsp;<code>x</code>（<code>1 &lt;= x &lt;= n</code>）；</li>
	<li>「二号」玩家也从&nbsp;<code>[1, n]</code>&nbsp;中取一个值&nbsp;<code>y</code>（<code>1 &lt;= y &lt;= n</code>）且&nbsp;<code>y != x</code>。</li>
</ul>

<p>「一号」玩家给值为&nbsp;<code>x</code>&nbsp;的节点染上红色，而「二号」玩家给值为&nbsp;<code>y</code>&nbsp;的节点染上蓝色。</p>

<p>之后两位玩家轮流进行操作，「一号」玩家先手。每一回合，玩家选择一个被他染过色的节点，将所选节点一个 <strong>未着色 </strong>的邻节点（即左右子节点、或父节点）进行染色（「一号」玩家染红色，「二号」玩家染蓝色）。</p>

<p>如果（且仅在此种情况下）当前玩家无法找到这样的节点来染色时，其回合就会被跳过。</p>

<p>若两个玩家都没有可以染色的节点时，游戏结束。着色节点最多的那位玩家获得胜利 ✌️。</p>

<p>现在，假设你是「二号」玩家，根据所给出的输入，假如存在一个&nbsp;<code>y</code>&nbsp;值可以确保你赢得这场游戏，则返回&nbsp;<code>true</code> ；若无法获胜，就请返回 <code>false</code> 。</p>
&nbsp;

<p><strong class="example">示例 1 ：</strong></p>
<img alt="" src="./images/1480-binary-tree-coloring-game.png" style="width: 500px; height: 310px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6,7,8,9,10,11], n = 11, x = 3
<strong>输出：</strong>true
<strong>解释：</strong>第二个玩家可以选择值为 2 的节点。</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>root = [1,2,3], n = 3, x = 1
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目为 <code>n</code></li>
	<li><code>1 &lt;= x &lt;= n &lt;= 100</code></li>
	<li><code>n</code> 是奇数</li>
	<li><code>1 &lt;= Node.val &lt;= n</code></li>
	<li>树中所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 先手占据 $x$ 后，树被分成左子树、右子树与父方向三块。后手只需选三块中最大一块的根着色，即可独占该块。若这块结点数超过 $n/2$，后手必胜。找到 $x$ 后统计左右子树大小即可得到三块人数。

我们先通过 $\textit{DFS}$，找到「一号」玩家着色点 $x$ 所在的节点，记为 $\textit{node}$。

接下来，我们统计 $\textit{node}$ 的左子树、右子树的节点个数，分别记为 $l$ 和 $r$，而 $\textit{node}$ 父节点方向上的个数为 $n - l - r - 1$。只要满足 $\max(l, r, n - l - r - 1) > \frac{n}{2}$，则「二号」玩家存在一个必胜策略。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点总数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> After the first player takes $x$, the tree splits into the left subtree, the right subtree, and the parent side. The second player colors the root of the largest of the three and owns that component. More than $n/2$ nodes there is a win. Finding $x$ and counting the two subtrees yields all three sizes.

First, we use DFS to find the node where player 1's colored point $x$ is located, denoted as $\textit{node}$.

Next, we count the number of nodes in the left and right subtrees of $\textit{node}$, denoted as $l$ and $r$ respectively, and the number of nodes in the direction of $\textit{node}$'s parent node is $n - l - r - 1$. As long as $\max(l, r, n - l - r - 1) > \frac{n}{2}$, player 2 has a winning strategy.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the total number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root, 总结点数 n 与 x"]) --> A["DFS 定位节点 x 并统计左右子树大小 l, r"]
    A --> B["计算父节点方向连通块大小 n - 1 - l - r"]
    B --> C["取三块大小最大值 maxBlock"]
    C --> D{"maxBlock 大于 n / 2?"}
    D -->|"是"| E(["二号玩家可获胜, 返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1145 Binary Tree Coloring Game.js](./1145%20Binary%20Tree%20Coloring%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-coloring-game/description/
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
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
var btreeGameWinningMove = function (root, n, x) {
    const dfs = root => {
        if (!root || root.val === x) {
            return root;
        }
        return dfs(root.left) || dfs(root.right);
    };

    const count = root => {
        if (!root) {
            return 0;
        }
        return 1 + count(root.left) + count(root.right);
    };

    const node = dfs(root);
    const l = count(node.left);
    const r = count(node.right);
    return Math.max(l, r, n - l - r - 1) > n / 2;
};
```

### Go

> 源码：[1145 Binary Tree Coloring Game.go](./1145%20Binary%20Tree%20Coloring%20Game.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-coloring-game/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func btreeGameWinningMove(root *TreeNode, n int, x int) bool {
	var dfs func(*TreeNode) *TreeNode
	dfs = func(root *TreeNode) *TreeNode {
		if root == nil || root.Val == x {
			return root
		}
		node := dfs(root.Left)
		if node != nil {
			return node
		}
		return dfs(root.Right)
	}

	var count func(*TreeNode) int
	count = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		return 1 + count(root.Left) + count(root.Right)
	}

	node := dfs(root)
	l, r := count(node.Left), count(node.Right)
	return max(max(l, r), n-l-r-1) > n/2
}
```

### Rust

> 源码：[1145 Binary Tree Coloring Game.rs](./1145%20Binary%20Tree%20Coloring%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-coloring-game/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn count_nodes(node: Option<&RefCell<TreeNode>>) -> u32 {
        node.map_or(0, |node| {
            let node = node.borrow();

            1 + Self::count_nodes(node.left.as_deref()) + Self::count_nodes(node.right.as_deref())
        })
    }

    fn helper(node: Option<&RefCell<TreeNode>>, x: i32) -> Result<(u32, u32), u32> {
        node.map_or(Err(0), |node| {
            let node = node.borrow();

            if node.val == x {
                let left_count = Self::count_nodes(node.left.as_deref());
                let right_count = Self::count_nodes(node.right.as_deref());

                Ok((left_count, right_count))
            } else {
                Self::helper(node.left.as_deref(), x).or_else(|left_count| {
                    Self::helper(node.right.as_deref(), x).map_err(|right_count| 1 + left_count + right_count)
                })
            }
        })
    }

    pub fn btree_game_winning_move(root: Option<Rc<RefCell<TreeNode>>>, n: i32, x: i32) -> bool {
        let n = n.cast_unsigned();
        let (left_count, right_count) = Self::helper(root.as_deref(), x).unwrap();
        let rest = n - (1 + left_count + right_count);
        let max = left_count.max(right_count).max(rest);

        max > (n - max)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1145](https://leetcode.cn/problems/binary-tree-coloring-game/description/) · [LeetCode #1145](https://leetcode.com/problems/binary-tree-coloring-game/description/)。
