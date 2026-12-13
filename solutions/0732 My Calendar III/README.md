# [732. 我的日程安排表 III (My Calendar III)](https://leetcode.cn/problems/my-calendar-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`线段树`、`二分查找`、`有序集合`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/my-calendar-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/my-calendar-iii/description/) | 源码：[JavaScript](./732%20My%20Calendar%20III.js) · [Go](./732%20My%20Calendar%20III.go) · [Rust](./732%20My%20Calendar%20III.rs)

## 题目描述

<p>当 <code>k</code> 个日程存在一些非空交集时（即, <code>k</code> 个日程包含了一些相同时间），就会产生 <code>k</code> 次预订。</p>

<p>给你一些日程安排 <code>[startTime, endTime)</code> ，请你在每个日程安排添加后，返回一个整数 <code>k</code> ，表示所有先前日程安排会产生的最大 <code>k</code> 次预订。</p>

<p>实现一个 <code>MyCalendarThree</code> 类来存放你的日程安排，你可以一直添加新的日程安排。</p>

<ul>
	<li><code>MyCalendarThree()</code> 初始化对象。</li>
	<li><code>int book(int startTime, int endTime)</code> 返回一个整数 <code>k</code> ，表示日历中存在的 <code>k</code> 次预订的最大值。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["MyCalendarThree", "book", "book", "book", "book", "book", "book"]
[[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]
<strong>输出：</strong>
[null, 1, 1, 2, 3, 3, 3]

<strong>解释：</strong>
MyCalendarThree myCalendarThree = new MyCalendarThree();
myCalendarThree.book(10, 20); // 返回 1 ，第一个日程安排可以预订并且不存在相交，所以最大 k 次预订是 1 次预订。
myCalendarThree.book(50, 60); // 返回 1 ，第二个日程安排可以预订并且不存在相交，所以最大 k 次预订是 1 次预订。
myCalendarThree.book(10, 40); // 返回 2 ，第三个日程安排 [10, 40) 与第一个日程安排相交，所以最大 k 次预订是 2 次预订。
myCalendarThree.book(5, 15); // 返回 3 ，剩下的日程安排的最大 k 次预订是 3 次预订。
myCalendarThree.book(5, 10); // 返回 3
myCalendarThree.book(25, 55); // 返回 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= startTime &lt; endTime &lt;= 10<sup>9</sup></code></li>
	<li>每个测试用例，调用 <code>book</code>&nbsp;函数最多不超过&nbsp;<code>400</code>次</li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 每次预订后要返回当前最大重叠次数，调用不超过 $400$。差分扫描也能做，但每次仍需扫完全部关键点。
>
> 与「我的日程 II」相同，这是区间加一后的全局最大覆盖。动态开点线段树维护区间最大值，预订即修改，再查询整段即可。
>
> 节点存最大值与懒加标记，值域仍是 $10^9$。单次 $O(\log n)$。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1,N]$；
- 线段树的每个叶子节点代表一个长度为 $1$ 的元区间 $[x, x]$；
- 对于每个内部节点 $[l,r]$，它的左儿子是 $[l,\textit{mid}]$，右儿子是 $[\textit{mid}+1,r]$, 其中 $\textit{mid} = ⌊(l+r)/2⌋$ (即向下取整)。

对于本题，线段树节点维护的信息有：

1. 区间范围内被预定的次数的最大值 $v$
1. 懒标记 $\textit{add}$

由于时间范围为 $10^9$，非常大，因此我们采用动态开点。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 表示日程安排的数量。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> After each booking we must report the current maximum overlap; at most $400$ calls. A difference scan works but still walks every key.
>
> This is the same range-add / range-max problem as Calendar II, without the cap at $2$. A dynamic segment tree updates the interval and queries the whole line.
>
> Nodes store the max and a lazy add. $O(\log n)$ per book.

A segment tree divides the entire interval into multiple non-contiguous subintervals, with the number of subintervals not exceeding $\log(\textit{width})$. To update the value of an element, we only need to update $\log(\textit{width})$ intervals, and these intervals are all contained within a larger interval that includes the element. When modifying intervals, we use **lazy propagation** to ensure efficiency.

- Each node of the segment tree represents an interval.
- The segment tree has a unique root node representing the entire range, such as $[1, N]$.
- Each leaf node of the segment tree represents a unit interval of length $1$, $[x, x]$.
- For each internal node $[l, r]$, its left child is $[l, \textit{mid}]$ and its right child is $[\textit{mid} + 1, r]$, where $\textit{mid} = \lfloor(l + r) / 2\rfloor$ (i.e., floor division).

For this problem, the segment tree nodes maintain the following information:

1. The maximum number of times the interval has been booked, $v$.
2. Lazy propagation marker, $\textit{add}$.

