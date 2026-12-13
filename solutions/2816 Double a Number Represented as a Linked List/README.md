# [2816. 翻倍以链表形式表示的数字 (Double a Number Represented as a Linked List)](https://leetcode.cn/problems/double-a-number-represented-as-a-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`链表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/double-a-number-represented-as-a-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/description/) | 源码：[JavaScript](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.js) · [Go](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.go) · [Rust](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.rs)

## 题目描述

<p>给你一个 <strong>非空</strong> 链表的头节点 <code>head</code> ，表示一个不含前导零的非负数整数。</p>

<p>将链表 <strong>翻倍</strong> 后，返回头节点<em> </em><code>head</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example.png" style="width: 401px; height: 81px;" />
<pre>
<strong>输入：</strong>head = [1,8,9]
<strong>输出：</strong>[3,7,8]
<strong>解释：</strong>上图中给出的链表，表示数字 189 。返回的链表表示数字 189 * 2 = 378 。</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example2.png" style="width: 401px; height: 81px;" />
<pre>
<strong>输入：</strong>head = [9,9,9]
<strong>输出：</strong>[1,9,9,8]
<strong>解释：</strong>上图中给出的链表，表示数字 999 。返回的链表表示数字 999 * 2 = 1998 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><font face="monospace"><code>0 &lt;= Node.val &lt;= 9</code></font></li>
	<li>生成的输入满足：链表表示一个不含前导零的数字，除了数字 <code>0</code> 本身。</li>
</ul>

## 解题思路（中文）

### 方法一：翻转链表 + 模拟

> **思考**
>
> 链表从高位指向低位，直接自左向右倍乘不便处理进位。先将链表翻转使低位在前，按乘法模拟进位，再翻转回去。

我们先将链表翻转，然后模拟乘法运算，最后再将链表翻转回来。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Reverse Linked List + Simulation

> **Thinking**
>
> The list stores digits from high to low, so doubling left to right makes carries awkward. Reverse the list, simulate multiplication by two with a carry, then reverse again.

First, we reverse the linked list, then simulate the multiplication operation, and finally reverse the linked list back.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head"]) --> A["原地翻转链表使低位在前"]
    A --> B["初始化哑节点 dummy 与进位 carry = 0"]
    B --> C["逐节点计算 s = node.val × 2 + carry"]
    C --> D["新建节点值 s mod 10，更新 carry = floor(s / 10)"]
    D --> E{"链表走完且 carry == 0?"}
    E -->|"否"| C
    E -->|"是"| Z(["再次翻转结果链表并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2816 Double a Number Represented as a Linked List.js](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/description/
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
function doubleIt(head) {
    head = reverse(head);
    const dummy = new ListNode();
    let cur = dummy;
    let mul = 2;
    let carry = 0;
    while(head){
        const x = head.val * mul + carry;
        carry = Math.floor(x / 10);
        cur.next = new ListNode(x % 10);
        cur = cur.next;
        head = head.next;
    }
    if (carry) {
        cur.next = new ListNode(carry);
    }
    return reverse(dummy.next);
}
function reverse(head) {
    const dummy = new ListNode();
    let cur = head;
    while(cur){
        const next = cur.next;
        cur.next = dummy.next;
        dummy.next = cur;
        cur = next;
    }
    return dummy.next;
}
```

### Go

> 源码：[2816 Double a Number Represented as a Linked List.go](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func doubleIt(head *ListNode) *ListNode {
	head = reverse(head)
	dummy := &ListNode{}
	cur := dummy
	mul, carry := 2, 0
	for head != nil {
		x := head.Val*mul + carry
		carry = x / 10
		cur.Next = &ListNode{Val: x % 10}
		cur = cur.Next
		head = head.Next
	}
	if carry > 0 {
		cur.Next = &ListNode{Val: carry}
	}
	return reverse(dummy.Next)
}

func reverse(head *ListNode) *ListNode {
	dummy := &ListNode{}
	cur := head
	for cur != nil {
		next := cur.Next
		cur.Next = dummy.Next
		dummy.Next = cur
		cur = next
	}
	return dummy.Next
}
```

### Rust

> 源码：[2816 Double a Number Represented as a Linked List.rs](./2816%20Double%20a%20Number%20Represented%20as%20a%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/description/

impl Solution {
    #[expect(clippy::unnecessary_box_returns, reason = "false positive")]
    fn helper(mut head: Box<ListNode>) -> Box<ListNode> {
        let mut node = head.as_mut();

        node.val *= 2;

        if node.val >= 10 {
            node.val -= 10;

            head = Box::new(ListNode {
                val: 1,
                next: Some(head),
            });

            node = head.next.as_deref_mut().unwrap();
        }

        while let Some(next) = node.next.as_deref_mut() {
            next.val *= 2;

            if next.val >= 10 {
                next.val -= 10;
                node.val += 1;
            }

            node = next;
        }

        head
    }

    pub fn double_it(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        head.map(Self::helper)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2816](https://leetcode.cn/problems/double-a-number-represented-as-a-linked-list/description/) · [LeetCode #2816](https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/description/)。
