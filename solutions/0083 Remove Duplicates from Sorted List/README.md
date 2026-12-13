# [83. 删除排序链表中的重复元素 (Remove Duplicates from Sorted List)](https://leetcode.cn/problems/remove-duplicates-from-sorted-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicates-from-sorted-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/) | 源码：[JavaScript](./83%20Remove%20Duplicates%20from%20Sorted%20List.js) · [Go](./83%20Remove%20Duplicates%20from%20Sorted%20List.go) · [Rust](./83%20Remove%20Duplicates%20from%20Sorted%20List.rs)

## 题目描述

<p>给定一个已排序的链表的头<meta charset="UTF-8" />&nbsp;<code>head</code>&nbsp;，&nbsp;<em>删除所有重复的元素，使每个元素只出现一次</em>&nbsp;。返回 <em>已排序的链表</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/list1.jpg" style="height: 160px; width: 200px;" />
<pre>
<strong>输入：</strong>head = [1,1,2]
<strong>输出：</strong>[1,2]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/list2.jpg" style="height: 123px; width: 300px;" />
<pre>
<strong>输入：</strong>head = [1,1,2,3,3]
<strong>输出：</strong>[1,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数目在范围 <code>[0, 300]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
	<li>题目数据保证链表已经按升序 <strong>排列</strong></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 放入集合再重建链表可以得到答案， $n \le 300$ 时间足够，但没有利用有序、重复相邻的性质，还需要额外空间。
>
> 同一值挤在一起，只需把 $\textit{cur}.\textit{next}$ 跳过相同值，不必另开链表。与上一题不同，本题要保留第一次出现的节点，因此单指针走一遍即可：相等则删除下一个，不等才前进。头节点一定保留，无需哑节点。

我们用一个指针 $\textit{cur}$ 来遍历链表。如果当前 $\textit{cur}$ 与 $\textit{cur}.\textit{next}$ 对应的元素相同，我们就将 $\textit{cur}$ 的 $\textit{next}$ 指针指向 $\textit{cur}$ 的下下个节点。否则，说明链表中 $\textit{cur}$ 对应的元素是不重复的，因此可以将 $\textit{cur}$ 指针移动到下一个节点。

遍历结束后，返回链表的头节点即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The first idea is dump values into a set and rebuild. Correct, and $n \le 300$ is tiny, but that ignores sorted adjacency and uses extra space.
>
> The bottleneck is not rewriting links in place. Duplicates sit next to each other, so skipping $\textit{cur}.\textit{next}$ when values match is enough.
>
> Unlike the previous problem, we keep the first occurrence. A single pointer walk: drop the next node when equal, advance only when different. The head is always kept, so no dummy is needed.

We use a pointer $\textit{cur}$ to traverse the linked list. If the element corresponding to the current $\textit{cur}$ is the same as the element corresponding to $\textit{cur}.\textit{next}$, we set the $\textit{next}$ pointer of $\textit{cur}$ to point to the next node of $\textit{cur}.\textit{next}$. Otherwise, it means that the element corresponding to $\textit{cur}$ in the linked list is not duplicated, so we can move the $\textit{cur}$ pointer to the next node.

After the traversal ends, return the head node of the linked list.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序链表 head"]) --> A["初始化指针 cur = head"]
    A --> B{"cur 与 cur.next 均非空?"}
    B -->|"否"| Z(["返回 head"])
    B -->|"是"| C{"cur.val 等于 cur.next.val?"}
    C -->|"是"| D["跳过后继 cur.next = cur.next.next"]
    C -->|"否"| E["指针后移 cur = cur.next"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[83 Remove Duplicates from Sorted List.js](./83%20Remove%20Duplicates%20from%20Sorted%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/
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
var deleteDuplicates = function (head) {
  let cur = head;
  while (cur && cur.next) {
    if (cur.next.val === cur.val) cur.next = cur.next.next;
    else cur = cur.next;
  }
  return head;
};
```

### Go

> 源码：[83 Remove Duplicates from Sorted List.go](./83%20Remove%20Duplicates%20from%20Sorted%20List.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func deleteDuplicates(head *ListNode) *ListNode {
	cur := head
	for cur != nil && cur.Next != nil {
		if cur.Val == cur.Next.Val {
			cur.Next = cur.Next.Next
		} else {
			cur = cur.Next
		}
	}
	return head
}
```

### Rust

> 源码：[83 Remove Duplicates from Sorted List.rs](./83%20Remove%20Duplicates%20from%20Sorted%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/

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
    pub fn delete_duplicates(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Some(Box::new(ListNode::new(i32::MAX)));
        let mut p = &mut dummy;

        let mut current = head;
        while let Some(mut node) = current {
            current = node.next.take();
            if p.as_mut().unwrap().val != node.val {
                p.as_mut().unwrap().next = Some(node);
                p = &mut p.as_mut().unwrap().next;
            }
        }
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #83](https://leetcode.cn/problems/remove-duplicates-from-sorted-list/description/) · [LeetCode #83](https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/)。
