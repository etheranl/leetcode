# [2181. 合并零之间的节点 (Merge Nodes in Between Zeros)](https://leetcode.cn/problems/merge-nodes-in-between-zeros/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-nodes-in-between-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-nodes-in-between-zeros/description/) | 源码：[JavaScript](./2181%20Merge%20Nodes%20in%20Between%20Zeros.js) · [Go](./2181%20Merge%20Nodes%20in%20Between%20Zeros.go) · [Rust](./2181%20Merge%20Nodes%20in%20Between%20Zeros.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> ，该链表包含由 <code>0</code> 分隔开的一连串整数。链表的 <strong>开端</strong> 和 <strong>末尾</strong> 的节点都满足 <code>Node.val == 0</code> 。</p>

<p>对于每两个相邻的 <code>0</code> ，请你将它们之间的所有节点合并成一个节点，其值是所有已合并节点的值之和。然后将所有 <code>0</code> 移除，修改后的链表不应该含有任何 <code>0</code> 。</p>

<p>&nbsp;返回修改后链表的头节点 <code>head</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：<br />
<img alt="" src="./images/ex1-1.png" style="width: 600px; height: 41px;" /></strong></p>

<pre>
<strong>输入：</strong>head = [0,3,1,0,4,5,2,0]
<strong>输出：</strong>[4,11]
<strong>解释：</strong>
上图表示输入的链表。修改后的链表包含：
- 标记为绿色的节点之和：3 + 1 = 4
- 标记为红色的节点之和：4 + 5 + 2 = 11
</pre>

<p><strong>示例 2：<br />
<img alt="" src="./images/ex2-1.png" style="width: 600px; height: 41px;" /></strong></p>

<pre>
<strong>输入：</strong>head = [0,1,0,3,0,2,2,0]
<strong>输出：</strong>[1,3,4]
<strong>解释：</strong>
上图表示输入的链表。修改后的链表包含：
- 标记为绿色的节点之和：1 = 1
- 标记为红色的节点之和：3 = 3
- 标记为黄色的节点之和：2 + 2 = 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>列表中的节点数目在范围 <code>[3, 2 * 10<sup>5</sup>]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
	<li><strong>不</strong> 存在连续两个&nbsp;<code>Node.val == 0</code> 的节点</li>
	<li>链表的 <strong>开端</strong> 和 <strong>末尾</strong> 节点都满足 <code>Node.val == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 相邻 $0$ 之间的结点值和要合并成一个新结点。链表只前向遍历一次即可完成。
>
> 用哑结点与尾指针，在两个 $0$ 之间累加 $s$，遇到 $0$ 就接上值为 $s$ 的新结点并清零。
>
> 返回哑结点之后的链表。

我们定义一个虚拟头节点 $\textit{dummy}$，以及一个指向当前节点的指针 $\textit{tail}$，一个变量 $s$ 用来记录当前节点的值之和。

接下来，我们从链表的第二个节点开始遍历，如果当前节点的值不为 0，我们将其加到 $s$ 上，否则我们将 $s$ 加到 $\textit{tail}$ 的后面，并将 $s$ 置为 0，更新 $\textit{tail}$ 为 $\textit{tail}$ 的下一个节点。

最后，我们返回 $\textit{dummy}$ 的下一个节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Values between neighboring zeros must become one node. A single forward scan of the list suffices.
>
> A dummy tail accumulates $s$ between zeros and appends a node with value $s$ when a zero arrives.
>
> Return the list after the dummy.

We define a dummy head node $\textit{dummy}$, a pointer $\textit{tail}$ pointing to the current node, and a variable $s$ to record the sum of the values of the current nodes.

Next, we traverse the linked list starting from the second node. If the value of the current node is not 0, we add it to $s$. Otherwise, we add $s$ to the node after $\textit{tail}$, set $s$ to 0, and update $\textit{tail}$ to the next node.

Finally, we return the node next to $\textit{dummy}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["创建哑节点 dummy 与尾指针 tail，置累加和 s = 0"]
    A --> B["cur 从 head.next 开始向后遍历"]
    B --> C{"cur.val ≠ 0?"}
    C -->|"是"| D["s 累加 cur.val，cur 后移"]
    D --> B
    C -->|"否"| E["新建值 s 节点接在 tail 后，tail 后移并置 s = 0"]
    E --> B
    B -->|"cur 为空"| Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2181 Merge Nodes in Between Zeros.js](./2181%20Merge%20Nodes%20in%20Between%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-nodes-in-between-zeros/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
function mergeNodes(head) {
    const dummy = new ListNode();
    let tail = dummy;
    let s = 0;
    for(let cur = head.next; cur; cur = cur.next){
        if (cur.val) {
            s += cur.val;
        } else {
            tail.next = new ListNode(s);
            tail = tail.next;
            s = 0;
        }
    }
    return dummy.next;
}
```

### Go

> 源码：[2181 Merge Nodes in Between Zeros.go](./2181%20Merge%20Nodes%20in%20Between%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/merge-nodes-in-between-zeros/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func mergeNodes(head *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	s := 0
	for cur := head.Next; cur != nil; cur = cur.Next {
		if cur.Val != 0 {
			s += cur.Val
		} else {
			tail.Next = &ListNode{Val: s}
			tail = tail.Next
			s = 0
		}
	}
	return dummy.Next
}
```

### Rust

> 源码：[2181 Merge Nodes in Between Zeros.rs](./2181%20Merge%20Nodes%20in%20Between%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-nodes-in-between-zeros/description/

// Definition for singly-linked list.
// #[derive(PartialEq, Eq, Clone, Debug)]
// pub struct ListNode {
//   pub val: i32,
//   pub next: Option<Box<ListNode>>
// }
//
// impl ListNode {
//   #[inline]
//   fn new(val: i32) -> Self {
//     ListNode {
//       next: None,
//       val
//     }
//   }
// }
impl Solution {
    pub fn merge_nodes(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Box::new(ListNode::new(0));
        let mut tail = &mut dummy;
        let mut s = 0;
        let mut cur = head.unwrap().next;

        while let Some(mut node) = cur {
            if node.val != 0 {
                s += node.val;
            } else {
                tail.next = Some(Box::new(ListNode::new(s)));
                tail = tail.next.as_mut().unwrap();
                s = 0;
            }
            cur = node.next.take();
        }

        dummy.next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2181](https://leetcode.cn/problems/merge-nodes-in-between-zeros/description/) · [LeetCode #2181](https://leetcode.com/problems/merge-nodes-in-between-zeros/description/)。
