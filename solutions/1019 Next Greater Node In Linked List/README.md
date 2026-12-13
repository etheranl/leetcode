# [1019. 链表中的下一个更大节点 (Next Greater Node In Linked List)](https://leetcode.cn/problems/next-greater-node-in-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`链表`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/next-greater-node-in-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-greater-node-in-linked-list/description/) | 源码：[JavaScript](./1019%20Next%20Greater%20Node%20In%20Linked%20List.js) · [Go](./1019%20Next%20Greater%20Node%20In%20Linked%20List.go) · [Rust](./1019%20Next%20Greater%20Node%20In%20Linked%20List.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的链表&nbsp;<code>head</code></p>

<p>对于列表中的每个节点，查找下一个 <strong>更大节点</strong> 的值。也就是说，对于每个节点，找到它旁边的第一个节点的值，这个节点的值 <strong>严格大于</strong> 它的值。</p>

<p>返回一个整数数组 <code>answer</code> ，其中 <code>answer[i]</code> 是第 <code>i</code> 个节点( <strong>从1开始</strong> )的下一个更大的节点的值。如果第 <code>i</code> 个节点没有下一个更大的节点，设置&nbsp;<code>answer[i] = 0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/linkedlistnext1.jpg" /></p>

<pre>
<strong>输入：</strong>head = [2,1,5]
<strong>输出：</strong>[5,5,0]
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/linkedlistnext2.jpg" /></p>

<pre>
<strong>输入：</strong>head = [2,7,4,3,5]
<strong>输出：</strong>[7,0,5,5,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数为&nbsp;<code>n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 对每个节点向右扫描第一个更大值需要 $O(n^2)$， $n\le 10^4$ 偏紧。所求正是「右侧下一个更大元素」，与数组上的经典问题相同。
>
> 从右往左维护单调递减栈：栈里是尚未找到更小左邻的候选，当前值会弹出所有不大于它的栈顶，此时栈顶（若存在）就是下一个更大值。
>
> 为此先把链表展成数组，再逆序扫一遍填答案。

题目要求找到链表中每个节点的下一个更大的节点，即找到链表中每个节点的右边第一个比它大的节点。我们先遍历链表，将链表中的值存入数组 $\textit{nums}$ 中。那么对于数组 $\textit{nums}$ 中的每个元素，我们只需要找到它右边第一个比它大的元素即可。求下一个更大的元素的问题可以使用单调栈来解决。

我们从后往前遍历数组 $\textit{nums}$，维护一个从栈底到栈顶单调递减的栈 $\textit{stk}$，遍历过程中，如果栈顶元素小于等于当前元素，则循环将栈顶元素出栈，直到栈顶元素大于当前元素或者栈为空。

如果此时栈为空，则说明当前元素没有下一个更大的元素，否则当前元素的下一个更大的元素就是栈顶元素，更新答案数组 $\textit{ans}$。然后将当前元素入栈，继续遍历。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Scanning rightward from every node is $O(n^2)$ and tight at $n\le 10^4$. The query is the next greater element on the right, the same as the array problem.
>
> A decreasing stack from right to left holds candidates. The current value pops every top that is not strictly larger; the new top, if any, is the next greater value.
>
> We flatten the list into an array and fill the answer in one reverse pass.

The problem requires finding the next larger node for each node in the linked list, that is, finding the first node to the right of each node in the linked list that is larger than it. We first traverse the linked list and store the values in the linked list in an array $\textit{nums}$. For each element in the array $\textit{nums}$, we just need to find the first element to its right that is larger than it. The problem of finding the next larger element can be solved using a monotonic stack.

We traverse the array $\textit{nums}$ from back to front, maintaining a stack $\textit{stk}$ that is monotonically decreasing from the bottom to the top. During the traversal, if the top element of the stack is less than or equal to the current element, we loop to pop the top element of the stack until the top element of the stack is larger than the current element or the stack is empty.

If the stack is empty at this time, it means that the current element does not have a next larger element, otherwise, the next larger element of the current element is the top element of the stack, and we update the answer array $\textit{ans}$. Then we push the current element into the stack and continue the traversal.

After the traversal is over, we return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["遍历链表将值存入数组 nums"]
    A --> B["初始化单调递减栈 stk 与结果数组 ans"]
    B --> C["从右向左遍历 nums[i]"]
    C --> D{"栈顶元素 ≤ nums[i]?"}
    D -->|"是"| E["弹出栈顶元素"]
    D -->|"否"| F["若栈非空记录 ans[i] = 栈顶, 并将 nums[i] 入栈"]
    E --> D
    F --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1019 Next Greater Node In Linked List.js](./1019%20Next%20Greater%20Node%20In%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-greater-node-in-linked-list/description/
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
 * @return {number[]}
 */
var nextLargerNodes = function (head) {
    const nums = [];
    while (head) {
        nums.push(head.val);
        head = head.next;
    }
    const stk = [];
    const n = nums.length;
    const ans = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; --i) {
        while (stk.length && stk[stk.length - 1] <= nums[i]) {
            stk.pop();
        }
        ans[i] = stk.length ? stk[stk.length - 1] : 0;
        stk.push(nums[i]);
    }
    return ans;
};
```

### Go

> 源码：[1019 Next Greater Node In Linked List.go](./1019%20Next%20Greater%20Node%20In%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/next-greater-node-in-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func nextLargerNodes(head *ListNode) []int {
	nums := []int{}
	for ; head != nil; head = head.Next {
		nums = append(nums, head.Val)
	}
	stk := []int{}
	n := len(nums)
	ans := make([]int, n)
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && stk[len(stk)-1] <= nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			ans[i] = stk[len(stk)-1]
		}
		stk = append(stk, nums[i])
	}
	return ans
}
```

### Rust

> 源码：[1019 Next Greater Node In Linked List.rs](./1019%20Next%20Greater%20Node%20In%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/next-greater-node-in-linked-list/description/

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
use std::collections::VecDeque;
impl Solution {
    pub fn next_larger_nodes(head: Option<Box<ListNode>>) -> Vec<i32> {
        let mut nums = Vec::new();
        let mut current = &head;
        while let Some(node) = current {
            nums.push(node.val);
            current = &node.next;
        }

        let mut stk = VecDeque::new();
        let n = nums.len();
        let mut ans = vec![0; n];
        for i in (0..n).rev() {
            while !stk.is_empty() && stk.back().copied().unwrap() <= nums[i] {
                stk.pop_back();
            }
            if let Some(&top) = stk.back() {
                ans[i] = top;
            }
            stk.push_back(nums[i]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1019](https://leetcode.cn/problems/next-greater-node-in-linked-list/description/) · [LeetCode #1019](https://leetcode.com/problems/next-greater-node-in-linked-list/description/)。
