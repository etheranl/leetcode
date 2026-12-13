# [863. 二叉树中所有距离为 K 的结点 (All Nodes Distance K in Binary Tree)](https://leetcode.cn/problems/all-nodes-distance-k-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/all-nodes-distance-k-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/) | 源码：[JavaScript](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.js) · [Go](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.go) · [Rust](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.rs)

## 题目描述

<p>给定一个二叉树（具有根结点&nbsp;<code>root</code>），&nbsp;一个目标结点&nbsp;<code>target</code>&nbsp;，和一个整数值 <code>k</code>&nbsp;，返回到目标结点 <code>target</code> 距离为 <code>k</code> 的所有结点的值的数组。</p>

<p>答案可以以 <strong>任何顺序</strong> 返回。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><img src="./images/sketch0.png" style="height: 429px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2
<strong>输出：</strong>[7,4,1]
<strong>解释：</strong>所求结点为与目标结点（值为 5）距离为 2 的结点，值分别为 7，4，以及 1
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [1], target = 1, k = 3
<strong>输出:</strong> []
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点数在&nbsp;<code>[1, 500]</code>&nbsp;范围内</li>
	<li><code>0 &lt;= Node.val &lt;= 500</code></li>
	<li><code>Node.val</code>&nbsp;中所有值 <strong>不同</strong></li>
	<li>目标结点&nbsp;<code>target</code>&nbsp;是树上的结点。</li>
	<li><code>0 &lt;= k &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：DFS + 哈希表

> **思考**
>
> 在二叉树中找与 $\textit{target}$ 距离为 $k$ 的结点。只有向下的孩子指针时，无法走向父结点。结点至多 $500$ 个，可先建父指针再从 $\textit{target}$ 向外走 $k$ 步。
>
> 第一次 DFS 记下每个结点的父亲，第二次从 $\textit{target}$ 向左、右、父三向扩展，避开来路，深度为 $0$ 时收集结点。

我们先用 DFS 遍历整棵树，将每个节点的父节点保存到哈希表 $g$ 中。

接下来，我们再次用 DFS，从 $\textit{target}$ 出发，向上向下搜索距离为 $k$ 的节点，添加到结果数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: DFS + Hash Table

> **Thinking**
>
> We want nodes at distance $k$ from $\textit{target}$. Child pointers alone cannot walk to a parent. With at most $500$ nodes, record parents first, then walk $k$ steps from $\textit{target}$.
>
> The first DFS stores each parent; the second explores left, right, and parent, skipping the previous node, and collects values when the remaining distance is $0$.

We first use DFS to traverse the entire tree and save each node's parent node in the hash table $g$.

