# [328. 奇偶链表 (Odd Even Linked List)](https://leetcode.cn/problems/odd-even-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/odd-even-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/odd-even-linked-list/description/) | 源码：[JavaScript](./328%20Odd%20Even%20Linked%20List.js) · [Go](./328%20Odd%20Even%20Linked%20List.go) · [Rust](./328%20Odd%20Even%20Linked%20List.rs)

## 题目描述

<p>给定单链表的头节点&nbsp;<code>head</code>&nbsp;，将所有索引为奇数的节点和索引为偶数的节点分别分组，保持它们原有的相对顺序，然后把偶数索引节点分组连接到奇数索引节点分组之后，返回重新排序的链表。</p>

<p><strong>第一个</strong>节点的索引被认为是 <strong>奇数</strong> ， <strong>第二个</strong>节点的索引为&nbsp;<strong>偶数</strong> ，以此类推。</p>

<p>请注意，偶数组和奇数组内部的相对顺序应该与输入时保持一致。</p>

<p>你必须在&nbsp;<code>O(1)</code>&nbsp;的额外空间复杂度和&nbsp;<code>O(n)</code>&nbsp;的时间复杂度下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/oddeven-linked-list.jpg" style="height: 123px; width: 300px;" /></p>

<pre>
<strong>输入: </strong>head = [1,2,3,4,5]
<strong>输出:</strong>&nbsp;[1,3,5,2,4]</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/oddeven2-linked-list.jpg" style="height: 142px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> head = [2,1,3,5,6,4,7]
<strong>输出:</strong> [2,3,6,7,1,5,4]</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n ==&nbsp;</code> 链表中的节点数</li>
	<li><code>0 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>6</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 按原相对顺序把奇下标结点接到偶下标结点之前。额外数组重串即可，但题目希望 $O(1)$ 空间。
>
> 用 $a$、 $b$ 分别钉住奇、偶链尾， $c$ 记下偶链头。反复把 $b$ 的后继接到 $a$ 后、再把新的后继接到 $b$ 后，直到偶链耗尽。最后 $a.\textit{next}=c$ 接回偶链。

我们可以用两个指针 $a$ 和 $b$ 分别表示奇数节点和偶数节点的尾节点。初始时，指针 $a$ 指向链表的头节点 $\textit{head}$，指针 $b$ 指向链表的第二个节点 $\textit{head}.\textit{next}$。另外，我们用一个指针 $c$ 指向偶数节点的头节点 $\textit{head}.\textit{next}$，即指针 $b$ 的初始位置。

遍历链表，我们将指针 $a$ 指向 $b$ 的下一个节点，即 $a.\textit{next} = b.\textit{next}$，然后将指针 $a$ 向后移动一位，即 $a = a.\textit{next}$；将指针 $b$ 指向 $a$ 的下一个节点，即 $b.\textit{next} = a.\textit{next}$，然后将指针 $b$ 向后移动一位，即 $b = b.\textit{next}$。继续遍历，直到 $b$ 到达链表的末尾。

最后，我们将奇数节点的尾节点 $a$ 指向偶数节点的头节点 $c$，即 $a.\textit{next} = c$，然后返回链表的头节点 $\textit{head}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度，需要遍历链表一次。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Keep odd-positioned nodes before even-positioned ones, preserving order. An extra list is easy; $O(1)$ space is required.
>
> Let $a$ and $b$ trail the odd and even chains, and $c$ remember the even head. Repeatedly splice $b.\textit{next}$ after $a$, then the new successor after $b$, until the even chain ends. Set $a.\textit{next}=c$.

We can use two pointers $a$ and $b$ to represent the tail nodes of the odd and even nodes respectively. Initially, pointer $a$ points to the head node $\textit{head}$ of the list, and pointer $b$ points to the second node $\textit{head}.\textit{next}$ of the list. In addition, we use a pointer $c$ to point to the head node $\textit{head}.\textit{next}$ of the even nodes, which is the initial position of pointer $b$.

We traverse the list, set pointer $a$ to point to the next node of $b$, i.e., $a.\textit{next} = b.\textit{next}$, then move pointer $a$ back by one position, i.e., $a = a.\textit{next}$; set pointer $b$ to point to the next node of $a$, i.e., $b.\textit{next} = a.\textit{next}$, then move pointer $b$ back by one position, i.e., $b = b.\textit{next}$. Continue to traverse until $b$ reaches the end of the list.

Finally, we set the tail node $a$ of the odd nodes to point to the head node $c$ of the even nodes, i.e., $a.\textit{next} = c$, then return the head node $\textit{head}$ of the list.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the list, and we need to traverse the list once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head"]) --> A{"head 为空?"}
    A -->|"是"| Z(["直接返回 head"])
    A -->|"否"| B["odd = head, even = head.next, 保存 evenHead"]
    B --> C{"even 与 even.next 均非空?"}
    C -->|"是"| D["odd.next = even.next 后移 odd, 再接 even.next = odd.next 后移 even"]
    D --> C
    C -->|"否"| E["将奇链尾 odd.next 接回 evenHead"]
    E --> Z(["返回 head"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[328 Odd Even Linked List.js](./328%20Odd%20Even%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/odd-even-linked-list/description/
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
var oddEvenList = function (head) {
  if (!head) return head;
  let odd = head, even = head.next;
  const evenHead = even;
  while (even && even.next) {
    odd.next = even.next;
    odd = odd.next;
    even.next = odd.next;
    even = even.next;
  }
  odd.next = evenHead;
  return head;
};
```

### Go

> 源码：[328 Odd Even Linked List.go](./328%20Odd%20Even%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/odd-even-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func oddEvenList(head *ListNode) *ListNode {
	if head == nil {
		return nil
	}
	a := head
	b, c := head.Next, head.Next
	for b != nil && b.Next != nil {
		a.Next = b.Next
		a = a.Next
		b.Next = a.Next
		b = b.Next
	}
	a.Next = c
	return head
}
```

### Rust

> 源码：[328 Odd Even Linked List.rs](./328%20Odd%20Even%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/odd-even-linked-list/description/

impl Solution {
    pub fn odd_even_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut odd = None;
        let mut odd_tail = &mut odd;
        let mut even = None;
        let mut even_tail = &mut even;
        let mut head = head;

        while let Some(mut first) = head {
            if let Some(mut second) = first.next.take() {
                head = second.next.take();
                odd_tail = &mut odd_tail.insert(first).next;
                even_tail = &mut even_tail.insert(second).next;
            } else {
                odd_tail = &mut odd_tail.insert(first).next;

                break;
            }
        }

        *odd_tail = even;

        odd
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #328](https://leetcode.cn/problems/odd-even-linked-list/description/) · [LeetCode #328](https://leetcode.com/problems/odd-even-linked-list/description/)。
