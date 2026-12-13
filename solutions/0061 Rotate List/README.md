# [61. 旋转链表 (Rotate List)](https://leetcode.cn/problems/rotate-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/rotate-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotate-list/description/) | 源码：[JavaScript](./61%20Rotate%20List.js) · [Go](./61%20Rotate%20List.go) · [Rust](./61%20Rotate%20List.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> ，旋转链表，将链表每个节点向右移动&nbsp;<code>k</code><em>&nbsp;</em>个位置。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rotate1.jpg" style="width: 450px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5], k = 2
<strong>输出：</strong>[4,5,1,2,3]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/roate2.jpg" style="width: 305px; height: 350px;" />
<pre>
<strong>输入：</strong>head = [0,1,2], k = 4
<strong>输出：</strong>[2,0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[0, 500]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
	<li><code>0 &lt;= k &lt;= 2 * 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：快慢指针 + 链表拼接

> **思考**
>
> 链表没有随机下标，若拷入数组再右移重建，节点数 $n \le 500$，额外空间可以接受。然而 $k$ 最大可达 $2 \times 10^9$，不能按次旋转。
>
> 注意到向右旋转 $k$ 次与旋转 $k \bmod n$ 次等价，新的头节点即为倒数第 $k$ 个节点。因此需要先求出 $n$，再定位断开位置。为此可以让快指针先走出有效的 $k$ 步，再与慢指针同步前进，直至快指针到达尾节点，此时慢指针恰停在新头的前驱。随后只需改动若干指针即可完成拼接，额外空间为 $O(1)$。

我们先判断链表节点数是否小于 $2$，如果是，直接返回 $\textit{head}$ 即可。

否则，我们先统计链表节点数 $n$，然后将 $k$ 对 $n$ 取模，得到 $k$ 的有效值。

如果 $k$ 的有效值为 $0$，说明链表不需要旋转，直接返回 $\textit{head}$ 即可。

否则，我们用快慢指针，让快指针先走 $k$ 步，然后快慢指针同时走，直到快指针走到链表尾部，此时慢指针的下一个节点就是新的链表头节点。

最后，我们将链表拼接起来即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表节点数。

## Solution Explanation (English)

### Solution 1: Fast and Slow Pointers + Link List Concatenation

> **Thinking**
>
> The first idea is to dump the list into an array, rotate, and rebuild. $n \le 500$ is fine, but $k$ can be $2 \times 10^9$, so we cannot rotate one step at a time.
>
> The bottleneck is both the huge $k$ and locating the new head without random access. Right-rotating $k$ times equals rotating $k \bmod n$ times; the new head is the $k$-th node from the tail.
>
> A gap of $k$ between fast and slow pointers puts slow just before the new head when fast reaches the tail, so we never recount $n-k$. We only rewire a few pointers, in $O(1)$ extra space.

First, we check whether the number of nodes in the linked list is less than $2$. If so, we directly return $\textit{head}$.

Otherwise, we first count the number of nodes $n$ in the linked list, and then take the modulus of $k$ by $n$ to get the effective value of $k$.

If the effective value of $k$ is $0$, it means that the linked list does not need to be rotated, and we can directly return $\textit{head}$.

Otherwise, we use fast and slow pointers, let the fast pointer move $k$ steps first, and then let the fast and slow pointers move together until the fast pointer moves to the end of the linked list. At this time, the next node of the slow pointer is the new head node of the linked list.

Finally, we concatenate the linked list.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与右移步数 k"]) --> A{"链表为空或仅单节点?"}
    A -->|"是"| Z(["直接返回 head"])
    A -->|"否"| B["遍历求链长 n 并将尾节点连向 head 成环"]
    B --> C["取余 k %= n, 定位新尾距头 n - k - 1 步"]
    C --> D["记录 newHead = newTail.next 并断开环"]
    D --> E(["返回新头节点 newHead"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[61 Rotate List.js](./61%20Rotate%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotate-list/description/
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
 * @param {number} k
 * @return {ListNode}
 */
var rotateRight = function (head, k) {
  if (!head || !head.next) return head;
  let length = 1, tail = head;
  while (tail.next) {
    tail = tail.next;
    length++;
  }
  k %= length;
  if (k === 0) return head;
  let newTail = head;
  for (let i = 0; i < length - k - 1; i++) newTail = newTail.next;
  const newHead = newTail.next;
  newTail.next = null;
  tail.next = head;
  return newHead;
};
```

### Go

> 源码：[61 Rotate List.go](./61%20Rotate%20List.go)

```go
// @desc see:https://leetcode.com/problems/rotate-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func rotateRight(head *ListNode, k int) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}
	cur := head
	n := 0
	for cur != nil {
		cur = cur.Next
		n++
	}
	k %= n
	if k == 0 {
		return head
	}
	fast, slow := head, head
	for i := 0; i < k; i++ {
		fast = fast.Next
	}
	for fast.Next != nil {
		fast = fast.Next
		slow = slow.Next
	}
	ans := slow.Next
	slow.Next = nil
	fast.Next = head
	return ans
}
```

### Rust

> 源码：[61 Rotate List.rs](./61%20Rotate%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/rotate-list/description/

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
    pub fn rotate_right(mut head: Option<Box<ListNode>>, mut k: i32) -> Option<Box<ListNode>> {
        if head.is_none() || k == 0 {
            return head;
        }
        let n = {
            let mut cur = &head;
            let mut res = 0;
            while cur.is_some() {
                cur = &cur.as_ref().unwrap().next;
                res += 1;
            }
            res
        };
        k = k % n;
        if k == 0 {
            return head;
        }

        let mut cur = &mut head;
        for _ in 0..n - k - 1 {
            cur = &mut cur.as_mut().unwrap().next;
        }
        let mut res = cur.as_mut().unwrap().next.take();
        cur = &mut res;
        while cur.is_some() {
            cur = &mut cur.as_mut().unwrap().next;
        }
        *cur = head.take();
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #61](https://leetcode.cn/problems/rotate-list/description/) · [LeetCode #61](https://leetcode.com/problems/rotate-list/description/)。
