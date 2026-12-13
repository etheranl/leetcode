# [2058. 找出临界点之间的最小和最大距离 (Find the Minimum and Maximum Number of Nodes Between Critical Points)](https://leetcode.cn/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/) | 源码：[JavaScript](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.js) · [Go](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.go) · [Rust](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.rs)

## 题目描述

<p>链表中的 <strong>临界点</strong> 定义为一个 <strong>局部极大值点</strong> <strong>或</strong> <strong>局部极小值点 。</strong></p>

<p>如果当前节点的值 <strong>严格大于</strong> 前一个节点和后一个节点，那么这个节点就是一个<strong>&nbsp; 局部极大值点</strong> 。</p>

<p>如果当前节点的值 <strong>严格小于</strong> 前一个节点和后一个节点，那么这个节点就是一个<strong>&nbsp; 局部极小值点</strong> 。</p>

<p>注意：节点只有在同时存在前一个节点和后一个节点的情况下，才能成为一个 <strong>局部极大值点 / 极小值点</strong> 。</p>

<p>给你一个链表 <code>head</code> ，返回一个长度为 2 的数组<em> </em><code>[minDistance, maxDistance]</code> ，其中<em> </em><code>minDistance</code><em> </em>是任意两个不同临界点之间的最小距离，<code>maxDistance</code> 是任意两个不同临界点之间的最大距离。如果临界点少于两个，则返回 <code>[-1，-1]</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/a1.png" style="width: 148px; height: 55px;" /></p>

<pre>
<strong>输入：</strong>head = [3,1]
<strong>输出：</strong>[-1,-1]
<strong>解释：</strong>链表 [3,1] 中不存在临界点。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/a2.png" style="width: 624px; height: 46px;" /></p>

<pre>
<strong>输入：</strong>head = [5,3,1,2,5,1,2]
<strong>输出：</strong>[1,3]
<strong>解释：</strong>存在三个临界点：
- [5,3,<em><strong>1</strong></em>,2,5,1,2]：第三个节点是一个局部极小值点，因为 1 比 3 和 2 小。
- [5,3,1,2,<em><strong>5</strong></em>,1,2]：第五个节点是一个局部极大值点，因为 5 比 2 和 1 大。
- [5,3,1,2,5,<em><strong>1</strong></em>,2]：第六个节点是一个局部极小值点，因为 1 比 5 和 2 小。
第五个节点和第六个节点之间距离最小。minDistance = 6 - 5 = 1 。
第三个节点和第六个节点之间距离最大。maxDistance = 6 - 3 = 3 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/a5.png" style="width: 624px; height: 39px;" /></p>

<pre>
<strong>输入：</strong>head = [1,3,2,2,3,2,2,2,7]
<strong>输出：</strong>[3,3]
<strong>解释：</strong>存在两个临界点：
- [1,<em><strong>3</strong></em>,2,2,3,2,2,2,7]：第二个节点是一个局部极大值点，因为 3 比 1 和 2 大。
- [1,3,2,2,<em><strong>3</strong></em>,2,2,2,7]：第五个节点是一个局部极大值点，因为 3 比 2 和 2 大。
最小和最大距离都存在于第二个节点和第五个节点之间。
因此，minDistance 和 maxDistance 是 5 - 2 = 3 。
注意，最后一个节点不算一个局部极大值点，因为它之后就没有节点了。
</pre>

<p><strong>示例 4：</strong></p>

<p><img alt="" src="./images/a4.png" style="width: 345px; height: 52px;" /></p>

