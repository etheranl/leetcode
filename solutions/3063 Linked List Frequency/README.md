# [3063. 链表频率 (Linked List Frequency) 🔒](https://leetcode.cn/problems/linked-list-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`链表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/linked-list-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/linked-list-frequency/description/) | 源码：[JavaScript](./3063%20Linked%20List%20Frequency.js) · [Go](./3063%20Linked%20List%20Frequency.go) · [Rust](./3063%20Linked%20List%20Frequency.rs)

## 题目描述

<p>给定包含 <code>k</code> 个&nbsp;<strong>不同&nbsp;</strong>元素的链表的&nbsp;<code>head</code>&nbsp;节点，创建一个长度为&nbsp;<code>k</code>&nbsp;的链表，以 <strong>任何顺序</strong> 返回链表中所有 <strong>不同元素</strong> 出现的 <strong>频率</strong>。返回这个链表的头节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1: </strong></p>

<pre>
输入：head = [1,1,2,1,2,3]

输出：[3,2,1]

解释：列表中有 3 个不同的元素。1 的频率是 3，2 的频率是 2，3 的频率是 1。因此，我们返回 3 -&gt; 2 -&gt; 1。

注意 1 -&gt; 2 -&gt; 3，1 -&gt; 3 -&gt; 2，2 -&gt; 1 -&gt; 3，2 -&gt; 3 -&gt; 1，和 3 -&gt; 1 -&gt; 2 都是合法的答案。
</pre>

<p><strong class="example">示例 2: </strong></p>

<pre>
输入：head = [1,1,2,2,2]

输出：[2,3]

解释：列表中有 2 个不同的元素。1 和 2 出现的频率是 2 和 3。因此，我们返回 2 -&gt; 3。
</pre>

<p><strong class="example">示例 3: </strong></p>

<pre>
输入：head = [6,5,4,3,2,1]

输出：[1,1,1,1,1,1]

解释：列表中有 6 个不同的元素。每个元素的频率是 1。因此，我们返回 1 -&gt; 1 -&gt; 1 -&gt; 1 -&gt; 1 -&gt; 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中的节点数字范围在&nbsp;<code>[1, 10<sup>5</sup>]</code>之间。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 把链表中每个值的出现次数做成新链表的结点值。需要先看完全表才能知道次数。
>
> 哈希表一遍计数，再按计数值建表。题目不要求顺序，头插即可。

我们用一个哈希表 $\textit{cnt}$ 记录链表中每个元素值出现的次数，然后再遍历哈希表的值构造新的链表即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each distinct value’s frequency becomes a node of a new list. Frequencies are known only after a full scan.
>
> Count in a hash map, then build the list from those counts. Order is free, so we insert at the head.

We use a hash table `cnt` to record the occurrence times of each element value in the linked list, then traverse the values of the hash table to construct a new linked list.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head"]) --> A["遍历链表, 用哈希表 cnt 统计各节点值出现次数"]
    A --> B["创建虚拟头节点 dummy"]
    B --> C["遍历 cnt 中的每个频次 val"]
    C --> D["新建节点(val) 头插至 dummy.next"]
    D --> E{"cnt 频次遍历完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3063 Linked List Frequency.js](./3063%20Linked%20List%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/linked-list-frequency/description/
 */

function frequenciesOfElements(head) {
    const cnt = new Map();
    for(; head; head = head.next){
        cnt.set(head.val, (cnt.get(head.val) || 0) + 1);
    }
    const dummy = new ListNode();
    for (const val of cnt.values()){
        dummy.next = new ListNode(val, dummy.next);
    }
    return dummy.next;
}
```

### Go

> 源码：[3063 Linked List Frequency.go](./3063%20Linked%20List%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/linked-list-frequency/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func frequenciesOfElements(head *ListNode) *ListNode {
	cnt := map[int]int{}
	for ; head != nil; head = head.Next {
		cnt[head.Val]++
	}
	dummy := &ListNode{}
	for _, val := range cnt {
		dummy.Next = &ListNode{val, dummy.Next}
	}
	return dummy.Next
}
```

### Rust

> 源码：[3063 Linked List Frequency.rs](./3063%20Linked%20List%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/linked-list-frequency/description/

use std::collections::HashMap;

impl Solution {
    pub fn frequencies_of_elements(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        while let Some(node) = head {
            *cnt.entry(node.val).or_insert(0) += 1;
            head = node.next;
        }
        let mut res: Option<Box<ListNode>> = None;
        for val in cnt.into_values() {
            res = Some(Box::new(ListNode { val, next: res }));
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3063](https://leetcode.cn/problems/linked-list-frequency/description/) · [LeetCode #3063](https://leetcode.com/problems/linked-list-frequency/description/)。
