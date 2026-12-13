# [699. 掉落的方块 (Falling Squares)](https://leetcode.cn/problems/falling-squares/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/falling-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/falling-squares/description/) | 源码：[JavaScript](./699%20Falling%20Squares.js) · [Go](./699%20Falling%20Squares.go) · [Rust](./699%20Falling%20Squares.rs)

## 题目描述

<p>在二维平面上的 x 轴上，放置着一些方块。</p>

<p>给你一个二维整数数组 <code>positions</code> ，其中 <code>positions[i] = [left<sub>i</sub>, sideLength<sub>i</sub>]</code> 表示：第 <code>i</code> 个方块边长为 <code>sideLength<sub>i</sub></code> ，其左侧边与 x 轴上坐标点&nbsp;<code>left<sub>i</sub></code> 对齐。</p>

<p>每个方块都从一个比目前所有的落地方块更高的高度掉落而下。方块沿 y 轴负方向下落，直到着陆到 <strong>另一个正方形的顶边</strong> 或者是 <strong>x 轴上</strong> 。一个方块仅仅是擦过另一个方块的左侧边或右侧边不算着陆。一旦着陆，它就会固定在原地，无法移动。</p>

<p>在每个方块掉落后，你必须记录目前所有已经落稳的 <strong>方块堆叠的最高高度</strong> 。</p>

<p>返回一个整数数组 <code>ans</code> ，其中 <code>ans[i]</code> 表示在第 <code>i</code> 块方块掉落后堆叠的最高高度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/fallingsq1-plane.jpg" style="width: 500px; height: 505px;" />
<pre>
<strong>输入：</strong>positions = [[1,2],[2,3],[6,1]]
<strong>输出：</strong>[2,5,5]
<strong>解释：</strong>
第 1 个方块掉落后，最高的堆叠由方块 1 组成，堆叠的最高高度为 2 。
第 2 个方块掉落后，最高的堆叠由方块 1 和 2 组成，堆叠的最高高度为 5 。
第 3 个方块掉落后，最高的堆叠仍然由方块 1 和 2 组成，堆叠的最高高度为 5 。
因此，返回 [2, 5, 5] 作为答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>positions = [[100,100],[200,100]]
<strong>输出：</strong>[100,100]
<strong>解释：</strong>
第 1 个方块掉落后，最高的堆叠由方块 1 组成，堆叠的最高高度为 100 。
第 2 个方块掉落后，最高的堆叠可以由方块 1 组成也可以由方块 2 组成，堆叠的最高高度为 100 。
因此，返回 [100, 100] 作为答案。
注意，方块 2 擦过方块 1 的右侧边，但不会算作在方块 1 上着陆。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= positions.length &lt;= 1000</code></li>
	<li><code>1 &lt;= left<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
	<li><code>1 &lt;= sideLength<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 方块依次落下，底边落在已有最高处，求每次落后的全局最大高度。坐标达 $10^9$，不能开数组；若每次与此前所有方块求交， $n^2$ 在 $n=1000$ 时勉强。
>
> 动态开点线段树维护区间最大高度：查询 $[l,r]$ 得落地高度再加边长，并区间赋值回去。懒标记保证覆盖更新，同时维护全局最大。

根据题目描述，我们需要维护一个区间集合，支持区间的修改和查询操作。这种情况下，我们可以使用线段树来解决。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$，其中 $\textit{width}$ 是区间的长度。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1, n]$；
- 线段树的每个叶子节点代表一个长度为 1 的元区间 $[x, x]$；
- 对于每个内部节点 $[l, r]$，它的左儿子是 $[l, \textit{mid}]$，右儿子是 $[\textit{mid} + 1, r]$, 其中 $\textit{mid} = \frac{l + r}{2}$；

对于本题，线段树节点维护的信息有：

1. 区间中方块的最大高度 $v$
1. 懒标记 $\textit{add}$

另外，由于数轴范围很大，达到 $10^8$，因此我们采用动态开点。

时间复杂度方面，每次查询和修改的时间复杂度为 $O(\log n)$，总时间复杂度为 $O(n \log n)$。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> Squares drop onto the current skyline; after each drop we need the global max height. Coordinates reach $10^9$, so an array is impossible.
>
> A dynamic segment tree stores range maxima: query $[l,r]$ for the landing height, add the side length, and assign that height back with a lazy tag. Track the running maximum.

According to the problem description, we need to maintain a set of intervals that support modification and query operations. In this case, we can use a segment tree to solve the problem.

A segment tree divides the entire interval into multiple non-contiguous sub-intervals, with the number of sub-intervals not exceeding $\log(\textit{width})$, where $\textit{width}$ is the length of the interval. To update the value of an element, we only need to update $\log(\textit{width})$ intervals, and these intervals are all contained within a larger interval that includes the element. When modifying intervals, we need to use **lazy propagation** to ensure efficiency.

- Each node of the segment tree represents an interval;
- The segment tree has a unique root node representing the entire statistical range, such as $[1, n]$;
- Each leaf node of the segment tree represents a primitive interval of length 1, $[x, x]$;
- For each internal node $[l, r]$, its left child is $[l, \textit{mid}]$, and its right child is $[\textit{mid} + 1, r]$, where $\textit{mid} = \frac{l + r}{2}$;

For this problem, the information maintained by the segment tree nodes includes:

1. The maximum height $v$ of the blocks in the interval
2. Lazy propagation marker $\textit{add}$

