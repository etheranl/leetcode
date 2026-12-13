# [1474. 删除链表 M 个节点之后的 N 个节点 (Delete N Nodes After M Nodes of a Linked List) 🔒](https://leetcode.cn/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/) | 源码：[JavaScript](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.js) · [Go](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.go) · [Rust](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.rs)

## 题目描述

<p>给定链表&nbsp;<code>head</code>&nbsp;和两个整数&nbsp;<code>m</code>&nbsp;和&nbsp;<code>n</code>. 遍历该链表并按照如下方式删除节点:</p>

<ul>
	<li>开始时以头节点作为当前节点.</li>
	<li>保留以当前节点开始的前&nbsp;<code>m</code>&nbsp;个节点.</li>
	<li>删除接下来的&nbsp;<code>n</code>&nbsp;个节点.</li>
	<li>重复步骤 2 和 3,&nbsp;直到到达链表结尾.</li>
</ul>

<p>在删除了指定结点之后,&nbsp;返回修改过后的链表的头节点.</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/sample_1_1848.png" style="height: 95px; width: 620px;" /></strong></p>

<pre>
<strong>输入:</strong> head = [1,2,3,4,5,6,7,8,9,10,11,12,13], m = 2, n = 3
<strong>输出:</strong> [1,2,6,7,11,12]
<strong>解析: </strong>保留前(m = 2)个结点,  也就是以黑色节点表示的从链表头结点开始的结点(1 -&gt;2).
删除接下来的(n = 3)个结点(3 -&gt; 4 -&gt; 5), 在图中以红色结点表示.
继续相同的操作, 直到链表的末尾.
返回删除结点之后的链表的头结点.</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/sample_2_1848.png" style="height: 123px; width: 620px;" /></strong></p>

<pre>
<strong>输入:</strong> head = [1,2,3,4,5,6,7,8,9,10,11], m = 1, n = 3
<strong>输出:</strong> [1,5,9]
<strong>解析:</strong> 返回删除结点之后的链表的头结点.</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> head = [1,2,3,4,5,6,7,8,9,10,11], m = 3, n = 1
<strong>输出:</strong> [1,2,3,5,6,7,9,10,11]
</pre>

<p><strong>示例&nbsp;4:</strong></p>

<pre>
<strong>输入:</strong> head = [9,3,7,7,9,10,8,2], m = 1, n = 2
<strong>输出:</strong> [9,7,8]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>链表中节点数目在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶:</strong> 你能通过<strong> 就地 </strong>修改链表的方式解决这个问题吗?</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按「保留 $m$ 个、删除 $n$ 个」重复直到链表结束。用 $\textit{pre}$ 走完要保留的一段，再用 $\textit{cur}$ 跳过要删除的节点，改接 $\textit{pre}.\textit{next}$。剩余不足时提前结束。

我们可以模拟整个删除过程，首先用 $\textit{pre}$ 指针指向链表头部，然后遍历链表，移动 $m - 1$ 步，如果 $\textit{pre}$ 为空，说明从当前节点开始的节点个数小于 $m$，直接返回头部；否则，用 $\textit{cur}$ 指针指向 $\textit{pre}$，然后移动 $n$ 步，如果 $\textit{cur}$ 为空，说明从 $\textit{pre}$ 开始的节点个数小于 $m + n$，直接将 $\textit{pre}$ 的 $\textit{next}$ 指向 $\textit{null}$；否则，将 $\textit{pre}$ 的 $\textit{next}$ 指向 $\textit{cur}$ 的 $\textit{next}$，然后将 $\textit{pre}$ 移动到 $\textit{pre}$ 的 $\textit{next}$。继续遍历链表，直到 $\textit{pre}$ 为空，返回头部。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表中节点的个数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Repeatedly keep $m$ nodes and drop $n$. Advance $\textit{pre}$ over the kept segment, skip $n$ nodes with $\textit{cur}$, then relink $\textit{pre}.\textit{next}$. Stop early if the list runs out.

We can simulate the entire deletion process. First, use a pointer $\textit{pre}$ to point to the head of the linked list, then traverse the linked list, moving $m - 1$ steps. If $\textit{pre}$ is null, it means the number of nodes from the current node is less than $m$, so we directly return the head. Otherwise, use a pointer $\textit{cur}$ to point to $\textit{pre}$, then move $n$ steps. If $\textit{cur}$ is null, it means the number of nodes from $\textit{pre}$ is less than $m + n$, so we directly set the $\textit{next}$ of $\textit{pre}$ to null. Otherwise, set the $\textit{next}$ of $\textit{pre}$ to the $\textit{next}$ of $\textit{cur}$, then move $\textit{pre}$ to its $\textit{next}$. Continue traversing the linked list until $\textit{pre}$ is null, then return the head.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 head, m, n"]) --> A["设 pre = head"]
    A --> B["pre 向前移动 m - 1 步"]
    B --> C{"pre 是否为空?"}
    C -->|"是"| Z(["返回 head"])
    C -->|"否"| D["cur 从 pre 出发向后跳过 n 步"]
    D --> E["令 pre.next = cur.next 并更新 pre = pre.next"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1474 Delete N Nodes After M Nodes of a Linked List.js](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/
 */

function deleteNodes(head, m, n) {
    let pre = head;
    while(pre){
        for(let i = 0; i < m - 1 && pre; ++i){
            pre = pre.next;
        }
        if (!pre) {
            break;
        }
        let cur = pre;
        for(let i = 0; i < n && cur; ++i){
            cur = cur.next;
        }
        pre.next = cur?.next || null;
        pre = pre.next;
    }
    return head;
}
```

### Go

> 源码：[1474 Delete N Nodes After M Nodes of a Linked List.go](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func deleteNodes(head *ListNode, m int, n int) *ListNode {
	pre := head
	for pre != nil {
		for i := 0; i < m-1 && pre != nil; i++ {
			pre = pre.Next
		}
		if pre == nil {
			return head
		}
		cur := pre
		for i := 0; i < n && cur != nil; i++ {
			cur = cur.Next
		}
		pre.Next = nil
		if cur != nil {
			pre.Next = cur.Next
		}
		pre = pre.Next
	}
	return head
}
```

### Rust

> 源码：[1474 Delete N Nodes After M Nodes of a Linked List.rs](./1474%20Delete%20N%20Nodes%20After%20M%20Nodes%20of%20a%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/

impl Solution {
    pub fn delete_nodes(mut head: Option<Box<ListNode>>, m: i32, n: i32) -> Option<Box<ListNode>> {
        let mut cur = &mut head;
        while cur.is_some() {
            for _ in 0..m - 1 {
                if let Some(node) = cur {
                    cur = &mut node.next;
                } else {
                    break;
                }
            }
            let Some(node) = cur else { break; };
            let mut tail = node.next.take();
            for _ in 0..n {
                if let Some(t) = tail {
                    tail = t.next;
                } else {
                    break;
                }
            }
            node.next = tail;
            cur = &mut node.next;
        }
        head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1474](https://leetcode.cn/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/) · [LeetCode #1474](https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/)。
