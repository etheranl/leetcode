# [2095. 删除链表的中间节点 (Delete the Middle Node of a Linked List)](https://leetcode.cn/problems/delete-the-middle-node-of-a-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-the-middle-node-of-a-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/) | 源码：[JavaScript](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.js) · [Go](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.go) · [Rust](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> 。<strong>删除</strong> 链表的 <strong>中间节点</strong> ，并返回修改后的链表的头节点 <code>head</code> 。</p>

<p>长度为 <code>n</code> 链表的中间节点是从头数起第 <code>⌊n / 2⌋</code> 个节点（下标从 <strong>0</strong> 开始），其中 <code>⌊x⌋</code> 表示小于或等于 <code>x</code> 的最大整数。</p>

<ul>
	<li>对于 <code>n</code> = <code>1</code>、<code>2</code>、<code>3</code>、<code>4</code> 和 <code>5</code> 的情况，中间节点的下标分别是 <code>0</code>、<code>1</code>、<code>1</code>、<code>2</code> 和 <code>2</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1drawio.png" style="width: 500px; height: 77px;" /></p>

<pre>
<strong>输入：</strong>head = [1,3,4,7,1,2,6]
<strong>输出：</strong>[1,3,4,1,2,6]
<strong>解释：</strong>
上图表示给出的链表。节点的下标分别标注在每个节点的下方。
由于 n = 7 ，值为 7 的节点 3 是中间节点，用红色标注。
返回结果为移除节点后的新链表。 
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2drawio.png" style="width: 250px; height: 43px;" /></p>

<pre>
<strong>输入：</strong>head = [1,2,3,4]
<strong>输出：</strong>[1,2,4]
<strong>解释：</strong>
上图表示给出的链表。
对于 n = 4 ，值为 3 的节点 2 是中间节点，用红色标注。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/eg3drawio.png" style="width: 150px; height: 58px;" /></p>

<pre>
<strong>输入：</strong>head = [2,1]
<strong>输出：</strong>[2]
<strong>解释：</strong>
上图表示给出的链表。
对于 n = 2 ，值为 1 的节点 1 是中间节点，用红色标注。
值为 2 的节点 0 是移除节点 1 后剩下的唯一一个节点。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：快慢指针

> **思考**
>
> 删除中间结点（偶数个时偏后那个），需找到其前驱。快慢指针：慢从哑结点出发、快从头出发，快走两步慢走一步，快到末尾时慢恰好在中间前一个。
>
> 改 `slow.next` 跳过中间结点。长度为 $1$ 时哑结点使头被正确删掉。

快慢指针法是一种用于解决链表中的问题的常用技巧。我们可以维护两个指针，一个慢指针 $\textit{slow}$ 和一个快指针 $\textit{fast}$。初始时 $\textit{slow}$ 指向一个虚拟节点，该虚拟节点的 $\textit{next}$ 指针指向链表的头节点 $\textit{head}$，而 $\textit{fast}$ 指向链表的头节点 $\textit{head}$。

然后，我们每次将慢指针向后移动一个位置，将快指针向后移动两个位置，直到快指针到达链表的末尾。此时，慢指针指向的节点的下一个节点就是链表的中间节点。我们将慢指针指向的节点的 $\textit{next}$ 指针指向下下个节点，即可删除中间节点。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Fast and Slow Pointers

> **Thinking**
>
> Delete the middle node (the later one if even length), which needs its predecessor. Slow starts at a dummy, fast at the head; two steps versus one leaves slow just before the middle.
>
> Rewire `slow.next`. Length $1$ is handled because the dummy sits before the only node.

The fast and slow pointer technique is a common method used to solve problems related to linked lists. We can maintain two pointers, a slow pointer $\textit{slow}$ and a fast pointer $\textit{fast}$. Initially, $\textit{slow}$ points to a dummy node, whose $\textit{next}$ pointer points to the head node $\textit{head}$ of the list, while $\textit{fast}$ points to the head node $\textit{head}$.

Then, we move the slow pointer one position backward and the fast pointer two positions backward each time, until the fast pointer reaches the end of the list. At this point, the node next to the node pointed by the slow pointer is the middle node of the list. We can remove the middle node by setting the $\textit{next}$ pointer of the node pointed by the slow pointer to point to the next next node.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head"]) --> A["新建哑结点 dummy 指向 head, slow = dummy, fast = head"]
    A --> B{"fast ≠ null 且 fast.next ≠ null?"}
    B -->|"是"| C["slow 前进 1 步, fast 前进 2 步"]
    C --> B
    B -->|"否"| D["跳过中间节点: slow.next = slow.next.next"]
    D --> Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2095 Delete the Middle Node of a Linked List.js](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/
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
function deleteMiddle(head) {
    const dummy = new ListNode(0, head);
    let [slow, fast] = [
        dummy,
        head
    ];
    while(fast && fast.next){
        slow = slow.next;
        fast = fast.next.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}
```

### Go

> 源码：[2095 Delete the Middle Node of a Linked List.go](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func deleteMiddle(head *ListNode) *ListNode {
	dummy := &ListNode{Val: 0, Next: head}
	slow, fast := dummy, dummy.Next
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
	}
	slow.Next = slow.Next.Next
	return dummy.Next
}
```

### Rust

> 源码：[2095 Delete the Middle Node of a Linked List.rs](./2095%20Delete%20the%20Middle%20Node%20of%20a%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/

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
    pub fn delete_middle(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut slow = 0;
        let mut fast = head.as_ref();

        while let Some(node) = fast {
            if node.next.is_none() {
                break;
            }
            slow += 1;
            fast = node.next.as_ref().unwrap().next.as_ref();
        }

        let mut dummy = Some(Box::new(ListNode { val: 0, next: head }));
        let mut cur = dummy.as_mut();

        for _ in 0..slow {
            cur = cur.unwrap().next.as_mut();
        }

        let node = cur.unwrap();
        node.next = node.next.as_mut().unwrap().next.take();

        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2095](https://leetcode.cn/problems/delete-the-middle-node-of-a-linked-list/description/) · [LeetCode #2095](https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/)。
