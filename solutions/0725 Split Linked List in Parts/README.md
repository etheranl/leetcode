# [725. 分隔链表 (Split Linked List in Parts)](https://leetcode.cn/problems/split-linked-list-in-parts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/split-linked-list-in-parts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-linked-list-in-parts/description/) | 源码：[JavaScript](./725%20Split%20Linked%20List%20in%20Parts.js) · [Go](./725%20Split%20Linked%20List%20in%20Parts.go) · [Rust](./725%20Split%20Linked%20List%20in%20Parts.rs)

## 题目描述

<p>给你一个头结点为 <code>head</code> 的单链表和一个整数 <code>k</code> ，请你设计一个算法将链表分隔为 <code>k</code> 个连续的部分。</p>

<p>每部分的长度应该尽可能的相等：任意两部分的长度差距不能超过 1 。这可能会导致有些部分为 null 。</p>

<p>这 <code>k</code> 个部分应该按照在链表中出现的顺序排列，并且排在前面的部分的长度应该大于或等于排在后面的长度。</p>

<p>返回一个由上述 <code>k</code> 部分组成的数组。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/split1-lc.jpg" style="width: 400px; height: 134px;" />
<pre>
<strong>输入：</strong>head = [1,2,3], k = 5
<strong>输出：</strong>[[1],[2],[3],[],[]]
<strong>解释：</strong>
第一个元素 output[0] 为 output[0].val = 1 ，output[0].next = null 。
最后一个元素 output[4] 为 null ，但它作为 ListNode 的字符串表示是 [] 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/split2-lc.jpg" style="width: 600px; height: 60px;" />
<pre>
<strong>输入：</strong>head = [1,2,3,4,5,6,7,8,9,10], k = 3
<strong>输出：</strong>[[1,2,3,4],[5,6,7],[8,9,10]]
<strong>解释：</strong>
输入被分成了几个连续的部分，并且每部分的长度相差不超过 1 。前面部分的长度大于等于后面部分的长度。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数目在范围 <code>[0, 1000]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把链表尽量均匀地分成 $k$ 段，多出来的节点分给前面的部分。长度不超过 $1000$，先数长度再切是直接的。
>
> 平均每段 $\lfloor n/k\rfloor$，余数 $n\bmod k$ 决定前若干段多一个。空位用空指针补齐到 $k$ 段。
>
> 第二遍按算出的长度走到每段末尾，断开 $\textit{next}$ 并记下下一段头。只需两次遍历。

我们先遍历链表，得到链表的长度 $n$，然后我们计算出平均长度 $\textit{cnt} = \lfloor \frac{n}{k} \rfloor$ 和余数 $\textit{mod} = n \bmod k$。那么对于前 $\textit{mod}$ 个部分，每个部分的长度为 $\textit{cnt} + 1$，其余部分的长度为 $\textit{cnt}$。

接下来，我们只需要遍历链表，将链表分割成 $k$ 个部分即可。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 为链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split a list into $k$ parts as evenly as possible, giving leftover nodes to the earlier parts. $n\le 1000$, so count then cut.
>
> Each part gets $\lfloor n/k\rfloor$ nodes, and the first $n\bmod k$ parts get one extra. Unused slots stay null.
>
> A second walk advances the computed length, severs $\textit{next}$, and records the next head. Two passes in all.

First, we traverse the linked list to obtain its length $n$, and then we calculate the average length $\textit{cnt} = \lfloor \frac{n}{k} \rfloor$ and the remainder $\textit{mod} = n \bmod k$. For the first $\textit{mod}$ parts, each part has a length of $\textit{cnt} + 1$, while the lengths of the remaining parts are $\textit{cnt}$.

Next, we just need to traverse the linked list and split it into $k$ parts.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表 head 与 k"]) --> A["首遍遍历统计总长度 n"]
    A --> B["计算每段基础长 n/k 与多一节点段数 n%k"]
    B --> C["二遍遍历按每段长度切分并断开 next 指针"]
    C --> D["记录各段头节点，不足 k 段补 null"]
    D --> Z(["返回分隔后的链表数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[725 Split Linked List in Parts.js](./725%20Split%20Linked%20List%20in%20Parts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-linked-list-in-parts/description/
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
 * @return {ListNode[]}
 */
function splitListToParts(head, k) {
    let n = 0;
    for(let cur = head; cur !== null; cur = cur.next){
        n++;
    }
    const cnt = n / k | 0;
    const mod = n % k;
    const ans = Array(k).fill(null);
    let cur = head;
    for(let i = 0; i < k && cur !== null; i++){
        ans[i] = cur;
        let m = cnt + (i < mod ? 1 : 0);
        for(let j = 1; j < m; j++){
            cur = cur.next;
        }
        let next = cur.next;
        cur.next = null;
        cur = next;
    }
    return ans;
}
```

### Go

> 源码：[725 Split Linked List in Parts.go](./725%20Split%20Linked%20List%20in%20Parts.go)

```go
// @desc see:https://leetcode.com/problems/split-linked-list-in-parts/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func splitListToParts(head *ListNode, k int) []*ListNode {
	n := 0
	for cur := head; cur != nil; cur = cur.Next {
		n++
	}

	cnt := n / k
	mod := n % k
	ans := make([]*ListNode, k)
	cur := head

	for i := 0; i < k && cur != nil; i++ {
		ans[i] = cur
		m := cnt
		if i < mod {
			m++
		}
		for j := 1; j < m; j++ {
			cur = cur.Next
		}
		next := cur.Next
		cur.Next = nil
		cur = next
	}

	return ans
}
```

### Rust

> 源码：[725 Split Linked List in Parts.rs](./725%20Split%20Linked%20List%20in%20Parts.rs)

```rust
// @desc see:https://leetcode.com/problems/split-linked-list-in-parts/description/

use std::iter;

impl Solution {
    pub fn split_list_to_parts(head: Option<Box<ListNode>>, k: i32) -> Vec<Option<Box<ListNode>>> {
        let k = k as usize;
        let length = iter::successors(head.as_deref(), |node| node.next.as_deref()).count();
        let min_length = length / k;
        let max_length_count = length % k;
        let max_length = min_length + 1;
        let min_length_count = k - max_length_count;
        let mut result = Vec::with_capacity(k);
        let mut node = head;

        for (length, count) in [(max_length, max_length_count), (min_length, min_length_count)] {
            for _ in 0..count {
                let mut sub_list = None;
                let mut tail = &mut sub_list;

                for _ in 0..length {
                    let mut current = node.unwrap();

                    node = current.next.take();

                    tail = &mut tail.insert(current).next;
                }

                result.push(sub_list);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #725](https://leetcode.cn/problems/split-linked-list-in-parts/description/) · [LeetCode #725](https://leetcode.com/problems/split-linked-list-in-parts/description/)。
