# [715. Range 模块 (Range Module)](https://leetcode.cn/problems/range-module/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`线段树`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/range-module/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-module/description/) | 源码：[JavaScript](./715%20Range%20Module.js) · [Go](./715%20Range%20Module.go) · [Rust](./715%20Range%20Module.rs)

## 题目描述

<p>Range模块是跟踪数字范围的模块。设计一个数据结构来跟踪表示为 <strong>半开区间</strong> 的范围并查询它们。</p>

<p><strong>半开区间</strong>&nbsp;<code>[left, right)</code>&nbsp;表示所有&nbsp;<code>left &lt;= x &lt; right</code>&nbsp;的实数 <code>x</code> 。</p>

<p>实现 <code>RangeModule</code> 类:</p>

<ul>
	<li><code>RangeModule()</code>&nbsp;初始化数据结构的对象。</li>
	<li><code>void addRange(int left, int right)</code> 添加 <strong>半开区间</strong>&nbsp;<code>[left, right)</code>，跟踪该区间中的每个实数。添加与当前跟踪的数字部分重叠的区间时，应当添加在区间&nbsp;<code>[left, right)</code>&nbsp;中尚未跟踪的任何数字到该区间中。</li>
	<li><code>boolean queryRange(int left, int right)</code>&nbsp;只有在当前正在跟踪区间&nbsp;<code>[left, right)</code>&nbsp;中的每一个实数时，才返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
	<li><code>void removeRange(int left, int right)</code>&nbsp;停止跟踪 <strong>半开区间</strong>&nbsp;<code>[left, right)</code>&nbsp;中当前正在跟踪的每个实数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["RangeModule", "addRange", "removeRange", "queryRange", "queryRange", "queryRange"]
[[], [10, 20], [14, 16], [10, 14], [13, 15], [16, 17]]
<strong>输出</strong>
[null, null, null, true, false, true]

<strong>解释</strong>
RangeModule rangeModule = new RangeModule();
rangeModule.addRange(10, 20);
rangeModule.removeRange(14, 16);
rangeModule.queryRange(10, 14); 返回 true （区间 [10, 14) 中的每个数都正在被跟踪）
rangeModule.queryRange(13, 15); 返回 false（未跟踪区间 [13, 15) 中像 14, 14.03, 14.17 这样的数字）
rangeModule.queryRange(16, 17); 返回 true （尽管执行了删除操作，区间 [16, 17) 中的数字 16 仍然会被跟踪）
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt; right &lt;= 10<sup>9</sup></code></li>
	<li>在单个测试用例中，对&nbsp;<code>addRange</code>&nbsp;、&nbsp; <code>queryRange</code>&nbsp;和 <code>removeRange</code> 的调用总数不超过&nbsp;<code>10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 要维护实数轴上半开区间的添加、删除与覆盖查询，端点可达 $10^9$，操作约 $10^4$ 次。若每次把区间拆成列表再线性合并，单次可能扫过大量片段。
>
> 覆盖关系是区间加、区间查的经典形态，线段树能在对数时间内处理。值域太大不能预先建满整棵树，需要动态开点，并用懒标记把整段赋值下推。
>
> 节点记录该段是否被完全覆盖。修改时若当前段被询问区间包住，打上添加或删除标记；查询则在完全覆盖时直接返回 $v$，否则下推后左右与起来。单次 $O(\log n)$。

根据题目描述，我们需要维护一个区间集合，支持区间的添加、删除和查询操作。对于区间的添加和删除操作，我们可以使用线段树来维护区间集合。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1,N]$；
- 线段树的每个叶子节点代表一个长度为 $1$ 的元区间 $[x,x]$；
- 对于每个内部节点 $[l,r]$，它的左儿子是 $[l,\textit{mid}]$，右儿子是 $[\textit{mid}+1,r]$, 其中 $\textit{mid}=⌊(l+r)/2⌋$ (即向下取整)。

由于题目数据范围较大，我们可以使用动态开点的线段树来实现。动态开点的线段树是指，我们只在需要的时候才开点，而不是一开始就开好所有的点。这样可以节省空间，但是需要使用**懒标记**来维护区间修改。

时间复杂度方面，每次操作的时间复杂度为 $O(\log n)$。空间复杂度为 $O(m \log n)$。其中 $m$ 为操作次数，而 $n$ 为数据范围。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> Maintain add, remove, and covered-query on half-open ranges with endpoints up to $10^9$ and about $10^4$ operations. Merging an explicit interval list can scan many fragments per update.
>
> These are range assign / range query operations. A segment tree handles them in logarithmic time; the universe is too large to allocate fully, so we create nodes on demand and push lazy assign marks.
>
> Each node stores whether its segment is fully covered. A fully contained update writes the mark; a query returns $v$ on a covered node, otherwise pushes down and ands the two children. Each call is $O(\log n)$.

