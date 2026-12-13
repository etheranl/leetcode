# [817. 链表组件 (Linked List Components)](https://leetcode.cn/problems/linked-list-components/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/linked-list-components/description/) · [LeetCode 英文题面](https://leetcode.com/problems/linked-list-components/description/) | 源码：[JavaScript](./817%20Linked%20List%20Components.js) · [Go](./817%20Linked%20List%20Components.go) · [Rust](./817%20Linked%20List%20Components.rs)

## 题目描述

<p>给你一个链表的头节点 <code>head</code>，该链表包含唯一的整数值，以及一个整数数组 <code>nums</code>，它是链表值的一个子集。</p>

<p>返回列表&nbsp;<code>nums</code>&nbsp;中组件的个数，这里对组件的定义为：链表中一段最长连续结点的值（该值必须在列表&nbsp;<code>nums</code>&nbsp;中）构成的集合。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<p><img src="./images/lc-linkedlistcom1.jpg" /></p>

<pre>
<strong>输入:</strong> head = [0,1,2,3], nums = [0,1,3]
<strong>输出:</strong> 2
<strong>解释:</strong> 链表中,0 和 1 是相连接的，且 nums 中不包含 2，所以 [0, 1] 是 nums 的一个组件，同理 [3] 也是一个组件，故返回 2。</pre>

<p><strong>示例 2：</strong></p>

<p><strong>&nbsp;</strong><img src="./images/lc-linkedlistcom2.jpg" /></p>

<pre>
<strong>输入:</strong> head = [0,1,2,3,4], nums = [0,3,1,4]
<strong>输出:</strong> 2
<strong>解释:</strong> 链表中，0 和 1 是相连接的，3 和 4 是相连接的，所以 [0, 1] 和 [3, 4] 是两个组件，故返回 2。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点数为<code>n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= Node.val &lt; n</code></li>
	<li><code>Node.val</code>&nbsp;中所有值 <strong>不同</strong></li>
	<li><code>1 &lt;= nums.length &lt;= n</code></li>
	<li><code>0 &lt;= nums[i] &lt; n</code></li>
	<li><code>nums</code> 中所有值 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 链表一次遍历

> **思考**
>
> 连通分量是 $\textit{nums}$ 中值在链表上连续出现的极大段。 $n\le 10^4$，把 $\textit{nums}$ 放入集合后沿链表扫一遍即可，无需建图。
>
> 跳过不在集合中的结点；每遇到一段在集合中的连续结点计为一个分量，并滑过整段。分量个数即为答案。

题目中需要判断链表中节点的值是否在数组 $\textit{nums}$ 中，因此我们可以使用哈希表 $s$ 存储数组 $\textit{nums}$ 中的值。

然后遍历链表，找到第一个在哈希表 $s$ 中的节点，然后从该节点开始遍历，直到遇到不在哈希表 $s$ 中的节点，这样就找到了一个组件，然后继续遍历链表，直到遍历完整个链表。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为链表的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A component is a maximal run of $\textit{nums}$ values on the list. $n\le 10^4$, so a set lookup plus one walk is enough; no graph is required.
>
> Skip nodes outside the set. Each time a run inside the set begins, count one component and advance past the whole run.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head 与数组 nums"]) --> A["将 nums 存入集合 s，置组件数 ans = 0"]
    A --> B{"当前节点 cur 非空?"}
    B -->|"否"| Z(["返回组件总数 ans"])
    B -->|"是"| C{"cur.val 属于集合 s?"}
    C -->|"是"| D["ans + 1，并向后跳过连续在 s 中的节点"]
    C -->|"否"| E["指针 cur 后移一位"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[817 Linked List Components.js](./817%20Linked%20List%20Components.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/linked-list-components/description/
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
 * @param {number[]} nums
 * @return {number}
 */
var numComponents = function (head, nums) {
    const s = new Set(nums);
    let ans = 0;
    while (head) {
        while (head && !s.has(head.val)) {
            head = head.next;
        }
        ans += head != null;
        while (head && s.has(head.val)) {
            head = head.next;
        }
    }
    return ans;
};
```

### Go

> 源码：[817 Linked List Components.go](./817%20Linked%20List%20Components.go)

```go
// @desc see:https://leetcode.com/problems/linked-list-components/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func numComponents(head *ListNode, nums []int) int {
	s := map[int]bool{}
	for _, v := range nums {
		s[v] = true
	}
	ans := 0
	for head != nil {
		for head != nil && !s[head.Val] {
			head = head.Next
		}
		if head != nil {
			ans++
		}
		for head != nil && s[head.Val] {
			head = head.Next
		}
	}
	return ans
}
```

### Rust

> 源码：[817 Linked List Components.rs](./817%20Linked%20List%20Components.rs)

```rust
// @desc see:https://leetcode.com/problems/linked-list-components/description/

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
use std::collections::HashSet;
impl Solution {
    pub fn num_components(head: Option<Box<ListNode>>, nums: Vec<i32>) -> i32 {
        let set = nums.into_iter().collect::<HashSet<i32>>();
        let mut res = 0;
        let mut in_set = false;
        let mut cur = &head;
        while let Some(node) = cur {
            if set.contains(&node.val) {
                if !in_set {
                    in_set = true;
                    res += 1;
                }
            } else {
                in_set = false;
            }
            cur = &node.next;
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #817](https://leetcode.cn/problems/linked-list-components/description/) · [LeetCode #817](https://leetcode.com/problems/linked-list-components/description/)。
