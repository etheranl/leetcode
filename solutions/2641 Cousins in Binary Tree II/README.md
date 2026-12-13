# [2641. 二叉树的堂兄弟节点 II (Cousins in Binary Tree II)](https://leetcode.cn/problems/cousins-in-binary-tree-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/cousins-in-binary-tree-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cousins-in-binary-tree-ii/description/) | 源码：[JavaScript](./2641%20Cousins%20in%20Binary%20Tree%20II.js) · [Go](./2641%20Cousins%20in%20Binary%20Tree%20II.go) · [Rust](./2641%20Cousins%20in%20Binary%20Tree%20II.rs)

## 题目描述

<p>给你一棵二叉树的根&nbsp;<code>root</code>&nbsp;，请你将每个节点的值替换成该节点的所有 <strong>堂兄弟节点值的和&nbsp;</strong>。</p>

<p>如果两个节点在树中有相同的深度且它们的父节点不同，那么它们互为 <strong>堂兄弟</strong>&nbsp;。</p>

<p>请你返回修改值之后，树的根<em>&nbsp;</em><code>root</code><em>&nbsp;</em>。</p>

<p><strong>注意</strong>，一个节点的深度指的是从树根节点到这个节点经过的边数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example11.png" style="width: 571px; height: 151px;" /></p>

<pre>
<b>输入：</b>root = [5,4,9,1,10,null,7]
<b>输出：</b>[0,0,0,7,7,null,11]
<b>解释：</b>上图展示了初始的二叉树和修改每个节点的值之后的二叉树。
- 值为 5 的节点没有堂兄弟，所以值修改为 0 。
- 值为 4 的节点没有堂兄弟，所以值修改为 0 。
- 值为 9 的节点没有堂兄弟，所以值修改为 0 。
- 值为 1 的节点有一个堂兄弟，值为 7 ，所以值修改为 7 。
- 值为 10 的节点有一个堂兄弟，值为 7 ，所以值修改为 7 。
- 值为 7 的节点有两个堂兄弟，值分别为 1 和 10 ，所以值修改为 11 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/diagram33.png" style="width: 481px; height: 91px;" /></p>

<pre>
<b>输入：</b>root = [3,1,2]
<b>输出：</b>[0,0,0]
<b>解释：</b>上图展示了初始的二叉树和修改每个节点的值之后的二叉树。
- 值为 3 的节点没有堂兄弟，所以值修改为 0 。
- 值为 1 的节点没有堂兄弟，所以值修改为 0 。
- 值为 2 的节点没有堂兄弟，所以值修改为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目的范围是&nbsp;<code>[1, 10<sup>5</sup>]</code> 。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 每个节点要改成「同层节点值和减去自己与兄弟的和」。若对每个节点再扫一层， $n \le 10^5$ 会重复求和。同层总和只依赖深度，可先一次性求出。
>
> 第一次 DFS 累加各层和 $s[\textit{depth}]$；第二次在父节点处用子层总和减去两兄弟的值写回。根没有堂兄弟，置 $0$。

我们创建一个列表 $s$ 用于记录二叉树每一层的节点值之和，其中 $s[\textit{depth}]$ 表示第 $\textit{depth}$ 层的节点值之和（规定根节点所在的层为第 $0$ 层）。

接下来，我们先跑一遍 DFS，计算出数组 $s$ 的值。然后再跑一遍 DFS，更新每个节点的子节点的值，子节点的值等于子节点所在层的节点值之和减去子节点及其兄弟节点的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Two DFS Traversals

> **Thinking**
>
> Each node becomes the sum of its level minus itself and its sibling. Rescanning a level per node is too slow for $n \le 10^5$. The level sum depends only on depth, so it can be computed once.
>
> The first DFS fills $s[\textit{depth}]$; the second writes, at the parent, the child-level total minus the two siblings. The root has no cousins and becomes $0$.

We create a list $s$ to record the sum of the node values at each level of the binary tree, where $s[\textit{depth}]$ represents the sum of the node values at the $\textit{depth}$-th level (the root node is at level $0$).

