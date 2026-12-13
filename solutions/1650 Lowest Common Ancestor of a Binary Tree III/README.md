# [1650. 二叉树的最近公共祖先 III (Lowest Common Ancestor of a Binary Tree III) 🔒](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`哈希表`、`双指针`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/) | 源码：[JavaScript](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.js) · [Go](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.go) · [Rust](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.rs)

## 题目描述

<p>给定一棵二叉树中的两个节点 <code>p</code> 和 <code>q</code>，返回它们的最近公共祖先节点（LCA）。</p>

<p>每个节点都包含其父节点的引用（指针）。<code>Node</code>&nbsp;的定义如下：</p>

<pre>
class Node {
    public int val;
    public Node left;
    public Node right;
    public Node parent;
}
</pre>

<p>根据<a href="https://en.wikipedia.org/wiki/Lowest_common_ancestor">维基百科中对最近公共祖先节点的定义</a>：“两个节点 p 和 q 在二叉树 T 中的最近公共祖先节点是后代节点中既包括 p&nbsp;又包括&nbsp;q&nbsp;的最深节点（我们允许<strong>一个节点为自身的一个后代节点</strong>）”。一个节点 x&nbsp;的后代节点是节点&nbsp;x 到某一叶节点间的路径中的节点 y。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/binarytree.png" style="width: 200px; height: 190px;" />
<pre>
<strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
<strong>输出:</strong> 3
<strong>解释:</strong> 节点 5 和 1 的最近公共祖先是 3。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/binarytree.png" style="width: 200px; height: 190px;" />
<pre>
<strong>输入:</strong> root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
<strong>输出:</strong> 5
<strong>解释:</strong> 节点 5 和 4 的最近公共祖先是 5，根据定义，一个节点可以是自身的最近公共祖先。
</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入:</strong> root = [1,2], p = 1, q = 2
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是&nbsp;<code>[2, 10<sup>5</sup>]</code>。</li>
	<li><code>-10<sup>9</sup> &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li>所有的&nbsp;<code>Node.val</code>&nbsp;都是<strong>互不相同</strong>的。</li>
	<li><code>p != q</code></li>
	<li><code>p</code>&nbsp;和&nbsp;<code>q</code>&nbsp;存在于树中。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 结点带有父指针，不必从根向下搜索。从 $p$ 走到根的链上所有点都是 $p$ 的祖先，再从 $q$ 上走，第一个落在该集合中的点即 LCA。
>
> 哈希表 $\textit{vis}$ 记录 $p$ 到根的路径，随后沿 $q$ 的父链查找。空间与深度同阶。

我们用一个哈希表 $\textit{vis}$ 记录从节点 $p$ 开始到根节点的路径上的所有节点，接下来从节点 $q$ 开始往根节点方向遍历，如果遇到一个节点存在于哈希表 $\textit{vis}$ 中，那么该节点就是 $p$ 和 $q$ 的最近公共祖先节点，直接返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Nodes have parent pointers, so we need not search from the root. Every node on $p$'s path to the root is an ancestor of $p$; the first node of $q$'s path that lies in that set is the LCA.
>
> A set $\textit{vis}$ stores $p$'s path; then walk $q$ toward the root. Extra space is linear in the depth.

We use a hash table $\textit{vis}$ to record all nodes on the path from node $p$ to the root node. Then we start from node $q$ and traverse towards the root node. If we encounter a node that exists in the hash table $\textit{vis}$, then this node is the nearest common ancestor of $p$ and $q$, and we can return it directly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入带父指针结点 p 与 q"]) --> A["初始化空哈希集合 vis"]
    A --> B["从 p 沿 parent 指针上走到根, 沿途存入 vis"]
    B --> C["从 q 出发沿 parent 指针向上遍历"]
    C --> D{"当前结点是否存在于 vis 中?"}
    D -->|"否"| E["继续上移 node = node.parent"]
    E --> D
    D -->|"是"| Z(["返回首个命中结点即最近公共祖先"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1650 Lowest Common Ancestor of a Binary Tree III.js](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/
 */

function lowestCommonAncestor(p, q) {
    const vis = new Set();
    for(let node = p; node; node = node.parent){
        vis.add(node);
    }
    for(let node = q;; node = node.parent){
        if (vis.has(node)) {
            return node;
        }
    }
}
```

### Go

> 源码：[1650 Lowest Common Ancestor of a Binary Tree III.go](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.go)

```go
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/

/**
 * Definition for Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Parent *Node
 * }
 */

 func lowestCommonAncestor(p *Node, q *Node) *Node {
	vis := map[*Node]bool{}
	for node := p; node != nil; node = node.Parent {
		vis[node] = true
	}
	for node := q; ; node = node.Parent {
		if vis[node] {
			return node
		}
	}
}
```

### Rust

> 源码：[1650 Lowest Common Ancestor of a Binary Tree III.rs](./1650%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub parent: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn lowest_common_ancestor(
        p: Option<Rc<RefCell<Node>>>,
        q: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let mut vis = HashSet::new();
        let mut curr = p;
        while let Some(rc) = curr {
            vis.insert(Rc::as_ptr(&rc));
            curr = rc.borrow().parent.clone();
        }
        let mut curr = q;
        while let Some(rc) = curr {
            if vis.contains(&Rc::as_ptr(&rc)) {
                return Some(rc);
            }
            curr = rc.borrow().parent.clone();
        }
        None
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1650](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/) · [LeetCode #1650](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/)。
