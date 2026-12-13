# [1290. 二进制链表转整数 (Convert Binary Number in a Linked List to Integer)](https://leetcode.cn/problems/convert-binary-number-in-a-linked-list-to-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`链表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-binary-number-in-a-linked-list-to-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/description/) | 源码：[JavaScript](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.js) · [Go](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.go) · [Rust](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.rs)

## 题目描述

<p>给你一个单链表的引用结点&nbsp;<code>head</code>。链表中每个结点的值不是 0 就是 1。已知此链表是一个整数数字的二进制表示形式。</p>

<p>请你返回该链表所表示数字的 <strong>十进制值</strong> 。</p>

<p><strong>最高位</strong> 在链表的头部。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph-1.png" style="height: 108px; width: 426px;" /></p>

<pre>
<strong>输入：</strong>head = [1,0,1]
<strong>输出：</strong>5
<strong>解释：</strong>二进制数 (101) 转化为十进制数 (5)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [0]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表不为空。</li>
	<li>链表的结点总数不超过&nbsp;<code>30</code>。</li>
	<li>每个结点的值不是&nbsp;<code>0</code> 就是 <code>1</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历链表

> **思考**
>
> 链表从高位到低位给出二进制。边走边把已有值左移一位再并上当前位，等价于按位累加。长度不超过 $30$，不会溢出。不必先收集再换算。

我们用变量 $\textit{ans}$ 记录当前的十进制值，初始值为 $0$。

遍历链表，对于每个结点，将 $\textit{ans}$ 左移一位，然后再或上当前结点的值。遍历结束后， $\textit{ans}$ 即为十进制值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Traverse the Linked List

> **Thinking**
>
> The list is a binary number from high bit to low. Shifting the running value left and ORing the current bit accumulates the integer. Length is at most $30$, so it fits. We need not collect bits first.

We use a variable $\textit{ans}$ to record the current decimal value, with an initial value of $0$.

Traverse the linked list. For each node, left-shift $\textit{ans}$ by one bit, then perform a bitwise OR with the current node's value. After traversal, $\textit{ans}$ is the decimal value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制链表 head"]) --> A["初始化十进制结果 ans = 0"]
    A --> B{"当前节点 head 非空?"}
    B -->|"是"| C["ans = (ans 左移 1 位) 或 head.val"]
    C --> D["head = head.next"]
    D --> B
    B -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1290 Convert Binary Number in a Linked List to Integer.js](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/description/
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
 * @return {number}
 */
var getDecimalValue = function (head) {
    let ans = 0;
    for (; head; head = head.next) {
        ans = (ans << 1) | head.val;
    }
    return ans;
};
```

### Go

> 源码：[1290 Convert Binary Number in a Linked List to Integer.go](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func getDecimalValue(head *ListNode) (ans int) {
	for ; head != nil; head = head.Next {
		ans = ans<<1 | head.Val
	}
	return
}
```

### Rust

> 源码：[1290 Convert Binary Number in a Linked List to Integer.rs](./1290%20Convert%20Binary%20Number%20in%20a%20Linked%20List%20to%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/description/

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
    pub fn get_decimal_value(mut head: Option<Box<ListNode>>) -> i32 {
        let mut ans = 0;
        while let Some(node) = head {
            ans = (ans << 1) | node.val;
            head = node.next;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1290](https://leetcode.cn/problems/convert-binary-number-in-a-linked-list-to-integer/description/) · [LeetCode #1290](https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/description/)。
