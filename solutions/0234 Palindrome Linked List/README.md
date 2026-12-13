# [234. 回文链表 (Palindrome Linked List)](https://leetcode.cn/problems/palindrome-linked-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-linked-list/description/) | 源码：[JavaScript](./234%20Palindrome%20Linked%20List.js) · [Go](./234%20Palindrome%20Linked%20List.go) · [Rust](./234%20Palindrome%20Linked%20List.rs)

## 题目描述

<p>给你一个单链表的头节点 <code>head</code> ，请你判断该链表是否为<span data-keyword="palindrome-sequence">回文链表</span>。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pal1linked-list.jpg" style="width: 422px; height: 62px;" />
<pre>
<strong>输入：</strong>head = [1,2,2,1]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/pal2linked-list.jpg" style="width: 182px; height: 62px;" />
<pre>
<strong>输入：</strong>head = [1,2]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数目在范围<code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 9</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能否用&nbsp;<code>O(n)</code> 时间复杂度和 <code>O(1)</code> 空间复杂度解决此题？</p>

## 解题思路（中文）

### 方法一：快慢指针

> **思考**
>
> 放入数组再比较首尾可行，但要求常数空间。回文关于中点对称，可先找中点、反转后半，再与前半逐一比较。
>
> 快慢指针定位中点后原地反转后半段，比较结束后不必恢复。

我们可以先用快慢指针找到链表的中点，接着反转右半部分的链表。然后同时遍历前后两段链表，若前后两段链表节点对应的值不等，说明不是回文链表，否则说明是回文链表。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Fast and Slow Pointers

> **Thinking**
>
> Copying values into an array works, but we want constant extra space. A palindrome is symmetric about the midpoint, so we find the middle, reverse the second half, and compare.
>
> Slow/fast pointers locate the mid; the second half is reversed in place and compared with the first half.

We can use fast and slow pointers to find the middle of the linked list, then reverse the right half of the list. After that, we traverse both halves simultaneously, checking if the corresponding node values are equal. If any pair of values is unequal, it's not a palindrome linked list; otherwise, it is a palindrome linked list.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头结点 head"]) --> A["快慢指针同步前行定位链表中点 slow"]
    A --> B["从 slow 起原地反转后半段链表"]
    B --> C["设指针 p1 指向 head, p2 指向反转后新头"]
    C --> D{"p2 非空且 p1.val == p2.val ?"}
    D -->|"是"| E["p1 与 p2 同时后移继续比较"]
    E --> D
    D -->|"值不等"| F(["返回 false"])
    D -->|"p2 走完"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[234 Palindrome Linked List.js](./234%20Palindrome%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-linked-list/description/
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
 * @return {boolean}
 */
var isPalindrome = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let prev = null;
  while (slow) {
    const next = slow.next;
    slow.next = prev;
    prev = slow;
    slow = next;
  }
  for (let a = head, b = prev; b; a = a.next, b = b.next) if (a.val !== b.val) return false;
  return true;
};
```

### Go

> 源码：[234 Palindrome Linked List.go](./234%20Palindrome%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func isPalindrome(head *ListNode) bool {
	slow, fast := head, head.Next
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
	}
	var pre *ListNode
	cur := slow.Next
	for cur != nil {
		t := cur.Next
		cur.Next = pre
		pre = cur
		cur = t
	}
	for pre != nil {
		if pre.Val != head.Val {
			return false
		}
		pre, head = pre.Next, head.Next
	}
	return true
}
```

### Rust

> 源码：[234 Palindrome Linked List.rs](./234%20Palindrome%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-linked-list/description/

use std::{iter, mem};

impl Solution {
    pub fn is_palindrome(head: Option<Box<ListNode>>) -> bool {
        let mut head = head;
        let length = iter::successors(head.as_deref(), |node| node.next.as_deref()).count();
        let half = length / 2;
        let mut reversed = None;

        for _ in 0..half {
            let mut node = head.unwrap();

            head = mem::replace(&mut node.next, reversed);
            reversed = Some(node);
        }

        if length % 2 != 0 {
            head = head.unwrap().next;
        }

        reversed == head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #234](https://leetcode.cn/problems/palindrome-linked-list/description/) · [LeetCode #234](https://leetcode.com/problems/palindrome-linked-list/description/)。
