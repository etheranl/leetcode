# [116. 填充每个节点的下一个右侧节点指针 (Populating Next Right Pointers in Each Node)](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`链表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/description/) | 源码：[JavaScript](./116%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node.js) · [Go](./116%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node.go)

## 题目描述

<p>给定一个&nbsp;<strong>完美二叉树&nbsp;</strong>，其所有叶子节点都在同一层，每个父节点都有两个子节点。二叉树定义如下：</p>

<pre>
struct Node {
  int val;
  Node *left;
  Node *right;
  Node *next;
}</pre>

<p>填充它的每个 next 指针，让这个指针指向其下一个右侧节点。如果找不到下一个右侧节点，则将 next 指针设置为 <code>NULL</code>。</p>

<p>初始状态下，所有&nbsp;next 指针都被设置为 <code>NULL</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/116_sample.png" style="height: 171px; width: 500px;" /></p>

<pre>
<b>输入：</b>root = [1,2,3,4,5,6,7]
<b>输出：</b>[1,#,2,3,#,4,5,6,7,#]
<b>解释：</b>给定二叉树如图 A 所示，你的函数应该填充它的每个 next 指针，以指向其下一个右侧节点，如图 B 所示。序列化的输出按层序遍历排列，同一层节点由 next 指针连接，'#' 标志着每一层的结束。
</pre>

<p><meta charset="UTF-8" /></p>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>root = []
<b>输出：</b>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在<meta charset="UTF-8" />&nbsp;<code>[0, 2<sup>12</sup>&nbsp;- 1]</code>&nbsp;范围内</li>
	<li><code>-1000 &lt;= node.val &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你只能使用常量级额外空间。</li>
	<li>使用递归解题也符合要求，本题中递归程序占用的栈空间不算做额外的空间复杂度。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 完美二叉树的每一层都是满的，层序时把同一层相邻节点用 $\textit{next}$ 串起来即可。 $n < 2^{12}$，队列空间与一层宽度同阶。进阶要求常数额外空间，方法一先给出正确的层序连法。

使用队列进行层序遍历，每次遍历一层时，将当前层的节点按顺序连接起来。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The tree is perfect, so every level is full. BFS can wire $\textit{next}$ across each level. $n < 2^{12}$, and the queue is as wide as a level. The follow-up wants constant extra space; this method first gets the level-order linking right.

Use a queue for level order traversal, and each time you traverse a level, connect the nodes of the current level in order.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入完美二叉树 root"]) --> A["若 root 非空则入队"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回已填充 next 的 root"])
    B -->|"是"| C["获取本层宽度 size 并依次出队"]
    C --> D["将同层前驱的 next 指向当前节点"]
    D --> E["把当前节点的左右孩子顺序入队"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[116 Populating Next Right Pointers in Each Node.js](./116%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, left, right, next) {
 *    this.val = val === undefined ? null : val;
 *    this.left = left === undefined ? null : left;
 *    this.right = right === undefined ? null : right;
 *    this.next = next === undefined ? null : next;
 * };
 */
/**
 * @param {_Node} root
 * @return {_Node}
 */
var connect = function (root) {
  for (let leftmost = root; leftmost && leftmost.left; leftmost = leftmost.left) {
    for (let node = leftmost; node; node = node.next) {
      node.left.next = node.right;
      if (node.next) node.right.next = node.next.left;
    }
  }
  return root;
};
```

### Go

> 源码：[116 Populating Next Right Pointers in Each Node.go](./116%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node.go)

```go
// @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Next *Node
 * }
 */

func connect(root *Node) *Node {
	if root == nil {
		return root
	}
	q := []*Node{root}
	for len(q) > 0 {
		var p *Node
		for n := len(q); n > 0; n-- {
			node := q[0]
			q = q[1:]
			if p != nil {
				p.Next = node
			}
			p = node
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
	}
	return root
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #116](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node/description/) · [LeetCode #116](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/description/)。
