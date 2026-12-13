# [3062. 链表游戏的获胜者 (Winner of the Linked List Game) 🔒](https://leetcode.cn/problems/winner-of-the-linked-list-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/winner-of-the-linked-list-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/winner-of-the-linked-list-game/description/) | 源码：[JavaScript](./3062%20Winner%20of%20the%20Linked%20List%20Game.js) · [Go](./3062%20Winner%20of%20the%20Linked%20List%20Game.go) · [Rust](./3062%20Winner%20of%20the%20Linked%20List%20Game.rs)

## 题目描述

<p>给定长度为 <strong>偶数</strong>&nbsp;，包含整数的链表的&nbsp;<code>head</code>&nbsp;节点。</p>

<p>每个 <strong>奇数编号</strong> 的节点包含一个奇数，并且每个 <strong>偶数编号</strong> 的节点包含一个偶数。</p>

<p>我们把每个偶数编号的节点和它的下一个节点叫做一个 <strong>对</strong>，例如编号为&nbsp;<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;的节点是一对，编号为 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">2</span></font>&nbsp;和 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">3</span></font>&nbsp;的节点是一对，以此类推。</p>

<p>对于每个 <strong>对</strong>，我们比较对中节点的值：</p>

<ul>
	<li>如果奇数节点更大，<code>"Odd"</code>&nbsp;队得一分。</li>
	<li>如果偶数节点更大，<code>"Even"</code>&nbsp;队得一分。</li>
</ul>

<p>返回分数更 <strong>高</strong> 的队名，如果分数相同，返回&nbsp;<code>"Tie"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>head = [2,1]
<strong>输出：</strong>"Even"
<strong>解释：</strong>链表中只有一个对 (2,1)。因为 2 &gt; 1，偶数队得分。
因此，答案是 "Even"。
</pre>

<p>&nbsp;</p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>head = [2,5,4,7,20,5] 
<strong>输出：</strong>"Odd" 
<strong>解释：</strong>此链表中有 3 对。让我们分别对每一对进行分析： 
(2,5) -&gt; 因为 2 &lt; 5，奇数队得分。
(4,7) -&gt; 因为 4 &lt; 7，奇数队得分。 
(20,5) -&gt; 因为 20 &gt; 5，偶数队得分。 
奇数队得 2 分，偶数队得 1 分，奇数队得分更高。 
因此，答案是 "Odd"。
</pre>

<p>&nbsp;</p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>head = [4,5,2,1]
<strong>输出：</strong>"Tie"
<strong>解释：</strong>此链表中有 2 对。让我们分别对每一对进行分析：
(4,5) -&gt; 因为 4 &lt; 5，奇数队得分。
(2,1) -&gt; 因为 2 &gt; 1，偶数队得分。
每队得 1 分。
因此，答案是 "Tie"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中节点的数字在范围&nbsp;<code>[2, 100]</code>&nbsp;内。</li>
	<li>链表中的节点数为偶数。</li>
	<li><code>1 &lt;= Node.val &lt;= 100</code></li>
	<li>每个奇数编号节点的值都是奇数。</li>
	<li>每个偶数编号节点的值都是偶数。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 偶数长度链表上，相邻奇偶位两两比大小计分。长度不超过 $100$，按对遍历即可。
>
> 每对中较大者给对应奇偶方加一分，最后比较两方得分。
>
> 一次走过链表，步长为两个结点。

遍历链表，每次取出两个节点，比较它们的值，然后根据比较结果更新奇数和偶数的得分。最后比较奇数和偶数的得分，返回结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是链表的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> On an even-length list, adjacent odd/even nodes score a point for the larger value. Length is at most $100$, so we walk by pairs.
>
> Each pair awards the odd or even side, and we compare the two totals.
>
> One pass with a two-node stride is enough.

Traverse the linked list, each time taking out two nodes, compare their values, and then update the scores of odd and even numbers based on the comparison results. Finally, compare the scores of odd and even numbers and return the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度链表 head"]) --> A["初始化 odd = 0, even = 0"]
    A --> B["比较 head.val 与 head.next.val"]
    B --> C{"head.val 大于 head.next.val?"}
    C -->|"是"| D["even 加 1"]
    C -->|"否"| E["odd 加 1"]
    D --> F["head 步进两格至 head.next.next"]
    E --> F
    F --> G{"head 非空?"}
    G -->|"是"| B
    G -->|"否"| Z(["比较 odd 与 even 返回 Odd/Even/Tie"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3062 Winner of the Linked List Game.js](./3062%20Winner%20of%20the%20Linked%20List%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/winner-of-the-linked-list-game/description/
 */

function gameResult(head) {
    let [odd, even] = [
        0,
        0
    ];
    for(; head; head = head.next.next){
        const [a, b] = [
            head.val,
            head.next.val
        ];
        odd += a < b ? 1 : 0;
        even += a > b ? 1 : 0;
    }
    if (odd > even) {
        return 'Odd';
    }
    if (odd < even) {
        return 'Even';
    }
    return 'Tie';
}
```

### Go

> 源码：[3062 Winner of the Linked List Game.go](./3062%20Winner%20of%20the%20Linked%20List%20Game.go)

```go
// @desc see:https://leetcode.com/problems/winner-of-the-linked-list-game/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func gameResult(head *ListNode) string {
	var odd, even int
	for ; head != nil; head = head.Next.Next {
		a, b := head.Val, head.Next.Val
		if a < b {
			odd++
		}
		if a > b {
			even++
		}
	}
	if odd > even {
		return "Odd"
	}
	if odd < even {
		return "Even"
	}
	return "Tie"
}
```

### Rust

> 源码：[3062 Winner of the Linked List Game.rs](./3062%20Winner%20of%20the%20Linked%20List%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/winner-of-the-linked-list-game/description/

impl Solution {
    pub fn game_result(head: Option<Box<ListNode>>) -> String {
        let mut odd = 0;
        let mut even = 0;
        let mut cur = head.as_deref();
        while let Some(a) = cur {
            let b = a.next.as_deref().unwrap();
            if a.val < b.val {
                odd += 1;
            } else if a.val > b.val {
                even += 1;
            }
            cur = b.next.as_deref();
        }
        if odd > even {
            "Odd".to_string()
        } else if odd < even {
            "Even".to_string()
        } else {
            "Tie".to_string()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3062](https://leetcode.cn/problems/winner-of-the-linked-list-game/description/) · [LeetCode #3062](https://leetcode.com/problems/winner-of-the-linked-list-game/description/)。
