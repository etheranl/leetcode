# [2773. 特殊二叉树的高度 (Height of Special Binary Tree) 🔒](https://leetcode.cn/problems/height-of-special-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/height-of-special-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/height-of-special-binary-tree/description/) | 源码：[JavaScript](./2773%20Height%20of%20Special%20Binary%20Tree.js) · [Go](./2773%20Height%20of%20Special%20Binary%20Tree.go) · [Rust](./2773%20Height%20of%20Special%20Binary%20Tree.rs)

## 题目描述

<p>给定一棵具有 <code>n</code> 个节点的 <strong>特殊</strong> 二叉树的根节点 <code>root</code> 。特殊二叉树的节点编号从 <code>1</code> 到 <code>n</code> 。假设这棵树有 <code>k</code> 个叶子，顺序如下：<code>b<sub>1</sub> &lt; b<sub>2</sub> &lt; ... &lt; b<sub>k</sub></code> 。</p>

<p>这棵树的叶子节点有一个 <strong>特殊</strong> 属性 ！对于每个叶子节点 <code>b<sub>i</sub></code> ，满足以下条件：</p>

<ul>
	<li>如果 <code>i &lt; k</code> ，则 <code>b<sub>i</sub></code> 的右子节点为 <code>b<sub>i&nbsp;</sub><sub>+ 1</sub></code> ；否则为 <code>b<sub>1</sub></code> 。</li>
	<li>如果 <code>i &gt; 1</code> ，则 <code>b<sub>i</sub></code> 的左子节点为 <code>b<sub>i&nbsp;</sub><sub>- 1</sub></code> ；否则为 <code>b<sub>k</sub></code> 。</li>
</ul>

<p>返回给定树的高度。</p>

<p><strong>注意</strong>：二叉树的高度是指从根节点到任何其他节点的 <strong>最长路径</strong> 的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1;</strong></p>

<pre>
<b>输入：</b>root = [1,2,3,null,null,4,5]
<b>输出：</b>2
<strong>解释：给</strong>定树如下图所示。每个叶子节点的左子节点是它左边的叶子节点（用蓝色边表示）。每个叶子节点的右子节点是它右边的叶子节点（用红色边表示）。我们可以看出，该图的高度为2。
</pre>

<p><img alt="" src="./images/1.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 200px; height: 200px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>root = [1,2]
<b>输出：</b>1
<b>解释：</b>给定树如下图所示。只有一个叶子节点，所以它没有左子节点或右子节点。我们可以看出，该图的高度为 1。
</pre>

<p><img alt="" src="./images/2.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 95px; height: 122px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>root = [1,2,3,null,null,4,null,5,6]
<b>输出：</b>3
<strong>解释：</strong>给定树如下图所示。每个叶子节点的左子节点是它左边的叶子节点（用蓝色边表示）。每个叶子节点的右子节点是它右边的叶子节点（用红色边表示）。我们可以看出，该图的高度为3。
</pre>

<p><img alt="" src="./images/3.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 200px; height: 280px;" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n 为树中节点的数量</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= node.val &lt;= n</code></li>
	<li>输入保证每个 <code>node.val</code> 的值是唯一的。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 特殊二叉树中叶子的左右孩子会互相指向对方，求高度。按普通二叉树 DFS 会在叶子处陷入环。
>
> 进入左孩子前确认 $\textit{left}.\textit{right}$ 不是自己，进入右孩子前确认 $\textit{right}.\textit{left}$ 不是自己，即可跳过叶子上的交叉边，同时用深度更新高度。