Next, we perform a DFS traversal to calculate the values in the array $s$. Then, we perform another DFS traversal to update the values of each node's children. The value of a child node is equal to the sum of the node values at its level minus the value of the child node and its sibling nodes.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["第一次遍历统计各深度节点值总和 s[depth]"]
    A --> B["将根节点置 0 并开启第二次遍历"]
    B --> C["在父节点处计算左右子节点值之和 childSum"]
    C --> D["用 s[depth+1] - childSum 覆写各子节点值"]
    D --> E{"还有未遍历的内部节点?"}
    E -->|"是"| C
    E -->|"否"| Z(["返回修改后的树 root"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2641 Cousins in Binary Tree II.js](./2641%20Cousins%20in%20Binary%20Tree%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cousins-in-binary-tree-ii/description/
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
function replaceValueInTree(root) {
    let q = [root];
    let [sum, nextSum] = [0, root.val];

    while (q.length) {
        const qNext = [];
        [sum, nextSum] = [nextSum, 0];

        for (const node of q) {
            const x = (node.left?.val ?? 0) + (node.right?.val ?? 0);
            node.val = sum - node.val;
            nextSum += x;

            if (node.left) {
                node.left.val = x;
                qNext.push(node.left);
            }

            if (node.right) {
                node.right.val = x;
                qNext.push(node.right);
            }
        }

        q = qNext;
    }

    return root;
}
```

### Go

> 源码：[2641 Cousins in Binary Tree II.go](./2641%20Cousins%20in%20Binary%20Tree%20II.go)

```go
// @desc see:https://leetcode.com/problems/cousins-in-binary-tree-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func replaceValueInTree(root *TreeNode) *TreeNode {
	s := []int{}
	var dfs1 func(*TreeNode, int)
	dfs1 = func(root *TreeNode, depth int) {
		if root == nil {
			return
		}
		if len(s) <= depth {
			s = append(s, 0)
		}
		s[depth] += root.Val
		dfs1(root.Left, depth+1)
		dfs1(root.Right, depth+1)
	}
	var dfs2 func(*TreeNode, int)
	dfs2 = func(root *TreeNode, depth int) {
		l, r := 0, 0
		if root.Left != nil {
			l = root.Left.Val
		}
		if root.Right != nil {
			r = root.Right.Val
		}
		sub := l + r
		depth++
		if root.Left != nil {
			root.Left.Val = s[depth] - sub
			dfs2(root.Left, depth)
		}
		if root.Right != nil {
			root.Right.Val = s[depth] - sub
			dfs2(root.Right, depth)
		}
	}
	dfs1(root, 0)
	root.Val = 0
	dfs2(root, 0)
	return root
}
```

### Rust

> 源码：[2641 Cousins in Binary Tree II.rs](./2641%20Cousins%20in%20Binary%20Tree%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/cousins-in-binary-tree-ii/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn replace_value_in_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let root_unwrapped = Rc::clone(root.as_ref().unwrap());

        root_unwrapped.borrow_mut().val = 0;

        let mut queue = VecDeque::from([root_unwrapped]);
        let mut sums = Vec::new();

        loop {
            let mut total_sum = 0;

            sums.extend(queue.iter().map(|node| {
                let node = &*node.borrow();

                let child_sum = [&node.left, &node.right]
                    .iter()
                    .filter_map(|child| child.as_deref().map(|child| child.borrow().val))
                    .sum::<i32>();

                total_sum += child_sum;

                child_sum
            }));

            for &child_sum in &sums {
                let target_value = total_sum - child_sum;
                let node = queue.pop_front().unwrap();
                let node = &*node.borrow();

                for child in [&node.left, &node.right].into_iter().flatten() {
                    child.borrow_mut().val = target_value;
                    queue.push_back(Rc::clone(child));
                }
            }

            if queue.is_empty() {
                break;
            }

            sums.clear();
        }

        root
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2641](https://leetcode.cn/problems/cousins-in-binary-tree-ii/description/) · [LeetCode #2641](https://leetcode.com/problems/cousins-in-binary-tree-ii/description/)。
