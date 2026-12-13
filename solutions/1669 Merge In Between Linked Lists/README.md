# [1669. 合并两个链表 (Merge In Between Linked Lists)](https://leetcode.cn/problems/merge-in-between-linked-lists/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-in-between-linked-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-in-between-linked-lists/description/) | 源码：[JavaScript](./1669%20Merge%20In%20Between%20Linked%20Lists.js) · [Go](./1669%20Merge%20In%20Between%20Linked%20Lists.go) · [Rust](./1669%20Merge%20In%20Between%20Linked%20Lists.rs)

## 题目描述

<p>给你两个链表&nbsp;<code>list1</code> 和&nbsp;<code>list2</code>&nbsp;，它们包含的元素分别为&nbsp;<code>n</code> 个和&nbsp;<code>m</code> 个。</p>

<p>请你将&nbsp;<code>list1</code>&nbsp;中下标从 <code>a</code> 到 <code>b</code> 的全部节点都删除，并将<code>list2</code>&nbsp;接在被删除节点的位置。</p>

<p>下图中蓝色边和节点展示了操作后的结果：</p>
<img alt="" src="./images/fig1.png" style="height: 130px; width: 504px;" />
<p>请你返回结果链表的头指针。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1709608717-NVGojm-image.png" style="width: 450px; height: 155px;" /></p>

<pre>
<b>输入：</b>list1 = [10,1,13,6,9,5], a = 3, b = 4, list2 = [1000000,1000001,1000002]
<b>输出：</b>[10,1,13,1000000,1000001,1000002,5]
<b>解释：</b>我们删除 list1 中下标为 3 和 4 的两个节点，并将 list2 接在该位置。上图中蓝色的边和节点为答案链表。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/merge_linked_list_ex2.png" style="width: 463px; height: 140px;" />
<pre>
<b>输入：</b>list1 = [0,1,2,3,4,5,6], a = 2, b = 5, list2 = [1000000,1000001,1000002,1000003,1000004]
<b>输出：</b>[0,1,1000000,1000001,1000002,1000003,1000004,6]
<b>解释：</b>上图中蓝色的边和节点为答案链表。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= list1.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= a &lt;= b &lt; list1.length - 1</code></li>
	<li><code>1 &lt;= list2.length &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 用 $\textit{list2}$ 替换 $\textit{list1}$ 下标 $[a,b]$ 那一段。找到 $a$ 的前驱与 $b$ 结点，把前驱接到 $\textit{list2}$ 头，再把 $\textit{list2}$ 尾接到 $b$ 的后继。
>
> 两指针各走相应步数，再扫到 $\textit{list2}$ 末尾完成链接，最后断开 $b$ 的 $\textit{next}$。

直接模拟题目中的操作即可。

在实现上，我们使用两个指针 $p$ 和 $q$，初始时均指向链表 $\textit{list1}$ 的头节点。

然后我们向后移动指针 $p$ 和 $q$，直到指针 $p$ 指向链表 $\textit{list1}$ 中第 $a$ 个节点的前一个节点，指针 $q$ 指向链表 $\textit{list1}$ 中第 $b$ 个节点。此时我们将 $p$ 的 $\textit{next}$ 指针指向链表 $\textit{list2}$ 的头节点，将链表 $\textit{list2}$ 的尾节点的 $\textit{next}$ 指针指向 $q$ 的 $\textit{next}$ 指针指向的节点，即可完成题目要求。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为链表 $\textit{list1}$ 和 $\textit{list2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Replace indices $[a,b]$ of $\textit{list1}$ with $\textit{list2}$. Find the predecessor of $a$ and node $b$, link the predecessor to $\textit{list2}$'s head, then $\textit{list2}$'s tail to $b$'s successor.
>
> Two pointers walk the needed steps, a third scan finds $\textit{list2}$'s end, and $b.\textit{next}$ is cleared.

We can directly simulate the operations described in the problem.

In the implementation, we use two pointers $p$ and $q$, both initially pointing to the head node of $\textit{list1}$.

Then we move pointers $p$ and $q$ forward, until pointer $p$ points to the node before the $a$-th node in $\textit{list1}$, and pointer $q$ points to the $b$-th node in $\textit{list1}$. At this point, we set the $\textit{next}$ pointer of $p$ to the head node of $\textit{list2}$, and set the $\textit{next}$ pointer of the tail node of $\textit{list2}$ to the node pointed to by the $\textit{next}$ pointer of $q$. This completes the operation required by the problem.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of $\textit{list1}$ and $\textit{list2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 list1, 下标 a, b 与 list2"]) --> A["指针 p 从 list1 走 a - 1 步定位前驱"]
    A --> B["指针 q 从 list1 走 b 步定位第 b 结点"]
    B --> C["令 p.next = list2 接入新链表"]
    C --> D["p 沿 list2 走到尾结点"]
    D --> E["令 p.next = q.next 并置 q.next = null"]
    E --> Z(["返回合并后的 list1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1669 Merge In Between Linked Lists.js](./1669%20Merge%20In%20Between%20Linked%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-in-between-linked-lists/description/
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
 * @param {number} a
 * @param {number} b
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeInBetween(list1, a, b, list2) {
    let p = list1;
    let q = list1;
    while(--a > 0){
        p = p.next;
    }
    while(b-- > 0){
        q = q.next;
    }
    p.next = list2;
    while(p.next){
        p = p.next;
    }
    p.next = q.next;
    q.next = null;
    return list1;
}
```

### Go

> 源码：[1669 Merge In Between Linked Lists.go](./1669%20Merge%20In%20Between%20Linked%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/merge-in-between-linked-lists/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func mergeInBetween(list1 *ListNode, a int, b int, list2 *ListNode) *ListNode {
	p, q := list1, list1
	for ; a > 1; a-- {
		p = p.Next
	}
	for ; b > 0; b-- {
		q = q.Next
	}
	p.Next = list2
	for p.Next != nil {
		p = p.Next
	}
	p.Next = q.Next
	q.Next = nil
	return list1
}
```

### Rust

> 源码：[1669 Merge In Between Linked Lists.rs](./1669%20Merge%20In%20Between%20Linked%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-in-between-linked-lists/description/

use std::mem;

impl Solution {
    pub fn merge_in_between(
        list1: Option<Box<ListNode>>,
        a: i32,
        b: i32,
        list2: Option<Box<ListNode>>,
    ) -> Option<Box<ListNode>> {
        let mut list1 = list1;
        let a = a.cast_unsigned();
        let b = b.cast_unsigned();

        // Find the node of index `a`.

        let mut cursor = &mut list1;

        for _ in 0..a {
            cursor = &mut cursor.as_deref_mut().unwrap().next;
        }

        // Append `list2` at index `a`.

        let mut list_1_rest = mem::replace(cursor, list2);

        // Remove unused nodes.

        for _ in a..=b {
            list_1_rest = list_1_rest.unwrap().next;
        }

        // Find the tail of the new list.

        while let Some(node) = cursor {
            cursor = &mut node.next;
        }

        // Append remaining nodes to the new list.

        *cursor = list_1_rest;

        list1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1669](https://leetcode.cn/problems/merge-in-between-linked-lists/description/) · [LeetCode #1669](https://leetcode.com/problems/merge-in-between-linked-lists/description/)。
