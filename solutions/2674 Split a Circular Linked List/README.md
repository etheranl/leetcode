# [2674. 拆分循环链表 (Split a Circular Linked List) 🔒](https://leetcode.cn/problems/split-a-circular-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/split-a-circular-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-a-circular-linked-list/description/) | 源码：[JavaScript](./2674%20Split%20a%20Circular%20Linked%20List.js) · [Go](./2674%20Split%20a%20Circular%20Linked%20List.go) · [Rust](./2674%20Split%20a%20Circular%20Linked%20List.rs)

## 题目描述

<p>现给定一个由正整数组成的 <strong>循环链表</strong> <code>list</code> ，你的任务是将其拆分为 2 个 <strong>循环链表</strong> ，使得第一个链表包含 <code>list</code> <strong>前半部分&nbsp;</strong>的节点（即 <code>ceil(list.length / 2)</code> 个节点），顺序与 list 中的顺序相同，而第二个链表包含 <code>list</code> 中 <strong>剩余</strong> 的节点，顺序也与 <code>list</code> 中的顺序相同。</p>

<p>返回一个长度为 2 的数组，其中第一个元素是表示 <strong>前半部分</strong> 链表的<strong> 循环链表</strong> ，第二个元素是表示 <strong>后半部分</strong> 链表的 <strong>循环链表</strong> 。</p>

<p><strong>循环链表</strong> 是一个普通的链表，唯一的区别是最后一个节点的下一个节点是头节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,5,7]
<b>输出：</b>[[1,5],[7]]
<b>解释：</b>初始链表有3个节点，因此前半部分是前两个元素，剩下的 1 个节点在后半部分。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,6,1,5]
<b>输出：</b>[[2,6],[1,5]]
<b>解释：</b>初始链表有4个节点，因此前半部分是前两个元素，剩下的 2 个节点在后半部分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>list</code> 中的节点数范围为 <code>[2, 10<sup>5</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li><code>LastNode.next = FirstNode</code> ，其中 <code>LastNode</code> 是链表的最后一个节点，<code>FirstNode</code> 是第一个节点。</li>
</ul>

## 解题思路（中文）

### 方法一：快慢指针

> **思考**
>
> 环形链表要拆成前后两段，前段不少于后段。先数长度再切需两遍。快慢指针一次遍历即可把慢指针停在前半末尾。
>
> 快指针走到环口前，慢指针位于中点；再把后半成环、前半接回头节点。

我们定义两个指针 $a$ 和 $b$，初始时都指向链表的头节点。每次迭代时，指针 $a$ 向前移动一步，指针 $b$ 向前移动两步，直到指针 $b$ 到达链表的末尾。此时，指针 $a$ 指向链表节点数的一半，我们将链表从指针 $a$ 处断开，即可得到两个链表的头节点。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。需要遍历链表一次。

## Solution Explanation (English)

### Solution 1: Fast and Slow Pointers

> **Thinking**
>
> A circular list must split into a front half at least as long as the back half. Counting length first takes two passes. Fast and slow pointers stop the slow one at the end of the front half in one walk.
>
> When the fast pointer is about to re-enter the head, the slow pointer is at the midpoint; then the second half is closed and the first half relinks to the original head.

We define two pointers $a$ and $b$, both initially pointing to the head of the linked list. Each iteration, pointer $a$ moves forward one step, and pointer $b$ moves forward two steps, until pointer $b$ reaches the end of the linked list. At this point, pointer $a$ points to half of the linked list nodes, and we break the linked list from pointer $a$, thus obtaining the head nodes of the two linked lists.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list. It requires one traversal of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环链表头节点 list"]) --> A["慢指针 a、快指针 b 均指向 list"]
    A --> B{"b.next ≠ list 且 b.next.next ≠ list?"}
    B -->|"是"| C["a 走一步，b 走两步"]
    C --> B
    B -->|"否"| D["若 b.next ≠ list 则 b 再走一步到尾节点"]
    D --> E["记 list2 = a.next，令 b.next = list2, a.next = list"]
    E --> Z(["返回两条循环链表 [list, list2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2674 Split a Circular Linked List.js](./2674%20Split%20a%20Circular%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-a-circular-linked-list/description/
 */

function splitCircularLinkedList(list) {
    let a = list;
    let b = list;
    while(b.next !== list && b.next.next !== list){
        a = a.next;
        b = b.next.next;
    }
    if (b.next !== list) {
        b = b.next;
    }
    const list2 = a.next;
    b.next = list2;
    a.next = list;
    return [
        list,
        list2
    ];
}
```

### Go

> 源码：[2674 Split a Circular Linked List.go](./2674%20Split%20a%20Circular%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/split-a-circular-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func splitCircularLinkedList(list *ListNode) []*ListNode {
	a, b := list, list
	for b.Next != list && b.Next.Next != list {
		a = a.Next
		b = b.Next.Next
	}
	if b.Next != list {
		b = b.Next
	}
	list2 := a.Next
	b.Next = list2
	a.Next = list
	return []*ListNode{list, list2}
}
```

### Rust

> 源码：[2674 Split a Circular Linked List.rs](./2674%20Split%20a%20Circular%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/split-a-circular-linked-list/description/

impl Solution {
    pub fn split_circular_linked_list(
        mut list: Option<Box<ListNode>>,
    ) -> Vec<Option<Box<ListNode>>> {
        let Some(head_ref) = list.as_deref() else {
            return vec![None, None];
        };
        let head_ptr = std::ptr::from_ref(head_ref);
        let mut n = 1usize;
        let mut cur = head_ref;
        while let Some(next) = cur.next.as_deref() {
            if std::ptr::eq(std::ptr::from_ref(next), head_ptr) {
                break;
            }
            n += 1;
            cur = next;
        }

        let steps = n.div_ceil(2) - 1;
        let mut tail = list.as_deref_mut().unwrap();
        for _ in 0..steps {
            tail = tail.next.as_deref_mut().unwrap();
        }
        let second = tail.next.take();
        vec![list, second]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2674](https://leetcode.cn/problems/split-a-circular-linked-list/description/) · [LeetCode #2674](https://leetcode.com/problems/split-a-circular-linked-list/description/)。
