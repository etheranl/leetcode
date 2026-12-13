# [147. 对链表进行插入排序 (Insertion Sort List)](https://leetcode.cn/problems/insertion-sort-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/insertion-sort-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insertion-sort-list/description/) | 源码：[JavaScript](./147%20Insertion%20Sort%20List.js) · [Go](./147%20Insertion%20Sort%20List.go) · [Rust](./147%20Insertion%20Sort%20List.rs)

## 题目描述

<p>给定单个链表的头<meta charset="UTF-8" />&nbsp;<code>head</code>&nbsp;，使用 <strong>插入排序</strong> 对链表进行排序，并返回&nbsp;<em>排序后链表的头</em>&nbsp;。</p>

<p><strong>插入排序</strong>&nbsp;算法的步骤:</p>

<ol>
	<li>插入排序是迭代的，每次只移动一个元素，直到所有元素可以形成一个有序的输出列表。</li>
	<li>每次迭代中，插入排序只从输入数据中移除一个待排序的元素，找到它在序列中适当的位置，并将其插入。</li>
	<li>重复直到所有输入数据插入完为止。</li>
</ol>

<p>下面是插入排序算法的一个图形示例。部分排序的列表(黑色)最初只包含列表中的第一个元素。每次迭代时，从输入数据中删除一个元素(红色)，并就地插入已排序的列表中。</p>

<p>对链表进行插入排序。</p>

<p><img alt="" src="./images/1724130387-qxfMwx-Insertion-sort-example-300px.gif" /></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1724130414-QbPAjl-image.png" /></p>

<pre>
<strong>输入:</strong> head = [4,2,1,3]
<strong>输出:</strong> [1,2,3,4]</pre>

<p><strong>示例&nbsp;2：</strong></p>

<p><img alt="" src="./images/1724130432-zoOvdI-image.png" /></p>

<pre>
<strong>输入:</strong> head = [-1,5,3,4,0]
<strong>输出:</strong> [-1,0,3,4,5]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li>列表中的节点数在&nbsp;<code>[1, 5000]</code>范围内</li>
	<li><code>-5000 &lt;= Node.val &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对链表做插入排序。 $n\le 5000$，平方时间可以接受。数组排序再重建链表不是题目要求的插入过程。
>
> 已排序前缀用 $\textit{pre}$ 盯着末尾：当前值更大则直接延长；否则从哑节点起找到第一个大于它的位置，把节点摘下插入。哑节点避免头部插入的分支。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Insertion-sort a list. $n\le 5000$, so quadratic time is fine. Sorting an array and rebuilding the list is not insertion sort.
>
> $\textit{pre}$ marks the end of the sorted prefix. If the current value is larger, extend the prefix; otherwise walk from a dummy to the first larger node and splice it in. The dummy removes the head-insertion special case.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head"]) --> A["建哑节点 dummy, cur = head"]
    A --> B{"cur 是否非空?"}
    B -->|"否"| Z(["返回 dummy.next"])
    B -->|"是"| C["从 dummy 起找首个大于 cur.val 的前驱 pre"]
    C --> D["摘下 cur 并插入 pre 之后"]
    D --> E["cur 前进到原下一节点"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[147 Insertion Sort List.js](./147%20Insertion%20Sort%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insertion-sort-list/description/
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
var insertionSortList = function (head) {
  const dummy = new ListNode(-Infinity);
  let cur = head;
  while (cur) {
    const next = cur.next;
    let prev = dummy;
    while (prev.next && prev.next.val <= cur.val) prev = prev.next;
    cur.next = prev.next;
    prev.next = cur;
    cur = next;
  }
  return dummy.next;
};
```

### Go

> 源码：[147 Insertion Sort List.go](./147%20Insertion%20Sort%20List.go)

```go
// @desc see:https://leetcode.com/problems/insertion-sort-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func insertionSortList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}
	dummy := &ListNode{head.Val, head}
	pre, cur := dummy, head
	for cur != nil {
		if pre.Val <= cur.Val {
			pre = cur
			cur = cur.Next
			continue
		}
		p := dummy
		for p.Next.Val <= cur.Val {
			p = p.Next
		}
		t := cur.Next
		cur.Next = p.Next
		p.Next = cur
		pre.Next = t
		cur = t
	}
	return dummy.Next
}
```

### Rust

> 源码：[147 Insertion Sort List.rs](./147%20Insertion%20Sort%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/insertion-sort-list/description/

use std::mem;

impl Solution {
    pub fn insertion_sort_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut result: Option<Box<ListNode>> = None;
        let mut head = head;

        while let Some(mut node) = head {
            let mut target = &mut result;

            head = node.next.take();

            loop {
                if let Some(target_node) = target {
                    if target_node.val < node.val {
                        target = &mut target_node.next;
                    } else {
                        target_node.next = Some(mem::replace(target_node, node));

                        break;
                    }
                } else {
                    *target = Some(node);

                    break;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #147](https://leetcode.cn/problems/insertion-sort-list/description/) · [LeetCode #147](https://leetcode.com/problems/insertion-sort-list/description/)。
