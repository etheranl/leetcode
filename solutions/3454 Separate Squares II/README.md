# [3454. 分割正方形 II (Separate Squares II)](https://leetcode.cn/problems/separate-squares-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`二分查找`、`扫描线`
>
> [力扣中文题面](https://leetcode.cn/problems/separate-squares-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/separate-squares-ii/description/) | 源码：[JavaScript](./3454%20Separate%20Squares%20II.js) · [Go](./3454%20Separate%20Squares%20II.go) · [Rust](./3454%20Separate%20Squares%20II.rs)

## 题目描述

<p>给你一个二维整数数组 <code>squares</code>&nbsp;，其中&nbsp;<code>squares[i] = [x<sub>i</sub>, y<sub>i</sub>, l<sub>i</sub>]</code> 表示一个与 x 轴平行的正方形的左下角坐标和正方形的边长。</p>

<p>找到一个<strong>最小的</strong> y 坐标，它对应一条水平线，该线需要满足它以上正方形的总面积 <strong>等于</strong> 该线以下正方形的总面积。</p>

<p>答案如果与实际答案的误差在 <code>10<sup>-5</sup></code> 以内，将视为正确答案。</p>

<p><strong>注意</strong>：正方形&nbsp;<strong>可能会&nbsp;</strong>重叠。重叠区域只&nbsp;<strong>统计一次&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">squares = [[0,0,1],[2,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.00000</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609602-zhNmeC-4065example1drawio.png" style="width: 269px; height: 203px;" /></p>

<p>任何在 <code>y = 1</code> 和 <code>y = 2</code> 之间的水平线都会有 1 平方单位的面积在其上方，1 平方单位的面积在其下方。最小的 y 坐标是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">squares = [[0,0,2],[1,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.00000</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609605-ezeVgk-4065example2drawio.png" style="width: 269px; height: 203px;" /></p>

<p>由于蓝色正方形和红色正方形有重叠区域且重叠区域只统计一次。所以直线&nbsp;<code>y = 1</code>&nbsp;将正方形分割成两部分且面积相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= squares.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>squares[i] = [x<sub>i</sub>, y<sub>i</sub>, l<sub>i</sub>]</code></li>
	<li><code>squares[i].length == 3</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li>所有正方形的总面积不超过 <code>10<sup>15</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：扫描线

> **思考**
>
> 与 I 相同要平分面积，但正方形重叠，简单把每个正方形切入面积相加会重复计算。总面积上界升到 $10^{15}$。
>
> 重叠并面积要用扫描线：按 $y$ 排序水平边，用线段树维护当前被覆盖的 $x$ 轴长度。
>
> 相邻两条扫描线之间的矩形高度乘以树上的覆盖长度，得到并面积随 $y$ 的前缀。再在这些段上二分（或直接扫）找到面积过半的高度。

本题可以使用扫描线算法来计算所有正方形的总面积。

我们将每个正方形的上下边界作为扫描线的事件点，按 $y$ 坐标从小到大排序。对于每个事件点，我们使用线段树来维护当前扫描线下方被覆盖的 $x$ 轴区间长度，从而计算出当前扫描线与上一个扫描线之间的面积增量。

具体步骤如下：

1. **预处理事件点**：对于每个正方形，计算其上下边界的 $y$ 坐标，并将其作为事件点加入事件列表中。每个事件点包含 $y$ 坐标、左边界 $x_1$、右边界 $x_2$ 以及一个标志（表示是上边界还是下边界）。
2. **排序事件点**：将所有事件点按 $y$ 坐标从小到大排序。
3. **构建线段树**：使用离散化后的 $x$ 坐标构建线段树，用于维护当前被覆盖的 $x$ 轴区间长度。
4. **扫描事件点**：遍历排序后的事件点列表，对于每个事件点：
    - 计算当前事件点与上一个事件点之间的面积增量，并累加到总面积中。
    - 根据当前事件点的类型（上边界或下边界），更新线段树，增加或减少对应的 $x$ 轴区间覆盖计数。
5. **计算目标面积**：总面积的一半即为目标面积。
6. **再次扫描事件点**：再次遍历事件点列表，计算累计面积，当累计面积达到目标面积时，计算并返回对应的 $y$ 坐标。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是正方形的数量。

## Solution Explanation (English)

### Solution 1: Sweep Line

> **Thinking**
>
> We still bisect area, but squares may overlap, so summing clipped areas double-counts. The area bound rises to $10^{15}$.
>
> The union area needs a sweep line: horizontal edges sorted by $y$, and a segment tree of covered $x$-length.
>
> Each slab between consecutive sweep lines contributes height times the covered length. We then search those slabs for the height where the prefix union reaches half.

This problem can be solved using the sweep line algorithm to calculate the total area of all squares.

We treat the top and bottom boundaries of each square as event points for the sweep line, sorted by $y$ coordinate in ascending order. For each event point, we use a segment tree to maintain the length of the covered $x$-axis interval below the current sweep line, allowing us to calculate the area increment between the current sweep line and the previous one.

The specific steps are as follows:

1. **Preprocess Event Points**: For each square, calculate the $y$ coordinates of its top and bottom boundaries and add them as event points to the event list. Each event point contains the $y$ coordinate, left boundary $x_1$, right boundary $x_2$, and a flag (indicating whether it's the top or bottom boundary).
2. **Sort Event Points**: Sort all event points by $y$ coordinate in ascending order.
3. **Build Segment Tree**: Build a segment tree using the discretized $x$ coordinates to maintain the length of the currently covered $x$-axis intervals.
4. **Scan Event Points**: Traverse the sorted event point list. For each event point:
    - Calculate the area increment between the current event point and the previous one, and add it to the total area.
    - Based on the type of the current event point (top or bottom boundary), update the segment tree by increasing or decreasing the coverage count of the corresponding $x$-axis interval.
5. **Calculate Target Area**: The target area is half of the total area.
6. **Scan Event Points Again**: Traverse the event point list again, calculating the cumulative area. When the cumulative area reaches the target area, calculate and return the corresponding $y$ coordinate.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of squares.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正方形列表 squares"]) --> A["提取上下水平边作为 y 事件并排序，离散化 x 坐标"]
    A --> B["用线段树维护 x 轴当前被覆盖的总长度"]
    B --> C["扫过相邻 y 事件，面积增量 = 高差 × 覆盖长度"]
    C --> D["记录各高度区间的并面积前缀"]
    D --> E["定位面积达到总并面积一半的区间并线性插值"]
    E --> Z(["返回平衡分割线 y 坐标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3454 Separate Squares II.js](./3454%20Separate%20Squares%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/separate-squares-ii/description/
 */

class Node {
    l = 0;
    r = 0;
    cnt = 0;
    length = 0;
}
class SegmentTree {
    tr;
    nums;
    constructor(nums){
        this.nums = nums;
        const n = nums.length - 1;
        this.tr = Array.from({
            length: n << 2
        }, ()=>new Node());
        this.build(1, 0, n - 1);
    }
    build(u, l, r) {
        this.tr[u].l = l;
        this.tr[u].r = r;
        if (l !== r) {
            const mid = l + r >> 1;
            this.build(u << 1, l, mid);
            this.build(u << 1 | 1, mid + 1, r);
        }
    }
    modify(u, l, r, k) {
        if (l > r) return;
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            this.tr[u].cnt += k;
        } else {
            const mid = this.tr[u].l + this.tr[u].r >> 1;
            if (l <= mid) this.modify(u << 1, l, r, k);
            if (r > mid) this.modify(u << 1 | 1, l, r, k);
        }
        this.pushup(u);
    }
    pushup(u) {
        if (this.tr[u].cnt > 0) {
            this.tr[u].length = this.nums[this.tr[u].r + 1] - this.nums[this.tr[u].l];
        } else if (this.tr[u].l === this.tr[u].r) {
            this.tr[u].length = 0;
        } else {
            this.tr[u].length = this.tr[u << 1].length + this.tr[u << 1 | 1].length;
        }
    }
    query() {
        return this.tr[1].length;
    }
}
/**
 * @param {number[][]} squares
 * @return {number}
 */
function separateSquares(squares) {
    const xsSet = new Set();
    const segs = [];
    for (const [x1, y1, l] of squares){
        const [x2, y2] = [
            x1 + l,
            y1 + l
        ];
        xsSet.add(x1);
        xsSet.add(x2);
        segs.push([
            y1,
            x1,
            x2,
            1
        ]);
        segs.push([
            y2,
            x1,
            x2,
            -1
        ]);
    }
    segs.sort((a, b)=>a[0] - b[0]);
    const xs = Array.from(xsSet);
    xs.sort((a, b)=>a - b);
    const tree = new SegmentTree(xs);
    const d = new Map();
    for(let i = 0; i < xs.length; i++){
        d.set(xs[i], i);
    }
    let area = 0.0;
    let y0 = 0;
    for (const [y, x1, x2, k] of segs){
        area += (y - y0) * tree.query();
        tree.modify(1, d.get(x1), d.get(x2) - 1, k);
        y0 = y;
    }
    const target = area / 2.0;
    area = 0.0;
    y0 = 0;
    for (const [y, x1, x2, k] of segs){
        const curLen = tree.query();
        const t = (y - y0) * curLen;
        if (area + t >= target) {
            return y0 + (target - area) / curLen;
        }
        area += t;
        tree.modify(1, d.get(x1), d.get(x2) - 1, k);
        y0 = y;
    }
    return 0.0;
}
```

### Go

> 源码：[3454 Separate Squares II.go](./3454%20Separate%20Squares%20II.go)

```go
// @desc see:https://leetcode.com/problems/separate-squares-ii/description/

type Node struct {
	l, r   int
	cnt    int
	length int
}

type SegmentTree struct {
	tr   []Node
	nums []int
}

func NewSegmentTree(nums []int) *SegmentTree {
	n := len(nums) - 1
	tr := make([]Node, n<<2)
	t := &SegmentTree{tr: tr, nums: nums}
	t.build(1, 0, n-1)
	return t
}

func (t *SegmentTree) build(u, l, r int) {
	t.tr[u].l = l
	t.tr[u].r = r
	if l != r {
		mid := (l + r) >> 1
		t.build(u<<1, l, mid)
		t.build(u<<1|1, mid+1, r)
	}
}

func (t *SegmentTree) modify(u, l, r, k int) {
	if l > r {
		return
	}
	if t.tr[u].l >= l && t.tr[u].r <= r {
		t.tr[u].cnt += k
	} else {
		mid := (t.tr[u].l + t.tr[u].r) >> 1
		if l <= mid {
			t.modify(u<<1, l, r, k)
		}
		if r > mid {
			t.modify(u<<1|1, l, r, k)
		}
	}
	t.pushup(u)
}

func (t *SegmentTree) pushup(u int) {
	if t.tr[u].cnt > 0 {
		t.tr[u].length = t.nums[t.tr[u].r+1] - t.nums[t.tr[u].l]
	} else if t.tr[u].l == t.tr[u].r {
		t.tr[u].length = 0
	} else {
		t.tr[u].length = t.tr[u<<1].length + t.tr[u<<1|1].length
	}
}

func (t *SegmentTree) query() int {
	return t.tr[1].length
}

func separateSquares(squares [][]int) float64 {
	pos := make(map[int]bool)
	xs := make([]int, 0)
	segs := make([][]int, 0, len(squares)*2)
	for _, sq := range squares {
		x1, y1, l := sq[0], sq[1], sq[2]
		x2, y2 := x1+l, y1+l
		if !pos[x1] {
			pos[x1] = true
			xs = append(xs, x1)
		}
		if !pos[x2] {
			pos[x2] = true
			xs = append(xs, x2)
		}
		segs = append(segs, []int{y1, x1, x2, 1})
		segs = append(segs, []int{y2, x1, x2, -1})
	}
	sort.Slice(segs, func(i, j int) bool { return segs[i][0] < segs[j][0] })
	sort.Ints(xs)
	tree := NewSegmentTree(xs)
	d := make(map[int]int, len(xs))
	for i, x := range xs {
		d[x] = i
	}
	area := 0.0
	y0 := 0
	for _, s := range segs {
		y, x1, x2, k := s[0], s[1], s[2], s[3]
		area += float64(y-y0) * float64(tree.query())
		tree.modify(1, d[x1], d[x2]-1, k)
		y0 = y
	}
	target := area / 2.0
	area = 0.0
	y0 = 0
	for _, s := range segs {
		y, x1, x2, k := s[0], s[1], s[2], s[3]
		curLen := tree.query()
		t := float64(y-y0) * float64(curLen)
		if area+t >= target {
			return float64(y0) + (target-area)/float64(curLen)
		}
		area += t
		tree.modify(1, d[x1], d[x2]-1, k)
		y0 = y
	}
	return 0.0
}
```

### Rust

> 源码：[3454 Separate Squares II.rs](./3454%20Separate%20Squares%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/separate-squares-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn separate_squares(squares: Vec<Vec<i32>>) -> f64 {
        #[derive(Clone, Copy)]
        struct Node {
            l: usize,
            r: usize,
            cnt: i32,
            length: i64,
        }

        struct SegmentTree {
            tr: Vec<Node>,
            nums: Vec<i64>,
        }

        impl SegmentTree {
            fn new(nums: Vec<i64>) -> Self {
                let n = nums.len() - 1;
                let mut tree = Self {
                    tr: vec![
                        Node {
                            l: 0,
                            r: 0,
                            cnt: 0,
                            length: 0
                        };
                        n * 4
                    ],
                    nums,
                };
                tree.build(1, 0, n - 1);
                tree
            }

            fn build(&mut self, u: usize, l: usize, r: usize) {
                self.tr[u].l = l;
                self.tr[u].r = r;
                if l != r {
                    let mid = (l + r) >> 1;
                    self.build(u << 1, l, mid);
                    self.build(u << 1 | 1, mid + 1, r);
                }
            }

            fn modify(&mut self, u: usize, l: usize, r: usize, k: i32) {
                if l > r {
                    return;
                }
                if self.tr[u].l >= l && self.tr[u].r <= r {
                    self.tr[u].cnt += k;
                } else {
                    let mid = (self.tr[u].l + self.tr[u].r) >> 1;
                    if l <= mid {
                        self.modify(u << 1, l, r, k);
                    }
                    if r > mid {
                        self.modify(u << 1 | 1, l, r, k);
                    }
                }
                self.pushup(u);
            }

            fn pushup(&mut self, u: usize) {
                if self.tr[u].cnt > 0 {
                    self.tr[u].length = self.nums[self.tr[u].r + 1] - self.nums[self.tr[u].l];
                } else if self.tr[u].l == self.tr[u].r {
                    self.tr[u].length = 0;
                } else {
                    self.tr[u].length = self.tr[u << 1].length + self.tr[u << 1 | 1].length;
                }
            }

            fn query(&self) -> i64 {
                self.tr[1].length
            }
        }

        let mut xs = Vec::with_capacity(squares.len() * 2);
        let mut segs = Vec::with_capacity(squares.len() * 2);
        for sq in &squares {
            let (x1, y1, l) = (sq[0] as i64, sq[1] as i64, sq[2] as i64);
            let (x2, y2) = (x1 + l, y1 + l);
            xs.push(x1);
            xs.push(x2);
            segs.push((y1, x1, x2, 1i32));
            segs.push((y2, x1, x2, -1i32));
        }

        segs.sort_unstable_by_key(|s| s.0);
        xs.sort_unstable();
        xs.dedup();

        let d: HashMap<i64, usize> = xs.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        let mut tree = SegmentTree::new(xs);

        let mut area = 0.0f64;
        let mut y0 = 0i64;
        for &(y, x1, x2, k) in &segs {
            area += (y - y0) as f64 * tree.query() as f64;
            tree.modify(1, d[&x1], d[&x2] - 1, k);
            y0 = y;
        }

        let target = area / 2.0;
        area = 0.0;
        y0 = 0;
        for &(y, x1, x2, k) in &segs {
            let cur_len = tree.query() as f64;
            let t = (y - y0) as f64 * cur_len;
            if area + t >= target {
                if cur_len == 0.0 {
                    return y0 as f64;
                }
                return y0 as f64 + (target - area) / cur_len;
            }
            area += t;
            tree.modify(1, d[&x1], d[&x2] - 1, k);
            y0 = y;
        }
        0.0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3454](https://leetcode.cn/problems/separate-squares-ii/description/) · [LeetCode #3454](https://leetcode.com/problems/separate-squares-ii/description/)。
