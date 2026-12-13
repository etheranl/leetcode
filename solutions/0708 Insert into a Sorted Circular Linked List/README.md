# [708. 循环有序列表的插入 (Insert into a Sorted Circular Linked List) 🔒](https://leetcode.cn/problems/insert-into-a-sorted-circular-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-into-a-sorted-circular-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/) | 源码：[JavaScript](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.js) · [Go](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.go) · [Rust](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.rs)

## 题目描述

<p>给定<strong>循环单调非递减列表</strong>中的一个点，写一个函数向这个列表中插入一个新元素&nbsp;<code>insertVal</code> ，使这个列表仍然是循环非降序的。</p>

<p>给定的可以是这个列表中任意一个顶点的指针，并不一定是这个列表中最小元素的指针。</p>

<p>如果有多个满足条件的插入位置，你可以选择任意一个位置插入新的值，插入后整个列表仍然保持有序。</p>

<p>如果列表为空（给定的节点是 <code>null</code>），你需要创建一个循环有序列表并返回这个节点。否则，请返回原先给定的节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/example_1_before_65p.jpg" style="height: 149px; width: 250px;" /><br />
&nbsp;
<pre>
<strong>输入：</strong>head = [3,4,1], insertVal = 2
<strong>输出：</strong>[3,4,1,2]
<strong>解释：</strong>在上图中，有一个包含三个元素的循环有序列表，你获得值为 3 的节点的指针，我们需要向表中插入元素 2 。新插入的节点应该在 1 和 3 之间，插入之后，整个列表如上图所示，最后返回节点 3 。

<img alt="" src="./images/example_1_after_65p.jpg" style="height: 149px; width: 250px;" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [], insertVal = 1
<strong>输出：</strong>[1]
<strong>解释：</strong>列表为空（给定的节点是 <code>null</code>），创建一个循环有序列表并返回这个节点。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [1], insertVal = 0
<strong>输出：</strong>[1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= Number of Nodes &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= Node.val, insertVal &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在非降序的循环链表中插入一个值。节点数可达 $5 \times 10^4$，需要在一圈内找到插入缝隙。空表时新节点自环即可。
>
> 有序环上存在唯一的「下降沿」：从最大值连回最小值。插入点要么落在某一段升序中间，要么恰好越过这条下降沿（新值不小于最大值或不大于最小值）。
>
> 为此用相邻指针 $\textit{prev}$、 $\textit{curr}$ 绕环一周，满足上述两种条件之一便停下；若全程单调则插在起点前，循环自然落到最后一对。接上新节点后返回原头。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Insert into a non-decreasing circular list. Up to $5 \times 10^4$ nodes, so we must find the gap in one lap. An empty list becomes a self-loop.
>
> A sorted ring has a single drop from the maximum back to the minimum. The insert either sits inside a non-decreasing run, or straddles that drop when the value is at least the max or at most the min.
>
> Walk adjacent $\textit{prev}$ and $\textit{curr}$ until one of those holds; if the list is globally non-decreasing we land on the last pair. Link the new node and return the original head.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环链表 head 与 insertVal"]) --> A{"head 为空?"}
    A -->|"是"| B(["新建自环节点并返回"])
    A -->|"否"| C["置 prev = head, curr = head.next 绕环查找"]
    C --> D{"落入升序间隙或跨越最大到最小下降沿?"}
    D -->|"是"| E["将新节点插在 prev 与 curr 之间"]
    D -->|"否"| F{"curr 回到 head?"}
    F -->|"否"| C
    F -->|"是"| E
    E --> Z(["返回原 head"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[708 Insert into a Sorted Circular Linked List.js](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/
 */

/**
 * @param {_Node} head
 * @param {number} insertVal
 * @return {_Node}
 */
var insert = function(head, insertVal) {
  const newNode = new _Node(insertVal, null);

  if (!head) {
    newNode.next = newNode;
    return newNode;
  }

  if (head.next === head) {
    newNode.next = head;
    head.next = newNode;
    return head;
  }

  let prev = head;
  let curr = head.next;
  do {
    if ((prev.val <= insertVal && insertVal <= curr.val)
        || (prev.val > curr.val && (insertVal >= prev.val || insertVal <= curr.val))) {
      break;
    }
    prev = curr;
    curr = curr.next;
  } while (prev !== head);

  prev.next = newNode;
  newNode.next = curr;

  return head;
};
```

### Go

> 源码：[708 Insert into a Sorted Circular Linked List.go](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Next *Node
 * }
 */

func insert(head *Node, x int) *Node {
	node := &Node{Val: x}
	if head == nil {
		node.Next = node
		return node
	}
	prev, curr := head, head.Next
	for curr != head {
		if (prev.Val <= x && x <= curr.Val) || (prev.Val > curr.Val && (x >= prev.Val || x <= curr.Val)) {
			break
		}
		prev, curr = curr, curr.Next
	}
	prev.Next = node
	node.Next = curr
	return head
}
```

### Rust

> 源码：[708 Insert into a Sorted Circular Linked List.rs](./708%20Insert%20into%20a%20Sorted%20Circular%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub next: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self { val, next: None }
    }
}

impl Solution {
    pub fn insert(
        head: Option<Rc<RefCell<Node>>>,
        insert_val: i32,
    ) -> Option<Rc<RefCell<Node>>> {
        let node = Rc::new(RefCell::new(Node::new(insert_val)));
        let Some(head_rc) = head else {
            node.borrow_mut().next = Some(node.clone());
            return Some(node);
        };
        let mut prev = head_rc.clone();
        let mut curr = head_rc.borrow().next.clone().unwrap();
        while !Rc::ptr_eq(&curr, &head_rc) {
            let p_val = prev.borrow().val;
            let c_val = curr.borrow().val;
            if (p_val <= insert_val && insert_val <= c_val)
                || (p_val > c_val && (insert_val >= p_val || insert_val <= c_val))
            {
                break;
            }
            let next = curr.borrow().next.clone().unwrap();
            prev = curr;
            curr = next;
        }
        node.borrow_mut().next = Some(curr);
        prev.borrow_mut().next = Some(node);
        Some(head_rc)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #708](https://leetcode.cn/problems/insert-into-a-sorted-circular-linked-list/description/) · [LeetCode #708](https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/)。
