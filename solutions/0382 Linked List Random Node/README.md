# [382. 链表随机节点 (Linked List Random Node)](https://leetcode.cn/problems/linked-list-random-node/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`水塘抽样`、`链表`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/linked-list-random-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/linked-list-random-node/description/) | 源码：[JavaScript](./382%20Linked%20List%20Random%20Node.js) · [Go](./382%20Linked%20List%20Random%20Node.go) · [Rust](./382%20Linked%20List%20Random%20Node.rs)

## 题目描述

<p>给你一个单链表，随机选择链表的一个节点，并返回相应的节点值。每个节点<strong> 被选中的概率一样</strong> 。</p>

<p>实现 <code>Solution</code> 类：</p>

<ul>
	<li><code>Solution(ListNode head)</code> 使用整数数组初始化对象。</li>
	<li><code>int getRandom()</code> 从链表中随机选择一个节点并返回该节点的值。链表中所有节点被选中的概率相等。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>
<img alt="" src="./images/getrand-linked-list.jpg" style="width: 302px; height: 62px;" />
<pre>
<strong>输入</strong>
["Solution", "getRandom", "getRandom", "getRandom", "getRandom", "getRandom"]
[[[1, 2, 3]], [], [], [], [], []]
<strong>输出</strong>
[null, 1, 3, 2, 2, 3]

<strong>解释</strong>
Solution solution = new Solution([1, 2, 3]);
solution.getRandom(); // 返回 1
solution.getRandom(); // 返回 3
solution.getRandom(); // 返回 2
solution.getRandom(); // 返回 2
solution.getRandom(); // 返回 3
// getRandom() 方法应随机返回 1、2、3中的一个，每个元素被返回的概率相等。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表中的节点数在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>-10<sup>4</sup> &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>至多调用&nbsp;<code>getRandom</code> 方法 <code>10<sup>4</sup></code> 次</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>如果链表非常大且长度未知，该怎么处理？</li>
	<li>你能否在不使用额外空间的情况下解决此问题？</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 链表未知长度，等概率返回一结点值。先数长度再随机下标需两遍。水塘抽样一遍即可。
>
> 扫到第 $n$ 个结点时以 $1/n$ 替换答案。每个位置最终被选中的概率均为 $1/n$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A list of unknown length; return a node uniformly. Counting then indexing needs two passes. Reservoir sampling needs one.
>
> At the $n$-th node replace the answer with probability $1/n$. Every position ends with probability $1/n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单链表头节点 head"]) --> A["初始化选中值 ans 与已扫描节点数 count = 0"]
    A --> B["从 head 开始顺序遍历节点 node"]
    B --> C["计数 count 自增 1"]
    C --> D{"以 1 / count 概率命中随机采样?"}
    D -->|"是"| E["将 ans 替换为当前 node.val"]
    D -->|"否"| F["保留原 ans 不变"]
    E --> G{"链表是否遍历结束?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回等概率采样结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[382 Linked List Random Node.js](./382%20Linked%20List%20Random%20Node.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/linked-list-random-node/description/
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
 */
var Solution = function (head) {
  this.values = [];
  for (let node = head; node; node = node.next) this.values.push(node.val);
};

/**
 * @return {number}
 */
Solution.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
```

### Go

> 源码：[382 Linked List Random Node.go](./382%20Linked%20List%20Random%20Node.go)

```go
// @desc see:https://leetcode.com/problems/linked-list-random-node/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
type Solution struct {
	head *ListNode
}

func Constructor(head *ListNode) Solution {
	return Solution{head}
}

func (this *Solution) GetRandom() int {
	n, ans := 0, 0
	for node := this.head; node != nil; node = node.Next {
		n++
		x := 1 + rand.Intn(n)
		if n == x {
			ans = node.Val
		}
	}
	return ans
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(head);
 * param_1 := obj.GetRandom();
 */
```

### Rust

> 源码：[382 Linked List Random Node.rs](./382%20Linked%20List%20Random%20Node.rs)

```rust
// @desc see:https://leetcode.com/problems/linked-list-random-node/description/

// Definition for singly-linked list.
// #[derive(PartialEq, Eq, Clone, Debug)]
// pub struct ListNode {
//   pub val: i32,
//   pub next: Option<Box<ListNode>>
// }

struct Solution {
    head: Option<Box<ListNode>>,
    seed: u64,
}

impl Solution {
    fn new(head: Option<Box<ListNode>>) -> Self {
        Self {
            head,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn get_random(&mut self) -> i32 {
        let mut ans = 0;
        let mut count = 0u64;
        let mut x = self.seed;
        let mut cur = self.head.as_deref();
        while let Some(node) = cur {
            count += 1;
            x ^= x << 13;
            x ^= x >> 7;
            x ^= x << 17;
            if x % count == 0 {
                ans = node.val;
            }
            cur = node.next.as_deref();
        }
        self.seed = x;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #382](https://leetcode.cn/problems/linked-list-random-node/description/) · [LeetCode #382](https://leetcode.com/problems/linked-list-random-node/description/)。
