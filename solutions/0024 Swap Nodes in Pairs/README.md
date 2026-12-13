# [24. 两两交换链表中的节点 (Swap Nodes in Pairs)](https://leetcode.cn/problems/swap-nodes-in-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/swap-nodes-in-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swap-nodes-in-pairs/description/) | 源码：[JavaScript](./24%20Swap%20Nodes%20in%20Pairs.js) · [Go](./24%20Swap%20Nodes%20in%20Pairs.go) · [Rust](./24%20Swap%20Nodes%20in%20Pairs.rs)

## 题目描述

<p>给你一个链表，两两交换其中相邻的节点，并返回交换后链表的头节点。你必须在不修改节点内部的值的情况下完成本题（即，只能进行节点交换）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/swap_ex1.jpg" style="width: 422px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4]
<strong>输出：</strong>[2,1,4,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [1]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[0, 100]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 题目要求不能修改节点内部的值，必须实际交换指针。节点数不超过 $100$，任何正确的指针接法在时间上都可以接受。
>
> 一对节点交换完成后，从原来的第三个节点起与原问题同构，且新头一定是原来的第二个节点。若先处理后面再回头改当前这对，便不必在一次操作里同时维护整条链的全部断点。
>
> 因此可以递归：先处理 $\textit{head}.\textit{next}.\textit{next}$，再把当前这对反过来接到那段结果上。空表或仅有一个节点无法成对，作为递归出口直接返回。

我们可以通过递归的方式实现两两交换链表中的节点。

递归的终止条件是链表中没有节点，或者链表中只有一个节点，此时无法进行交换，直接返回该节点。

否则，我们递归交换链表 $head.next.next$，记交换后的头节点为 $t$，然后我们记 $\textit{head}$ 的下一个节点为 $p$，然后令 $p$ 指向 $\textit{head}$，而 $\textit{head}$ 指向 $t$，最后返回 $p$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The first idea is to swap values of adjacent nodes. The problem forbids changing values, so we must rewire pointers. At most $100$ nodes, so any correct linking will pass.
>
> The bottleneck is the link order: flip the first pair and then the rest, and it is easy to lose a successor.
>
> After one pair is swapped, the suffix starting at the third node is the same problem. The new head is always the original second node.
>
> So recurse on $head.next.next$ first, then reverse the current pair onto that result. An empty list or a single node cannot form a pair and is returned as-is.

We can implement swapping two nodes in the linked list through recursion.

The termination condition of recursion is that there are no nodes in the linked list, or there is only one node in the linked list. At this time, swapping cannot be performed, so we directly return this node.

Otherwise, we recursively swap the linked list $head.next.next$, and let the swapped head node be $t$. Then we let $p$ be the next node of $\textit{head}$, and let $p$ point to $\textit{head}$, and $\textit{head}$ point to $t$, finally return $p$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head"]) --> A{"head 或 head.next 为空?"}
    A -->|"是"| B(["直接返回 head"])
    A -->|"否"| C["记 second = head.next"]
    C --> D["递归交换后续链 head.next = swapPairs(second.next)"]
    D --> E["翻转当前对指向 second.next = head"]
    E --> Z(["返回新头节点 second"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[24 Swap Nodes in Pairs.js](./24%20Swap%20Nodes%20in%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/swap-nodes-in-pairs/description/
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
var swapPairs = function (head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next && prev.next.next) {
    const a = prev.next, b = a.next;
    a.next = b.next;
    b.next = a;
    prev.next = b;
    prev = a;
  }
  return dummy.next;
};
```

### Go

> 源码：[24 Swap Nodes in Pairs.go](./24%20Swap%20Nodes%20in%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/swap-nodes-in-pairs/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func swapPairs(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}
	t := swapPairs(head.Next.Next)
	p := head.Next
	p.Next = head
	head.Next = t
	return p
}
```

### Rust

> 源码：[24 Swap Nodes in Pairs.rs](./24%20Swap%20Nodes%20in%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/swap-nodes-in-pairs/description/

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
    pub fn swap_pairs(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Some(Box::new(ListNode { val: 0, next: head }));
        let mut cur = dummy.as_mut().unwrap();
        while cur.next.is_some() && cur.next.as_ref().unwrap().next.is_some() {
            cur.next = {
                let mut b = cur.next.as_mut().unwrap().next.take();
                cur.next.as_mut().unwrap().next = b.as_mut().unwrap().next.take();
                let a = cur.next.take();
                b.as_mut().unwrap().next = a;
                b
            };
            cur = cur.next.as_mut().unwrap().next.as_mut().unwrap();
        }
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #24](https://leetcode.cn/problems/swap-nodes-in-pairs/description/) · [LeetCode #24](https://leetcode.com/problems/swap-nodes-in-pairs/description/)。
