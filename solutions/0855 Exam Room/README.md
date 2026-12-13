# [855. 考场就座 (Exam Room)](https://leetcode.cn/problems/exam-room/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/exam-room/description/) · [LeetCode 英文题面](https://leetcode.com/problems/exam-room/description/) | 源码：[JavaScript](./855%20Exam%20Room.js) · [Go](./855%20Exam%20Room.go) · [Rust](./855%20Exam%20Room.rs)

## 题目描述

<p>在考场里，有&nbsp;<code>n</code>&nbsp;个座位排成一行，编号为 <code>0</code> 到 <code>n - 1</code>。</p>

<p>当学生进入考场后，他必须坐在离最近的人最远的座位上。如果有多个这样的座位，他会坐在编号最小的座位上。(另外，如果考场里没有人，那么学生就坐在 <code>0</code> 号座位上。)</p>

<p>设计一个模拟所述考场的类。</p>

<p>实现&nbsp;<code>ExamRoom</code>&nbsp;类：</p>

<ul>
	<li><code>ExamRoom(int n)</code> 用座位的数量&nbsp;<code>n</code> 初始化考场对象。</li>
	<li><code>int seat()</code> 返回下一个学生将会入座的座位编号。</li>
	<li><code>void leave(int p)</code> 指定坐在座位 <code>p</code> 的学生将离开教室。保证座位 <code>p</code> 上会有一位学生。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["ExamRoom", "seat", "seat", "seat", "seat", "leave", "seat"]
[[10], [], [], [], [], [4], []]
<strong>输出：</strong>
[null, 0, 9, 4, 2, null, 5]
<strong>解释：</strong>
ExamRoom examRoom = new ExamRoom(10);
examRoom.seat(); // 返回 0，房间里没有人，学生坐在 0 号座位。
examRoom.seat(); // 返回 9，学生最后坐在 9 号座位。
examRoom.seat(); // 返回 4，学生最后坐在 4 号座位。
examRoom.seat(); // 返回 2，学生最后坐在 2 号座位。
examRoom.leave(4);
examRoom.seat(); // 返回 5，学生最后坐在 5 号座位。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li>保证有学生正坐在座位 <code>p</code> 上。</li>
	<li><code>seat</code>&nbsp;和&nbsp;<code>leave</code>&nbsp;最多被调用&nbsp;<code>10<sup>4</sup></code>&nbsp;次。</li>
</ol>

## 解题思路（中文）

### 方法一：有序集合 + 哈希表

> **思考**
>
> 每次在最大化「到最近已坐者距离」的位置入座，离开则腾空。若每次扫描全部座位， $n$ 与操作次数都会偏大。关键是维护空区间，入座只分裂当前最优区间。
>
> 有序集合按「区间能提供的距离、左端点」排序，哈希表记下每个端点的左右邻居。入座取堆顶区间中点（端点区间坐到 $0$ 或 $n-1$），离开则合并两侧区间。

考虑到每次 $\textit{seat}()$ 时都需要找到最大距离的座位，我们可以使用有序集合来保存座位区间。有序集合的每个元素为一个二元组 $(l, r)$，表示 $l$ 和 $r$ 之间（不包括 $l$ 和 $r$）的座位可以坐学生。初始时有序集合中只有一个元素 $(-1, n)$，表示 $(-1, n)$ 之间的座位可以坐学生。

另外，我们使用两个哈希表 $\textit{left}$ 和 $\textit{right}$ 来维护每个有学生的座位的左右邻居学生，方便我们在 $\textit{leave}(p)$ 时合并两个座位区间。

时间复杂度 $O(\log n)$，空间复杂度 $O(n)$。其中 $n$ 为考场的座位数。

## Solution Explanation (English)

### Solution 1: Ordered Set + Hash Table

> **Thinking**
>
> Each seat maximizes distance to the nearest person; leave frees a seat. Scanning every seat per operation is too slow. We maintain empty intervals and only split the current best one.
>
> An ordered set ranks intervals by the distance they offer and by left endpoint; maps store each endpoint’s neighbors. Seat at the midpoint of the top interval (or $0$/$n-1$ at the ends). Leave merges the two adjacent intervals.

