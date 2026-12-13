# [23. 合并 K 个升序链表 (Merge k Sorted Lists)](https://leetcode.cn/problems/merge-k-sorted-lists/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`链表`、`分治`、`堆（优先队列）`、`归并排序`、`锦标赛排序`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-k-sorted-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-k-sorted-lists/description/) | 源码：[JavaScript](./23%20Merge%20k%20Sorted%20Lists.js) · [Go](./23%20Merge%20k%20Sorted%20Lists.go) · [Rust](./23%20Merge%20k%20Sorted%20Lists.rs)

## 题目描述

<p>给你一个链表数组，每个链表都已经按升序排列。</p>

<p>请你将所有链表合并到一个升序链表中，返回合并后的链表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>lists = [[1,4,5],[1,3,4],[2,6]]
<strong>输出：</strong>[1,1,2,3,4,4,5,6]
<strong>解释：</strong>链表数组如下：
[
  1-&gt;4-&gt;5,
  1-&gt;3-&gt;4,
  2-&gt;6
]
将它们合并到一个有序链表中得到。
1-&gt;1-&gt;2-&gt;3-&gt;4-&gt;4-&gt;5-&gt;6
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>lists = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>lists = [[]]
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>k == lists.length</code></li>
	<li><code>0 &lt;= k &lt;= 10^4</code></li>
	<li><code>0 &lt;= lists[i].length &lt;= 500</code></li>
	<li><code>-10^4 &lt;= lists[i][j] &lt;= 10^4</code></li>
	<li><code>lists[i]</code> 按 <strong>升序</strong> 排列</li>
	<li><code>lists[i].length</code> 的总和不超过 <code>10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 若将 $k$ 条链表依次两两合并，总节点 $n \le 10^4$ 时最坏时间 $O(nk)$。在 $k \le 10^4$ 的范围下无法通过。全部取出排序再建表虽为 $O(n \log n)$，却没有利用每条链表已经有序这一条件。
>
> 任意时刻，下一步该接到答案上的节点只可能是各链表当前的头。若每次线性扫描这 $k$ 个候选，乘上 $n$ 个节点便回到 $O(nk)$。
>
> 因此用小根堆维护至多 $k$ 个候选头：每次取出最小者接到结果尾部，再把它的后继（若存在）入堆。每个节点进出堆各一次，时间 $O(n \log k)$。

我们可以创建一个小根堆来 $pq$ 维护所有链表的头节点，每次从小根堆中取出值最小的节点，添加到结果链表的末尾，然后将该节点的下一个节点加入堆中，重复上述步骤直到堆为空。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 是所有链表节点数目的总和，而 $k$ 是题目给定的链表数目。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> The first idea is pairwise merge: merge list $1$ with $2$, then fold in $3$, and so on. With $N \le 10^4$ nodes and $k \le 10^4$ lists, the worst case is $O(N \times k)$ and can time out. Dumping every node into an array and sorting also works, but ignores that each list is already sorted.
>
> The bottleneck is finding the smallest among $k$ heads at every step. A linear scan is $O(k)$ per node and does not fit.
>
> At any moment the next node is just the minimum of the current heads. A min-heap of those $k$ heads pops the smallest and pushes its successor.
>
> Each node enters and leaves the heap once, so the time is $O(N \log k)$ and the heap holds at most $k$ pointers.

We can create a min heap $pq$ to maintain the head nodes of all linked lists. Each time, we take out the node with the smallest value from the min heap, add it to the end of the result linked list, and then add the next node of this node to the heap. Repeat the above steps until the heap is empty.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ is the total number of all linked list nodes, and $k$ is the number of linked lists given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k 条升序链表 lists"]) --> A["将各链表非空头节点放入小根堆"]
    A --> B{"小根堆非空?"}
    B -->|"是"| C["弹出堆顶最小节点 node 接到结果尾部"]
    C --> D{"node.next 非空?"}
    D -->|"是"| E["将 node.next 压入小根堆"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回合并后的升序链表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[23 Merge k Sorted Lists.js](./23%20Merge%20k%20Sorted%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-k-sorted-lists/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function (lists) {
  const mergeTwo = (a, b) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    while (a && b) {
      if (a.val <= b.val) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }
      tail = tail.next;
    }
    tail.next = a || b;
    return dummy.next;
  };
  if (!lists.length) return null;
  for (let step = 1; step < lists.length; step *= 2) {
    for (let i = 0; i + step < lists.length; i += step * 2) lists[i] = mergeTwo(lists[i], lists[i + step]);
  }
  return lists[0];
};
```

### Go

> 源码：[23 Merge k Sorted Lists.go](./23%20Merge%20k%20Sorted%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/merge-k-sorted-lists/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func mergeKLists(lists []*ListNode) *ListNode {
	pq := hp{}
	for _, head := range lists {
		if head != nil {
			pq = append(pq, head)
		}
	}
	heap.Init(&pq)
	dummy := &ListNode{}
	cur := dummy
	for len(pq) > 0 {
		cur.Next = heap.Pop(&pq).(*ListNode)
		cur = cur.Next
		if cur.Next != nil {
			heap.Push(&pq, cur.Next)
		}
	}
	return dummy.Next
}

type hp []*ListNode

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(*ListNode)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[23 Merge k Sorted Lists.rs](./23%20Merge%20k%20Sorted%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-k-sorted-lists/description/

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
use std::cmp::Ordering;
use std::collections::BinaryHeap;

impl PartialOrd for ListNode {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}
impl Ord for ListNode {
    fn cmp(&self, other: &Self) -> Ordering {
        self.val.cmp(&other.val).reverse()
    }
}
impl Solution {
    pub fn merge_k_lists(lists: Vec<Option<Box<ListNode>>>) -> Option<Box<ListNode>> {
        let mut pq = lists
            .into_iter()
            .filter_map(|head| head)
            .collect::<BinaryHeap<_>>();
        let mut head = None;
        let mut cur = &mut head;
        while let Some(node) = pq.pop() {
            cur = &mut cur.insert(Box::new(ListNode::new(node.val))).next;
            if let Some(next) = node.next {
                pq.push(next);
            }
        }
        head
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #23](https://leetcode.cn/problems/merge-k-sorted-lists/description/) · [LeetCode #23](https://leetcode.com/problems/merge-k-sorted-lists/description/)。