题目的关键在于如何判断一个节点是叶子节点，我们设计一个函数 $\textit{dfs}(\textit{root}, d)$，其中 $\textit{root}$ 表示当前节点，而 $d$ 表示当前节点的深度，我们每次搜索时，更新答案 $\textit{ans} = \max(\textit{ans}, d)$，然后判断当前节点是否为叶子节点，如果当前节点有左子节点，且左子节点的右子节点不是当前节点，那么我们递归调用 $\textit{dfs}(\textit{root}.\textit{left}, d + 1)$，如果当前节点有右子节点，且右子节点的左子节点不是当前节点，那么我们递归调用 $\textit{dfs}(\textit{root}.\textit{right}, d + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> In this special tree a leaf’s two children point at each other; we want the height. An ordinary DFS would cycle at a leaf.
>
> Descend to the left child only when $\textit{left}.\textit{right}$ is not the current node, and to the right child only when $\textit{right}.\textit{left}$ is not. That skips the crossing edges on leaves while the depth updates the height.

The key to the problem is how to determine whether a node is a leaf node. We design a function $\textit{dfs}(\textit{root}, d)$, where $\textit{root}$ represents the current node, and $d$ represents the depth of the current node. Each time we search, we update the answer $\textit{ans} = \max(\textit{ans}, d)$, and then determine whether the current node is a leaf node. If the current node has a left child, and the right child of the left child is not the current node, then we recursively call $\textit{dfs}(\textit{root}.\textit{left}, d + 1)$. If the current node has a right child, and the left child of the right child is not the current node, then we recursively call $\textit{dfs}(\textit{root}.\textit{right}, d + 1)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入特殊二叉树根节点 root"]) --> A["初始化 ans = 0，调用 dfs(root, 0)"]
    A --> B["用当前深度 d 更新最大高度 ans = max(ans, d)"]
    B --> C{"左子存在且 left.right ≠ 当前节点?"}
    C -->|"是"| D["递归 dfs(root.left, d + 1)"]
    C -->|"否"| E{"右子存在且 right.left ≠ 当前节点?"}
    D --> E
    E -->|"是"| F["递归 dfs(root.right, d + 1)"]
    E -->|"否"| Z(["返回最大高度 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2773 Height of Special Binary Tree.js](./2773%20Height%20of%20Special%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/height-of-special-binary-tree/description/
 */

function heightOfTree(root) {
    let ans = 0;
    const dfs = (root, d)=>{
        ans = Math.max(ans, d++);
        if (root.left && root.left.right !== root) {
            dfs(root.left, d);
        }
        if (root.right && root.right.left !== root) {
            dfs(root.right, d);
        }
    };
    dfs(root, 0);
    return ans;
}
```

### Go

> 源码：[2773 Height of Special Binary Tree.go](./2773%20Height%20of%20Special%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/height-of-special-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func heightOfTree(root *TreeNode) (ans int) {
	var dfs func(*TreeNode, int)
	dfs = func(root *TreeNode, d int) {
		if ans < d {
			ans = d
		}
		d++
		if root.Left != nil && root.Left.Right != root {
			dfs(root.Left, d)
		}
		if root.Right != nil && root.Right.Left != root {
			dfs(root.Right, d)
		}
	}
	dfs(root, 0)
	return
}
```

### Rust

> 源码：[2773 Height of Special Binary Tree.rs](./2773%20Height%20of%20Special%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/height-of-special-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn height_of_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Rc<RefCell<TreeNode>>, d: i32, ans: &mut i32) {
            if *ans < d {
                *ans = d;
            }
            let borrowed = node.borrow();
            if let Some(ref left) = borrowed.left {
                let is_leaf_link = left
                    .borrow()
                    .right
                    .as_ref()
                    .is_some_and(|r| Rc::ptr_eq(r, node));
                if !is_leaf_link {
                    dfs(left, d + 1, ans);
                }
            }
            if let Some(ref right) = borrowed.right {
                let is_leaf_link = right
                    .borrow()
                    .left
                    .as_ref()
                    .is_some_and(|l| Rc::ptr_eq(l, node));
                if !is_leaf_link {
                    dfs(right, d + 1, ans);
                }
            }
        }

        let mut ans = 0;
        if let Some(ref r) = root {
            dfs(r, 0, &mut ans);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2773](https://leetcode.cn/problems/height-of-special-binary-tree/description/) · [LeetCode #2773](https://leetcode.com/problems/height-of-special-binary-tree/description/)。
