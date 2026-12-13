# [2. 两数相加 (Add Two Numbers)](https://leetcode.cn/problems/add-two-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`链表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/add-two-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-two-numbers/description/) | 源码：[JavaScript](./2%20Add%20Two%20Numbers.js) · [Go](./2%20Add%20Two%20Numbers.go) · [Rust](./2%20Add%20Two%20Numbers.rs)

## 题目描述

<p>给你两个&nbsp;<strong>非空</strong> 的链表，表示两个非负的整数。它们每位数字都是按照&nbsp;<strong>逆序</strong>&nbsp;的方式存储的，并且每个节点只能存储&nbsp;<strong>一位</strong>&nbsp;数字。</p>

<p>请你将两个数相加，并以相同形式返回一个表示和的链表。</p>

<p>你可以假设除了数字 0 之外，这两个数都不会以 0&nbsp;开头。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/addtwonumber1.jpg" style="width: 483px; height: 342px;" />
<pre>
<strong>输入：</strong>l1 = [2,4,3], l2 = [5,6,4]
<strong>输出：</strong>[7,0,8]
<strong>解释：</strong>342 + 465 = 807.
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>l1 = [0], l2 = [0]
<strong>输出：</strong>[0]
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
<strong>输出：</strong>[8,9,9,9,0,0,0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每个链表中的节点数在范围 <code>[1, 100]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 9</code></li>
	<li>题目数据保证列表表示的数字不含前导零</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 题目已经将个位放在链表头部，按位逆序存放，本质上就是竖式加法。若先把链表转成整数再相加，反而绕开了这一结构，也需要处理大整数。
>
> 两条链的长度可能不同，最高位还可能产生额外进位。每一位都是「当前两位数字（缺省为 $0$）与进位 $\textit{carry}$ 之和」，再拆出个位和新的进位。从哑节点依次接上答案节点，两个指针同步前进；循环条件应为 $l_1$、 $l_2$ 或 $\textit{carry}$ 仍未结束，否则像 $[9] + [1]$ 这样的情况会丢失最后的进位。

我们同时遍历两个链表 $l_1$ 和 $l_2$，并使用变量 $\textit{carry}$ 表示当前是否有进位。

每次遍历时，我们取出对应链表的当前位，计算它们与进位 $\textit{carry}$ 的和，然后更新进位的值，最后将当前位的值加入答案链表。如果两个链表都遍历完了，并且进位为 $0$ 时，遍历结束。

最后我们返回答案链表的头节点即可。

时间复杂度 $O(\max(m, n))$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为两个链表的长度。我们需要遍历两个链表的全部位置，而处理每个位置只需要 $O(1)$ 的时间。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is to convert both lists to integers and add. Length is at most $100$, so big integers would pass, but the lists already store digits in reverse—this is column addition. Converting away from the list throws that structure away.
>
> The issue is not arithmetic volume: the lists may differ in length, and a final carry may remain. Each position is “the two digits (missing treated as $0$) plus $\textit{carry}$”, then split into a new digit and a new carry.
>
> So we grow the answer from a dummy node and walk both lists together. The loop must continue while $l_1$, $l_2$, or $\textit{carry}$ remains; otherwise $[9]+[1]$ drops the leading $1$.

We traverse two linked lists $l_1$ and $l_2$ at the same time, and use the variable $\textit{carry}$ to indicate whether there is a carry.

Each time we traverse, we take out the current bit of the corresponding linked list, calculate the sum with the carry $\textit{carry}$, and then update the value of the carry. Then we add the current bit to the answer linked list. If both linked lists are traversed, and the carry is $0$, the traversal ends.

Finally, we return the head node of the answer linked list.

The time complexity is $O(\max (m, n))$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the two linked lists. We need to traverse the entire position of the two linked lists, and each position only needs $O(1)$ time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 l1 与 l2"]) --> A["创建哑节点 dummy, carry = 0"]
    A --> B{"l1, l2 非空或 carry ≠ 0?"}
    B -->|"是"| C["计算 sum = val1 + val2 + carry"]
    C --> D["新建节点 sum % 10, carry = sum / 10 取整"]
    D --> E["l1 与 l2 指针后移"]
    E --> B
    B -->|"否"| Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2 Add Two Numbers.js](./2%20Add%20Two%20Numbers.js)

```javascript
// You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order and each of their nodes contain a single digit. Add the two numbers and return it as a linked list.

// You may assume the two numbers do not contain any leading zero, except the number 0 itself.

// Example

// Input: (2 -> 4 -> 3) + (5 -> 6 -> 4)
// Output: 7 -> 0 -> 8
// Explanation: 342 + 465 = 807.

/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

var addTwoNumbers = function (l1, l2) {
  let result = null,
    add = 0,
    p1 = l1,
    p2 = l2,
    pointer = null,
    node = null
  while (p1 || p2) {
    let p1Val = 0, p2Val = 0, val = 0;
    if (p1) {
      p1Val = p1.val
      p1 = p1.next
    }
    if (p2) {
      p2Val = p2.val
      p2 = p2.next
    }
    val = p1Val + p2Val + add
    add = ~~(val / 10)
    node = new ListNode(add ? (val - add * 10) : val);
    pointer ? pointer.next = node : result = node
    pointer = node
  }
  if (add) {
    pointer.next = new ListNode(add)
  }
  return result
};
```

### Go

> 源码：[2 Add Two Numbers.go](./2%20Add%20Two%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/add-two-numbers/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func addTwoNumbers(l1 *ListNode, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	carry := 0
	cur := dummy
	for l1 != nil || l2 != nil || carry != 0 {
		s := carry
		if l1 != nil {
			s += l1.Val
		}
		if l2 != nil {
			s += l2.Val
		}
		carry = s / 10
		cur.Next = &ListNode{s % 10, nil}
		cur = cur.Next
		if l1 != nil {
			l1 = l1.Next
		}
		if l2 != nil {
			l2 = l2.Next
		}
	}
	return dummy.Next
}
```

### Rust

> 源码：[2 Add Two Numbers.rs](./2%20Add%20Two%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/add-two-numbers/description/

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
    pub fn add_two_numbers(
        mut l1: Option<Box<ListNode>>,
        mut l2: Option<Box<ListNode>>,
    ) -> Option<Box<ListNode>> {
        let mut dummy = Some(Box::new(ListNode::new(0)));
        let mut cur = &mut dummy;
        let mut sum = 0;
        while l1.is_some() || l2.is_some() || sum != 0 {
            if let Some(node) = l1 {
                sum += node.val;
                l1 = node.next;
            }
            if let Some(node) = l2 {
                sum += node.val;
                l2 = node.next;
            }
            cur.as_mut().unwrap().next = Some(Box::new(ListNode::new(sum % 10)));
            cur = &mut cur.as_mut().unwrap().next;
            sum /= 10;
        }
        dummy.unwrap().next.take()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2](https://leetcode.cn/problems/add-two-numbers/description/) · [LeetCode #2](https://leetcode.com/problems/add-two-numbers/description/)。
