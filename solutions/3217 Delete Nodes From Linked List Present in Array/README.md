# [3217. 从链表中移除在数组中存在的节点 (Delete Nodes From Linked List Present in Array)](https://leetcode.cn/problems/delete-nodes-from-linked-list-present-in-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-nodes-from-linked-list-present-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/) | 源码：[JavaScript](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.js) · [Go](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.go) · [Rust](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个链表的头节点 <code>head</code>。从链表中<strong>移除</strong>所有存在于 <code>nums</code> 中的节点后，返回修改后的链表的头节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], head = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,5]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/linkedlistexample0.png" style="width: 400px; height: 66px;" /></strong></p>

<p>移除数值为 1, 2 和 3 的节点。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1], head = [1,2,1,2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,2,2]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/linkedlistexample1.png" style="height: 62px; width: 450px;" /></p>

<p>移除数值为 1 的节点。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5], head = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/linkedlistexample2.png" style="width: 400px; height: 83px;" /></strong></p>

<p>链表中不存在值为 5 的节点。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 中的所有元素都是唯一的。</li>
	<li>链表中的节点数在 <code>[1, 10<sup>5</sup>]</code> 的范围内。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li>输入保证链表中至少有一个值没有在&nbsp;<code>nums</code> 中出现过。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要从链表中删去值落在 $\textit{nums}$ 中的节点。 $n,m\le 10^5$，对每个节点扫描数组判断则平方。
>
> 先把 $\textit{nums}$ 放入哈希集合，查询期望 $O(1)$。虚拟头指向 $\textit{head}$，扫描时若后继值在集合中则跳过该后继，否则指针前进。一遍即可处理头节点被删的情况。

我们可以使用一个哈希表 $s$ 来存储数组 $\textit{nums}$ 中的所有元素，然后定义一个虚拟节点 $\textit{dummy}$，将其指向链表的头节点 $\textit{head}$。

接下来，我们遍历从虚拟节点 $\textit{dummy}$ 开始的链表，如果当前节点的下一个节点的值在哈希表 $s$ 中，我们就将当前节点的指针指向下下个节点，否则我们就将当前节点指针指向下一个节点。

最后，我们返回虚拟节点 $\textit{dummy}$ 的下一个节点。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $m$ 为链表 $\textit{head}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We must delete list nodes whose values appear in $\textit{nums}$. With $n,m\le 10^5$, scanning the array at every node is quadratic.
>
> Put $\textit{nums}$ in a hash set for expected $O(1)$ tests. A dummy points at $\textit{head}$; if the successor's value is in the set, skip it, otherwise advance. One pass also covers a deleted head.

We can use a hash table $s$ to store all the elements in the array $\textit{nums}$. Then, we define a dummy node $\textit{dummy}$ and point it to the head node of the list $\textit{head}$.

Next, we traverse the list starting from the dummy node $\textit{dummy}$. If the value of the next node of the current node is in the hash table $s$, we make the current node point to the next next node; otherwise, we move the current node pointer to the next node.

Finally, we return the next node of the dummy node $\textit{dummy}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $m$ is the length of the list $\textit{head}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与链表 head"]) --> A["将 nums 全部存入哈希集合 s"]
    A --> B["创建虚拟头节点 dummy 指向 head, 令 cur=dummy"]
    B --> C{"cur.next 非空?"}
    C -->|"是"| D{"cur.next.val 在集合 s 中?"}
    D -->|"是"| E["跳过节点 cur.next = cur.next.next"]
    D -->|"否"| F["指针前进 cur = cur.next"]
    E --> C
    F --> C
    C --> Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3217 Delete Nodes From Linked List Present in Array.js](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {number[]} nums
 * @param {ListNode} head
 * @return {ListNode}
 */
function modifiedList(nums, head) {
    const s = new Set(nums);
    const dummy = new ListNode(0, head);
    for(let pre = dummy; pre.next;){
        if (s.has(pre.next.val)) {
            pre.next = pre.next.next;
        } else {
            pre = pre.next;
        }
    }
    return dummy.next;
}
```

### Go

> 源码：[3217 Delete Nodes From Linked List Present in Array.go](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func modifiedList(nums []int, head *ListNode) *ListNode {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	dummy := &ListNode{Next: head}
	for pre := dummy; pre.Next != nil; {
		if s[pre.Next.Val] {
			pre.Next = pre.Next.Next
		} else {
			pre = pre.Next
		}
	}
	return dummy.Next
}
```

### Rust

> 源码：[3217 Delete Nodes From Linked List Present in Array.rs](./3217%20Delete%20Nodes%20From%20Linked%20List%20Present%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/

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

use std::collections::HashSet;

impl Solution {
    pub fn modified_list(nums: Vec<i32>, head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let s: HashSet<i32> = nums.into_iter().collect();
        let mut dummy = Box::new(ListNode { val: 0, next: head });
        let mut pre = &mut dummy;

        while let Some(ref mut node) = pre.next {
            if s.contains(&node.val) {
                pre.next = node.next.take();
            } else {
                pre = pre.next.as_mut().unwrap();
            }
        }

        dummy.next
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3217](https://leetcode.cn/problems/delete-nodes-from-linked-list-present-in-array/description/) · [LeetCode #3217](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/)。