Since the time range is $10^9$, which is very large, we use dynamic node creation.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of bookings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["动态开点线段树维护 [1, 10^9+1]"]) --> A["收到预订 [start, end)"]
    A --> B["对区间 [start, end) 执行懒加 +1 更新"]
    B --> C["沿更新路径回溯更新节点区间最大值 v"]
    C --> Z(["返回根节点全局最大重叠次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[732 My Calendar III.js](./732%20My%20Calendar%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/my-calendar-iii/description/
 */

class Node {
    left = null;
    right = null;
    l;
    r;
    mid;
    v = 0;
    add = 0;
    constructor(l, r){
        this.l = l;
        this.r = r;
        this.mid = l + r >> 1;
    }
}
class SegmentTree {
    root = new Node(1, 1e9 + 1);
    constructor(){}
    modify(l, r, v, node = this.root) {
        if (l > r) {
            return;
        }
        if (node.l >= l && node.r <= r) {
            node.v += v;
            node.add += v;
            return;
        }
        this.pushdown(node);
        if (l <= node.mid) {
            this.modify(l, r, v, node.left);
        }
        if (r > node.mid) {
            this.modify(l, r, v, node.right);
        }
        this.pushup(node);
    }
    query(l, r, node = this.root) {
        if (l > r) {
            return 0;
        }
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
        this.pushdown(node);
        let v = 0;
        if (l <= node.mid) {
            v = Math.max(v, this.query(l, r, node.left));
        }
        if (r > node.mid) {
            v = Math.max(v, this.query(l, r, node.right));
        }
        return v;
    }
    pushup(node) {
        node.v = Math.max(node.left.v, node.right.v);
    }
    pushdown(node) {
        if (node.left === null) {
            node.left = new Node(node.l, node.mid);
        }
        if (node.right === null) {
            node.right = new Node(node.mid + 1, node.r);
        }
        if (node.add !== 0) {
            const left = node.left;
            const right = node.right;
            left.add += node.add;
            right.add += node.add;
            left.v += node.add;
            right.v += node.add;
            node.add = 0;
        }
    }
}
class MyCalendarThree {
    tree;
    constructor(){
        this.tree = new SegmentTree();
    }
    book(start, end) {
        this.tree.modify(start + 1, end, 1);
        return this.tree.query(1, 1e9 + 1);
    }
}
```

### Go

> 源码：[732 My Calendar III.go](./732%20My%20Calendar%20III.go)

```go
// @desc see:https://leetcode.com/problems/my-calendar-iii/description/

type node struct {
	left      *node
	right     *node
	l, mid, r int
	v, add    int
}

func newNode(l, r int) *node {
	return &node{
		l:   l,
		r:   r,
		mid: int(uint(l+r) >> 1),
	}
}

type segmentTree struct {
	root *node
}

func newSegmentTree() *segmentTree {
	return &segmentTree{
		root: newNode(1, 1e9+1),
	}
}

func (t *segmentTree) modify(l, r, v int, n *node) {
	if l > r {
		return
	}
	if n.l >= l && n.r <= r {
		n.v += v
		n.add += v
		return
	}
	t.pushdown(n)
	if l <= n.mid {
		t.modify(l, r, v, n.left)
	}
	if r > n.mid {
		t.modify(l, r, v, n.right)
	}
	t.pushup(n)
}

func (t *segmentTree) query(l, r int, n *node) int {
	if l > r {
		return 0
	}
	if n.l >= l && n.r <= r {
		return n.v
	}
	t.pushdown(n)
	v := 0
	if l <= n.mid {
		v = max(v, t.query(l, r, n.left))
	}
	if r > n.mid {
		v = max(v, t.query(l, r, n.right))
	}
	return v
}

func (t *segmentTree) pushup(n *node) {
	n.v = max(n.left.v, n.right.v)
}

func (t *segmentTree) pushdown(n *node) {
	if n.left == nil {
		n.left = newNode(n.l, n.mid)
	}
	if n.right == nil {
		n.right = newNode(n.mid+1, n.r)
	}
	if n.add != 0 {
		n.left.add += n.add
		n.right.add += n.add
		n.left.v += n.add
		n.right.v += n.add
		n.add = 0
	}
}

type MyCalendarThree struct {
	tree *segmentTree
}

func Constructor() MyCalendarThree {
	return MyCalendarThree{newSegmentTree()}
}

func (this *MyCalendarThree) Book(start int, end int) int {
	this.tree.modify(start+1, end, 1, this.tree.root)
	return this.tree.query(1, int(1e9)+1, this.tree.root)
}

/**
 * Your MyCalendarThree object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Book(start,end);
 */
```

### Rust

> 源码：[732 My Calendar III.rs](./732%20My%20Calendar%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/my-calendar-iii/description/

use std::collections::BTreeMap;

pub struct MyCalendarThree {
    events: BTreeMap<i32, i32>,
    max_booking: i32,
}

impl MyCalendarThree {
    fn new() -> Self {
        Self {
            events: BTreeMap::new(),
            max_booking: 0,
        }
    }

    fn book(&mut self, left: i32, right: i32) -> i32 {
        self.events.entry(left).and_modify(|event| *event += 1).or_insert(1);
        self.events.entry(right).and_modify(|event| *event -= 1).or_insert(-1);

        let mut max_count = 0;
        let mut count = 0;

        for (&x, &event) in &self.events {
            if x < right {
                count += event;
                max_count = max_count.max(count);
            } else {
                break;
            }
        }

        self.max_booking = max_count.max(self.max_booking);

        self.max_booking
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #732](https://leetcode.cn/problems/my-calendar-iii/description/) · [LeetCode #732](https://leetcode.com/problems/my-calendar-iii/description/)。
