# [2487. 从链表中移除节点 (Remove Nodes From Linked List)](https://leetcode.cn/problems/remove-nodes-from-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`链表`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-nodes-from-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-nodes-from-linked-list/description/) | 源码：[JavaScript](./2487%20Remove%20Nodes%20From%20Linked%20List.js) · [Go](./2487%20Remove%20Nodes%20From%20Linked%20List.go) · [Rust](./2487%20Remove%20Nodes%20From%20Linked%20List.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> 。</p>

<p>移除每个右侧有一个更大数值的节点。</p>

<p>返回修改后链表的头节点<em> </em><code>head</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/drawio.png" style="width: 631px; height: 51px;" /></p>

<pre>
<strong>输入：</strong>head = [5,2,13,3,8]
<strong>输出：</strong>[13,8]
<strong>解释：</strong>需要移除的节点是 5 ，2 和 3 。
- 节点 13 在节点 5 右侧。
- 节点 13 在节点 2 右侧。
- 节点 8 在节点 3 右侧。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [1,1,1,1]
<strong>输出：</strong>[1,1,1,1]
<strong>解释：</strong>每个节点的值都是 1 ，所以没有需要移除的节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定列表中的节点数目在范围 <code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈（数组辅助）

> **思考**
>
> 删除所有右侧存在更大值的节点，即保留从右看的单调递减序列。 $n \le 10^5$，先把值放入数组，再维护从底到顶递减的栈，最后按栈重建链表。

先将链表中的节点值存入数组 $\textit{nums}$，再遍历 $\textit{nums}$，维护一个从栈底到栈顶单调递减的栈 $\textit{stk}$。若当前元素比栈顶大，就弹出栈顶，直到当前值不大于栈顶，再入栈。最后按栈底到栈顶重建链表。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack (Array)

> **Thinking**
>
> Delete a node if a strictly larger value exists to its right: keep the decreasing right-to-left suffix. At $n\le 10^5$, copy values, maintain a decreasing stack, then rebuild the list.

Store the node values in an array $\textit{nums}$, then scan $\textit{nums}$ with a monotonically decreasing stack. Pop while the current value is larger than the top, then push. Rebuild the list from the bottom of the stack.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["遍历链表将节点值顺序存入数组 nums"]
    A --> B["遍历 nums 维护从底到顶单调递减栈 stk"]
    B --> C{"当前值大于栈顶?"}
    C -->|"是"| D["不断弹出栈顶直至递减或栈空"]
    C -->|"否"| E["当前值入栈"]
    D --> E
    E -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["按栈底到栈顶重建链表并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2487 Remove Nodes From Linked List.js](./2487%20Remove%20Nodes%20From%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-nodes-from-linked-list/description/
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
function removeNodes(head) {
    const nums = [];
    for(; head; head = head.next){
        nums.push(head.val);
    }
    const stk = [];
    for (const v of nums){
        while(stk.length && stk.at(-1) < v){
            stk.pop();
        }
        stk.push(v);
    }
    const dummy = new ListNode();
    head = dummy;
    for (const v of stk){
        head.next = new ListNode(v);
        head = head.next;
    }
    return dummy.next;
}
```

### Go

> 源码：[2487 Remove Nodes From Linked List.go](./2487%20Remove%20Nodes%20From%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/remove-nodes-from-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func removeNodes(head *ListNode) *ListNode {
	nums := []int{}
	for head != nil {
		nums = append(nums, head.Val)
		head = head.Next
	}
	stk := []int{}
	for _, v := range nums {
		for len(stk) > 0 && stk[len(stk)-1] < v {
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, v)
	}
	dummy := &ListNode{}
	head = dummy
	for _, v := range stk {
		head.Next = &ListNode{Val: v}
		head = head.Next
	}
	return dummy.Next
}
```

### Rust

> 源码：[2487 Remove Nodes From Linked List.rs](./2487%20Remove%20Nodes%20From%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-nodes-from-linked-list/description/

impl Solution {
    pub fn remove_nodes(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut stack = None::<Box<ListNode>>;
        let mut iter = head;

        while let Some(mut node) = iter {
            iter = node.next.take();

            while let Some(top) = &stack {
                if top.val < node.val {
                    stack = stack.unwrap().next;
                } else {
                    break;
                }
            }

            node.next = stack;
            stack = Some(node);
        }

        let mut result = None;
        let mut iter = stack;

        while let Some(mut node) = iter {
            iter = node.next.take();
            node.next = result;
            result = Some(node);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2487](https://leetcode.cn/problems/remove-nodes-from-linked-list/description/) · [LeetCode #2487](https://leetcode.com/problems/remove-nodes-from-linked-list/description/)。
