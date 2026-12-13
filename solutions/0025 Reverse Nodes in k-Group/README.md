# [25. K 个一组翻转链表 (Reverse Nodes in k-Group)](https://leetcode.cn/problems/reverse-nodes-in-k-group/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-nodes-in-k-group/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-nodes-in-k-group/description/) | 源码：[JavaScript](./25%20Reverse%20Nodes%20in%20k-Group.js) · [Go](./25%20Reverse%20Nodes%20in%20k-Group.go) · [Rust](./25%20Reverse%20Nodes%20in%20k-Group.rs)

## 题目描述

<p>给你链表的头节点 <code>head</code> ，每&nbsp;<code>k</code><em>&nbsp;</em>个节点一组进行翻转，请你返回修改后的链表。</p>

<p><code>k</code> 是一个正整数，它的值小于或等于链表的长度。如果节点总数不是&nbsp;<code>k</code><em>&nbsp;</em>的整数倍，那么请将最后剩余的节点保持原有顺序。</p>

<p>你不能只是单纯的改变节点内部的值，而是需要实际进行节点交换。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/reverse_ex1.jpg" style="width: 542px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5], k = 2
<strong>输出：</strong>[2,1,4,3,5]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/reverse_ex2.jpg" style="width: 542px; height: 222px;" /></p>

<pre>
<strong>输入：</strong>head = [1,2,3,4,5], k = 3
<strong>输出：</strong>[3,2,1,4,5]
</pre>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li>链表中的节点数目为 <code>n</code></li>
	<li><code>1 &lt;= k &lt;= n &lt;= 5000</code></li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计一个只用 <code>O(1)</code> 额外内存空间的算法解决此问题吗？</p>

<ul>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 题目进阶要求额外空间 $O(1)$。若按组递归翻转， $n \le 5000$ 时时间可以接受，但递归栈会随组数增长，不满足进阶条件。
>
> 一组内部就是普通的链表翻转；组与组之间只需记住上一组的尾。真正需要先确认的是当前组是否凑满 $k$ 个——不足则保持原序，够则摘下翻转后再接回。
>
> 因此从虚拟头出发，每次先走 $k$ 步探测：若够 $k$ 个则翻转该段并重接；若不够则结束。探测、翻转与重接都是指针操作，额外空间 $O(1)$。

我们可以根据题意，模拟整个翻转的过程。

首先，我们定义一个辅助函数 $\textit{reverse}$，用于翻转一个链表。然后，我们定义一个虚拟头结点 $\textit{dummy}$，并将其 $\textit{next}$ 指针指向 $\textit{head}$。

接着，我们遍历链表，每次遍历 $k$ 个节点，若剩余节点不足 $k$ 个，则不进行翻转。否则，我们将 $k$ 个节点取出，然后调用 $\textit{reverse}$ 函数翻转这 $k$ 个节点。然后将翻转后的链表与原链表连接起来。继续遍历下一个 $k$ 个节点，直到遍历完整个链表。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is recursion by groups: reverse $k$ nodes, then recurse on the rest. $n \le 5000$ would pass, but the follow-up asks for $O(1)$ extra space, and a recursive stack grows with the number of groups.
>
> Two places are easy to get wrong: we must confirm a full group of $k$ (otherwise leave the tail alone), and we must splice the reversed segment back without dropping a pointer.
>
> Inside a group the work is ordinary list reversal; between groups we only need the previous tail. Start from a dummy, walk $k$ steps to probe, then detach, reverse, and reconnect; stop when a probe falls short.
>
> Probe, reverse, and relink are all pointer writes, so extra space is $O(1)$.

We can simulate the entire reversal process according to the problem description.

First, we define a helper function $\textit{reverse}$ to reverse a linked list. Then, we define a dummy head node $\textit{dummy}$ and set its $\textit{next}$ pointer to $\textit{head}$.

