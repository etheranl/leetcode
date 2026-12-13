# [203. 移除链表元素 (Remove Linked List Elements)](https://leetcode.cn/problems/remove-linked-list-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-linked-list-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-linked-list-elements/description/) | 源码：[JavaScript](./203%20Remove%20Linked%20List%20Elements.js) · [Go](./203%20Remove%20Linked%20List%20Elements.go) · [Rust](./203%20Remove%20Linked%20List%20Elements.rs)

## 题目描述

给你一个链表的头节点 <code>head</code> 和一个整数 <code>val</code> ，请你删除链表中所有满足 <code>Node.val == val</code> 的节点，并返回 <strong>新的头节点</strong> 。
<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/removelinked-list.jpg" style="width: 500px; height: 142px;" />
<pre>
<strong>输入：</strong>head = [1,2,6,3,4,5,6], val = 6
<strong>输出：</strong>[1,2,3,4,5]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [], val = 1
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [7,7,7,7], val = 7
<strong>输出：</strong>[]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>列表中的节点数目在范围 <code>[0, 10<sup>4</sup>]</code> 内</li>
	<li><code>1 <= Node.val <= 50</code></li>
	<li><code>0 <= val <= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删除值为 $\textit{val}$ 的结点只需改前驱指针，但头结点本身可能被删，直接维护 $\textit{head}$ 要分多种情况。
>
> 为此在链表前加哑结点，用 $\textit{pre}$ 观察后继：若后继值等于 $\textit{val}$ 则跳过该结点，否则前进。最后返回 $\textit{dummy}.\textit{next}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Removing nodes with value $\textit{val}$ is a predecessor-pointer update, but the head itself may be deleted, so special-casing $\textit{head}$ is messy.
>
> A dummy node in front lets $\textit{pre}$ inspect its successor: skip it when the value matches, otherwise advance. Return $\textit{dummy}.\textit{next}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与目标值 val"]) --> A["建哑节点 dummy 指向 head, 设 pre = dummy"]
    A --> B{"pre.next 是否非空?"}
    B -->|"否"| Z(["返回 dummy.next"])
    B -->|"是"| C{"pre.next.val 等于 val?"}
    C -->|"是"| D["跳过该节点: pre.next = pre.next.next"]
    C -->|"否"| E["正常后移: pre = pre.next"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[203 Remove Linked List Elements.js](./203%20Remove%20Linked%20List%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-linked-list-elements/description/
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
 * @param {number} val
 * @return {ListNode}
 */
var removeElements = function (head, val) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next) {
    if (prev.next.val === val) prev.next = prev.next.next;
    else prev = prev.next;
  }
  return dummy.next;
};
```

### Go

> 源码：[203 Remove Linked List Elements.go](./203%20Remove%20Linked%20List%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/remove-linked-list-elements/description/

func removeElements(head *ListNode, val int) *ListNode {
	dummy := new(ListNode)
	dummy.Next = head
	p := dummy
	for p.Next != nil {
		if p.Next.Val == val {
			p.Next = p.Next.Next
		} else {
			p = p.Next
		}
	}
	return dummy.Next
}
```

### Rust

> 源码：[203 Remove Linked List Elements.rs](./203%20Remove%20Linked%20List%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-linked-list-elements/description/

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
    pub fn remove_elements(head: Option<Box<ListNode>>, val: i32) -> Option<Box<ListNode>> {
        let mut dummy = Box::new(ListNode { val: 0, next: head });
        let mut cur = &mut dummy;
        while let Some(mut node) = cur.next.take() {
            if node.val == val {
                cur.next = node.next.take();
            } else {
                cur.next = Some(node);
                cur = cur.next.as_mut().unwrap();
            }
        }
        dummy.next.take()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #203](https://leetcode.cn/problems/remove-linked-list-elements/description/) · [LeetCode #203](https://leetcode.com/problems/remove-linked-list-elements/description/)。
