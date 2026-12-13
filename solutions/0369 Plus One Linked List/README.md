# [369. 给单链表加一 (Plus One Linked List) 🔒](https://leetcode.cn/problems/plus-one-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/plus-one-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/plus-one-linked-list/description/) | 源码：[JavaScript](./369%20Plus%20One%20Linked%20List.js) · [Go](./369%20Plus%20One%20Linked%20List.go) · [Rust](./369%20Plus%20One%20Linked%20List.rs)

## 题目描述

<p>给定一个用<strong>链表</strong>表示的非负整数， 然后将这个整数&nbsp;<em>再加上 1</em> 。</p>

<p>这些数字的存储是这样的：最高位有效的数字位于链表的首位<meta charset="UTF-8" />&nbsp;<code>head</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>head = [1,2,3]
<strong>输出: </strong>[1,2,4]
</pre>

<p><meta charset="UTF-8" /></p>

<p><strong>示例</strong><strong>&nbsp;2:</strong></p>

<pre>
<strong>输入: </strong>head = [0]
<strong>输出: </strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中的节点数在<meta charset="UTF-8" />&nbsp;<code>[1, 100]</code>&nbsp;的范围内。</li>
	<li><code>0 &lt;= Node.val &lt;= 9</code></li>
	<li>由链表表示的数字不包含前导零，除了零本身。</li>
</ul>

## 解题思路（中文）

### 方法一：链表遍历

> **思考**
>
> 链表表示的非负整数加一。转成数组再重建需 $O(n)$ 额外空间。进位只影响末尾连续的 $9$。
>
> 设哑结点以免最高位进位丢头。一次扫描记下最后一个非 $9$，将其加一，其后一律置 $0$。若哑结点变为 $1$ 则它就是新头。

我们先设置一个虚拟头节点 $\textit{dummy}$，初始时 $\textit{dummy}$ 的值为 $0$，并且 $\textit{dummy}$ 的后继节点为链表 $\textit{head}$。

接下来，我们从虚拟头节点开始遍历链表，找到最后一个不为 $9$ 的节点，将其值加 $1$，并将该节点之后的所有节点的值置为 $0$。

最后，我们判断虚拟头节点的值是否为 $1$，如果为 $1$，则返回 $\textit{dummy}$，否则返回 $\textit{dummy}$ 的后继节点。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Linked List Traversal

> **Thinking**
>
> Add one to a non-negative integer stored as a list. Materializing an array uses extra $O(n)$ space. Carry only touches a trailing run of nines.
>
> A dummy head covers a new high digit. One scan remembers the last non-nine, increments it, and zeros the rest. If the dummy becomes $1$, it is the new head.

We first set a dummy head node $\textit{dummy}$, initially with a value of $0$, and the successor node of $\textit{dummy}$ is the linked list $\textit{head}$.

Next, we traverse the linked list starting from the dummy head node, find the last node that is not $9$, increment its value by $1$, and set the values of all nodes after this node to $0$.

Finally, we check if the value of the dummy head node is $1$. If it is $1$, we return $\textit{dummy}$; otherwise, we return the successor node of $\textit{dummy}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["新建哑节点 dummy(0) 指向 head，指针 target = dummy"]
    A --> B["遍历链表节点，若值 ≠ 9 则更新 target"]
    B --> C["循环结束后令 target.val 自增 1"]
    C --> D["将 target 之后的所有节点值置为 0"]
    D --> E{"dummy.val 是否进位变为 1?"}
    E -->|"是"| F(["返回 dummy 作为新头节点"])
    E -->|"否"| G(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[369 Plus One Linked List.js](./369%20Plus%20One%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/plus-one-linked-list/description/
 */

function plusOne(head) {
    const dummy = new ListNode(0, head);
    let target = dummy;
    while(head){
        if (head.val !== 9) {
            target = head;
        }
        head = head.next;
    }
    target.val++;
    for(target = target.next; target; target = target.next){
        target.val = 0;
    }
    return dummy.val ? dummy : dummy.next;
}
```

### Go

> 源码：[369 Plus One Linked List.go](./369%20Plus%20One%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/plus-one-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func plusOne(head *ListNode) *ListNode {
	dummy := &ListNode{0, head}
	target := dummy
	for head != nil {
		if head.Val != 9 {
			target = head
		}
		head = head.Next
	}
	target.Val++
	for target = target.Next; target != nil; target = target.Next {
		target.Val = 0
	}
	if dummy.Val == 1 {
		return dummy
	}
	return dummy.Next
}
```

### Rust

> 源码：[369 Plus One Linked List.rs](./369%20Plus%20One%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/plus-one-linked-list/description/

impl Solution {
    pub fn plus_one(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut last_not_nine = None;
        let mut idx = 0usize;
        let mut cur = head.as_deref();
        while let Some(node) = cur {
            if node.val != 9 {
                last_not_nine = Some(idx);
            }
            idx += 1;
            cur = node.next.as_deref();
        }

        let mut zero_from = match last_not_nine {
            Some(target_idx) => {
                let mut cur_mut = head.as_deref_mut();
                for _ in 0..target_idx {
                    cur_mut = cur_mut.and_then(|n| n.next.as_deref_mut());
                }
                if let Some(target) = cur_mut {
                    target.val += 1;
                    target.next.as_deref_mut()
                } else {
                    None
                }
            }
            None => {
                let mut carry = Box::new(ListNode { val: 1, next: head });
                head = Some(carry);
                head.as_deref_mut().and_then(|n| n.next.as_deref_mut())
            }
        };

        while let Some(node) = zero_from {
            node.val = 0;
            zero_from = node.next.as_deref_mut();
        }
        head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #369](https://leetcode.cn/problems/plus-one-linked-list/description/) · [LeetCode #369](https://leetcode.com/problems/plus-one-linked-list/description/)。
