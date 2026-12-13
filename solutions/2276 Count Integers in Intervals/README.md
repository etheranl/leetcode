# [2276. 统计区间中的整数数目 (Count Integers in Intervals)](https://leetcode.cn/problems/count-integers-in-intervals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`线段树`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/count-integers-in-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-integers-in-intervals/description/) | 源码：[JavaScript](./2276%20Count%20Integers%20in%20Intervals.js) · [Go](./2276%20Count%20Integers%20in%20Intervals.go) · [Rust](./2276%20Count%20Integers%20in%20Intervals.rs)

## 题目描述

<p>给你区间的 <strong>空</strong> 集，请你设计并实现满足要求的数据结构：</p>

<ul>
	<li><strong>新增：</strong>添加一个区间到这个区间集合中。</li>
	<li><strong>统计：</strong>计算出现在 <strong>至少一个</strong> 区间中的整数个数。</li>
</ul>

<p>实现 <code>CountIntervals</code> 类：</p>

<ul>
	<li><code>CountIntervals()</code> 使用区间的空集初始化对象</li>
	<li><code>void add(int left, int right)</code> 添加区间 <code>[left, right]</code> 到区间集合之中。</li>
	<li><code>int count()</code> 返回出现在 <strong>至少一个</strong> 区间中的整数个数。</li>
</ul>

<p><strong>注意：</strong>区间 <code>[left, right]</code> 表示满足 <code>left &lt;= x &lt;= right</code> 的所有整数 <code>x</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["CountIntervals", "add", "add", "count", "add", "count"]
[[], [2, 3], [7, 10], [], [5, 8], []]
<strong>输出</strong>
[null, null, null, 6, null, 8]

<strong>解释</strong>
CountIntervals countIntervals = new CountIntervals(); // 用一个区间空集初始化对象
countIntervals.add(2, 3);  // 将 [2, 3] 添加到区间集合中
countIntervals.add(7, 10); // 将 [7, 10] 添加到区间集合中
countIntervals.count();    // 返回 6
                           // 整数 2 和 3 出现在区间 [2, 3] 中
                           // 整数 7、8、9、10 出现在区间 [7, 10] 中
countIntervals.add(5, 8);  // 将 [5, 8] 添加到区间集合中
countIntervals.count();    // 返回 8
                           // 整数 2 和 3 出现在区间 [2, 3] 中
                           // 整数 5 和 6 出现在区间 [5, 8] 中
                           // 整数 7 和 8 出现在区间 [5, 8] 和区间 [7, 10] 中
                           // 整数 9 和 10 出现在区间 [7, 10] 中</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>9</sup></code></li>
	<li>最多调用&nbsp; <code>add</code> 和 <code>count</code> 方法 <strong>总计</strong> <code>10<sup>5</sup></code> 次</li>
	<li>调用 <code>count</code> 方法至少一次</li>
</ul>

## 解题思路（中文）

### 方法一：线段树（动态开点）

> **思考**
>
> 要维护若干可能重叠的整数区间，支持加入一段并查询已被覆盖的整数个数。坐标到 $10^9$，操作 $10^5$ 次，不能开数组，也不能每次重建。覆盖次数不重要，区间赋值「整段已覆盖」即可。
>
> 动态开点线段树的值域为 $[1,10^9]$，节点只在访问时创建。修改把区间赋成满覆盖并用懒标记下传；查询根上的覆盖长度。单次 $O(\log 10^9)$。

根据题目描述，我们需要维护一个区间集合，支持区间的添加和查询操作。对于区间的添加，我们可以使用线段树来维护区间集合。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1,N]$；
- 线段树的每个叶子节点代表一个长度为 $1$ 的元区间 $[x,x]$；
- 对于每个内部节点 $[l,r]$，它的左儿子是 $[l,\textit{mid}]$，右儿子是 $[\textit{mid}+1,r]$, 其中 $\textit{mid}=⌊(l+r)/2⌋$ (即向下取整)。

