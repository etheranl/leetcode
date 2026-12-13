# [141. 环形链表 (Linked List Cycle)](https://leetcode.cn/problems/linked-list-cycle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`链表`、`双指针`、`Floyd 判圈算法`
>
> [力扣中文题面](https://leetcode.cn/problems/linked-list-cycle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/linked-list-cycle/description/) | 源码：[JavaScript](./141%20Linked%20List%20Cycle.js) · [Go](./141%20Linked%20List%20Cycle.go)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> ，判断链表中是否有环。</p>

<p>如果链表中有某个节点，可以通过连续跟踪 <code>next</code> 指针再次到达，则链表中存在环。 为了表示给定链表中的环，评测系统内部使用整数 <code>pos</code> 来表示链表尾连接到链表中的位置（索引从 0 开始）。<strong>注意：<code>pos</code> 不作为参数进行传递&nbsp;</strong>。仅仅是为了标识链表的实际情况。</p>

<p><em>如果链表中存在环</em>&nbsp;，则返回 <code>true</code> 。 否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/circularlinkedlist.png" /></p>

<pre>
<strong>输入：</strong>head = [3,2,0,-4], pos = 1
<strong>输出：</strong>true
<strong>解释：</strong>链表中有一个环，其尾部连接到第二个节点。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<p><img alt="" src="./images/circularlinkedlist_test2.png" /></p>

<pre>
<strong>输入：</strong>head = [1,2], pos = 0
<strong>输出：</strong>true
<strong>解释：</strong>链表中有一个环，其尾部连接到第一个节点。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/circularlinkedlist_test3.png" /></p>

<pre>
<strong>输入：</strong>head = [1], pos = -1
<strong>输出：</strong>false
<strong>解释：</strong>链表中没有环。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目范围是 <code>[0, 10<sup>4</sup>]</code></li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li><code>pos</code> 为 <code>-1</code> 或者链表中的一个 <strong>有效索引</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能用 <code>O(1)</code>（即，常量）内存解决此问题吗？</p>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 判断链表是否有环。 $n\le 10^4$。走过的节点放进哈希表，再次出现即有环；走到空则无环。实现直接，空间 $O(n)$。进阶要求常数空间。

我们可以遍历链表，用一个哈希表 $s$ 记录每个节点。当某个节点二次出现时，则表示存在环，直接返回 `true`。否则链表遍历结束，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表中的节点数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Detect a cycle. $n\le 10^4$. Store visited nodes in a set; a repeat means a cycle, null means none. Simple, $O(n)$ space. The follow-up asks for constant space.

We can traverse the linked list and use a hash table $s$ to record each node. When a node appears for the second time, it indicates that there is a cycle, and we directly return `true`. Otherwise, when the linked list traversal ends, we return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头节点 head"]) --> A["初始化 slow = head, fast = head"]
    A --> B{"fast 与 fast.next 均非空?"}
    B -->|"否"| Z(["返回 false 无环"])
    B -->|"是"| C["slow 走一步, fast 走两步"]
    C --> D{"slow 等于 fast?"}
    D -->|"是"| E(["返回 true 有环"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[141 Linked List Cycle.js](./141%20Linked%20List%20Cycle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/linked-list-cycle/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */
/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
};
```

### Go

> 源码：[141 Linked List Cycle.go](./141%20Linked%20List%20Cycle.go)

```go
// @desc see:https://leetcode.com/problems/linked-list-cycle/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func hasCycle(head *ListNode) bool {
	s := map[*ListNode]bool{}
	for ; head != nil; head = head.Next {
		if s[head] {
			return true
		}
		s[head] = true
	}
	return false
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #141](https://leetcode.cn/problems/linked-list-cycle/description/) · [LeetCode #141](https://leetcode.com/problems/linked-list-cycle/description/)。
