# [1265. 逆序打印不可变链表 (Print Immutable Linked List in Reverse) 🔒](https://leetcode.cn/problems/print-immutable-linked-list-in-reverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/print-immutable-linked-list-in-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/) | 源码：[JavaScript](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.js) · [Go](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.go) · [Rust](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.rs)

## 题目描述

<p>给您一个不可变的链表，使用下列接口逆序打印每个节点的值：</p>

<ul>
	<li><code>ImmutableListNode</code>: 描述不可变链表的接口，链表的头节点已给出。</li>
</ul>

<p>您需要使用以下函数来访问此链表（您&nbsp;<strong>不能&nbsp;</strong>直接访问&nbsp;<code>ImmutableListNode</code>）：</p>

<ul>
	<li><code>ImmutableListNode.printValue()</code>：打印当前节点的值。</li>
	<li><code>ImmutableListNode.getNext()</code>：返回下一个节点。</li>
</ul>

<p>输入只用来内部初始化链表。您不可以通过修改链表解决问题。也就是说，您只能通过上述 API 来操作链表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>head = [1,2,3,4]
<strong>输出：</strong>[4,3,2,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [0,-4,-1,3,-5]
<strong>输出：</strong>[-5,3,-1,-4,0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [-2,0,6,4,4,-6]
<strong>输出：</strong>[-6,4,4,6,0,-2]
</pre>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表的长度在&nbsp;<code>[1, 1000]</code>&nbsp;之间。</li>
	<li>每个节点的值在&nbsp;<code>[-1000, 1000]</code>&nbsp;之间。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>您是否可以：</p>

<ul>
	<li>使用常数级空间复杂度解决问题？</li>
	<li>使用线性级时间复杂度和低于线性级空间复杂度解决问题？</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 链表不可变，只能 $\textit{getNext}$ 与 $\textit{printValue}$，长度不超过 $1000$。要逆序打印，须先走到后继再打印当前。递归在返回前打印，自然形成从尾到头的输出；调用栈暂存前缀节点。

我们可以使用递归来实现链表的逆序打印。在函数中，我们判断当前节点是否为空，如果不为空，则获取下一个节点，然后递归调用函数本身，最后打印当前节点的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The list is immutable: only $\textit{getNext}$ and $\textit{printValue}$, length at most $1000$. Reverse order means we must visit the successor before printing the current node. Recursing and printing after the call emits tail-to-head; the stack holds the prefix.

We can use recursion to implement reverse printing of a linked list. In the function, we check whether the current node is null. If it is not null, we get the next node, then recursively call the function itself, and finally print the value of the current node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入不可变链表 head"]) --> A{"当前节点为空?"}
    A -->|"是"| Z(["直接返回"])
    A -->|"否"| B["递归调用 getNext() 处理后继"]
    B --> C["回溯时调用 printValue() 输出"]
    C --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1265 Print Immutable Linked List in Reverse.js](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/
 */

function printLinkedListInReverse(head) {
    if (head) {
        printLinkedListInReverse(head.next);
        head.printValue();
    }
}
```

### Go

> 源码：[1265 Print Immutable Linked List in Reverse.go](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/

/*   Below is the interface for ImmutableListNode, which is already defined for you.
 *
 *   type ImmutableListNode struct {
 *
 *   }
 *
 *   func (this *ImmutableListNode) getNext() ImmutableListNode {
 *		// return the next node.
 *   }
 *
 *   func (this *ImmutableListNode) printValue() {
 *		// print the value of this node.
 *   }
 */

func printLinkedListInReverse(head ImmutableListNode) {
	if head != nil {
		printLinkedListInReverse(head.getNext())
		head.printValue()
	}
}
```

### Rust

> 源码：[1265 Print Immutable Linked List in Reverse.rs](./1265%20Print%20Immutable%20Linked%20List%20in%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/

pub struct ImmutableListNode;
impl ImmutableListNode {
    pub fn print_value(&self) {}
    pub fn get_next(&self) -> Option<ImmutableListNode> {
        None
    }
}

impl Solution {
    pub fn print_linked_list_in_reverse(head: Option<ImmutableListNode>) {
        if let Some(node) = head {
            Self::print_linked_list_in_reverse(node.get_next());
            node.print_value();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1265](https://leetcode.cn/problems/print-immutable-linked-list-in-reverse/description/) · [LeetCode #1265](https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/)。
