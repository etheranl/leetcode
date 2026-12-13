# [86. 分隔链表 (Partition List)](https://leetcode.cn/problems/partition-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-list/description/) | 源码：[JavaScript](./86%20Partition%20List.js) · [Go](./86%20Partition%20List.go) · [Rust](./86%20Partition%20List.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> 和一个特定值<em> </em><code>x</code> ，请你对链表进行分隔，使得所有 <strong>小于</strong> <code>x</code> 的节点都出现在 <strong>大于或等于</strong> <code>x</code> 的节点之前。</p>

<p>你应当 <strong>保留</strong> 两个分区中每个节点的初始相对位置。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/partition.jpg" style="width: 662px; height: 222px;" />
<pre>
<strong>输入：</strong>head = [1,4,3,2,5,2], x = 3
<strong>输出</strong>：[1,2,2,4,3,5]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [2,1], x = 2
<strong>输出</strong>：[1,2]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[0, 200]</code> 内</li>
	<li><code>-100 <= Node.val <= 100</code></li>
	<li><code>-200 <= x <= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 若先收集所有小于 $x$ 的节点，再收集其余节点并重建链表，结果正确， $n \le 200$ 时间上也没有压力。然而这样要么拷贝节点，要么二次遍历，还容易打乱分区内部的相对次序。
>
> 题目要求的是稳定划分：小于 $x$ 的相对顺序、以及大于等于 $x$ 的相对顺序都不变。因此只需一遍扫描，把节点按取值分流到两条链上，最后把较小一侧的尾接到较大一侧的头。
>
> 指针接到原节点即可，不必另开值拷贝；较大一侧的尾要置空，以免与原后继成环。

我们创建两个链表 $l$ 和 $r$，一个用来存储小于 $x$ 的节点，另一个用来存储大于等于 $x$ 的节点。然后我们将它们拼接起来。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是原链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is two scans: collect nodes $< x$, then the rest, and rebuild. Correct, and $n \le 200$ is tiny, but that copies nodes or walks twice, and it is easy to scramble relative order.
>
> The bottleneck is splitting and reassembling instead of one pass. The problem only asks for a stable partition: order among the small nodes and among the large nodes both stay the same.
>
> So grow two lists in one walk and stitch the small tail to the large head. Tail pointers link original nodes — no copies; clear the large tail to avoid a cycle.

We create two linked lists $l$ and $r$, one to store nodes less than $x$ and the other to store nodes greater than or equal to $x$. Then we concatenate them.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the original linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与阈值 x"]) --> A["新建哑节点 small 与 large 两链"]
    A --> B{"遍历原链表节点 node"}
    B -->|"遍历结束"| E["置空 large 尾并拼接 small 尾到 large 头"]
    B -->|"存在"| C{"node.val 小于 x?"}
    C -->|"是"| D["将 node 接到 small 链尾"]
    C -->|"否"| F["将 node 接到 large 链尾"]
    D --> B
    F --> B
    E --> Z(["返回 small 哑节点后继"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[86 Partition List.js](./86%20Partition%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-list/description/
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
 * @param {number} x
 * @return {ListNode}
 */
var partition = function (head, x) {
  const small = new ListNode(0), large = new ListNode(0);
  let s = small, l = large;
  for (let cur = head; cur; cur = cur.next) {
    if (cur.val < x) {
      s.next = cur;
      s = cur;
    } else {
      l.next = cur;
      l = cur;
    }
  }
  l.next = null;
  s.next = large.next;
  return small.next;
};
```

### Go

> 源码：[86 Partition List.go](./86%20Partition%20List.go)

```go
// @desc see:https://leetcode.com/problems/partition-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func partition(head *ListNode, x int) *ListNode {
	l, r := &ListNode{}, &ListNode{}
	tl, tr := l, r
	for ; head != nil; head = head.Next {
		if head.Val < x {
			tl.Next = head
			tl = tl.Next
		} else {
			tr.Next = head
			tr = tr.Next
		}
	}
	tr.Next = nil
	tl.Next = r.Next
	return l.Next
}
```

### Rust

> 源码：[86 Partition List.rs](./86%20Partition%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-list/description/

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
    pub fn partition(head: Option<Box<ListNode>>, x: i32) -> Option<Box<ListNode>> {
        let mut l = ListNode::new(0);
        let mut r = ListNode::new(0);
        let mut tl = &mut l;
        let mut tr = &mut r;
        let mut current = head;
        while let Some(mut node) = current {
            current = node.next.take();
            if node.val < x {
                tl.next = Some(node);
                tl = tl.next.as_mut().unwrap();
            } else {
                tr.next = Some(node);
                tr = tr.next.as_mut().unwrap();
            }
        }
        tr.next = None;
        tl.next = r.next;
        l.next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #86](https://leetcode.cn/problems/partition-list/description/) · [LeetCode #86](https://leetcode.com/problems/partition-list/description/)。
