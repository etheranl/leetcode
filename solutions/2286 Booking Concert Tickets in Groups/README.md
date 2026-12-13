# [2286. 以组为单位订音乐会的门票 (Booking Concert Tickets in Groups)](https://leetcode.cn/problems/booking-concert-tickets-in-groups/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`树状数组`、`线段树`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/booking-concert-tickets-in-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/booking-concert-tickets-in-groups/description/) | 源码：[JavaScript](./2286%20Booking%20Concert%20Tickets%20in%20Groups.js) · [Go](./2286%20Booking%20Concert%20Tickets%20in%20Groups.go) · [Rust](./2286%20Booking%20Concert%20Tickets%20in%20Groups.rs)

## 题目描述

<p>一个音乐会总共有&nbsp;<code>n</code>&nbsp;排座位，编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，每一排有&nbsp;<code>m</code>&nbsp;个座椅，编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>m - 1</code>&nbsp;。你需要设计一个买票系统，针对以下情况进行座位安排：</p>

<ul>
	<li>同一组的 <code>k</code>&nbsp;位观众坐在<strong> 同一排座位，且座位连续 </strong>。</li>
	<li><code>k</code>&nbsp;位观众中 <strong>每一位</strong>&nbsp;都有座位坐，但他们 <strong>不一定</strong>&nbsp;坐在一起。</li>
</ul>

<p>由于观众非常挑剔，所以：</p>

<ul>
	<li>只有当一个组里所有成员座位的排数都 <strong>小于等于</strong>&nbsp;<code>maxRow</code>&nbsp;，这个组才能订座位。每一组的&nbsp;<code>maxRow</code>&nbsp;可能 <strong>不同</strong>&nbsp;。</li>
	<li>如果有多排座位可以选择，优先选择 <strong>最小</strong>&nbsp;的排数。如果同一排中有多个座位可以坐，优先选择号码 <strong>最小</strong>&nbsp;的。</li>
</ul>

<p>请你实现&nbsp;<code>BookMyShow</code>&nbsp;类：</p>

<ul>
	<li><code>BookMyShow(int n, int m)</code>&nbsp;，初始化对象，<code>n</code>&nbsp;是排数，<code>m</code>&nbsp;是每一排的座位数。</li>
	<li><code>int[] gather(int k, int maxRow)</code>&nbsp;返回长度为 <code>2</code>&nbsp;的数组，表示 <code>k</code>&nbsp;个成员中 <strong>第一个座位</strong>&nbsp;的排数和座位编号，这 <code>k</code>&nbsp;位成员必须坐在 <strong>同一排座位，且座位连续 </strong>。换言之，返回最小可能的&nbsp;<code>r</code> 和&nbsp;<code>c</code>&nbsp;满足第&nbsp;<code>r</code>&nbsp;排中&nbsp;<code>[c, c + k - 1]</code>&nbsp;的座位都是空的，且&nbsp;<code>r &lt;= maxRow</code>&nbsp;。如果&nbsp;<strong>无法</strong>&nbsp;安排座位，返回&nbsp;<code>[]</code>&nbsp;。</li>
	<li><code>boolean scatter(int k, int maxRow)</code>&nbsp;如果组里所有&nbsp;<code>k</code>&nbsp;个成员&nbsp;<strong>不一定</strong>&nbsp;要坐在一起的前提下，都能在第&nbsp;<code>0</code> 排到第&nbsp;<code>maxRow</code>&nbsp;排之间找到座位，那么请返回&nbsp;<code>true</code>&nbsp;。这种情况下，每个成员都优先找排数&nbsp;<strong>最小</strong>&nbsp;，然后是座位编号最小的座位。如果不能安排所有&nbsp;<code>k</code>&nbsp;个成员的座位，请返回&nbsp;<code>false</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["BookMyShow", "gather", "gather", "scatter", "scatter"]
[[2, 5], [4, 0], [2, 0], [5, 1], [5, 1]]
<strong>输出：</strong>
[null, [0, 0], [], true, false]

