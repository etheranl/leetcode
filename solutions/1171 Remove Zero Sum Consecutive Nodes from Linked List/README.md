# [1171. 从链表中删去总和值为零的连续节点 (Remove Zero Sum Consecutive Nodes from Linked List)](https://leetcode.cn/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/) | 源码：[JavaScript](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.js) · [Go](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.go) · [Rust](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.rs)

## 题目描述

<p>给你一个链表的头节点&nbsp;<code>head</code>，请你编写代码，反复删去链表中由 <strong>总和</strong>&nbsp;值为 <code>0</code> 的连续节点组成的序列，直到不存在这样的序列为止。</p>

<p>删除完毕后，请你返回最终结果链表的头节点。</p>

<p>&nbsp;</p>

<p>你可以返回任何满足题目要求的答案。</p>

<p>（注意，下面示例中的所有序列，都是对&nbsp;<code>ListNode</code>&nbsp;对象序列化的表示。）</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>head = [1,2,-3,3,1]
<strong>输出：</strong>[3,1]
<strong>提示：</strong>答案 [1,2,1] 也是正确的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>head = [1,2,3,-3,4]
<strong>输出：</strong>[1,2,4]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>head = [1,2,3,-3,-2]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给你的链表中可能有 <code>1</code> 到&nbsp;<code>1000</code>&nbsp;个节点。</li>
	<li>对于链表中的每个节点，节点的值：<code>-1000 &lt;= node.val &lt;= 1000</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 连续结点和为 $0$ 当且仅当两处前缀和相等。若每次找到一段就删再重扫，最坏多次遍历。先扫一遍，哈希表记下每个前缀和最后出现的结点；再扫一遍，把 $\textit{cur}.\textit{next}$ 接到该前缀和最后结点的后继，中间段落被一次性跳过。哑结点处理从头开始的零和段。

若链表节点的两个前缀和相等，说明两个前缀和之间的连续节点序列的和为 $0$，那么可以消去这部分连续节点。

我们第一次遍历链表，用哈希表 $\textit{last}$ 记录前缀和以及对应的链表节点，对于同一前缀和 $s$，后面出现的节点覆盖前面的节点。

接下来，我们再次遍历链表，若当前节点 $\textit{cur}$ 的前缀和 $s$ 在 $\textit{last}$ 出现，说明 $\textit{cur}$ 与 $\textit{last}[s]$ 之间的所有节点和为 $0$，我们直接修改 $\textit{cur}$ 的指向，即 $\textit{cur}.\textit{next} = \textit{last}[s].\textit{next}$，这样就删去了这部分和为 $0$ 的连续节点。继续往后遍历，删除所有和为 $0$ 的连续节点。

最后返回链表的头节点 $\textit{dummy}.\textit{next}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> A zero-sum stretch is two equal prefix sums. Deleting one stretch and rescanning can walk the list many times. A first pass stores the last node of each prefix sum; a second pass sets $\textit{cur}.\textit{next}$ to that last node's successor, dropping the middle in one go. A dummy covers a zero-sum prefix at the head.

If two prefix sums of the linked list are equal, it means that the sum of the continuous node sequence between the two prefix sums is $0$, so we can remove this part of the continuous nodes.

We first traverse the linked list and use a hash table $\textit{last}$ to record the prefix sum and the corresponding linked list node. For the same prefix sum $s$, the later node overwrites the previous node.

Next, we traverse the linked list again. If the current node $\textit{cur}$ has a prefix sum $s$ that appears in $\textit{last}$, it means that the sum of all nodes between $\textit{cur}$ and $\textit{last}[s]$ is $0$, so we directly modify the pointer of $\textit{cur}$ to $\textit{last}[s].\textit{next}$, which removes this part of the continuous nodes with a sum of $0$. We continue to traverse and delete all continuous nodes with a sum of $0$.

Finally, we return the head node of the linked list $\textit{dummy}.\textit{next}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["创建哑节点 dummy 并初始化前缀和表 last"]
    A --> B["第一遍遍历累加和 s 并覆盖存入 last[s] = cur"]
    B --> C["第二遍从 dummy 重新累加前缀和 s"]
    C --> D["令 cur.next = last[s].next 跳过零和区间"]
    D --> E{"cur 到达链表尾?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1171 Remove Zero Sum Consecutive Nodes from Linked List.js](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/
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
function removeZeroSumSublists(head) {
    const dummy = new ListNode(0, head);
    const last = new Map();
    let s = 0;
    for(let cur = dummy; cur; cur = cur.next){
        s += cur.val;
        last.set(s, cur);
    }
    s = 0;
    for(let cur = dummy; cur; cur = cur.next){
        s += cur.val;
        cur.next = last.get(s).next;
    }
    return dummy.next;
}
```

### Go

> 源码：[1171 Remove Zero Sum Consecutive Nodes from Linked List.go](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func removeZeroSumSublists(head *ListNode) *ListNode {
	dummy := &ListNode{0, head}
	last := map[int]*ListNode{}
	cur := dummy
	s := 0
	for cur != nil {
		s += cur.Val
		last[s] = cur
		cur = cur.Next
	}
	s = 0
	cur = dummy
	for cur != nil {
		s += cur.Val
		cur.Next = last[s].Next
		cur = cur.Next
	}
	return dummy.Next
}
```

### Rust

> 源码：[1171 Remove Zero Sum Consecutive Nodes from Linked List.rs](./1171%20Remove%20Zero%20Sum%20Consecutive%20Nodes%20from%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/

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
    pub fn remove_zero_sum_sublists(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let dummy = Some(Box::new(ListNode { val: 0, next: head }));
        let mut last = std::collections::HashMap::new();
        let mut s = 0;
        let mut p = dummy.as_ref();
        while let Some(node) = p {
            s += node.val;
            last.insert(s, node);
            p = node.next.as_ref();
        }

        let mut dummy = Some(Box::new(ListNode::new(0)));
        let mut q = dummy.as_mut();
        s = 0;
        while let Some(cur) = q {
            s += cur.val;
            if let Some(node) = last.get(&s) {
                cur.next = node.next.clone();
            }
            q = cur.next.as_mut();
        }
        dummy.unwrap().next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1171](https://leetcode.cn/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/) · [LeetCode #1171](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/)。