Additionally, since the range of the number line is very large, up to $10^8$, we use dynamic node creation.

In terms of time complexity, each query and modification has a time complexity of $O(\log n)$, and the total time complexity is $O(n \log n)$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方块数组 positions"]) --> A["初始化值域 [1, 1e9] 的动态开点线段树"]
    A --> B{"依次取出方块 [left, size]?"}
    B -->|"遍历完成"| Z(["返回每次落后的全局最高高度列表"])
    B -->|"处理当前方块"| C["查询区间 [left, left + size - 1] 当前最大高度 h"]
    C --> D["计算落定新高度 newH = h + size"]
    D --> E["通过懒标记区间覆盖更新该区间高度为 newH"]
    E --> F["用全局最大高度写入结果数组"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[699 Falling Squares.js](./699%20Falling%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/falling-squares/description/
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
    root = new Node(1, 1e9);
    modify(l, r, v) {
        this.modifyNode(l, r, v, this.root);
    }
    modifyNode(l, r, v, node) {
        if (l > r) {
            return;
        }
        if (node.l >= l && node.r <= r) {
            node.v = v;
            node.add = v;
            return;
        }
        this.pushdown(node);
        if (l <= node.mid) {
            this.modifyNode(l, r, v, node.left);
        }
        if (r > node.mid) {
            this.modifyNode(l, r, v, node.right);
        }
        this.pushup(node);
    }
    query(l, r) {
        return this.queryNode(l, r, this.root);
    }
    queryNode(l, r, node) {
        if (l > r) {
            return 0;
        }
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
        this.pushdown(node);
        let v = 0;
        if (l <= node.mid) {
            v = Math.max(v, this.queryNode(l, r, node.left));
        }
        if (r > node.mid) {
            v = Math.max(v, this.queryNode(l, r, node.right));
        }
        return v;
    }
    pushup(node) {
        node.v = Math.max(node.left.v, node.right.v);
    }
    pushdown(node) {
        if (node.left == null) {
            node.left = new Node(node.l, node.mid);
        }
        if (node.right == null) {
            node.right = new Node(node.mid + 1, node.r);
        }
        if (node.add != 0) {
            let left = node.left, right = node.right;
            left.add = node.add;
            right.add = node.add;
            left.v = node.add;
            right.v = node.add;
            node.add = 0;
        }
    }
}
/**
 * @param {number[][]} positions
 * @return {number[]}
 */
function fallingSquares(positions) {
    const ans = [];
    const tree = new SegmentTree();
    let mx = 0;
    for (const [l, w] of positions){
        const r = l + w - 1;
        const h = tree.query(l, r) + w;
        mx = Math.max(mx, h);
        ans.push(mx);
        tree.modify(l, r, h);
    }
    return ans;
}
```

### Go

> 源码：[699 Falling Squares.go](./699%20Falling%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/falling-squares/description/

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
		mid: (l + r) >> 1,
	}
}

type segmentTree struct {
	root *node
}

func newSegmentTree() *segmentTree {
	return &segmentTree{
		root: newNode(1, 1e9),
	}
}

func (t *segmentTree) modify(l, r, v int, n *node) {
	if l > r {
		return
	}
	if n.l >= l && n.r <= r {
		n.v = v
		n.add = v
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
		n.left.add = n.add
		n.right.add = n.add
		n.left.v = n.add
		n.right.v = n.add
		n.add = 0
	}
}

func fallingSquares(positions [][]int) []int {
	ans := make([]int, len(positions))
	t := newSegmentTree()
	mx := 0
	for i, p := range positions {
		l, w, r := p[0], p[1], p[0]+p[1]-1
		h := t.query(l, r, t.root) + w
		mx = max(mx, h)
		ans[i] = mx
		t.modify(l, r, h, t.root)
	}
	return ans
}
```

### Rust

> 源码：[699 Falling Squares.rs](./699%20Falling%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/falling-squares/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn falling_squares(positions: Vec<Vec<i32>>) -> Vec<i32> {
        let mut result = Vec::with_capacity(positions.len());
        let mut skyline = BTreeMap::new();
        let mut max_height = 0;
        let mut to_remove = Vec::new();

        for position in positions {
            let [left, length] = position.as_slice().try_into().unwrap();
            let right = left + length;
            let mut iter = skyline.range(..=right).map(|(&x, &h)| (x, h)).rev();

            let height = if let Some((last_x, last_height)) = iter.next() {
                if last_x > left {
                    let mut base = 0;

                    for (x, h) in iter {
                        base = base.max(h);

                        if x <= left {
                            break;
                        }

                        to_remove.push(x);
                    }

                    for x in &to_remove {
                        skyline.remove(x);
                    }

                    to_remove.clear();

                    if last_x == right {
                        let height = base + length;

                        skyline.insert(left, height);

                        height
                    } else {
                        let height = base.max(last_height) + length;

                        skyline.remove(&last_x);
                        skyline.insert(left, height);
                        skyline.insert(right, last_height);

                        height
                    }
                } else {
                    let height = last_height + length;

                    skyline.insert(left, height);
                    skyline.insert(right, last_height);

                    height
                }
            } else {
                skyline.insert(left, length);
                skyline.insert(right, 0);

                length
            };

            max_height = max_height.max(height);

            result.push(max_height);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #699](https://leetcode.cn/problems/falling-squares/description/) · [LeetCode #699](https://leetcode.com/problems/falling-squares/description/)。