<strong>解释：</strong>
BookMyShow bms = new BookMyShow(2, 5); // 总共有 2 排，每排 5 个座位。
bms.gather(4, 0); // 返回 [0, 0]
                  // 这一组安排第 0 排 [0, 3] 的座位。
bms.gather(2, 0); // 返回 []
                  // 第 0 排只剩下 1 个座位。
                  // 所以无法安排 2 个连续座位。
bms.scatter(5, 1); // 返回 True
                   // 这一组安排第 0 排第 4 个座位和第 1 排 [0, 3] 的座位。
bms.scatter(5, 1); // 返回 False
                   // 总共只剩下 1 个座位。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m, k &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= maxRow &lt;= n - 1</code></li>
	<li><code>gather</code> 和&nbsp;<code>scatter</code>&nbsp;<strong>总</strong> 调用次数不超过&nbsp;<code>5 * 10<sup>4</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> $\textit{gather}$ 要在某一行找到连续 $k$ 个空位且行号尽量小； $\textit{scatter}$ 只要从前若干行凑齐 $k$ 个座位。行数 $5\times 10^4$，每行座位数达 $10^9$，不能按座位开数组，按行线性扫描也会超时。
>
> 线段树下标从 $1$ 的行，节点维护区间剩余座位和 $s$ 与单行剩余最大值 $mx$。 $\textit{gather}$ 在 $[1,\textit{maxRow}]$ 上找最左满足 $mx\ge k$ 的行，再把该行剩余改为 $m'-k$。 $\textit{scatter}$ 先查区间和是否够，再从前往后逐行扣减。单次对数。

分析题意我们得知：

- 对于 `gather(k, maxRow)` 操作，要求 $k$ 个人坐在同一行并且座位连续，也就是说，我们要找到最小的行，满足该行的剩余座位大于等于 $k$。
- 对于 `scatter(k, maxRow)` 操作，只需要找到 $k$ 个座位就行，但是要求这 $k$ 个座位的行数尽可能小，因此，我们要找到第一个满足剩余座位数大于 $0$ 的行，进行座位分配，然后继续往后查找。

我们可以用线段树来实现。线段树每个节点的信息有：

- `l`：节点对应的区间左端点
- `r`：节点对应的区间右端点
- `s`：节点对应的区间总的剩余座位数
- `mx`：节点对应的区间最大剩余座位数

注意，线段树节点区间的下标从 $1$ 开始。

线段树的操作有：

- `build(u, l, r)`：建立节点 $u$，对应区间 $[l, r]$，并递归建立其左右子节点。
- `modify(u, x, v)`：从节点 $u$ 开始，找到对应区间 $[l, r]$ 中的第一个满足 $l = r = x$ 的节点，将该节点的 `s` 和 `mx` 修改为 $v$，并向上更新。
- `query_sum(u, l, r)`：从节点 $u$ 开始，统计对应区间 $[l, r]$ 中的 `s` 之和。
- `query_idx(u, l, r, k)`：从节点 $u$ 开始，找到对应区间 $[l, r]$ 中的第一个满足 `mx` 大于等于 $k$ 的节点，返回该节点的 `l`。查找时，我们从最大的区间 $[1, \textit{maxRow}]$ 开始，由于我们要找最左边的满足 `mx` 大于等于 $k$ 的节点。因此，对于当前区间，我们判断前半部分区间的 `mx` 是否符合要求，是则说明答案就在前半部分区间，递归查找即可。否则说明答案在后半部分区间，递归查找后半部分区间。
- `pushup(u)`：利用 $u$ 的子节点信息更新当前 $u$ 的信息。

对于 `gather(k, maxRow)` 操作，我们先用 `query_idx(1, 1, n, k)` 找到第一个满足剩余座位数大于等于 $k$ 的行，记为 $i$。然后我们用 `query_sum(1, i, i)` 得到该行的剩余座位数，记为 $s$。接下来，我们用 `modify(1, i, s - k)` 将该行的剩余座位数修改为 $s - k$，并向上更新。最后，我们返回 $[i - 1, m - s]$ 即可。