由于题目数据范围较大，我们可以使用动态开点的线段树来实现。动态开点的线段树是指，我们只在需要的时候才开点，而不是一开始就开好所有的点，这样可以节省空间。

时间复杂度方面，每次操作的时间复杂度为 $O(\log n)$。空间复杂度为 $O(m \log n)$。其中 $m$ 为操作次数，而 $n$ 为数据范围。

## Solution Explanation (English)

### Solution 1: Segment Tree (Dynamic Opening)

> **Thinking**
>
> We maintain possibly overlapping integer intervals, adding a range and querying how many integers are covered. Coordinates reach $10^9$ and there are $10^5$ operations, so a dense array is impossible. Only coverage matters, not multiplicity.
>
> A dynamically allocated segment tree on $[1,10^9]$ creates nodes on demand. An update paints a range as fully covered with a lazy tag; a query reads the covered length at the root.

According to the problem description, we need to maintain a set of intervals that supports adding intervals and querying operations. For adding intervals, we can use a segment tree to maintain the interval set.

The segment tree divides the entire interval into multiple non-contiguous sub-intervals, with the number of sub-intervals not exceeding $\log(\textit{width})$. To update the value of an element, we only need to update $\log(\textit{width})$ intervals, and these intervals are all contained within a larger interval that includes the element. When modifying intervals, we need to use **lazy propagation** to ensure efficiency.

- Each node of the segment tree represents an interval;
- The segment tree has a unique root node representing the entire range, such as $[1, N]$;
- Each leaf node of the segment tree represents a unit interval of length 1, $[x, x]$;
- For each internal node $[l, r]$, its left child is $[l, \textit{mid}]$ and its right child is $[\textit{mid}+1, r]$, where $\textit{mid} = \lfloor (l + r) / 2 \rfloor$ (i.e., floor division).

Since the data range in the problem is large, we can use a dynamically opened segment tree. A dynamically opened segment tree means that we only open nodes when needed, rather than opening all nodes at the beginning, which saves space.

