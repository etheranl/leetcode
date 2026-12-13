# [2046. 给按照绝对值排序的链表排序 (Sort Linked List Already Sorted Using Absolute Values) 🔒](https://leetcode.cn/problems/sort-linked-list-already-sorted-using-absolute-values/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-linked-list-already-sorted-using-absolute-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/) | 源码：[JavaScript](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.js) · [Go](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.go) · [Rust](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.rs)

## 题目描述

给你一个链表的头结点&nbsp;<code>head</code>&nbsp;，这个链表是根据结点的<strong>绝对值</strong>进行<strong>升序</strong>排序, 返回重新根据<strong>节点的值</strong>进行<strong>升序</strong>排序的链表。
<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img src="./images/image-20211017201240-3.png" style="width: 621px; height: 250px;">
<pre><strong>输入:</strong> head = [0,2,-5,5,10,-10]
<strong>输出:</strong> [-10,-5,0,2,5,10]
<strong>解释:</strong>
根据结点的值的绝对值排序的链表是 [0,2,-5,5,10,-10].
根据结点的值排序的链表是 [-10,-5,0,2,5,10].
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/image-20211017201318-4.png" style="width: 338px; height: 250px;"></p>

<pre><strong>输入:</strong> head = [0,1,2]
<strong>输出:</strong> [0,1,2]
<strong>解释:</strong>
这个链表已经是升序的了。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入:</strong> head = [1]
<strong>输出:</strong> [1]
<strong>解释:</strong>
这个链表已经是升序的了。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>链表节点数的范围是&nbsp;<code>[1, 10<sup>5</sup>]</code>.</li>
	<li><code>-5000 &lt;= Node.val &lt;= 5000</code></li>
	<li><code>head</code>&nbsp;是根据结点绝对值升序排列好的链表.</li>
</ul>

<p>&nbsp;</p>
<strong>进阶:</strong>

<ul>
	<li>你可以在<code>O(n)</code>的时间复杂度之内解决这个问题吗?</li>
</ul>

## 解题思路（中文）

### 方法一：头插法

> **思考**
>
> 链表已按绝对值有序，负值在原相对次序下应被整体移到最前并倒序。一次遍历即可：遇到负数则头插到当前头之前，非负则指针顺移。
>
> 空间 $O(1)$，不必收集后重排。

我们先默认第一个点已经排序完毕，然后从第二个点开始，遇到值为负数的节点，采用头插法；非负数，则继续往下遍历即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Head Insertion Method

> **Thinking**
>
> The list is sorted by absolute value, so negatives must move to the front in reverse of their encounter order. One pass suffices: head-insert a negative node; advance on non-negatives.
>
> $O(1)$ extra memory; no array rebuild.

We first assume that the first node is already sorted. Starting from the second node, when we encounter a node with a negative value, we use the head insertion method. For non-negative values, we continue to traverse down.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入按绝对值排序的链表 head"]) --> A["令 prev = head, curr = head.next"]
    A --> B{"curr ≠ null?"}
    B -->|"否"| Z(["返回排序后链表头 head"])
    B -->|"是"| C{"curr.val 小于 0?"}
    C -->|"是"| D["摘除 curr 并头插至 head 前, 更新 head = curr"]
    C -->|"否"| E["指针顺移: prev = curr, curr = curr.next"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2046 Sort Linked List Already Sorted Using Absolute Values.js](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/
 */

function sortLinkedList(head) {
    let [prev, curr] = [
        head,
        head.next
    ];
    while(curr !== null){
        if (curr.val < 0) {
            const t = curr.next;
            prev.next = t;
            curr.next = head;
            head = curr;
            curr = t;
        } else {
            [prev, curr] = [
                curr,
                curr.next
            ];
        }
    }
    return head;
}
```

### Go

> 源码：[2046 Sort Linked List Already Sorted Using Absolute Values.go](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.go)

```go
// @desc see:https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func sortLinkedList(head *ListNode) *ListNode {
	prev, curr := head, head.Next
	for curr != nil {
		if curr.Val < 0 {
			t := curr.Next
			prev.Next = t
			curr.Next = head
			head = curr
			curr = t
		} else {
			prev, curr = curr, curr.Next
		}
	}
	return head
}
```

### Rust

> 源码：[2046 Sort Linked List Already Sorted Using Absolute Values.rs](./2046%20Sort%20Linked%20List%20Already%20Sorted%20Using%20Absolute%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/

impl Solution {
    pub fn sort_linked_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut neg_head: Option<Box<ListNode>> = None;
        let mut pos_dummy = Box::new(ListNode { val: 0, next: None });
        let mut pos_tail = &mut pos_dummy;
        let mut curr = head;
        while let Some(mut node) = curr {
            curr = node.next.take();
            if node.val < 0 {
                node.next = neg_head;
                neg_head = Some(node);
            } else {
                pos_tail.next = Some(node);
                pos_tail = pos_tail.next.as_mut().unwrap();
            }
        }
        if neg_head.is_none() {
            return pos_dummy.next;
        }
        let mut tail = &mut neg_head;
        while let Some(node) = tail {
            if node.next.is_none() {
                node.next = pos_dummy.next;
                break;
            }
            tail = &mut node.next;
        }
        neg_head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2046](https://leetcode.cn/problems/sort-linked-list-already-sorted-using-absolute-values/description/) · [LeetCode #2046](https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/)。