对于 `scatter(k, maxRow)` 操作，我们先用 `query_sum(1, 1, maxRow)` 统计前 $\textit{maxRow}$ 行的剩余座位数，记为 $s$。如果 $s \lt k$，说明没有足够的座位，返回 `false`；否则，我们用 `query_idx(1, 1, maxRow, 1)` 找到第一个满足剩余座位数大于等于 $1$ 的行，记为 $i$。从该行开始，每次用 `query_sum(1, i, i)` 得到该行的剩余座位数，记为 $s_i$。如果 $s_i \geq k$，我们直接用 `modify(1, i, s_i - k)` 将该行的剩余座位数修改为 $s_i - k$，并向上更新，然后返回 `true`。否则，我们更新 $k = k - s_i$，然后将该行的剩余座位数修改为 $0$，并向上更新。最后，我们返回 `true`。

时间复杂度：

- 初始化的时间复杂度为 $O(n)$。
- `gather(k, maxRow)` 的时间复杂度为 $O(\log n)$。
- `scatter(k, maxRow)` 的时间复杂度为 $O((n + q) \log n)$。

时间复杂度 $O(n + q \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别为行数和操作数。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> $\textit{gather}$ needs $k$ consecutive seats in the lowest possible row; $\textit{scatter}$ only needs any $k$ seats in the lowest rows. There are $5\times 10^4$ rows of size $10^9$, so a seat array or a linear scan per call is too slow.
>
> A segment tree on rows stores remaining-seat sums $s$ and per-row maxima $mx$. $\textit{gather}$ finds the leftmost row with $mx\ge k$ and subtracts $k$. $\textit{scatter}$ checks the range sum, then walks rows from the left deducting seats.

From the problem description, we can deduce the following:

- For the `gather(k, maxRow)` operation, the goal is to seat $k$ people on the same row with consecutive seats. In other words, we need to find the smallest row where the remaining seats are greater than or equal to $k$.
- For the `scatter(k, maxRow)` operation, we just need to find $k$ seats in total, but we want to minimize the row number. Therefore, we need to find the first row that has more than $0$ seats remaining, allocate seats there, and continue searching for the rest.

We can implement this using a segment tree. Each segment tree node contains the following information:

- `l`: The left endpoint of the node's interval
- `r`: The right endpoint of the node's interval
- `s`: The total remaining seats in the interval corresponding to the node
- `mx`: The maximum remaining seats in the interval corresponding to the node

Note that the index range for the segment tree starts from $1$.

The operations of the segment tree are as follows:

- `build(u, l, r)`: Builds node $u$, corresponding to the interval $[l, r]$, and recursively builds its left and right children.
- `modify(u, x, v)`: Starting from node $u$, finds the first node corresponding to the interval $[l, r]$ where $l = r = x$, and modifies the `s` and `mx` values of this node to $v$, then updates the tree upwards.
- `query_sum(u, l, r)`: Starting from node $u$, calculates the sum of `s` values in the interval $[l, r]$.
- `query_idx(u, l, r, k)`: Starting from node $u$, finds the first node in the interval $[l, r]$ where `mx` is greater than or equal to $k$, and returns the left endpoint `l` of this node. When searching, we start from the largest interval $[1, \textit{maxRow}]$. Since we need to find the leftmost node with `mx` greater than or equal to $k$, we check whether the `mx` of the first half of the interval meets the condition. If so, the answer is in the first half, and we recursively search that half. Otherwise, the answer is in the second half, and we search that half recursively.
- `pushup(u)`: Updates the information of node $u$ using the information from its children.

For the `gather(k, maxRow)` operation, we first use `query_idx(1, 1, n, k)` to find the first row where the remaining seats are greater than or equal to $k$, denoted as $i$. Then, we use `query_sum(1, i, i)` to get the remaining seats in this row, denoted as $s$. Next, we use `modify(1, i, s - k)` to modify the remaining seats of this row to $s - k$, and update the tree upwards. Finally, we return the result $[i - 1, m - s]$.

For the `scatter(k, maxRow)` operation, we first use `query_sum(1, 1, maxRow)` to calculate the total remaining seats in the first $\textit{maxRow}$ rows, denoted as $s$. If $s \lt k$, there are not enough seats, so we return `false`. Otherwise, we use `query_idx(1, 1, maxRow, 1)` to find the first row where the remaining seats are greater than or equal to $1$, denoted as $i$. Starting from this row, we use `query_sum(1, i, i)` to get the remaining seats in row $i$, denoted as $s_i$. If $s_i \geq k$, we directly use `modify(1, i, s_i - k)` to modify the remaining seats of this row to $s_i - k$, update the tree upwards, and return `true`. Otherwise, we update $k = k - s_i$, modify the remaining seats of this row to $0$, and update the tree upwards. Finally, we return `true`.

Time complexity:

- The initialization time complexity is $O(n)$.
- The time complexity of `gather(k, maxRow)` is $O(\log n)$.
- The time complexity of `scatter(k, maxRow)` is $O((n + q) \log n)$.

The time complexity is $O(n + q \log n)$, and the space complexity is $O(n)$, where $n$ is the number of rows, and $q$ is the number of operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["线段树维护每行余座和 s 与最大值 mx"]) --> A{"操作类型?"}
    A -->|"gather(k, maxRow)"| B["在 [0..maxRow] 找最左 mx ≥ k 的行并扣座"]
    A -->|"scatter(k, maxRow)"| C{"[0..maxRow] 区间总余座 s ≥ k?"}
    C -->|"否"| Z1(["返回 false"])
    C -->|"是"| D["从首行起依次扣减座位并跳过满行"]
    B --> Z2(["返回位置或空数组"])
    D --> Z3(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2286 Booking Concert Tickets in Groups.js](./2286%20Booking%20Concert%20Tickets%20in%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/booking-concert-tickets-in-groups/description/
 */

class Node {
    l;
    r;
    mx;
    s;
    constructor(){
        this.l = 0;
        this.r = 0;
        this.mx = 0;
        this.s = 0;
    }
}
class SegmentTree {
    tr;
    m;
    constructor(n, m){
        this.m = m;
        this.tr = Array.from({
            length: n << 2
        }, ()=>new Node());
        this.build(1, 1, n);
    }
    build(u, l, r) {
        this.tr[u].l = l;
        this.tr[u].r = r;
        if (l === r) {
            this.tr[u].s = this.m;
            this.tr[u].mx = this.m;
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid);
        this.build(u << 1 | 1, mid + 1, r);
        this.pushup(u);
    }
    modify(u, x, v) {
        if (this.tr[u].l === x && this.tr[u].r === x) {
            this.tr[u].s = v;
            this.tr[u].mx = v;
            return;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (x <= mid) {
            this.modify(u << 1, x, v);
        } else {
            this.modify(u << 1 | 1, x, v);
        }
        this.pushup(u);
    }
    querySum(u, l, r) {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u].s;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        let v = 0;
        if (l <= mid) {
            v += this.querySum(u << 1, l, r);
        }
        if (r > mid) {
            v += this.querySum(u << 1 | 1, l, r);
        }
        return v;
    }
    queryIdx(u, l, r, k) {
        if (this.tr[u].mx < k) {
            return 0;
        }
        if (this.tr[u].l === this.tr[u].r) {
            return this.tr[u].l;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (this.tr[u << 1].mx >= k) {
            return this.queryIdx(u << 1, l, r, k);
        }
        if (r > mid) {
            return this.queryIdx(u << 1 | 1, l, r, k);
        }
        return 0;
    }
    pushup(u) {
        this.tr[u].s = this.tr[u << 1].s + this.tr[u << 1 | 1].s;
        this.tr[u].mx = Math.max(this.tr[u << 1].mx, this.tr[u << 1 | 1].mx);
    }
}
/**
 * @param {number} n
 * @param {number} m
 */
class BookMyShow {
    n;
    m;
    tree;
    constructor(n, m){
        this.n = n;
        this.m = m;
        this.tree = new SegmentTree(n, m);
    }
    gather(k, maxRow) {
        ++maxRow;
        const i = this.tree.queryIdx(1, 1, maxRow, k);
        if (i === 0) {
            return [];
        }
        const s = this.tree.querySum(1, i, i);
        this.tree.modify(1, i, s - k);
        return [
            i - 1,
            this.m - s
        ];
    }
    scatter(k, maxRow) {
        ++maxRow;
        if (this.tree.querySum(1, 1, maxRow) < k) {
            return false;
        }
        let i = this.tree.queryIdx(1, 1, maxRow, 1);
        for(let j = i; j <= this.n; ++j){
            const s = this.tree.querySum(1, j, j);
            if (s >= k) {
                this.tree.modify(1, j, s - k);
                return true;
            }
            k -= s;
            this.tree.modify(1, j, 0);
        }
        return true;
    }
}
```

### Go

> 源码：[2286 Booking Concert Tickets in Groups.go](./2286%20Booking%20Concert%20Tickets%20in%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/booking-concert-tickets-in-groups/description/

type BookMyShow struct {
	n, m int
	tree *segmentTree
}

func Constructor(n int, m int) BookMyShow {
	return BookMyShow{n, m, newSegmentTree(n, m)}
}

func (this *BookMyShow) Gather(k int, maxRow int) []int {
	maxRow++
	i := this.tree.queryIdx(1, 1, maxRow, k)
	if i == 0 {
		return []int{}
	}
	s := this.tree.querySum(1, i, i)
	this.tree.modify(1, i, s-k)
	return []int{i - 1, this.m - s}
}

func (this *BookMyShow) Scatter(k int, maxRow int) bool {
	maxRow++
	if this.tree.querySum(1, 1, maxRow) < k {
		return false
	}
	i := this.tree.queryIdx(1, 1, maxRow, 1)
	for j := i; j <= this.n; j++ {
		s := this.tree.querySum(1, j, j)
		if s >= k {
			this.tree.modify(1, j, s-k)
			return true
		}
		k -= s
		this.tree.modify(1, j, 0)
	}
	return true
}

type node struct {
	l, r, s, mx int
}

type segmentTree struct {
	tr []*node
	m  int
}

func newSegmentTree(n, m int) *segmentTree {
	tr := make([]*node, n<<2)
	for i := range tr {
		tr[i] = &node{}
	}
	t := &segmentTree{tr, m}
	t.build(1, 1, n)
	return t
}

func (t *segmentTree) build(u, l, r int) {
	t.tr[u].l, t.tr[u].r = l, r
	if l == r {
		t.tr[u].s, t.tr[u].mx = t.m, t.m
		return
	}
	mid := (l + r) >> 1
	t.build(u<<1, l, mid)
	t.build(u<<1|1, mid+1, r)
	t.pushup(u)
}

func (t *segmentTree) modify(u, x, v int) {
	if t.tr[u].l == x && t.tr[u].r == x {
		t.tr[u].s, t.tr[u].mx = v, v
		return
	}
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	if x <= mid {
		t.modify(u<<1, x, v)
	} else {
		t.modify(u<<1|1, x, v)
	}
	t.pushup(u)
}

func (t *segmentTree) querySum(u, l, r int) int {
	if t.tr[u].l >= l && t.tr[u].r <= r {
		return t.tr[u].s
	}
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	v := 0
	if l <= mid {
		v = t.querySum(u<<1, l, r)
	}
	if r > mid {
		v += t.querySum(u<<1|1, l, r)
	}
	return v
}

func (t *segmentTree) queryIdx(u, l, r, k int) int {
	if t.tr[u].mx < k {
		return 0
	}
	if t.tr[u].l == t.tr[u].r {
		return t.tr[u].l
	}
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	if t.tr[u<<1].mx >= k {
		return t.queryIdx(u<<1, l, r, k)
	}
	if r > mid {
		return t.queryIdx(u<<1|1, l, r, k)
	}
	return 0
}

func (t *segmentTree) pushup(u int) {
	t.tr[u].s = t.tr[u<<1].s + t.tr[u<<1|1].s
	t.tr[u].mx = max(t.tr[u<<1].mx, t.tr[u<<1|1].mx)
}

/**
 * Your BookMyShow object will be instantiated and called as such:
 * obj := Constructor(n, m);
 * param_1 := obj.Gather(k,maxRow);
 * param_2 := obj.Scatter(k,maxRow);
 */
```

### Rust

> 源码：[2286 Booking Concert Tickets in Groups.rs](./2286%20Booking%20Concert%20Tickets%20in%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/booking-concert-tickets-in-groups/description/

struct BookMyShow {
    n: usize,
    m: i64,
    sum: Vec<i64>,
    max_val: Vec<i64>,
}

impl BookMyShow {
    fn new(n: i32, m: i32) -> Self {
        let n = n as usize;
        let m = m as i64;
        let mut bm = Self {
            n,
            m,
            sum: vec![0; n * 4 + 4],
            max_val: vec![0; n * 4 + 4],
        };
        bm.build(1, 0, n - 1);
        bm
    }

    fn build(&mut self, u: usize, l: usize, r: usize) {
        if l == r {
            self.sum[u] = self.m;
            self.max_val[u] = self.m;
            return;
        }
        let mid = (l + r) / 2;
        self.build(u * 2, l, mid);
        self.build(u * 2 + 1, mid + 1, r);
        self.sum[u] = self.sum[u * 2] + self.sum[u * 2 + 1];
        self.max_val[u] = self.max_val[u * 2].max(self.max_val[u * 2 + 1]);
    }

    fn update(&mut self, u: usize, l: usize, r: usize, idx: usize, val: i64) {
        if l == r {
            self.sum[u] = val;
            self.max_val[u] = val;
            return;
        }
        let mid = (l + r) / 2;
        if idx <= mid {
            self.update(u * 2, l, mid, idx, val);
        } else {
            self.update(u * 2 + 1, mid + 1, r, idx, val);
        }
        self.sum[u] = self.sum[u * 2] + self.sum[u * 2 + 1];
        self.max_val[u] = self.max_val[u * 2].max(self.max_val[u * 2 + 1]);
    }

    fn query_sum(&self, u: usize, l: usize, r: usize, ql: usize, qr: usize) -> i64 {
        if ql <= l && r <= qr {
            return self.sum[u];
        }
        let mid = (l + r) / 2;
        let mut res = 0;
        if ql <= mid {
            res += self.query_sum(u * 2, l, mid, ql, qr);
        }
        if qr > mid {
            res += self.query_sum(u * 2 + 1, mid + 1, r, ql, qr);
        }
        res
    }

    fn query_first(&self, u: usize, l: usize, r: usize, qr: usize, k: i64) -> Option<usize> {
        if self.max_val[u] < k {
            return None;
        }
        if l == r {
            return Some(l);
        }
        let mid = (l + r) / 2;
        if self.max_val[u * 2] >= k {
            return self.query_first(u * 2, l, mid, qr, k);
        }
        if qr > mid {
            return self.query_first(u * 2 + 1, mid + 1, r, qr, k);
        }
        None
    }

    fn gather(&mut self, k: i32, max_row: i32) -> Vec<i32> {
        let k = k as i64;
        let qr = max_row as usize;
        let Some(row) = self.query_first(1, 0, self.n - 1, qr, k) else {
            return vec![];
        };
        let avail = self.query_sum(1, 0, self.n - 1, row, row);
        let col = (self.m - avail) as i32;
        self.update(1, 0, self.n - 1, row, avail - k);
        vec![row as i32, col]
    }

    fn scatter(&mut self, k: i32, max_row: i32) -> bool {
        let mut need = k as i64;
        let qr = max_row as usize;
        if self.query_sum(1, 0, self.n - 1, 0, qr) < need {
            return false;
        }
        let Some(mut row) = self.query_first(1, 0, self.n - 1, qr, 1) else {
            return false;
        };
        while need > 0 && row <= qr {
            let avail = self.query_sum(1, 0, self.n - 1, row, row);
            if avail >= need {
                self.update(1, 0, self.n - 1, row, avail - need);
                return true;
            }
            need -= avail;
            self.update(1, 0, self.n - 1, row, 0);
            row += 1;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2286](https://leetcode.cn/problems/booking-concert-tickets-in-groups/description/) · [LeetCode #2286](https://leetcode.com/problems/booking-concert-tickets-in-groups/description/)。
