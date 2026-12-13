# [92. 反转链表 II (Reverse Linked List II)](https://leetcode.cn/problems/reverse-linked-list-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-linked-list-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-linked-list-ii/description/) | 源码：[JavaScript](./92%20Reverse%20Linked%20List%20II.js) · [Go](./92%20Reverse%20Linked%20List%20II.go) · [Rust](./92%20Reverse%20Linked%20List%20II.rs)

## 题目描述

给你单链表的头指针 <code>head</code> 和两个整数 <code>left</code> 和 <code>right</code> ，其中 <code>left <= right</code> 。请你反转从位置 <code>left</code> 到位置 <code>right</code> 的链表节点，返回 <strong>反转后的链表</strong> 。
<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rev2ex2.jpg" style="width: 542px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5], left = 2, right = 4
<strong>输出：</strong>[1,4,3,2,5]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [5], left = 1, right = 1
<strong>输出：</strong>[5]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数目为 <code>n</code></li>
	<li><code>1 <= n <= 500</code></li>
	<li><code>-500 <= Node.val <= 500</code></li>
	<li><code>1 <= left <= right <= n</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong> 你可以使用一趟扫描完成反转吗？</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 可以把 $[\textit{left}, \textit{right}]$ 整段切出、反转后再接回去，但 $\textit{left} = 1$ 时头结点会被换掉，还要同时记住多个断点，容易写漏。进阶要求一趟扫描完成。
>
> 若把区间内的结点依次头插到区间前驱之后，即可就地反转，不必单独再拼接。虚拟头挡住 $\textit{left} = 1$ 的边界：先走到第 $\textit{left}-1$ 个结点，再把头插做 $\textit{right} - \textit{left} + 1$ 次。

定义一个虚拟头结点 `dummy`，指向链表的头结点 `head`，然后定义一个指针 `pre` 指向 `dummy`，从虚拟头结点开始遍历链表，遍历到第 $\textit{left}$ 个结点时，将 `pre` 指向该结点，然后从该结点开始遍历 `right - left + 1` 次，将遍历到的结点依次插入到 `pre` 的后面，最后返回 `dummy.next` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We could cut out $[\textit{left},\textit{right}]$, reverse it, and splice it back, but $\textit{left}=1$ replaces the head and we have to remember several cut points. The follow-up asks for one pass.
>
> The key: head-insert each node of the range right after the predecessor of $\textit{left}$. That reverses in place. A dummy node covers $\textit{left}=1$. Walk to $\textit{left}-1$, then head-insert $\textit{right}-\textit{left}+1$ times.

Define a dummy head node `dummy`, pointing to the head node `head` of the linked list. Then define a pointer `pre` pointing to `dummy`. Start traversing the linked list from the dummy head node. When you traverse to the $\textit{left}$ node, point `pre` to this node. Then start traversing `right - left + 1` times from this node, and insert the nodes you traverse into the back of `pre`. Finally, return `dummy.next`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与区间 left, right"]) --> A["建 dummy 指向 head 并移动 pre 至 left-1"]
    A --> B["定位反转起点 cur = pre.next"]
    B --> C{"执行头插计数小于 right - left?"}
    C -->|"否"| Z(["返回 dummy.next"])
    C -->|"是"| D["摘下 nxt = cur.next 并接回 cur 后继"]
    D --> E["将 nxt 头插到 pre 之后并继续"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[92 Reverse Linked List II.js](./92%20Reverse%20Linked%20List%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-linked-list-ii/description/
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
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function (head, left, right) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  for (let i = 1; i < left; i++) prev = prev.next;
  const cur = prev.next;
  for (let i = left; i < right; i++) {
    const next = cur.next;
    cur.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }
  return dummy.next;
};
```

### Go

> 源码：[92 Reverse Linked List II.go](./92%20Reverse%20Linked%20List%20II.go)

```go
// @desc see:https://leetcode.com/problems/reverse-linked-list-ii/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func reverseBetween(head *ListNode, left int, right int) *ListNode {
	if head.Next == nil || left == right {
		return head
	}
	dummy := &ListNode{0, head}
	pre := dummy
	for i := 0; i < left-1; i++ {
		pre = pre.Next
	}
	p, q := pre, pre.Next
	cur := q
	for i := 0; i < right-left+1; i++ {
		t := cur.Next
		cur.Next = pre
		pre = cur
		cur = t
	}
	p.Next = pre
	q.Next = cur
	return dummy.Next
}
```

### Rust

> 源码：[92 Reverse Linked List II.rs](./92%20Reverse%20Linked%20List%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-linked-list-ii/description/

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
    pub fn reverse_between(
        head: Option<Box<ListNode>>,
        left: i32,
        right: i32,
    ) -> Option<Box<ListNode>> {
        let mut dummy = Some(Box::new(ListNode { val: 0, next: head }));
        let mut pre = &mut dummy;
        for _ in 1..left {
            pre = &mut pre.as_mut().unwrap().next;
        }
        let mut cur = pre.as_mut().unwrap().next.take();
        for _ in 0..right - left + 1 {
            let mut next = cur.as_mut().unwrap().next.take();
            cur.as_mut().unwrap().next = pre.as_mut().unwrap().next.take();
            pre.as_mut().unwrap().next = cur.take();
            cur = next;
        }
        for _ in 0..right - left + 1 {
            pre = &mut pre.as_mut().unwrap().next;
        }
        pre.as_mut().unwrap().next = cur;
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #92](https://leetcode.cn/problems/reverse-linked-list-ii/description/) · [LeetCode #92](https://leetcode.com/problems/reverse-linked-list-ii/description/)。
