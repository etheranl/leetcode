# [21. 合并两个有序链表 (Merge Two Sorted Lists)](https://leetcode.cn/problems/merge-two-sorted-lists/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-two-sorted-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-two-sorted-lists/description/) | 源码：[JavaScript](./21%20Merge%20Two%20Sorted%20Lists.js) · [Go](./21%20Merge%20Two%20Sorted%20Lists.go) · [Rust](./21%20Merge%20Two%20Sorted%20Lists.rs)

## 题目描述

<p>将两个升序链表合并为一个新的 <strong>升序</strong> 链表并返回。新链表是通过拼接给定的两个链表的所有节点组成的。 </p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/merge_ex1.jpg" style="width: 662px; height: 302px;" />
<pre>
<strong>输入：</strong>l1 = [1,2,4], l2 = [1,3,4]
<strong>输出：</strong>[1,1,2,3,4,4]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>l1 = [], l2 = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>l1 = [], l2 = [0]
<strong>输出：</strong>[0]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>两个链表的节点数目范围是 <code>[0, 50]</code></li>
	<li><code>-100 <= Node.val <= 100</code></li>
	<li><code>l1</code> 和 <code>l2</code> 均按 <strong>非递减顺序</strong> 排列</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 两条链表均已按非递减排列。若取出全部节点值再排序并重建，时间复杂度为 $O((m+n) \log(m+n))$，且没有利用有序这一条件。
>
> 合并时，答案的下一个节点必为当前两个头结点中的较小者。选定之后，剩余部分仍是两条有序链表，与原问题同构；若其中一侧已空，则另一侧整段即为剩余结果。
>
> 因此问题具有最优子结构，可以用递归求解：每次留下较小的头，再合并两条剩余链表。递归深度与节点总数同阶，本题长度不超过 $50$，额外空间 $O(m+n)$ 可以接受。

我们先判断链表 $l_1$ 和 $l_2$ 是否为空，若其中一个为空，则返回另一个链表。否则，我们比较 $l_1$ 和 $l_2$ 的头节点：

- 若 $l_1$ 的头节点的值小于等于 $l_2$ 的头节点的值，则递归调用函数 $\textit{mergeTwoLists}(l_1.\textit{next}, l_2)$，并将 $l_1$ 的头节点与返回的链表头节点相连，返回 $l_1$ 的头节点。
- 否则，递归调用函数 $\textit{mergeTwoLists}(l_1, l_2.\textit{next})$，并将 $l_2$ 的头节点与返回的链表头节点相连，返回 $l_2$ 的头节点。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为两个链表的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The first idea is to dump both lists into an array, sort, and rebuild. Total length is at most $100$, so it would pass, but it throws away the fact that both lists are already sorted.
>
> The bottleneck is unnecessary reordering: each step only needs the smaller of the two heads. After taking it, what remains is still two sorted lists — the same problem, one node smaller.
>
> Compare the heads of $l_1$ and $l_2$; keep the smaller one and hang the merge of the rest on its $\textit{next}$. When one list is empty, the other is the answer as-is.
>
> Recursion depth equals the number of nodes. Lengths here are tiny, so $O(m+n)$ stack space is fine.

First, we judge whether the linked lists $l_1$ and $l_2$ are empty. If one of them is empty, we return the other linked list. Otherwise, we compare the head nodes of $l_1$ and $l_2$:

- If the value of the head node of $l_1$ is less than or equal to the value of the head node of $l_2$, we recursively call the function $\textit{mergeTwoLists}(l_1.\textit{next}, l_2)$, and connect the head node of $l_1$ with the returned linked list head node, and return the head node of $l_1$.
- Otherwise, we recursively call the function $\textit{mergeTwoLists}(l_1, l_2.\textit{next})$, and connect the head node of $l_2$ with the returned linked list head node, and return the head node of $l_2$.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the two linked lists respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序链表 l1 与 l2"]) --> A{"l1 或 l2 为空?"}
    A -->|"是"| B(["返回非空一侧链表"])
    A -->|"否"| C{"l1.val ≤ l2.val?"}
    C -->|"是"| D["l1.next = 合并(l1.next, l2)"]
    C -->|"否"| E["l2.next = 合并(l1, l2.next)"]
    D --> F(["返回 l1"])
    E --> G(["返回 l2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[21 Merge Two Sorted Lists.js](./21%20Merge%20Two%20Sorted%20Lists.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/merge-two-sorted-lists/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function (list1, list2) {
  const dummy = new ListNode(0);
  let cur = dummy;
  while (list1 && list2) {
    if (list1.val <= list2.val) {
      cur.next = list1;
      list1 = list1.next;
    } else {
      cur.next = list2;
      list2 = list2.next;
    }
    cur = cur.next;
  }
  cur.next = list1 || list2;
  return dummy.next;
};
```

### Go

> 源码：[21 Merge Two Sorted Lists.go](./21%20Merge%20Two%20Sorted%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/merge-two-sorted-lists/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
	if list1 == nil {
		return list2
	}
	if list2 == nil {
		return list1
	}
	if list1.Val <= list2.Val {
		list1.Next = mergeTwoLists(list1.Next, list2)
		return list1
	} else {
		list2.Next = mergeTwoLists(list1, list2.Next)
		return list2
	}
}
```

### Rust

> 源码：[21 Merge Two Sorted Lists.rs](./21%20Merge%20Two%20Sorted%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-two-sorted-lists/description/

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
    pub fn merge_two_lists(
        list1: Option<Box<ListNode>>,
        list2: Option<Box<ListNode>>,
    ) -> Option<Box<ListNode>> {
        match (list1, list2) {
            (None, None) => None,
            (Some(list), None) => Some(list),
            (None, Some(list)) => Some(list),
            (Some(mut list1), Some(mut list2)) => {
                if list1.val < list2.val {
                    list1.next = Self::merge_two_lists(list1.next, Some(list2));
                    Some(list1)
                } else {
                    list2.next = Self::merge_two_lists(Some(list1), list2.next);
                    Some(list2)
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #21](https://leetcode.cn/problems/merge-two-sorted-lists/description/) · [LeetCode #21](https://leetcode.com/problems/merge-two-sorted-lists/description/)。
