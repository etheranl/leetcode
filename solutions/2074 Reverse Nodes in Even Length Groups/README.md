# [2074. 反转偶数长度组的节点 (Reverse Nodes in Even Length Groups)](https://leetcode.cn/problems/reverse-nodes-in-even-length-groups/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-nodes-in-even-length-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/) | 源码：[JavaScript](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.js) · [Go](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.go) · [Rust](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code> 。</p>

<p>链表中的节点 <strong>按顺序</strong> 划分成若干 <strong>非空</strong> 组，这些非空组的长度构成一个自然数序列（<code>1, 2, 3, 4, ...</code>）。一个组的 <strong>长度</strong> 就是组中分配到的节点数目。换句话说：</p>

<ul>
	<li>节点 <code>1</code> 分配给第一组</li>
	<li>节点 <code>2</code> 和 <code>3</code> 分配给第二组</li>
	<li>节点 <code>4</code>、<code>5</code> 和 <code>6</code> 分配给第三组，以此类推</li>
</ul>

<p>注意，最后一组的长度可能小于或者等于 <code>1 + 倒数第二组的长度</code> 。</p>

<p><strong>反转</strong> 每个 <strong>偶数</strong> 长度组中的节点，并返回修改后链表的头节点 <code>head</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 699px; height: 124px;" /></p>

<pre>
<strong>输入：</strong>head = [5,2,6,3,9,1,7,3,8,4]
<strong>输出：</strong>[5,6,2,3,9,1,4,8,3,7]
<strong>解释：</strong>
- 第一组长度为 1 ，奇数，没有发生反转。
- 第二组长度为 2 ，偶数，节点反转。
- 第三组长度为 3 ，奇数，没有发生反转。
- 最后一组长度为 4 ，偶数，节点反转。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 284px; height: 114px;" /></p>

<pre>
<strong>输入：</strong>head = [1,1,0,6]
<strong>输出：</strong>[1,0,1,6]
<strong>解释：</strong>
- 第一组长度为 1 ，没有发生反转。
- 第二组长度为 2 ，节点反转。
- 最后一组长度为 1 ，没有发生反转。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/eg3.png" style="width: 139px; height: 114px;" /></p>

<pre>
<strong>输入：</strong>head = [2,1]
<strong>输出：</strong>[2,1]
<strong>解释：</strong>
- 第一组长度为 1 ，没有发生反转。
- 最后一组长度为 1 ，没有发生反转。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数目范围是 <code>[1, 10<sup>5</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 第 $t$ 组目标长度为 $t$，最后一组可能不足。 $n \le 10^5$，须链表上就地反转偶数长度组。先算总结点数，再按组长度前进。
>
> `reverse(head,l)` 反转至多 $l$ 个结点并接回后继。对完整组，若 $l$ 为偶则反转；余下结点个数为偶也反转。哑结点便于处理头。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Group $t$ has target length $t$, the last group possibly shorter. With $n \le 10^5$ we reverse even groups in place. Count nodes, then walk group by group.
>
> `reverse(head,l)` reverses up to $l$ nodes and relinks the tail. Reverse a full group when $l$ is even, and the leftover suffix when its length is even. A dummy eases the head.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head"]) --> A["初始化当前组号 group = 1, 沿链表按组推进"]
    A --> B["统计当前组实际节点个数 cnt (至多 group 个)"]
    B --> C{"cnt 为偶数?"}
    C -->|"是"| D["反转该组内的 cnt 个节点并接回主链"]
    C -->|"否"| E["保持该组原序, 指针直接后移"]
    D --> F["group 加 1 继续下一组"]
    E --> F
    F -->|"到达链表末尾"| Z(["返回修改后的链表头"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2074 Reverse Nodes in Even Length Groups.js](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/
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
function reverseEvenLengthGroups(head) {
    let nums = [];
    let cur = head;
    while(cur){
        nums.push(cur.val);
        cur = cur.next;
    }
    const n = nums.length;
    for(let i = 0, k = 1; i < n; i += k, k++){
        k = Math.min(n - i, k);
        if (!(k & 1)) {
            let tmp = nums.splice(i, k);
            tmp.reverse();
            nums.splice(i, 0, ...tmp);
        }
    }
    cur = head;
    for (let num of nums){
        cur.val = num;
        cur = cur.next;
    }
    return head;
}
```

### Go

> 源码：[2074 Reverse Nodes in Even Length Groups.go](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */

func reverseEvenLengthGroups(head *ListNode) *ListNode {
	var nums []int
	for cur := head; cur != nil; cur = cur.Next {
		nums = append(nums, cur.Val)
	}

	n := len(nums)
	for i, k := 0, 1; i < n; i, k = i+k, k+1 {
		if n-i < k {
			k = n - i
		}
		if k%2 == 0 {
			for l, r := i, i+k-1; l < r; l, r = l+1, r-1 {
				nums[l], nums[r] = nums[r], nums[l]
			}
		}
	}

	cur := head
	for _, num := range nums {
		cur.Val = num
		cur = cur.Next
	}
	return head
}
```

### Rust

> 源码：[2074 Reverse Nodes in Even Length Groups.rs](./2074%20Reverse%20Nodes%20in%20Even%20Length%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/

use std::mem;

impl Solution {
    fn reverse(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut result = None;

        while let Some(mut node) = head {
            head = mem::replace(&mut node.next, result);
            result = Some(node);
        }

        result
    }

    fn append(mut tail: &mut Option<Box<ListNode>>, mut head: Option<Box<ListNode>>) -> &mut Option<Box<ListNode>> {
        while let Some(mut node) = head {
            head = node.next.take();
            tail = &mut tail.insert(node).next;
        }

        tail
    }

    pub fn reverse_even_length_groups(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut head = head;
        let mut result = None;
        let mut tail = &mut result;
        let mut group_length = 0_u32;
        let mut group_head;
        let mut group_tail;
        let mut required;

        'outer: loop {
            // Odd group.

            group_length += 1;
            group_head = None;
            group_tail = &mut group_head;
            required = group_length;

            loop {
                if let Some(mut node) = head {
                    head = node.next.take();
                    group_tail = &mut group_tail.insert(node).next;
                    required -= 1;

                    if required == 0 {
                        tail = Self::append(tail, group_head);

                        break;
                    }
                } else {
                    break 'outer;
                }
            }

            // Even group.

            group_length += 1;
            group_head = None;
            required = group_length;

            loop {
                if let Some(mut node) = head {
                    head = mem::replace(&mut node.next, group_head);
                    group_head = Some(node);
                    required -= 1;

                    if required == 0 {
                        tail = Self::append(tail, group_head);

                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        // Last group.

        if required % 2 != 0 {
            group_head = Self::reverse(group_head);
        }

        Self::append(tail, group_head);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2074](https://leetcode.cn/problems/reverse-nodes-in-even-length-groups/description/) · [LeetCode #2074](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/)。
