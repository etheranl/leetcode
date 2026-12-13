# [117. 填充每个节点的下一个右侧节点指针 II (Populating Next Right Pointers in Each Node II)](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`链表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/) | 源码：[JavaScript](./117%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node%20II.js) · [Go](./117%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node%20II.go)

## 题目描述

<p>给定一个二叉树：</p>

<pre>
struct Node {
  int val;
  Node *left;
  Node *right;
  Node *next;
}</pre>

<p>填充它的每个 next 指针，让这个指针指向其下一个右侧节点。如果找不到下一个右侧节点，则将 next 指针设置为 <code>NULL</code> 。</p>

<p>初始状态下，所有&nbsp;next 指针都被设置为 <code>NULL</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/117_sample.png" style="width: 500px; height: 171px;" />
<pre>
<strong>输入</strong>：root = [1,2,3,4,5,null,7]
<strong>输出：</strong>[1,#,2,3,#,4,5,7,#]
<strong>解释：</strong>给定二叉树如图 A 所示，你的函数应该填充它的每个 next 指针，以指向其下一个右侧节点，如图 B 所示。序列化输出按层序遍历顺序（由 next 指针连接），'#' 表示每层的末尾。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在范围 <code>[0, 6000]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

<p><strong>进阶：</strong></p>

<ul>
	<li>你只能使用常量级额外空间。</li>
	<li>使用递归解题也符合要求，本题中递归程序的隐式栈空间不计入额外空间复杂度。</li>
</ul>

<ul>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 与上一题不同，树不必是完美的，一层里孩子可能缺失，不能默认「左孩子 next 指向右孩子」。层序仍然正确：按层出队，把相邻节点依次接上。 $n \le 6000$。

我们使用队列 $q$ 进行层序遍历，每次遍历一层时，将当前层的节点按顺序连接起来。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Unlike the previous problem, the tree need not be perfect, so a left child does not always connect to a right child. Level-order is still correct: dequeue a level and link neighbors. $n \le 6000$.

We use a queue $q$ for level order traversal. Each time we traverse a level, we connect the nodes of the current level in order.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任意二叉树 root"]) --> A["若 root 非空则入队"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回已填充 next 的 root"])
    B -->|"是"| C["记录本层节点数 size 并置 prev = null"]
    C --> D["出队 node 若 prev 非空则连 prev.next = node"]
    D --> E["将非空左孩子与右孩子依次入队"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[117 Populating Next Right Pointers in Each Node II.js](./117%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/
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
  let level = root;
  while (level) {
    const dummy = { next: null };
    let tail = dummy;
    for (let node = level; node; node = node.next) {
      if (node.left) {
        tail.next = node.left;
        tail = tail.next;
      }
      if (node.right) {
        tail.next = node.right;
        tail = tail.next;
      }
    }
    level = dummy.next;
  }
  return root;
};
```

### Go

> 源码：[117 Populating Next Right Pointers in Each Node II.go](./117%20Populating%20Next%20Right%20Pointers%20in%20Each%20Node%20II.go)

```go
// @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/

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
- 题目来源：[力扣中文 #117](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/description/) · [LeetCode #117](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/)。
