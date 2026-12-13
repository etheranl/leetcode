# [876. 链表的中间结点 (Middle of the Linked List)](https://leetcode.cn/problems/middle-of-the-linked-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/middle-of-the-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/middle-of-the-linked-list/description/) | 源码：[JavaScript](./876%20Middle%20of%20the%20Linked%20List.js) · [Go](./876%20Middle%20of%20the%20Linked%20List.go) · [Rust](./876%20Middle%20of%20the%20Linked%20List.rs)

## 题目描述

<p>给你单链表的头结点 <code>head</code> ，请你找出并返回链表的中间结点。</p>

<p>如果有两个中间结点，则返回第二个中间结点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/lc-midlist1.jpg" style="width: 544px; height: 65px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5]
<strong>输出：</strong>[3,4,5]
<strong>解释：</strong>链表只有一个中间结点，值为 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/lc-midlist2.jpg" style="width: 664px; height: 65px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5,6]
<strong>输出：</strong>[4,5,6]
<strong>解释：</strong>该链表有两个中间结点，值分别为 3 和 4 ，返回第二个结点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表的结点数范围是 <code>[1, 100]</code></li>
	<li><code>1 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：快慢指针

> **思考**
>
> 返回链表中间结点，偶数长度取靠后的那个。先数长度再走一半需要两遍。
>
> 快指针每次两步、慢指针一步，快指针到末尾时慢指针恰在中点。链表很短，一次遍历即可。

我们定义快慢指针 $\textit{fast}$ 和 $\textit{slow}$，初始时均指向链表的头结点。

快指针 $\textit{fast}$ 每次走两步，慢指针 $\textit{slow}$ 每次走一步。当快指针走到链表的尾部时，慢指针所指的结点即为中间结点。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Fast and Slow Pointers

> **Thinking**
>
> Return the middle node, the later one when the length is even. Counting the length then walking half needs two passes.
>
> A fast pointer moves two steps and a slow pointer one; when the fast pointer ends, the slow pointer is at the middle. One walk is enough.

We define two pointers $\textit{fast}$ and $\textit{slow}$, both initially pointing to the head of the linked list.

The fast pointer $\textit{fast}$ moves two steps at a time, while the slow pointer $\textit{slow}$ moves one step at a time. When the fast pointer reaches the end of the linked list, the node pointed to by the slow pointer is the middle node.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["初始化快慢指针 fast = head, slow = head"]
    A --> B{"fast 非空且 fast.next 非空?"}
    B -->|"是"| C["slow 前进 1 步，fast 前进 2 步"]
    C --> B
    B -->|"否"| Z(["返回慢指针所指中间节点 slow"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[876 Middle of the Linked List.js](./876%20Middle%20of%20the%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/middle-of-the-linked-list/description/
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
function middleNode(head) {
    let fast = head, slow = head;
    while(fast != null && fast.next != null){
        fast = fast.next.next;
        slow = slow.next;
    }
    return slow;
}
```

### Go

> 源码：[876 Middle of the Linked List.go](./876%20Middle%20of%20the%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/middle-of-the-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func middleNode(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
	}
	return slow
}
```

### Rust

> 源码：[876 Middle of the Linked List.rs](./876%20Middle%20of%20the%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/middle-of-the-linked-list/description/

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
    pub fn middle_node(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut slow = &head;
        let mut fast = &head;
        while fast.is_some() && fast.as_ref().unwrap().next.is_some() {
            slow = &slow.as_ref().unwrap().next;
            fast = &fast.as_ref().unwrap().next.as_ref().unwrap().next;
        }
        slow.clone()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #876](https://leetcode.cn/problems/middle-of-the-linked-list/description/) · [LeetCode #876](https://leetcode.com/problems/middle-of-the-linked-list/description/)。
