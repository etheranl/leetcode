# [206. 反转链表 (Reverse Linked List)](https://leetcode.cn/problems/reverse-linked-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-linked-list/description/) | 源码：[JavaScript](./206%20Reverse%20Linked%20List.js) · [Go](./206%20Reverse%20Linked%20List.go) · [Rust](./206%20Reverse%20Linked%20List.rs)

## 题目描述

给你单链表的头节点 <code>head</code> ，请你反转链表，并返回反转后的链表。
<div class="original__bRMd">
<div>
<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rev1ex1.jpg" style="width: 542px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5]
<strong>输出：</strong>[5,4,3,2,1]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/rev1ex2.jpg" style="width: 182px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,2]
<strong>输出：</strong>[2,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = []
<strong>输出：</strong>[]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目范围是 <code>[0, 5000]</code></li>
	<li><code>-5000 <= Node.val <= 5000</code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>链表可以选用迭代或递归方式完成反转。你能否用两种方法解决这道题？</p>
</div>
</div>

## 解题思路（中文）

### 方法一：头插法

> **思考**
>
> 把结点依次放入数组再反向重建可行，但只需改指针。头插可在一次遍历中完成反转：当前结点不断插到哑结点之后。
>
> 遍历结束时 $\textit{dummy}.\textit{next}$ 即为新头，空间为常数。

我们创建一个虚拟头节点 $\textit{dummy}$，然后遍历链表，将每个节点依次插入 $\textit{dummy}$ 的下一个节点。遍历结束，返回 $\textit{dummy}.\textit{next}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Head Insertion Method

> **Thinking**
>
> Storing nodes in an array and rebuilding backwards works, but only pointer rewrites are needed. Head insertion reverses the list in one pass: each node is inserted immediately after a dummy.
>
> When the scan ends, $\textit{dummy}.\textit{next}$ is the new head and extra space is constant.

We create a dummy node $\textit{dummy}$, then traverse the linked list and insert each node after the $\textit{dummy}$ node. After traversal, return $\textit{dummy}.\textit{next}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head"]) --> A["初始化 prev = null, cur = head"]
    A --> B{"cur 是否非空?"}
    B -->|"否"| Z(["返回新头节点 prev"])
    B -->|"是"| C["暂存后继 next = cur.next"]
    C --> D["断链反转指向 cur.next = prev"]
    D --> E["整体前移 prev = cur, cur = next"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[206 Reverse Linked List.js](./206%20Reverse%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-linked-list/description/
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
var reverseList = function (head) {
  let prev = null;
  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
};
```

### Go

> 源码：[206 Reverse Linked List.go](./206%20Reverse%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/reverse-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func reverseList(head *ListNode) *ListNode {
	dummy := &ListNode{}
	curr := head
	for curr != nil {
		next := curr.Next
		curr.Next = dummy.Next
		dummy.Next = curr
		curr = next
	}
	return dummy.Next
}
```

### Rust

> 源码：[206 Reverse Linked List.rs](./206%20Reverse%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-linked-list/description/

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
    pub fn reverse_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut head = head;
        let mut pre = None;
        while let Some(mut node) = head {
            head = node.next.take();
            node.next = pre.take();
            pre = Some(node);
        }
        pre
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #206](https://leetcode.cn/problems/reverse-linked-list/description/) · [LeetCode #206](https://leetcode.com/problems/reverse-linked-list/description/)。
