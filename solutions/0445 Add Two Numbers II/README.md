# [445. 两数相加 II (Add Two Numbers II)](https://leetcode.cn/problems/add-two-numbers-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`链表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/add-two-numbers-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-two-numbers-ii/description/) | 源码：[JavaScript](./445%20Add%20Two%20Numbers%20II.js) · [Go](./445%20Add%20Two%20Numbers%20II.go) · [Rust](./445%20Add%20Two%20Numbers%20II.rs)

## 题目描述

<p>给你两个 <strong>非空 </strong>链表来代表两个非负整数。数字最高位位于链表开始位置。它们的每个节点只存储一位数字。将这两数相加会返回一个新的链表。</p>

<p>你可以假设除了数字 0 之外，这两个数字都不会以零开头。</p>

<p>&nbsp;</p>

<p><strong>示例1：</strong></p>

<p><img alt="" src="./images/1626420025-fZfzMX-image.png" style="width: 302px; " /></p>

<pre>
<strong>输入：</strong>l1 = [7,2,4,3], l2 = [5,6,4]
<strong>输出：</strong>[7,8,0,7]
</pre>

<p><strong>示例2：</strong></p>

<pre>
<strong>输入：</strong>l1 = [2,4,3], l2 = [5,6,4]
<strong>输出：</strong>[8,0,7]
</pre>

<p><strong>示例3：</strong></p>

<pre>
<strong>输入：</strong>l1 = [0], l2 = [0]
<strong>输出：</strong>[0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表的长度范围为<code> [1, 100]</code></li>
	<li><code>0 &lt;= node.val &lt;= 9</code></li>
	<li>输入数据保证链表代表的数字无前导 0</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果输入链表不能翻转该如何解决？</p>

## 解题思路（中文）

### 方法一：翻转

> **思考**
>
> 链表高位在前，不能像「两数相加」那样直接从头部进位。先反转再加需要再反转回来，改指针较多。
>
> 把两条链的值依次压栈，从栈顶（低位）弹出相加，新结点头插到答案前面，进位留到下一轮。栈空仍有进位则再插一位。
>
> 栈把低位变成先处理的一端，头插自动得到高位在前的结果，无需三次反转链表。

手动翻转链表 `l1` 与 `l2`，将此题转换为 [2. 两数相加](https://leetcode.cn/problems/add-two-numbers/)，相加过程一致。对于最后返回的结果链表也需要进行翻转，共计三次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The lists store the high digit first, so we cannot add from the heads as in Add Two Numbers. Reversing twice more is pointer-heavy.
>
> Push both lists onto stacks, pop the low digits, add with carry, and insert each new node at the front of the answer. A leftover carry becomes one more head insert.
>
> The stacks make the low end come out first; head insertion restores high-digit-first order without reversing the lists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 l1 与 l2"]) --> A["用栈 s1 s2 分别压入两条链表节点值"]
    A --> B["初始化进位 carry = 0 与结果头 head = null"]
    B --> C{"s1 s2 非空或 carry 大于 0?"}
    C -->|"否"| Z(["返回结果链表 head"])
    C -->|"是"| D["弹出栈顶数值并加上 carry 得到和 sum"]
    D --> E["更新 carry = floor(sum / 10)"]
    E --> F["新建值 sum % 10 的节点头插到 head 前"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[445 Add Two Numbers II.js](./445%20Add%20Two%20Numbers%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-two-numbers-ii/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  const s1 = [], s2 = [];
  for (; l1; l1 = l1.next) s1.push(l1.val);
  for (; l2; l2 = l2.next) s2.push(l2.val);
  let head = null, carry = 0;
  while (s1.length || s2.length || carry) {
    const sum = (s1.pop() || 0) + (s2.pop() || 0) + carry;
    head = new ListNode(sum % 10, head);
    carry = Math.floor(sum / 10);
  }
  return head;
};
```

### Go

> 源码：[445 Add Two Numbers II.go](./445%20Add%20Two%20Numbers%20II.go)

```go
// @desc see:https://leetcode.com/problems/add-two-numbers-ii/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func addTwoNumbers(l1 *ListNode, l2 *ListNode) *ListNode {
	s1, s2 := arraystack.New(), arraystack.New()
	for l1 != nil {
		s1.Push(l1.Val)
		l1 = l1.Next
	}
	for l2 != nil {
		s2.Push(l2.Val)
		l2 = l2.Next
	}
	carry, dummy := 0, new(ListNode)
	for !s1.Empty() || !s2.Empty() || carry > 0 {
		s := carry
		v, ok := s1.Pop()
		if ok {
			s += v.(int)
		}
		v, ok = s2.Pop()
		if ok {
			s += v.(int)
		}
		// node := &ListNode{s % 10, dummy.Next}
		// dummy.Next = node
		dummy.Next = &ListNode{s % 10, dummy.Next}
		carry = s / 10
	}
	return dummy.Next
}
```

### Rust

> 源码：[445 Add Two Numbers II.rs](./445%20Add%20Two%20Numbers%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/add-two-numbers-ii/description/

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
    fn reverse(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut pre = None;
        while let Some(mut node) = head {
            let next = node.next.take();
            node.next = pre.take();
            pre = Some(node);
            head = next;
        }
        pre
    }

    pub fn add_two_numbers(
        mut l1: Option<Box<ListNode>>,
        mut l2: Option<Box<ListNode>>,
    ) -> Option<Box<ListNode>> {
        l1 = Self::reverse(l1);
        l2 = Self::reverse(l2);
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
        Self::reverse(dummy.unwrap().next.take())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #445](https://leetcode.cn/problems/add-two-numbers-ii/description/) · [LeetCode #445](https://leetcode.com/problems/add-two-numbers-ii/description/)。