Next, we use DFS again, starting from $\textit{target}$, to search for nodes at a distance of $k$ both upwards and downwards, and add them to the result array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root, target 与距离 k"]) --> A["首次 DFS 遍历全树，记录各节点父指针至哈希表 g"]
    A --> B["从 target 出发二次 DFS(node, prev, rem)"]
    B --> C{"当前剩余步数 rem == 0?"}
    C -->|"是"| D["将 node.val 收集进答案数组 ans"]
    C -->|"否"| E["向 left, right, g[node] 中非 prev 节点递归 rem - 1"]
    E --> C
    D --> Z(["搜索完成，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[863 All Nodes Distance K in Binary Tree.js](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} target
 * @param {number} k
 * @return {number[]}
 */
function distanceK(root, target, k) {
    const g = new Map();
    const ans = [];
    const dfs = (node, fa)=>{
        if (!node) {
            return;
        }
        g.set(node, fa);
        dfs(node.left, node);
        dfs(node.right, node);
    };
    const dfs2 = (node, fa, k)=>{
        if (!node) {
            return;
        }
        if (k === 0) {
            ans.push(node.val);
            return;
        }
        for (const nxt of [
            node.left,
            node.right,
            g.get(node) || null
        ]){
            if (nxt !== fa) {
                dfs2(nxt, node, k - 1);
            }
        }
    };
    dfs(root, null);
    dfs2(target, null, k);
    return ans;
}
```

### Go

> 源码：[863 All Nodes Distance K in Binary Tree.go](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/

func distanceK(root *TreeNode, target *TreeNode, k int) []int {
	g := make(map[*TreeNode]*TreeNode)
	ans := []int{}

	var dfs func(node, fa *TreeNode)
	dfs = func(node, fa *TreeNode) {
		if node == nil {
			return
		}
		g[node] = fa
		dfs(node.Left, node)
		dfs(node.Right, node)
	}

	var dfs2 func(node, fa *TreeNode, k int)
	dfs2 = func(node, fa *TreeNode, k int) {
		if node == nil {
			return
		}
		if k == 0 {
			ans = append(ans, node.Val)
			return
		}
		for _, nxt := range []*TreeNode{node.Left, node.Right, g[node]} {
			if nxt != fa {
				dfs2(nxt, node, k-1)
			}
		}
	}

	dfs(root, nil)
	dfs2(target, nil, k)

	return ans
}
```

### Rust

> 源码：[863 All Nodes Distance K in Binary Tree.rs](./863%20All%20Nodes%20Distance%20K%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/

use std::cell::RefCell;
use std::collections::{HashMap, VecDeque};
use std::rc::Rc;

enum Direction {
    Void,
    Left,
    Right,
    Parent,
}

impl Solution {
    fn get_parents(
        node: &Rc<RefCell<TreeNode>>,
        parents: &mut HashMap<*const RefCell<TreeNode>, (Rc<RefCell<TreeNode>>, Direction)>,
    ) {
        let node_ref = node.borrow();

        if let Some(left) = &node_ref.left {
            parents.insert(Rc::as_ptr(left), (Rc::clone(node), Direction::Left));

            Self::get_parents(left, parents);
        }

        if let Some(right) = &node_ref.right {
            parents.insert(Rc::as_ptr(right), (Rc::clone(node), Direction::Right));

            Self::get_parents(right, parents);
        }
    }

    pub fn distance_k(root: Option<Rc<RefCell<TreeNode>>>, target: Option<Rc<RefCell<TreeNode>>>, k: i32) -> Vec<i32> {
        let root = root.unwrap();
        let target = target.unwrap();
        let mut parents = HashMap::new();

        Self::get_parents(&root, &mut parents);

        let mut queue = VecDeque::from([(target, Direction::Void)]);

        for _ in 0..k {
            for _ in 0..queue.len() {
                let (node, direction) = queue.pop_front().unwrap();
                let node_ref = node.borrow();

                match direction {
                    Direction::Void => {
                        if let Some(parent) = parents.remove(&Rc::as_ptr(&node)) {
                            queue.push_back(parent);
                        }

                        if let Some(left) = node_ref.left.clone() {
                            queue.push_back((left, Direction::Parent));
                        }

                        if let Some(right) = node_ref.right.clone() {
                            queue.push_back((right, Direction::Parent));
                        }
                    }
                    Direction::Left => {
                        if let Some(parent) = parents.remove(&Rc::as_ptr(&node)) {
                            queue.push_back(parent);
                        }

                        if let Some(right) = node_ref.right.clone() {
                            queue.push_back((right, Direction::Parent));
                        }
                    }
                    Direction::Right => {
                        if let Some(parent) = parents.remove(&Rc::as_ptr(&node)) {
                            queue.push_back(parent);
                        }

                        if let Some(left) = node_ref.left.clone() {
                            queue.push_back((left, Direction::Parent));
                        }
                    }
                    Direction::Parent => {
                        if let Some(left) = node_ref.left.clone() {
                            queue.push_back((left, Direction::Parent));
                        }

                        if let Some(right) = node_ref.right.clone() {
                            queue.push_back((right, Direction::Parent));
                        }
                    }
                }
            }
        }

        queue.into_iter().map(|(node, _)| node.borrow().val).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #863](https://leetcode.cn/problems/all-nodes-distance-k-in-binary-tree/description/) · [LeetCode #863](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/)。