In terms of time complexity, each operation has a time complexity of $O(\log n)$. The space complexity is $O(m \log n)$, where $m$ is the number of operations and $n$ is the data range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化动态开点线段树 [1, 10^9]"]) --> A{"操作类型?"}
    A -->|"add(l, r)"| B{"节点已满或完全覆盖区间?"}
    B -->|"已满"| Z1(["直接剪枝返回"])
    B -->|"完全覆盖"| C["标记区间全覆盖并置 sum 为区间长度"]
    B -->|"部分覆盖"| D["按需创建左右子节点并递归更新后 pushup"]
    A -->|"count()"| Z2(["直接返回根节点 sum"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2276 Count Integers in Intervals.js](./2276%20Count%20Integers%20in%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-integers-in-intervals/description/
 */

class CountIntervals {
    left;
    right;
    start;
    end;
    sum;
    constructor(start = 0, end = 10 ** 9){
        this.left = null;
        this.right = null;
        this.start = start;
        this.end = end;
        this.sum = 0;
    }
    add(left, right) {
        if (this.sum == this.end - this.start + 1) return;
        if (left <= this.start && right >= this.end) {
            this.sum = this.end - this.start + 1;
            return;
        }
        let mid = this.start + this.end >> 1;
        if (!this.left) this.left = new CountIntervals(this.start, mid);
        if (!this.right) this.right = new CountIntervals(mid + 1, this.end);
        if (left <= mid) this.left.add(left, right);
        if (right > mid) this.right.add(left, right);
        this.sum = this.left.sum + this.right.sum;
    }
    count() {
        return this.sum;
    }
}
```

### Go

> 源码：[2276 Count Integers in Intervals.go](./2276%20Count%20Integers%20in%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/count-integers-in-intervals/description/

type Node struct {
	left  *Node
	right *Node
	l     int
	r     int
	mid   int
	v     int
	add   int
}

type SegmentTree struct {
	root *Node
}

func newNode(l, r int) *Node {
	return &Node{
		left:  nil,
		right: nil,
		l:     l,
		r:     r,
		mid:   (l + r) / 2,
		v:     0,
		add:   0,
	}
}

func newSegmentTree() *SegmentTree {
	return &SegmentTree{
		root: newNode(1, 1000000001),
	}
}

func (st *SegmentTree) modify(l, r, v int, node *Node) {
	if node == nil {
		node = st.root
	}
	if l > r {
		return
	}
	if node.l >= l && node.r <= r {
		node.v = node.r - node.l + 1
		node.add = v
		return
	}
	st.pushdown(node)
	if l <= node.mid {
		st.modify(l, r, v, node.left)
	}
	if r > node.mid {
		st.modify(l, r, v, node.right)
	}
	st.pushup(node)
}

func (st *SegmentTree) query(l, r int, node *Node) int {
	if node == nil {
		node = st.root
	}
	if l > r {
		return 0
	}
	if node.l >= l && node.r <= r {
		return node.v
	}
	st.pushdown(node)
	v := 0
	if l <= node.mid {
		v += st.query(l, r, node.left)
	}
	if r > node.mid {
		v += st.query(l, r, node.right)
	}
	return v
}

func (st *SegmentTree) pushup(node *Node) {
	node.v = node.left.v + node.right.v
}

func (st *SegmentTree) pushdown(node *Node) {
	if node.left == nil {
		node.left = newNode(node.l, node.mid)
	}
	if node.right == nil {
		node.right = newNode(node.mid+1, node.r)
	}
	if node.add != 0 {
		left := node.left
		right := node.right
		left.add = node.add
		right.add = node.add
		left.v = left.r - left.l + 1
		right.v = right.r - right.l + 1
		node.add = 0
	}
}

type CountIntervals struct {
	tree *SegmentTree
}

func Constructor() CountIntervals {
	return CountIntervals{
		tree: newSegmentTree(),
	}
}

func (ci *CountIntervals) Add(left, right int) {
	ci.tree.modify(left, right, 1, nil)
}

func (ci *CountIntervals) Count() int {
	return ci.tree.query(1, 1000000000, nil)
}

/**
 * Your CountIntervals object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(left,right);
 * param_2 := obj.Count();
 */
```

### Rust

> 源码：[2276 Count Integers in Intervals.rs](./2276%20Count%20Integers%20in%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/count-integers-in-intervals/description/

use std::collections::BTreeMap;

pub struct CountIntervals {
    intervals: BTreeMap<u32, u32>,
    count: u32,
    buffer: Vec<u32>,
}

impl CountIntervals {
    fn new() -> Self {
        Self {
            intervals: BTreeMap::new(),
            count: 0,
            buffer: Vec::new(),
        }
    }

    fn add(&mut self, left: i32, right: i32) {
        let left = left.cast_unsigned();
        let mut right = right.cast_unsigned() + 1;

        let mut to_remove_iter = self.intervals.range(left + 1..=right).map(|(&start, &end)| {
            self.count -= end - start;

            (start, end)
        });

        if let Some((last_start, last_end)) = to_remove_iter.next_back() {
            self.buffer.extend(to_remove_iter.map(|(start, _)| start));

            for &start in &self.buffer {
                self.intervals.remove(&start);
            }

            self.intervals.remove(&last_start);

            self.buffer.clear();

            right = right.max(last_end);
        }

        if let Some(previous_node) = self.intervals.range_mut(..=left).next_back()
            && *previous_node.1 >= left
        {
            if *previous_node.1 < right {
                self.count += right - *previous_node.1;
                *previous_node.1 = right;
            }

            return;
        }

        self.count += right - left;
        self.intervals.insert(left, right);
    }

    fn count(&self) -> i32 {
        self.count as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2276](https://leetcode.cn/problems/count-integers-in-intervals/description/) · [LeetCode #2276](https://leetcode.com/problems/count-integers-in-intervals/description/)。