Considering that each time we call $\textit{seat}()$, we need to find the seat with the maximum distance, we can use an ordered set to store seat intervals. Each element of the ordered set is a tuple $(l, r)$, indicating that the seats between $l$ and $r$ (excluding $l$ and $r$) can be occupied by a student. Initially, the ordered set contains only one element $(-1, n)$, indicating that the seats between $(-1, n)$ can be occupied by a student.

Additionally, we use two hash tables $\textit{left}$ and $\textit{right}$ to maintain the left and right neighbors of each occupied seat, making it easier to merge two seat intervals when calling $\textit{leave}(p)$.

The time complexity is $O(\log n)$, and the space complexity is $O(n)$, where $n$ is the number of seats in the exam room.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化有序集合 ts 存 (-1, n) 及左右邻接表"]) --> A{"调用 seat 或 leave(p)?"}
    A -->|"seat"| B["取 ts 堆顶最大距离区间 (l, r)"]
    B --> C["确定落座位置 p 并分裂为 (l, p) 与 (p, r)"]
    C --> D["更新 ts 与 left/right 映射并返回 p"]
    A -->|"leave(p)"| E["查表得左右邻居 l = left[p], r = right[p]"]
    E --> F["移除 (l, p) 与 (p, r)，合并插入新区间 (l, r)"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[855 Exam Room.js](./855%20Exam%20Room.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/exam-room/description/
 */

/**
 * @param {number} n
 */
class ExamRoom {
    ts = new TreeSet((a, b)=>{
        const d1 = this.dist(a), d2 = this.dist(b);
        return d1 === d2 ? a[0] - b[0] : d2 - d1;
    });
    left = new Map();
    right = new Map();
    n;
    constructor(n){
        this.n = n;
        this.add([
            -1,
            n
        ]);
    }
    seat() {
        const s = this.ts.first();
        let p = Math.floor((s[0] + s[1]) / 2);
        if (s[0] === -1) {
            p = 0;
        } else if (s[1] === this.n) {
            p = this.n - 1;
        }
        this.del(s);
        this.add([
            s[0],
            p
        ]);
        this.add([
            p,
            s[1]
        ]);
        return p;
    }
    leave(p) {
        const l = this.left.get(p);
        const r = this.right.get(p);
        this.del([
            l,
            p
        ]);
        this.del([
            p,
            r
        ]);
        this.add([
            l,
            r
        ]);
    }
    dist(s) {
        const [l, r] = s;
        return l === -1 || r === this.n ? r - l - 1 : Math.floor((r - l) / 2);
    }
    add(s) {
        this.ts.add(s);
        this.left.set(s[1], s[0]);
        this.right.set(s[0], s[1]);
    }
    del(s) {
        this.ts.delete(s);
        this.left.delete(s[1]);
        this.right.delete(s[0]);
    }
}
class RBTreeNode {
    data;
    count;
    left;
    right;
    parent;
    color;
    constructor(data){
        this.data = data;
        this.left = this.right = this.parent = null;
        this.color = 0;
        this.count = 1;
    }
    sibling() {
        if (!this.parent) return null;
        return this.isOnLeft() ? this.parent.right : this.parent.left;
    }
    isOnLeft() {
        return this === this.parent.left;
    }
    hasRedChild() {
        return Boolean(this.left && this.left.color === 0) || Boolean(this.right && this.right.color === 0);
    }
}
class RBTree {
    root;
    lt;
    constructor(compare = (l, r)=>l < r ? -1 : l > r ? 1 : 0){
        this.root = null;
        this.lt = (l, r)=>compare(l, r) < 0;
    }
    rotateLeft(pt) {
        const right = pt.right;
        pt.right = right.left;
        if (pt.right) pt.right.parent = pt;
        right.parent = pt.parent;
        if (!pt.parent) this.root = right;
        else if (pt === pt.parent.left) pt.parent.left = right;
        else pt.parent.right = right;
        right.left = pt;
        pt.parent = right;
    }
    rotateRight(pt) {
        const left = pt.left;
        pt.left = left.right;
        if (pt.left) pt.left.parent = pt;
        left.parent = pt.parent;
        if (!pt.parent) this.root = left;
        else if (pt === pt.parent.left) pt.parent.left = left;
        else pt.parent.right = left;
        left.right = pt;
        pt.parent = left;
    }
    swapColor(p1, p2) {
        const tmp = p1.color;
        p1.color = p2.color;
        p2.color = tmp;
    }
    swapData(p1, p2) {
        const tmp = p1.data;
        p1.data = p2.data;
        p2.data = tmp;
    }
    fixAfterInsert(pt) {
        let parent = null;
        let grandParent = null;
        while(pt !== this.root && pt.color !== 1 && pt.parent?.color === 0){
            parent = pt.parent;
            grandParent = pt.parent.parent;
            if (parent === grandParent?.left) {
                const uncle = grandParent.right;
                if (uncle && uncle.color === 0) {
                    grandParent.color = 0;
                    parent.color = 1;
                    uncle.color = 1;
                    pt = grandParent;
                } else {
                    if (pt === parent.right) {
                        this.rotateLeft(parent);
                        pt = parent;
                        parent = pt.parent;
                    }
                    this.rotateRight(grandParent);
                    this.swapColor(parent, grandParent);
                    pt = parent;
                }
            } else {
                const uncle = grandParent.left;
                if (uncle != null && uncle.color === 0) {
                    grandParent.color = 0;
                    parent.color = 1;
                    uncle.color = 1;
                    pt = grandParent;
                } else {
                    if (pt === parent.left) {
                        this.rotateRight(parent);
                        pt = parent;
                        parent = pt.parent;
                    }
                    this.rotateLeft(grandParent);
                    this.swapColor(parent, grandParent);
                    pt = parent;
                }
            }
        }
        this.root.color = 1;
    }
    delete(val) {
        const node = this.find(val);
        if (!node) return false;
        node.count--;
        if (!node.count) this.deleteNode(node);
        return true;
    }
    deleteAll(val) {
        const node = this.find(val);
        if (!node) return false;
        this.deleteNode(node);
        return true;
    }
    deleteNode(v) {
        const u = BSTreplace(v);
        const uvBlack = (u === null || u.color === 1) && v.color === 1;
        const parent = v.parent;
        if (!u) {
            if (v === this.root) this.root = null;
            else {
                if (uvBlack) {
                    this.fixDoubleBlack(v);
                } else {
                    if (v.sibling()) {
                        v.sibling().color = 0;
                    }
                }
                if (v.isOnLeft()) parent.left = null;
                else parent.right = null;
            }
            return;
        }
        if (!v.left || !v.right) {
            if (v === this.root) {
                v.data = u.data;
                v.left = v.right = null;
            } else {
                if (v.isOnLeft()) parent.left = u;
                else parent.right = u;
                u.parent = parent;
                if (uvBlack) this.fixDoubleBlack(u);
                else u.color = 1;
            }
            return;
        }
        this.swapData(u, v);
        this.deleteNode(u);
        function BSTreplace(x) {
            if (x.left && x.right) return successor(x.right);
            if (!x.left && !x.right) return null;
            return x.left ?? x.right;
        }
        function successor(x) {
            let temp = x;
            while(temp.left)temp = temp.left;
            return temp;
        }
    }
    fixDoubleBlack(x) {
        if (x === this.root) return;
        const sibling = x.sibling();
        const parent = x.parent;
        if (!sibling) {
            this.fixDoubleBlack(parent);
        } else {
            if (sibling.color === 0) {
                parent.color = 0;
                sibling.color = 1;
                if (sibling.isOnLeft()) this.rotateRight(parent);
                else this.rotateLeft(parent);
                this.fixDoubleBlack(x);
            } else {
                if (sibling.hasRedChild()) {
                    if (sibling.left && sibling.left.color === 0) {
                        if (sibling.isOnLeft()) {
                            sibling.left.color = sibling.color;
                            sibling.color = parent.color;
                            this.rotateRight(parent);
                        } else {
                            sibling.left.color = parent.color;
                            this.rotateRight(sibling);
                            this.rotateLeft(parent);
                        }
                    } else {
                        if (sibling.isOnLeft()) {
                            sibling.right.color = parent.color;
                            this.rotateLeft(sibling);
                            this.rotateRight(parent);
                        } else {
                            sibling.right.color = sibling.color;
                            sibling.color = parent.color;
                            this.rotateLeft(parent);
                        }
                    }
                    parent.color = 1;
                } else {
                    sibling.color = 0;
                    if (parent.color === 1) this.fixDoubleBlack(parent);
                    else parent.color = 1;
                }
            }
        }
    }
    insert(data) {
        let parent = this.root;
        while(parent){
            if (this.lt(data, parent.data)) {
                if (!parent.left) break;
                else parent = parent.left;
            } else if (this.lt(parent.data, data)) {
                if (!parent.right) break;
                else parent = parent.right;
            } else break;
        }
        const node = new RBTreeNode(data);
        if (!parent) this.root = node;
        else if (this.lt(node.data, parent.data)) parent.left = node;
        else if (this.lt(parent.data, node.data)) parent.right = node;
        else {
            parent.count++;
            return false;
        }
        node.parent = parent;
        this.fixAfterInsert(node);
        return true;
    }
    find(data) {
        let p = this.root;
        while(p){
            if (this.lt(data, p.data)) {
                p = p.left;
            } else if (this.lt(p.data, data)) {
                p = p.right;
            } else break;
        }
        return p ?? null;
    }
    *inOrder(root = this.root) {
        if (!root) return;
        for (const v of this.inOrder(root.left))yield v;
        yield root.data;
        for (const v of this.inOrder(root.right))yield v;
    }
    *reverseInOrder(root = this.root) {
        if (!root) return;
        for (const v of this.reverseInOrder(root.right))yield v;
        yield root.data;
        for (const v of this.reverseInOrder(root.left))yield v;
    }
}
class TreeSet {
    _size;
    tree;
    compare;
    constructor(collection = [], compare = (l, r)=>l < r ? -1 : l > r ? 1 : 0){
        if (typeof collection === 'function') {
            compare = collection;
            collection = [];
        }
        this._size = 0;
        this.compare = compare;
        this.tree = new RBTree(compare);
        for (const val of collection)this.add(val);
    }
    size() {
        return this._size;
    }
    has(val) {
        return !!this.tree.find(val);
    }
    add(val) {
        const successful = this.tree.insert(val);
        this._size += successful ? 1 : 0;
        return successful;
    }
    delete(val) {
        const deleted = this.tree.deleteAll(val);
        this._size -= deleted ? 1 : 0;
        return deleted;
    }
    ceil(val) {
        let p = this.tree.root;
        let higher = null;
        while(p){
            if (this.compare(p.data, val) >= 0) {
                higher = p;
                p = p.left;
            } else {
                p = p.right;
            }
        }
        return higher?.data;
    }
    floor(val) {
        let p = this.tree.root;
        let lower = null;
        while(p){
            if (this.compare(val, p.data) >= 0) {
                lower = p;
                p = p.right;
            } else {
                p = p.left;
            }
        }
        return lower?.data;
    }
    higher(val) {
        let p = this.tree.root;
        let higher = null;
        while(p){
            if (this.compare(val, p.data) < 0) {
                higher = p;
                p = p.left;
            } else {
                p = p.right;
            }
        }
        return higher?.data;
    }
    lower(val) {
        let p = this.tree.root;
        let lower = null;
        while(p){
            if (this.compare(p.data, val) < 0) {
                lower = p;
                p = p.right;
            } else {
                p = p.left;
            }
        }
        return lower?.data;
    }
    first() {
        return this.tree.inOrder().next().value;
    }
    last() {
        return this.tree.reverseInOrder().next().value;
    }
    shift() {
        const first = this.first();
        if (first === undefined) return undefined;
        this.delete(first);
        return first;
    }
    pop() {
        const last = this.last();
        if (last === undefined) return undefined;
        this.delete(last);
        return last;
    }
    *[Symbol.iterator]() {
        for (const val of this.values())yield val;
    }
    *keys() {
        for (const val of this.values())yield val;
    }
    *values() {
        for (const val of this.tree.inOrder())yield val;
        return undefined;
    }
    *rvalues() {
        for (const val of this.tree.reverseInOrder())yield val;
        return undefined;
    }
}
```

### Go

> 源码：[855 Exam Room.go](./855%20Exam%20Room.go)

```go
// @desc see:https://leetcode.com/problems/exam-room/description/

type ExamRoom struct {
	rbt   *redblacktree.Tree
	left  map[int]int
	right map[int]int
	n     int
}

func Constructor(n int) ExamRoom {
	dist := func(s []int) int {
		if s[0] == -1 || s[1] == n {
			return s[1] - s[0] - 1
		}
		return (s[1] - s[0]) >> 1
	}
	cmp := func(a, b any) int {
		x, y := a.([]int), b.([]int)
		d1, d2 := dist(x), dist(y)
		if d1 == d2 {
			return x[0] - y[0]
		}
		return d2 - d1
	}
	this := ExamRoom{redblacktree.NewWith(cmp), map[int]int{}, map[int]int{}, n}
	this.add([]int{-1, n})
	return this
}

func (this *ExamRoom) Seat() int {
	s := this.rbt.Left().Key.([]int)
	p := (s[0] + s[1]) >> 1
	if s[0] == -1 {
		p = 0
	} else if s[1] == this.n {
		p = this.n - 1
	}
	this.del(s)
	this.add([]int{s[0], p})
	this.add([]int{p, s[1]})
	return p
}

func (this *ExamRoom) Leave(p int) {
	l, _ := this.left[p]
	r, _ := this.right[p]
	this.del([]int{l, p})
	this.del([]int{p, r})
	this.add([]int{l, r})
}

func (this *ExamRoom) add(s []int) {
	this.rbt.Put(s, struct{}{})
	this.left[s[1]] = s[0]
	this.right[s[0]] = s[1]
}

func (this *ExamRoom) del(s []int) {
	this.rbt.Remove(s)
	delete(this.left, s[1])
	delete(this.right, s[0])
}

/**
 * Your ExamRoom object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Seat();
 * obj.Leave(p);
 */
```

### Rust

> 源码：[855 Exam Room.rs](./855%20Exam%20Room.rs)

```rust
// @desc see:https://leetcode.com/problems/exam-room/description/

use std::cmp::Reverse;
use std::collections::HashMap;

#[derive(Clone)]
struct Chunk {
    start: u32,
    end: u32,
}

impl Chunk {
    fn end(&self) -> u32 {
        self.end & 0x7fff_ffff
    }

    fn seat(&self) -> u32 {
        if self.start == 0 {
            0
        } else if self.end & 0x8000_0000 == 0 {
            u32::midpoint(self.start, self.end)
        } else {
            self.end()
        }
    }

    fn key(&self) -> (Reverse<u32>, u32) {
        let distance = if self.start == 0 {
            self.end
        } else if self.end & 0x8000_0000 == 0 {
            (self.end - self.start) / 2
        } else {
            self.end() - self.start
        };

        (Reverse(distance), self.start)
    }
}

pub struct ExamRoom {
    heap: Vec<Chunk>,
    starts: HashMap<u32, usize>,
    ends: HashMap<u32, usize>,
    n: u32,
}

impl ExamRoom {
    fn new(n: i32) -> Self {
        let n = n.cast_unsigned() - 1;

        Self {
            heap: vec![Chunk {
                start: 0,
                end: n | 0x8000_0000,
            }],
            starts: HashMap::from([(0, 0)]),
            ends: HashMap::from([(n, 0)]),
            n,
        }
    }

    fn set_chunk(&mut self, index: usize, value: Chunk) {
        self.starts.insert(value.start, index);
        self.ends.insert(value.end(), index);
        self.heap[index] = value;
    }

    fn heap_sift_up(&mut self, mut index: usize, value: Chunk) {
        loop {
            let parent_index = index.wrapping_sub(1) / 2;

            if let Some(parent) = self.heap.get(parent_index).cloned() {
                if value.key() < parent.key() {
                    self.set_chunk(index, parent);

                    index = parent_index;
                } else {
                    break;
                }
            } else {
                break;
            }
        }

        self.set_chunk(index, value);
    }

    fn heap_sift_down(&mut self, mut index: usize, value: Chunk) {
        loop {
            let left_index = index * 2 + 1;

            if let Some(left_value) = self.heap.get(left_index).cloned() {
                let right_index = left_index + 1;

                if let Some(right_value) = self.heap.get(right_index).cloned() {
                    let (child_index, child_value) = if right_value.key() < left_value.key() {
                        (right_index, right_value)
                    } else {
                        (left_index, left_value)
                    };

                    if child_value.key() < value.key() {
                        self.set_chunk(index, child_value);

                        index = child_index;
                    } else {
                        break;
                    }
                } else {
                    if left_value.key() < value.key() {
                        self.set_chunk(index, left_value);

                        index = left_index;
                    }

                    break;
                }
            } else {
                break;
            }
        }

        self.set_chunk(index, value);
    }

    fn heap_remove(&mut self, index: usize) -> Chunk {
        let replace_value = self.heap.pop().unwrap();

        let result = if index == self.heap.len() {
            replace_value
        } else {
            let result = self.heap[index].clone();

            if replace_value.key() < result.key() {
                self.heap_sift_up(index, replace_value);
            } else {
                self.heap_sift_down(index, replace_value);
            }

            result
        };

        self.starts.remove(&result.start);
        self.ends.remove(&result.end());

        result
    }

    fn heap_insert(&mut self, value: Chunk) {
        let index = self.heap.len();

        self.heap.push(Chunk { start: 0, end: 0 }); // The value here does not matter.
        self.heap_sift_up(index, value);
    }

    fn seat(&mut self) -> i32 {
        let chunk = self.heap[0].clone();
        let seat = chunk.seat();

        if seat == chunk.start {
            if seat == chunk.end() {
                self.heap_remove(self.starts[&seat]);
            } else {
                self.starts.remove(&seat);

                self.heap_sift_down(
                    0,
                    Chunk {
                        start: chunk.start + 1,
                        ..chunk
                    },
                );
            }
        } else if seat == chunk.end() {
            self.ends.remove(&chunk.end());

            self.heap_sift_down(
                0,
                Chunk {
                    end: chunk.end() - 1,
                    ..chunk
                },
            );
        } else {
            self.heap_sift_down(0, Chunk { end: seat - 1, ..chunk });

            self.heap_insert(Chunk {
                start: seat + 1,
                ..chunk
            });
        }

        seat as _
    }

    fn leave(&mut self, p: i32) {
        let p = p.cast_unsigned();

        if let Some(&left_chunk_index) = self.ends.get(&(p.wrapping_sub(1))) {
            if self.starts.contains_key(&(p + 1)) {
                let left_chunk = self.heap_remove(left_chunk_index);
                let right_chunk_index = self.starts.remove(&(p + 1)).unwrap();

                self.heap_sift_up(
                    right_chunk_index,
                    Chunk {
                        end: self.heap[right_chunk_index].end,
                        ..left_chunk
                    },
                );
            } else {
                self.ends.remove(&(p - 1));

                self.heap_sift_up(
                    left_chunk_index,
                    Chunk {
                        start: self.heap[left_chunk_index].start,
                        end: if p == self.n { p | 0x8000_0000 } else { p },
                    },
                );
            }
        } else if let Some(right_chunk_index) = self.starts.remove(&(p + 1)) {
            let right_chunk_end = self.heap[right_chunk_index].end;

            self.heap_sift_up(
                right_chunk_index,
                Chunk {
                    start: p,
                    end: right_chunk_end,
                },
            );
        } else {
            self.heap_insert(Chunk {
                start: p,
                end: if p == self.n { p | 0x8000_0000 } else { p },
            });
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #855](https://leetcode.cn/problems/exam-room/description/) · [LeetCode #855](https://leetcode.com/problems/exam-room/description/)。
