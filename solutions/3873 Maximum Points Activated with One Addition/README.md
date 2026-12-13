# [3873. 添加一个点后可激活的最大点数 (Maximum Points Activated with One Addition)](https://leetcode.cn/problems/maximum-points-activated-with-one-addition/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-activated-with-one-addition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/) | 源码：[JavaScript](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.js) · [Go](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.go) · [Rust](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.rs)

## 题目描述

<p>给你一个二维整数数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示第 <code>i</code> 个点的坐标。<code>points</code> 中的所有坐标都 <strong>互不相同</strong>。</p>

<p>如果一个点被<strong>&nbsp;激活</strong>，那么所有与该点具有相同 <strong>x</strong> 坐标或 <strong>y</strong> 坐标的点也会被&nbsp;<strong>激活</strong>。</p>

<p>激活会一直持续，直到没有额外的点可以被激活为止。</p>

<p>你可以&nbsp;<strong>额外添加 </strong>一个不在 <code>points</code> 数组中的整数坐标点 <code>(x, y)</code> 。从这个新添加的点开始 <strong>激活</strong>。</p>

<p>返回一个整数，表示可以被激活的<strong>&nbsp;最大&nbsp;</strong>点数，包括新添加的点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,1],[1,2],[2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>添加并激活一个点，例如 <code>(1, 3)</code>，会导致以下激活：</p>

<ul>
	<li><code>(1, 3)</code> 与 <code>(1, 1)</code> 和 <code>(1, 2)</code> 具有相同的 <code>x = 1</code>，因此 <code>(1, 1)</code> 和 <code>(1, 2)</code> 被激活。</li>
	<li><code>(1, 2)</code> 与 <code>(2, 2)</code> 具有相同的 <code>y = 2</code>，因此 <code>(2, 2)</code> 被激活。</li>
</ul>

<p>因此，被激活的点为 <code>(1, 3)</code>, <code>(1, 1)</code>, <code>(1, 2)</code>, <code>(2, 2)</code>，总计 4 个点。可以证明这是最大激活点数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[2,2],[1,1],[3,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>添加并激活一个点，例如 <code>(1, 2)</code>，会导致以下激活：</p>

<ul>
	<li><code>(1, 2)</code> 与 <code>(1, 1)</code> 具有相同的 <code>x = 1</code>，因此 <code>(1, 1)</code> 被激活。</li>
	<li><code>(1, 2)</code> 与 <code>(2, 2)</code> 具有相同的 <code>y = 2</code>，因此 <code>(2, 2)</code> 被激活。</li>
</ul>

<p>因此，被激活的点为 <code>(1, 2)</code>, <code>(1, 1)</code>, <code>(2, 2)</code>，总计 3 个点。可以证明这是最大激活点数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[2,3],[2,2],[1,1],[4,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>添加并激活一个点，例如 <code>(2, 1)</code>，会导致以下激活：</p>

<ul>
	<li><code>(2, 1)</code> 与 <code>(2, 3)</code> 和 <code>(2, 2)</code> 具有相同的 <code>x = 2</code>，因此 <code>(2, 3)</code> 和 <code>(2, 2)</code> 被激活。</li>
	<li><code>(2, 1)</code> 与 <code>(1, 1)</code> 具有相同的 <code>y = 1</code>，因此 <code>(1, 1)</code> 被激活。</li>
</ul>

<p>因此，被激活的点为 <code>(2, 1)</code>, <code>(2, 3)</code>, <code>(2, 2)</code>, <code>(1, 1)</code>，总计 4 个点。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code></li>
	<li><code>-10<sup>9</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>points</code> 中的坐标均<strong>&nbsp;互不相同</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 激活沿相同 $x$ 或 $y$ 传播，可额外加一个新点，求能激活的最多点数。 $n \le 10^5$。
>
> 同一 $x$ 或同一 $y$ 的点属于一个连通分量。并查集把坐标视为节点：点 $(x,y)$ 把 $x$ 与 $y$ 合并。
>
> 新点可连接两个原本不同的分量。应选点数最大的两个分量并额外计新点本身。
>
> 为避免 $x,y$ 撞号，将 $y$ 平移 $3 \times 10^9$ 后再参与并查。

我们可以使用并查集来解决这个问题。

首先，我们将所有点的 $x$ 坐标和 $y$ 坐标进行映射，使得它们在同一个并查集中。具体来说，我们可以将 $y$ 坐标加上一个足够大的常数 $m$（例如 $3 \times 10^9$），以确保 $x$ 和 $y$ 坐标不会发生冲突。

接下来，我们遍历所有点，将具有相同 $x$ 坐标或 $y$ 坐标的点进行合并。这样，具有相同 $x$ 或 $y$ 坐标的点就会被分到同一个集合中。

最后，我们统计每个集合中的点数，并找到最大的两个集合的大小。由于我们可以添加一个新的点来连接这两个集合，因此最终的答案就是这两个集合的大小之和再加上 1。

时间复杂度 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是点的数量，而 $\alpha$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Activation spreads along equal $x$ or $y$. We may add one extra point and want the most activated points. $n \le 10^5$.
>
> Points that share an $x$ or a $y$ lie in one component. Union-find treats coordinates as nodes: $(x,y)$ unions $x$ with $y$.
>
> The new point can join two components. Take the two largest component sizes and add one for the new point.
>
> Shift $y$ by $3 \times 10^9$ so $x$ and $y$ identifiers never collide.

We can use a Union-Find data structure to solve this problem.

First, we map the $x$ coordinates and $y$ coordinates of all points into the same Union-Find structure. Specifically, we add a sufficiently large constant $m$ (e.g., $3 \times 10^9$) to each $y$ coordinate to ensure that the $x$ and $y$ coordinates do not conflict.

Next, we iterate over all points and union those that share the same $x$ coordinate or the same $y$ coordinate. This way, points with the same $x$ or $y$ coordinate will be grouped into the same set.

Finally, we count the number of points in each set and find the sizes of the two largest sets. Since we can add one new point to connect these two sets, the final answer is the sum of the sizes of the two largest sets plus $1$.

The time complexity is $O(n \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of points and $\alpha$ is the inverse Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["将 y 坐标平移 3×10^9 避免与 x 撞号"]
    A --> B["初始化并查集，遍历点 (x, y) 合并节点 x 与 y+offset"]
    B --> C["统计每个连通分量所含原始点数"]
    C --> D{"连通分量个数 ≥ 2?"}
    D -->|"是"| E["取点数最多的两个分量大小之和并加新点 1"]
    D -->|"否"| F["取最大分量点数加新点 1"]
    E --> Z(["返回最多可激活点数"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3873 Maximum Points Activated with One Addition.js](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/
 */

class UnionFind {
    p = new Map();
    size = new Map();
    find(x) {
        if (!this.p.has(x)) {
            this.p.set(x, x);
            this.size.set(x, 1);
        }
        if (this.p.get(x) !== x) {
            this.p.set(x, this.find(this.p.get(x)));
        }
        return this.p.get(x);
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) return false;
        const sa = this.size.get(pa);
        const sb = this.size.get(pb);
        if (sa > sb) {
            this.p.set(pb, pa);
            this.size.set(pa, sa + sb);
        } else {
            this.p.set(pa, pb);
            this.size.set(pb, sa + sb);
        }
        return true;
    }
}
/**
 * @param {number[][]} points
 * @return {number}
 */
function maxActivated(points) {
    const uf = new UnionFind();
    const m = 3e9;
    for (const [x, y] of points){
        uf.union(x, y + m);
    }
    const cnt = new Map();
    for (const [x] of points){
        const root = uf.find(x);
        cnt.set(root, (cnt.get(root) ?? 0) + 1);
    }
    let mx1 = 0, mx2 = 0;
    for (const x of cnt.values()){
        if (mx1 < x) {
            mx2 = mx1;
            mx1 = x;
        } else if (mx2 < x) {
            mx2 = x;
        }
    }
    return mx1 + mx2 + 1;
}
```

### Go

> 源码：[3873 Maximum Points Activated with One Addition.go](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/

type UnionFind struct {
	p    map[int64]int64
	size map[int64]int
}

func NewUnionFind() *UnionFind {
	return &UnionFind{
		p:    map[int64]int64{},
		size: map[int64]int{},
	}
}

func (uf *UnionFind) find(x int64) int64 {
	if _, ok := uf.p[x]; !ok {
		uf.p[x] = x
		uf.size[x] = 1
	}
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *UnionFind) union(a, b int64) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func maxActivated(points [][]int) int {
	uf := NewUnionFind()
	m := int64(3e9)

	for _, p := range points {
		uf.union(int64(p[0]), int64(p[1])+m)
	}

	cnt := map[int64]int{}
	for _, p := range points {
		root := uf.find(int64(p[0]))
		cnt[root]++
	}

	mx1, mx2 := 0, 0
	for _, x := range cnt {
		if mx1 < x {
			mx2 = mx1
			mx1 = x
		} else if mx2 < x {
			mx2 = x
		}
	}

	return mx1 + mx2 + 1
}
```

### Rust

> 源码：[3873 Maximum Points Activated with One Addition.rs](./3873%20Maximum%20Points%20Activated%20with%20One%20Addition.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_activated(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut parent: Vec<usize> = (0..n).collect();
        let mut size = vec![1i32; n];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        fn union(parent: &mut [usize], size: &mut [i32], a: usize, b: usize) {
            let mut pa = find(parent, a);
            let mut pb = find(parent, b);
            if pa == pb {
                return;
            }
            if size[pa] < size[pb] {
                std::mem::swap(&mut pa, &mut pb);
            }
            parent[pb] = pa;
            size[pa] += size[pb];
        }

        let mut fx = HashMap::with_capacity(n);
        let mut fy = HashMap::with_capacity(n);
        for (i, p) in points.iter().enumerate() {
            if let Some(&j) = fx.get(&p[0]) {
                union(&mut parent, &mut size, i, j);
            } else {
                fx.insert(p[0], i);
            }
            if let Some(&j) = fy.get(&p[1]) {
                union(&mut parent, &mut size, i, j);
            } else {
                fy.insert(p[1], i);
            }
        }

        let mut mx1 = 0;
        let mut mx2 = 0;
        for i in 0..n {
            if parent[i] == i {
                let sz = size[i];
                if sz > mx1 {
                    mx2 = mx1;
                    mx1 = sz;
                } else if sz > mx2 {
                    mx2 = sz;
                }
            }
        }
        mx1 + mx2 + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3873](https://leetcode.cn/problems/maximum-points-activated-with-one-addition/description/) · [LeetCode #3873](https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/)。
