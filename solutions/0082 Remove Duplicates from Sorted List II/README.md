# [82. 删除排序链表中的重复元素 II (Remove Duplicates from Sorted List II)](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/) | 源码：[JavaScript](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.js) · [Go](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.go) · [Rust](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.rs)

## 题目描述

<p>给定一个 <strong>已排序</strong> 的链表的头节点&nbsp;<code>head</code>。</p>

<p>删除原始链表中所有 <strong>重复</strong> 数字的节点，只留下 <strong>不同</strong> 的数字。</p>

<p>返回 <strong>已排序</strong> 的链表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/linkedlist1.jpg" style="height: 142px; width: 500px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,3,4,4,5]
<strong>输出：</strong>[1,2,5]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/linkedlist2.jpg" style="height: 164px; width: 400px;" />
<pre>
<strong>输入：</strong>head = [1,1,1,2,3]
<strong>输出：</strong>[2,3]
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
> 用哈希表统计频次，再重建一条只含出现一次的节点，可以得到答案， $n \le 300$ 时间也足够。这样做没有利用「已排序、重复必然相邻」，还需要 $O(n)$ 额外空间。
>
> 同一值在链表中挤成一段，扫到一段就能决定整段去留。头节点也可能被删除，因此引入哑节点；整段都删时前驱不能跟着前进。为此让 $\textit{pre}$ 停在上一段保留节点， $\textit{cur}$ 滑过当前值段：若 $\textit{pre}.\textit{next}$ 仍是 $\textit{cur}$，说明这段只有一个，前驱前进；否则整段丢弃。

我们先创建一个虚拟头节点 $\textit{dummy}$，令 $\textit{dummy}.\textit{next} = \textit{head}$，然后创建指针 $\textit{pre}$ 指向 $\textit{dummy}$，指针 $\textit{cur}$ 指向 $\textit{head}$，开始遍历链表。

当 $\textit{cur}$ 指向的节点值与 $\textit{cur}.\textit{next}$ 指向的节点值相同时，我们就让 $\textit{cur}$ 不断向后移动，直到 $\textit{cur}$ 指向的节点值与 $\textit{cur}.\textit{next}$ 指向的节点值不相同时，停止移动。此时，我们判断 $\textit{pre}.\textit{next}$ 是否等于 $\textit{cur}$，如果相等，说明 $\textit{pre}$ 与 $\textit{cur}$ 之间没有重复节点，我们就让 $\textit{pre}$ 移动到 $\textit{cur}$ 的位置；否则，说明 $\textit{pre}$ 与 $\textit{cur}$ 之间有重复节点，我们就让 $\textit{pre}.\textit{next}$ 指向 $\textit{cur}.\textit{next}$。然后让 $\textit{cur}$ 继续向后移动。继续上述操作，直到 $\textit{cur}$ 为空，遍历结束。

最后，返回 $\textit{dummy}.\textit{next}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The first idea is count frequencies, then rebuild a list of values that appear once. Correct, and $n \le 300$ is tiny, but that wastes “already sorted, so duplicates are adjacent” and uses extra $O(n)$ space.
>
> The bottleneck is not using adjacency. Equal values form a contiguous run; one pass decides whether the whole run stays.
>
> The head may be deleted, so we need a dummy. And when a run is dropped, the predecessor must not advance into it. Keep $\textit{pre}$ on the last kept node and slide $\textit{cur}$ over the current value: if $\textit{pre}.\textit{next}$ is still $\textit{cur}$, the run has length one and $\textit{pre}$ moves; otherwise skip the whole run.

First, we create a dummy head node $\textit{dummy}$, and set $\textit{dummy}.\textit{next} = \textit{head}$. Then we create a pointer $\textit{pre}$ pointing to $\textit{dummy}$, and a pointer $\textit{cur}$ pointing to $\textit{head}$, and start traversing the linked list.

When the node value pointed by $\textit{cur}$ is the same as the node value pointed by $\textit{cur}.\textit{next}$, we let $\textit{cur}$ keep moving forward until the node value pointed by $\textit{cur}$ is different from the node value pointed by $\textit{cur}.\textit{next}$. At this point, we check whether $\textit{pre}.\textit{next}$ is equal to $\textit{cur}$. If they are equal, it means there are no duplicate nodes between $\textit{pre}$ and $\textit{cur}$, so we move $\textit{pre}$ to the position of $\textit{cur}$; otherwise, it means there are duplicate nodes between $\textit{pre}$ and $\textit{cur}$, so we set $\textit{pre}.\textit{next}$ to $\textit{cur}.\textit{next}$. Then we continue to move $\textit{cur}$ forward. Continue the above operation until $\textit{cur}$ is null, and the traversal ends.

Finally, return $\textit{dummy}.\textit{next}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序链表 head"]) --> A["建哑节点 dummy 指向 head, prev = dummy"]
    A --> B{"cur 与 cur.next 存在?"}
    B -->|"否"| Z(["返回 dummy.next"])
    B -->|"是"| C{"cur.val 等于 cur.next.val?"}
    C -->|"是"| D["滑动 cur 跳过所有同值节点并断开连接"]
    C -->|"否"| E["prev 与 cur 同步后移一位"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[82 Remove Duplicates from Sorted List II.js](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/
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
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next) {
    let cur = prev.next;
    if (cur.next && cur.next.val === cur.val) {
      while (cur.next && cur.next.val === cur.val) cur = cur.next;
      prev.next = cur.next;
    } else prev = cur;
  }
  return dummy.next;
};
```

### Go

> 源码：[82 Remove Duplicates from Sorted List II.go](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func deleteDuplicates(head *ListNode) *ListNode {
	dummy := &ListNode{Next: head}
	pre, cur := dummy, head
	for cur != nil {
		for cur.Next != nil && cur.Next.Val == cur.Val {
			cur = cur.Next
		}
		if pre.Next == cur {
			pre = cur
		} else {
			pre.Next = cur.Next
		}
		cur = cur.Next
	}
	return dummy.Next
}
```

### Rust

> 源码：[82 Remove Duplicates from Sorted List II.rs](./82%20Remove%20Duplicates%20from%20Sorted%20List%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/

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
    pub fn delete_duplicates(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Some(Box::new(ListNode::new(101)));
        let mut pev = dummy.as_mut().unwrap();
        let mut cur = head;
        let mut pre = 101;
        while let Some(mut node) = cur {
            cur = node.next.take();
            if node.val == pre || (cur.is_some() && cur.as_ref().unwrap().val == node.val) {
                pre = node.val;
            } else {
                pre = node.val;
                pev.next = Some(node);
                pev = pev.next.as_mut().unwrap();
            }
        }
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #82](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/description/) · [LeetCode #82](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/)。