Next, we traverse the linked list, processing $k$ nodes at a time. If the remaining nodes are fewer than $k$, we do not perform the reversal. Otherwise, we extract $k$ nodes and call the $\textit{reverse}$ function to reverse these $k$ nodes. Then, we connect the reversed linked list back to the original linked list. We continue to process the next $k$ nodes until the entire linked list is traversed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与 k"]) --> A["创建哑节点 dummy, prev 指向组前驱"]
    A --> B["从 prev 向后探测 k 步寻找组尾 tail"]
    B --> C{"当前组节点数不足 k?"}
    C -->|"是"| Z(["返回 dummy.next"])
    C -->|"否"| D["记录下组起点 nextHead 并断开组尾"]
    D --> E["原地翻转该 k 个节点并重接前后链"]
    E --> F["更新 prev 为本组翻转后的尾节点"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[25 Reverse Nodes in k-Group.js](./25%20Reverse%20Nodes%20in%20k-Group.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-nodes-in-k-group/description/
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
 * @param {number} k
 * @return {ListNode}
 */
var reverseKGroup = function (head, k) {
  const dummy = new ListNode(0, head);
  let groupPrev = dummy;
  while (true) {
    let kth = groupPrev;
    for (let i = 0; i < k && kth; i++) kth = kth.next;
    if (!kth) break;
    const groupNext = kth.next;
    let prev = groupNext, cur = groupPrev.next;
    while (cur !== groupNext) {
      const next = cur.next;
      cur.next = prev;
      prev = cur;
      cur = next;
    }
    const first = groupPrev.next;
    groupPrev.next = kth;
    groupPrev = first;
  }
  return dummy.next;
};
```

### Go

> 源码：[25 Reverse Nodes in k-Group.go](./25%20Reverse%20Nodes%20in%20k-Group.go)

```go
// @desc see:https://leetcode.com/problems/reverse-nodes-in-k-group/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func reverseKGroup(head *ListNode, k int) *ListNode {
	dummy := &ListNode{Next: head}
	pre := dummy

	for pre != nil {
		cur := pre
		for i := 0; i < k; i++ {
			cur = cur.Next
			if cur == nil {
				return dummy.Next
			}
		}

		node := pre.Next
		nxt := cur.Next
		cur.Next = nil
		pre.Next = reverse(node)
		node.Next = nxt
		pre = node
	}
	return dummy.Next
}

func reverse(head *ListNode) *ListNode {
	var dummy *ListNode
	cur := head
	for cur != nil {
		nxt := cur.Next
		cur.Next = dummy
		dummy = cur
		cur = nxt
	}
	return dummy
}
```

### Rust

> 源码：[25 Reverse Nodes in k-Group.rs](./25%20Reverse%20Nodes%20in%20k-Group.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-nodes-in-k-group/description/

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
    pub fn reverse_k_group(head: Option<Box<ListNode>>, k: i32) -> Option<Box<ListNode>> {
        fn reverse(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
            let mut head = head;
            let mut pre = None;
            while let Some(mut node) = head {
                head = node.next.take();
                node.next = pre.take();
                pre = Some(node);
            }
            pre
        }

        let mut dummy = Some(Box::new(ListNode::new(0)));
        let mut pre = &mut dummy;
        let mut cur = head;
        while cur.is_some() {
            let mut q = &mut cur;
            for _ in 0..k - 1 {
                if q.is_none() {
                    break;
                }
                q = &mut q.as_mut().unwrap().next;
            }
            if q.is_none() {
                pre.as_mut().unwrap().next = cur;
                return dummy.unwrap().next;
            }

            let b = q.as_mut().unwrap().next.take();
            pre.as_mut().unwrap().next = reverse(cur);
            while pre.is_some() && pre.as_mut().unwrap().next.is_some() {
                pre = &mut pre.as_mut().unwrap().next;
            }
            cur = b;
        }
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #25](https://leetcode.cn/problems/reverse-nodes-in-k-group/description/) · [LeetCode #25](https://leetcode.com/problems/reverse-nodes-in-k-group/description/)。
