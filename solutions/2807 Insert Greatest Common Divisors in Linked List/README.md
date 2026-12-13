# [2807. 在链表中插入最大公约数 (Insert Greatest Common Divisors in Linked List)](https://leetcode.cn/problems/insert-greatest-common-divisors-in-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-greatest-common-divisors-in-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/description/) | 源码：[JavaScript](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.js) · [Go](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.go) · [Rust](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.rs)

## 题目描述

<p>给你一个链表的头&nbsp;<code>head</code>&nbsp;，每个结点包含一个整数值。</p>

<p>在相邻结点之间，请你插入一个新的结点，结点值为这两个相邻结点值的 <strong>最大公约数</strong>&nbsp;。</p>

<p>请你返回插入之后的链表。</p>

<p>两个数的 <strong>最大公约数</strong>&nbsp;是可以被两个数字整除的最大正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1_copy.png" style="width: 641px; height: 181px;"></p>

<pre><b>输入：</b>head = [18,6,10,3]
<b>输出：</b>[18,6,6,2,10,1,3]
<b>解释：</b>第一幅图是一开始的链表，第二幅图是插入新结点后的图（蓝色结点为新插入结点）。
- 18 和 6 的最大公约数为 6 ，插入第一和第二个结点之间。
- 6 和 10 的最大公约数为 2 ，插入第二和第三个结点之间。
- 10 和 3 的最大公约数为 1 ，插入第三和第四个结点之间。
所有相邻结点之间都插入完毕，返回链表。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2_copy1.png" style="width: 51px; height: 191px;"></p>

<pre><b>输入：</b>head = [7]
<strong>输出：</strong>[7]
<b>解释：</b>第一幅图是一开始的链表，第二幅图是插入新结点后的图（蓝色结点为新插入结点）。
没有相邻结点，所以返回初始链表。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中结点数目在&nbsp;<code>[1, 5000]</code> 之间。</li>
	<li><code>1 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只需在每对相邻结点之间插入它们的最大公约数，一次顺序扫描即可完成。用 $\textit{pre}$、 $\textit{cur}$ 指向相邻结点，插入新结点后把 $\textit{pre}$ 移到原 $\textit{cur}$，继续直到链表结束。

我们用两个指针 $\textit{pre}$ 和 $\textit{cur}$ 分别指向当前遍历到的结点和下一个结点，那么我们只需要在 $\textit{pre}$ 和 $\textit{cur}$ 之间插入一个新的结点即可。因此，每次计算出 $\textit{pre}$ 和 $\textit{cur}$ 的最大公约数 $x$，然后在 $\textit{pre}$ 和 $\textit{cur}$ 之间插入一个值为 $x$ 的新结点，然后更新 $\textit{pre} = \textit{cur}$，并且 $\textit{cur} = \textit{cur}.\textit{next}$，继续遍历链表，直到 $\textit{cur}$ 为空。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度，而 $M$ 是链表中结点的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We only need to insert $\gcd(\textit{pre},\textit{cur})$ between every adjacent pair, which a single scan can do. Keep two pointers, splice in a new node, then advance $\textit{pre}$ to the original $\textit{cur}$ until the list ends.

We use two pointers $\textit{pre}$ and $\textit{cur}$ to point to the current node and the next node respectively. We only need to insert a new node between $\textit{pre}$ and $\textit{cur}$. Therefore, each time we calculate the greatest common divisor $x$ of $\textit{pre}$ and $\textit{cur}$, we insert a new node with value $x$ between $\textit{pre}$ and $\textit{cur}$. Then we update $\textit{pre} = \textit{cur}$ and $\textit{cur} = \textit{cur}.\textit{next}$, and continue to traverse the linked list until $\textit{cur}$ is null.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list, and $M$ is the maximum value of the nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头结点 head"]) --> A["指针 pre = head, cur = head.next"]
    A --> B{"cur 不为空?"}
    B -->|"是"| C["计算 gcd(pre.val, cur.val)"]
    C --> D["新建节点插入 pre 与 cur 之间"]
    D --> E["pre 移至 cur，cur 移至 cur.next"]
    E --> B
    B -->|"否"| Z(["返回 head"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2807 Insert Greatest Common Divisors in Linked List.js](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/description/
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
function insertGreatestCommonDivisors(head) {
    for(let pre = head, cur = head.next; cur; cur = cur.next){
        const x = gcd(pre.val, cur.val);
        pre.next = new ListNode(x, cur);
        pre = cur;
    }
    return head;
}
function gcd(a, b) {
    if (b === 0) {
        return a;
    }
    return gcd(b, a % b);
}
```

### Go

> 源码：[2807 Insert Greatest Common Divisors in Linked List.go](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func insertGreatestCommonDivisors(head *ListNode) *ListNode {
	for pre, cur := head, head.Next; cur != nil; cur = cur.Next {
		x := gcd(pre.Val, cur.Val)
		pre.Next = &ListNode{x, cur}
		pre = cur
	}
	return head
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2807 Insert Greatest Common Divisors in Linked List.rs](./2807%20Insert%20Greatest%20Common%20Divisors%20in%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/description/

use std::mem;

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    pub fn insert_greatest_common_divisors(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut result = head;
        let mut cursor = &mut result;
        let first_node = cursor.as_deref_mut().unwrap();
        let mut prev_value = first_node.val.cast_unsigned();

        cursor = &mut first_node.next;

        while let Some(node) = cursor.take() {
            let value = node.val.cast_unsigned();
            let gcd = Self::gcd(mem::replace(&mut prev_value, value), value);

            cursor = &mut cursor
                .insert(Box::new(ListNode {
                    val: gcd as _,
                    next: Some(node),
                }))
                .next
                .as_deref_mut()
                .unwrap()
                .next;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2807](https://leetcode.cn/problems/insert-greatest-common-divisors-in-linked-list/description/) · [LeetCode #2807](https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/description/)。
