# [3294. 将双链表转换为数组 II (Convert Doubly Linked List to Array II) 🔒](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`链表`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/) | 源码：[JavaScript](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.js) · [Go](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.go) · [Rust](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.rs)

## 题目描述

<p>给定一个 <strong>双链表&nbsp;</strong>的&nbsp;<b>任意</b>&nbsp;<code>node</code>，其中的节点具有指向下一个节点的指针和上一个节点的指针。</p>

<p>返回一个 <strong>按顺序</strong> 包含链表中元素的整数数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">head = [1,2,3,4,5], node = 5</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,3,4,5]</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>head = [4,5,6,7,8], node = 8</span></p>

<p><span class="example-io"><b>输出：</b>[4,5,6,7,8]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定列表中的节点数在范围&nbsp;<code>[1, 500]</code>&nbsp;内。</li>
	<li><code>1 &lt;= Node.val &lt;= 1000</code></li>
	<li>所有节点的&nbsp;<code>Node.val</code>&nbsp;互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历链表

> **思考**
>
> 给定的是双向链表中任意一个节点，需要输出整表从左到右的值。先向左走到头，再向右收集。
>
> 沿 `prev` 直到空，然后与 I 相同沿 `next` 写入数组。节点至多 $500$，两次线性遍历。

我们可以从给定的节点开始，往前遍历链表，直到遍历到头节点，然后再从头节点开始往后遍历链表，将遍历到的节点的值添加到答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为链表的节点个数。

## Solution Explanation (English)

### Solution 1: Traverse the Linked List

> **Thinking**
>
> We are given an arbitrary node of a doubly linked list and must emit the whole list left to right. Walk `prev` to the head, then collect to the right.
>
> After reaching a null `prev`, walk `next` as in I. At most $500$ nodes, two linear passes.

We can start from the given node and traverse the linked list backward until we reach the head node. Then, we traverse the linked list forward from the head node, adding the values of the nodes we encounter to the answer array.

After the traversal is complete, return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入双链表任意节点 node"]) --> A{"node.prev 非空?"}
    A -->|"是"| B["向左移动 node = node.prev"]
    B --> A
    A -->|"否"| C["初始化结果数组 ans"]
    C --> D{"当前 node 非空?"}
    D -->|"是"| E["将 node.val 追加到 ans 并令 node = node.next"]
    E --> D
    D -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3294 Convert Doubly Linked List to Array II.js](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/
 */

function toArray(node) {
    while(node && node.prev){
        node = node.prev;
    }
    const ans = [];
    for(; node; node = node.next){
        ans.push(node.val);
    }
    return ans;
}
```

### Go

> 源码：[3294 Convert Doubly Linked List to Array II.go](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Next *Node
 *     Prev *Node
 * }
 */

func toArray(node *Node) (ans []int) {
	for node != nil && node.Prev != nil {
		node = node.Prev
	}
	for ; node != nil; node = node.Next {
		ans = append(ans, node.Val)
	}
	return
}
```

### Rust

> 源码：[3294 Convert Doubly Linked List to Array II.rs](./3294%20Convert%20Doubly%20Linked%20List%20to%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub prev: Option<Rc<RefCell<Node>>>,
    pub next: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn to_array(mut node: Option<Rc<RefCell<Node>>>) -> Vec<i32> {
        while let Some(curr) = node.clone() {
            let prev = curr.borrow().prev.clone();
            if prev.is_some() {
                node = prev;
            } else {
                break;
            }
        }

        let mut ans = Vec::new();
        while let Some(curr) = node {
            let borrowed = curr.borrow();
            ans.push(borrowed.val);
            node = borrowed.next.clone();
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3294](https://leetcode.cn/problems/convert-doubly-linked-list-to-array-ii/description/) · [LeetCode #3294](https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/)。
