# [3263. 将双链表转换为数组 I (Convert Doubly Linked List to Array I) 🔒](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`链表`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/) | 源码：[JavaScript](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.js) · [Go](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.go) · [Rust](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.rs)

## 题目描述

<p>给定一个 <strong>双链表&nbsp;</strong>的&nbsp;<code>head</code>&nbsp;节点，其中的节点具有指向下一个节点的指针和上一个节点的指针。</p>

<p>返回一个 <strong>按顺序</strong> 包含链表中元素的整数数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>head = [1,2,3,4,3,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,3,4,3,2,1]</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>head = [2,2,2,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>[2,2,2,2,2]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>head = [3,2,3,2,3,2]</span></p>

<p><span class="example-io"><b>输出：</b>[3,2,3,2,3,2]</span></p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li>给定链表中节点的数量在&nbsp;<code>[1, 50]</code>&nbsp;范围。</li>
	<li><code>1 &lt;= Node.val &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 给定双向链表的头节点，输出从左到右的值。节点数有限，按 `next` 走一遍即可，无需利用 `prev`。
>
> 循环取出 $\textit{root}.\textit{val}$ 再前进，直到空。线性时间，额外空间除答案外为常数。

我们可以直接遍历链表，将节点的值依次添加到答案数组 $\textit{ans}$ 中。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> Given the head of a doubly linked list, emit values left to right. The list is finite, so walking `next` is enough; `prev` is unused.
>
> Append $\textit{root}.\textit{val}$ and advance until null. Linear time, constant extra space besides the answer.

We can directly traverse the linked list, adding the values of the nodes to the answer array $\textit{ans}$ one by one.

After the traversal is complete, return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入双链表头节点 head"]) --> A["初始化结果数组 ans = []"]
    A --> B{"当前节点 head 非空?"}
    B -->|"是"| C["将 head.val 存入 ans 并令 head = head.next"]
    C --> B
    B -->|"否"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3263 Convert Doubly Linked List to Array I.js](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/
 */

function toArray(head) {
    const ans = [];
    for(; head; head = head.next){
        ans.push(head.val);
    }
    return ans;
}
```

### Go

> 源码：[3263 Convert Doubly Linked List to Array I.go](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Next *Node
 *     Prev *Node
 * }
 */

func toArray(head *Node) (ans []int) {
	for ; head != nil; head = head.Next {
		ans = append(ans, head.Val)
	}
	return
}
```

### Rust

> 源码：[3263 Convert Doubly Linked List to Array I.rs](./3263%20Convert%20Doubly%20Linked%20List%20to%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub next: Option<Rc<RefCell<Node>>>,
    pub prev: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn to_array(head: Option<Rc<RefCell<Node>>>) -> Vec<i32> {
        let mut ans = Vec::new();
        let mut cur = head;
        while let Some(node) = cur {
            let borrowed = node.borrow();
            ans.push(borrowed.val);
            cur = borrowed.next.clone();
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3263](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-i/description/) · [LeetCode #3263](https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/)。