According to the problem description, we need to maintain a set of intervals, supporting operations of interval addition, deletion, and query. For the addition and deletion of intervals, we can use a segment tree to maintain the set of intervals.

The segment tree divides the entire interval into multiple non-continuous sub-intervals, the number of which does not exceed $\log(\textit{width})$. To update the value of an element, only $\log(\textit{width})$ intervals need to be updated, and these intervals are all included in a large interval containing the element. When modifying the interval, we need to use **lazy propagation** to ensure efficiency.

- Each node of the segment tree represents an interval;
- The segment tree has a unique root node, representing the entire statistical range, such as $[1,N]$;
- Each leaf node of the segment tree represents an elementary interval of length $1$, $[x,x]$;
- For each internal node $[l,r]$, its left child is $[l,\textit{mid}]$, and the right child is $[\textit{mid}+1,r]$, where $\textit{mid}=⌊(l+r)/2⌋$ (rounded down).

Due to the large data range of the problem, we can implement it with a dynamically allocated segment tree. A dynamically allocated segment tree means that we only allocate nodes when needed, instead of allocating all nodes at the beginning. This can save space, but it requires **lazy propagation** to maintain interval modification.

In terms of time complexity, the time complexity of each operation is $O(\log n)$. The space complexity is $O(m \log n)$. Here, $m$ is the number of operations, and $n$ is the data range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["动态开点线段树维护 [1, 10^9]"]) --> A{"执行区间操作?"}
    A -->|"addRange / removeRange"| B["若节点全覆盖则打懒标记否则下推并递归更新"]
    A -->|"queryRange"| C{"当前区间全覆盖?"}
    C -->|"是"| D(["直接返回节点覆盖状态 v"])
    C -->|"否"| E["下推懒标记后返回左右子区间查询与结果"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[715 Range Module.js](./715%20Range%20Module.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-module/description/
 */

class Node {
    left;
    right;
    add;
    v;
    constructor(){
        this.left = null;
        this.right = null;
        this.add = 0;
        this.v = false;
    }
}
class SegmentTree {
    root;
    constructor(){
        this.root = new Node();
    }
    modify(left, right, v, l = 1, r = 1e9, node = null) {
        if (node === null) {
            node = this.root;
        }
        if (l >= left && r <= right) {
            node.v = v === 1;
            node.add = v;
            return;
        }
        this.pushdown(node);
        const mid = l + r >> 1;
        if (left <= mid) {
            this.modify(left, right, v, l, mid, node.left);
        }
        if (right > mid) {
            this.modify(left, right, v, mid + 1, r, node.right);
        }
        this.pushup(node);
    }
    query(left, right, l = 1, r = 1e9, node = null) {
        if (node === null) {
            node = this.root;
        }
        if (l >= left && r <= right) {
            return node.v;
        }
        this.pushdown(node);
        const mid = l + r >> 1;
        let result = true;
        if (left <= mid) {
            result = result && this.query(left, right, l, mid, node.left);
        }
        if (right > mid) {
            result = result && this.query(left, right, mid + 1, r, node.right);
        }
        return result;
    }
    pushup(node) {
        node.v = !!(node.left && node.left.v && node.right && node.right.v);
    }
    pushdown(node) {
        if (node.left === null) {
            node.left = new Node();
        }
        if (node.right === null) {
            node.right = new Node();
        }
        if (node.add !== 0) {
            node.left.add = node.add;
            node.right.add = node.add;
            node.left.v = node.add === 1;
            node.right.v = node.add === 1;
            node.add = 0;
        }
    }
}
class RangeModule {
    tree;
    constructor(){
        this.tree = new SegmentTree();
    }
    addRange(left, right) {
        this.tree.modify(left, right - 1, 1);
    }
    queryRange(left, right) {
        return this.tree.query(left, right - 1);
    }
    removeRange(left, right) {
        this.tree.modify(left, right - 1, -1);
    }
}
```

### Go

> 源码：[715 Range Module.go](./715%20Range%20Module.go)

```go
// @desc see:https://leetcode.com/problems/range-module/description/

const N int = 1e9

type node struct {
	lch   *node
	rch   *node
	added bool
	lazy  int
}

type segmentTree struct {
	root *node
}

func newSegmentTree() *segmentTree {
	return &segmentTree{
		root: new(node),
	}
}

func (t *segmentTree) update(n *node, l, r, i, j, x int) {
	if l >= i && r <= j {
		n.added = x == 1
		n.lazy = x
		return
	}
	t.pushdown(n)
	m := int(uint(l+r) >> 1)
	if i <= m {
		t.update(n.lch, l, m, i, j, x)
	}
	if j > m {
		t.update(n.rch, m+1, r, i, j, x)
	}
	t.pushup(n)
}

func (t *segmentTree) query(n *node, l, r, i, j int) bool {
	if l >= i && r <= j {
		return n.added
	}
	t.pushdown(n)
	v := true
	m := int(uint(l+r) >> 1)
	if i <= m {
		v = v && t.query(n.lch, l, m, i, j)
	}
	if j > m {
		v = v && t.query(n.rch, m+1, r, i, j)
	}
	return v
}

func (t *segmentTree) pushup(n *node) {
	n.added = n.lch.added && n.rch.added
}

func (t *segmentTree) pushdown(n *node) {
	if n.lch == nil {
		n.lch = new(node)
	}
	if n.rch == nil {
		n.rch = new(node)
	}
	if n.lazy != 0 {
		n.lch.added = n.lazy == 1
		n.rch.added = n.lazy == 1
		n.lch.lazy = n.lazy
		n.rch.lazy = n.lazy
		n.lazy = 0
	}
}

type RangeModule struct {
	t *segmentTree
}

func Constructor() RangeModule {
	return RangeModule{
		t: newSegmentTree(),
	}
}

func (this *RangeModule) AddRange(left int, right int) {
	this.t.update(this.t.root, 1, N, left, right-1, 1)
}

func (this *RangeModule) QueryRange(left int, right int) bool {
	return this.t.query(this.t.root, 1, N, left, right-1)
}

func (this *RangeModule) RemoveRange(left int, right int) {
	this.t.update(this.t.root, 1, N, left, right-1, -1)
}

/**
 * Your RangeModule object will be instantiated and called as such:
 * obj := Constructor();
 * obj.AddRange(left,right);
 * param_2 := obj.QueryRange(left,right);
 * obj.RemoveRange(left,right);
 */
```

### Rust

> 源码：[715 Range Module.rs](./715%20Range%20Module.rs)

```rust
// @desc see:https://leetcode.com/problems/range-module/description/

use std::collections::BTreeMap;

pub struct RangeModule {
    ranges: BTreeMap<i32, i32>,
    remove_buffer: Vec<i32>,
}

impl RangeModule {
    fn new() -> Self {
        Self {
            ranges: BTreeMap::new(),
            remove_buffer: Vec::new(),
        }
    }

    fn add_range(&mut self, left: i32, right: i32) {
        let mut left = left;
        let mut right = right;
        let mut iter = self.ranges.range(..=right);

        if let Some((&last_left, &last_right)) = iter.next_back()
            && last_right >= left
        {
            if last_left > left {
                self.remove_buffer.push(last_left);

                for (&current_left, &current_right) in iter.rev() {
                    if current_left > left {
                        self.remove_buffer.push(current_left);
                    } else {
                        if current_right >= left {
                            left = current_left;
                        }

                        break;
                    }
                }

                for value in self.remove_buffer.drain(..) {
                    self.ranges.remove(&value);
                }
            } else {
                left = last_left;
            }

            if last_right > right {
                right = last_right;
            }
        }

        self.ranges.insert(left, right);
    }

    fn query_range(&self, left: i32, right: i32) -> bool {
        self.ranges
            .range(..=left)
            .next_back()
            .is_some_and(|(_, &last_right)| last_right >= right)
    }

    fn remove_range(&mut self, left: i32, right: i32) {
        let mut iter = self.ranges.range(..=right);

        if let Some((&last_left, &last_right)) = iter.next_back()
            && last_right >= left
        {
            if last_left >= left {
                self.remove_buffer.push(last_left);

                for (&current_left, &current_right) in iter.rev() {
                    if current_left >= left {
                        self.remove_buffer.push(current_left);
                    } else {
                        if current_right >= left {
                            self.ranges.insert(current_left, left);
                        }

                        break;
                    }
                }

                for value in self.remove_buffer.drain(..) {
                    self.ranges.remove(&value);
                }
            } else {
                self.ranges.insert(last_left, left);
            }

            if last_right > right {
                self.ranges.insert(right, last_right);
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #715](https://leetcode.cn/problems/range-module/description/) · [LeetCode #715](https://leetcode.com/problems/range-module/description/)。