<pre>
<strong>输入：</strong>head = [2,3,3,2]
<strong>输出：</strong>[-1,-1]
<strong>解释：</strong>链表 [2,3,3,2] 中不存在临界点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数量在范围 <code>[2, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 临界点是局部峰或谷。 $n \le 10^5$，一次滑窗看相邻三值即可。最大距离是首尾临界点之差，最小距离是相邻临界点间距的最小。
>
> 维护第一次与上一次临界下标，边走边更新。不足两个则返回 $[-1,-1]$。

根据题目描述，我们需要找出链表的第一个临界点和最后一个临界点位置 $\textit{first}$ 和 $\textit{last}$，这样可以计算出最大距离 $\textit{maxDistance} = \textit{last} - \textit{first}$。对于最小距离 $\textit{minDistance}$，我们需要遍历链表，计算相邻两个临界点之间的距离，取最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> Critical points are local peaks or valleys. With $n \le 10^5$, a sliding triple suffices. The max gap is last minus first; the min gap is the closest adjacent pair.
>
> Track the first and previous critical indices while walking. Fewer than two yields $[-1,-1]$.

Based on the problem description, we need to find the positions of the first and last critical points in the linked list, $\textit{first}$ and $\textit{last}$, respectively. This allows us to calculate the maximum distance $\textit{maxDistance} = \textit{last} - \textit{first}$. For the minimum distance $\textit{minDistance}$, we need to traverse the linked list, calculate the distance between two adjacent critical points, and take the minimum value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入链表头 head"]) --> A["初始化 first, last 与最小最大距离"]
    A --> B["同步移动指针遍历至倒数第二节点"]
    B --> C{"当前节点为局部极大值或极小值?"}
    C -->|"是"| D["更新最小距离 cur - last 与最大距离 cur - first, 令 last = cur"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| E{"临界点数至少两个?"}
    E -->|"是"| F(["返回 [最小距离, 最大距离]"])
    E -->|"否"| Z(["返回 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2058 Find the Minimum and Maximum Number of Nodes Between Critical Points.js](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/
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
 * @return {number[]}
 */
function nodesBetweenCriticalPoints(head) {
    const ans = [
        Infinity,
        0
    ];
    let [first, last] = [
        -1,
        -1
    ];
    for(let i = 0; head.next.next; head = head.next, ++i){
        const [a, b, c] = [
            head.val,
            head.next.val,
            head.next.next.val
        ];
        if (b < Math.min(a, c) || b > Math.max(a, c)) {
            if (last < 0) {
                first = i;
                last = i;
            } else {
                ans[0] = Math.min(ans[0], i - last);
                last = i;
                ans[1] = Math.max(ans[1], last - first);
            }
        }
    }
    return first === last ? [
        -1,
        -1
    ] : ans;
}
```

### Go

> 源码：[2058 Find the Minimum and Maximum Number of Nodes Between Critical Points.go](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.go)

```go
// @desc see:https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func nodesBetweenCriticalPoints(head *ListNode) []int {
	ans := []int{1 << 30, 0}
	first, last := -1, -1
	for i := 0; head.Next.Next != nil; head, i = head.Next, i+1 {
		a, b, c := head.Val, head.Next.Val, head.Next.Next.Val
		if b < min(a, c) || b > max(a, c) {
			if last == -1 {
				first, last = i, i
			} else {
				ans[0] = min(ans[0], i-last)
				last = i
				ans[1] = max(ans[1], last-first)
			}
		}
	}
	if first == last {
		return []int{-1, -1}
	}
	return ans
}
```

### Rust

> 源码：[2058 Find the Minimum and Maximum Number of Nodes Between Critical Points.rs](./2058%20Find%20the%20Minimum%20and%20Maximum%20Number%20of%20Nodes%20Between%20Critical%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/

use std::cmp::Ordering;
use std::iter;

impl Solution {
    pub fn nodes_between_critical_points(head: Option<Box<ListNode>>) -> Vec<i32> {
        let first_node = *head.unwrap();
        let second_node = *first_node.next.unwrap();
        let mut prev_1 = first_node.val;
        let mut prev_2 = second_node.val;

        let mut iter = iter::successors(second_node.next.as_deref(), |node| node.next.as_deref())
            .enumerate()
            .filter_map(|(i, node)| {
                let result = (match prev_1.cmp(&prev_2) {
                    Ordering::Less => node.val < prev_2,
                    Ordering::Equal => false,
                    Ordering::Greater => prev_2 < node.val,
                })
                .then_some(i);

                prev_1 = prev_2;
                prev_2 = node.val;

                result
            });

        iter.next()
            .and_then(|first| Some((first, iter.next()?)))
            .map_or([-1, -1], |(first, second)| {
                let mut min_distance = second - first;
                let mut prev = second;

                for i in iter {
                    min_distance = min_distance.min(i - prev);
                    prev = i;
                }

                [min_distance as _, (prev - first) as _]
            })
            .into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2058](https://leetcode.cn/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/) · [LeetCode #2058](https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/description/)。
