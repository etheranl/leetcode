# [1836. 从未排序的链表中移除重复元素 (Remove Duplicates From an Unsorted Linked List) 🔒](https://leetcode.cn/problems/remove-duplicates-from-an-unsorted-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicates-from-an-unsorted-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/) | 源码：[JavaScript](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.js) · [Go](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.go) · [Rust](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.rs)

## 题目描述

<p>给定一个链表的第一个节点 <code>head</code> ，找到链表中所有出现<strong>多于一次</strong>的元素，并删除这些元素所在的节点。</p>

<p>返回删除后的链表。</p>

<p> </p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/tmp-linked-list.jpg" style="width: 422px; height: 222px;">
<pre><strong>输入:</strong> head = [1,2,3,2]
<strong>输出:</strong> [1,3]
<strong>解释:</strong> 2 在链表中出现了两次，所以所有的 2 都需要被删除。删除了所有的 2 之后，我们还剩下 [1,3] 。
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/tmp-linked-list-1.jpg" style="width: 422px; height: 151px;">
<pre><strong>输入:</strong> head = [2,1,1,2]
<strong>输出:</strong> []
<strong>解释:</strong> 2 和 1 都出现了两次。所有元素都需要被删除。
</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/tmp-linked-list-2.jpg" style="width: 500px; height: 142px;">
<pre><strong>输入:</strong> head = [3,2,2,1,3,2,4]
<strong>输出:</strong> [1,4]
<strong>解释: </strong>3 出现了两次，且 2 出现了三次。移除了所有的 3 和 2 后，我们还剩下 [1,4] 。
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li>链表中节点个数的范围是 <code>[1, 10<sup>5</sup>]</code></li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 无序链表中凡是值出现超过一次的节点全部删除。一遍遍历无法同时知道全局频次，且链表不能随机访问。
>
> 先扫描一遍用哈希表计数，再扫描一遍跳过 $\textit{cnt}>1$ 的节点。哑结点简化头节点被删的情形。

我们可以用哈希表 $\textit{cnt}$ 统计链表中每个元素出现的次数，然后遍历链表，删除出现次数大于 1 的元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Every value that occurs more than once must be removed from an unsorted list. A single pass cannot know global frequencies, and the list is not random-access.
>
> Count values in one walk, then walk again skipping nodes with $\textit{cnt}>1$. A dummy head covers deletions at the front.

We can use a hash table $\textit{cnt}$ to count the number of occurrences of each element in the linked list, and then traverse the linked list to delete elements that appear more than once.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["首遍扫描并用哈希表 cnt 统计节点值频次"]
    A --> B["建哑结点 dummy 接 head, 双指针 pre/cur 扫描"]
    B --> C{"cnt[cur.val] 大于 1?"}
    C -->|"是"| D["跳过重复节点 pre.next = cur.next"]
    C -->|"否"| E["保留并推进 pre = cur"]
    D --> B
    E --> B
    B -->|"到表尾"| Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1836 Remove Duplicates From an Unsorted Linked List.js](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/
 */

function deleteDuplicatesUnsorted(head) {
    const cnt = new Map();
    for(let cur = head; cur; cur = cur.next){
        const x = cur.val;
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const dummy = new ListNode(0, head);
    for(let pre = dummy, cur = head; cur; cur = cur.next){
        if (cnt.get(cur.val) > 1) {
            pre.next = cur.next;
        } else {
            pre = cur;
        }
    }
    return dummy.next;
}
```

### Go

> 源码：[1836 Remove Duplicates From an Unsorted Linked List.go](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func deleteDuplicatesUnsorted(head *ListNode) *ListNode {
	cnt := map[int]int{}
	for cur := head; cur != nil; cur = cur.Next {
		cnt[cur.Val]++
	}
	dummy := &ListNode{0, head}
	for pre, cur := dummy, head; cur != nil; cur = cur.Next {
		if cnt[cur.Val] > 1 {
			pre.Next = cur.Next
		} else {
			pre = cur
		}
	}
	return dummy.Next
}
```

### Rust

> 源码：[1836 Remove Duplicates From an Unsorted Linked List.rs](./1836%20Remove%20Duplicates%20From%20an%20Unsorted%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/

use std::collections::HashMap;

impl Solution {
    pub fn delete_duplicates_unsorted(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut cur_ref = head.as_ref();
        while let Some(node) = cur_ref {
            *cnt.entry(node.val).or_insert(0) += 1;
            cur_ref = node.next.as_ref();
        }

        let mut dummy = Box::new(ListNode::new(0));
        let mut tail = &mut dummy;
        let mut cur = head;
        while let Some(mut node) = cur {
            cur = node.next.take();
            if cnt[&node.val] == 1 {
                tail.next = Some(node);
                tail = tail.next.as_mut().unwrap();
            }
        }
        dummy.next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1836](https://leetcode.cn/problems/remove-duplicates-from-an-unsorted-linked-list/description/) · [LeetCode #1836](https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/)。
