# [1721. 交换链表中的节点 (Swapping Nodes in a Linked List)](https://leetcode.cn/problems/swapping-nodes-in-a-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/swapping-nodes-in-a-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/) | 源码：[JavaScript](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.js) · [Go](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.go) · [Rust](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.rs)

## 题目描述

<p>给你链表的头节点 <code>head</code> 和一个整数 <code>k</code> 。</p>

<p><strong>交换</strong> 链表正数第 <code>k</code> 个节点和倒数第 <code>k</code> 个节点的值后，返回链表的头节点（链表 <strong>从 1 开始索引</strong>）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/linked1.jpg" style="width: 722px; height: 202px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5], k = 2
<strong>输出：</strong>[1,4,3,2,5]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [7,9,6,6,7,8,3,0,9,5], k = 5
<strong>输出：</strong>[7,9,6,6,8,7,3,0,9,5]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [1], k = 1
<strong>输出：</strong>[1]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>head = [1,2], k = 1
<strong>输出：</strong>[2,1]
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>head = [1,2,3], k = 2
<strong>输出：</strong>[1,2,3]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目是 <code>n</code></li>
	<li><code>1 <= k <= n <= 10<sup>5</sup></code></li>
	<li><code>0 <= Node.val <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：快慢指针

> **思考**
>
> 要交换正数第 $k$ 个与倒数第 $k$ 个结点的值。先量出长度再二次遍历可行，但可以一次走完。
>
> 快指针先走 $k-1$ 步定位第 $k$ 个结点 $p$；再与慢指针同步前进，快指针到末尾时慢指针恰为倒数第 $k$ 个。
>
> 交换两结点的值后返回头指针。

我们可以先用快指针 $\textit{fast}$ 找到链表的第 $k$ 个节点，用指针 $p$ 指向它。然后我们再用慢指针 $\textit{slow}$ 从链表的头节点出发，快慢指针同时向后移动，当快指针到达链表的最后一个节点时，慢指针 $\textit{slow}$ 恰好指向倒数第 $k$ 个节点，用指针 $q$ 指向它。此时，我们只需要交换 $p$ 和 $q$ 的值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> We swap the values of the $k$-th node from the start and from the end. Measuring the length and walking twice works, but one pass is enough.
>
> Advance a fast pointer $k-1$ steps to the $k$-th node $p$, then move fast and slow together. When fast reaches the tail, slow is the $k$-th from the end.
>
> Swap the two values and return the head.

We can first use a fast pointer `fast` to find the $k$th node of the linked list, and use a pointer `p` to point to it. Then, we use a slow pointer `slow` to start from the head node of the linked list, and move both pointers forward at the same time. When the fast pointer reaches the last node of the linked list, the slow pointer `slow` points to the $k$th node from the end of the linked list, and we use a pointer `q` to point to it. At this point, we only need to swap the values of `p` and `q`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head 与整数 k"]) --> A["初始化快慢指针 fast = head, slow = head"]
    A --> B["fast 先向后移动 k - 1 步，用 p 指向第 k 个节点"]
    B --> C["fast 与 slow 同步每次后移一步"]
    C --> D{"fast.next == null?"}
    D -->|"否"| C
    D -->|"是"| E["此时 slow 指向倒数第 k 个节点，交换 p 与 slow 的值"]
    E --> Z(["返回链表头节点 head"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1721 Swapping Nodes in a Linked List.js](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/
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
function swapNodes(head, k) {
    let [fast, slow] = [
        head,
        head
    ];
    while(--k){
        fast = fast.next;
    }
    const p = fast;
    while(fast.next){
        fast = fast.next;
        slow = slow.next;
    }
    const q = slow;
    [p.val, q.val] = [
        q.val,
        p.val
    ];
    return head;
}
```

### Go

> 源码：[1721 Swapping Nodes in a Linked List.go](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func swapNodes(head *ListNode, k int) *ListNode {
	fast := head
	for ; k > 1; k-- {
		fast = fast.Next
	}
	p := fast
	slow := head
	for fast.Next != nil {
		fast, slow = fast.Next, slow.Next
	}
	q := slow
	p.Val, q.Val = q.Val, p.Val
	return head
}
```

### Rust

> 源码：[1721 Swapping Nodes in a Linked List.rs](./1721%20Swapping%20Nodes%20in%20a%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/

use std::cmp::Ordering;
use std::{iter, mem};

impl Solution {
    fn make_iter(mut head: Option<&mut ListNode>) -> impl Iterator<Item = &mut i32> {
        iter::from_fn(move || {
            head.take().map(|node| {
                let result = &mut node.val;

                head = node.next.as_deref_mut();

                result
            })
        })
    }

    pub fn swap_nodes(head: Option<Box<ListNode>>, k: i32) -> Option<Box<ListNode>> {
        let mut head = head;
        let k = k.cast_unsigned() as usize;
        let n = iter::successors(head.as_deref(), |node| node.next.as_deref()).count();
        let right = n - k;
        let left = k - 1;

        let (left, right) = match left.cmp(&right) {
            Ordering::Less => (left, right),
            Ordering::Equal => return head,
            Ordering::Greater => (right, left),
        };

        let mut iter = Self::make_iter(head.as_deref_mut());

        for _ in 0..left {
            iter.next();
        }

        let left_val = iter.next().unwrap();

        for _ in left + 1..right {
            iter.next();
        }

        mem::swap(left_val, iter.next().unwrap());

        drop(iter);

        head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1721](https://leetcode.cn/problems/swapping-nodes-in-a-linked-list/description/) · [LeetCode #1721](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/)。
