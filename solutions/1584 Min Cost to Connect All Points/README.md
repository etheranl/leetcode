# [1584. 连接所有点的最小费用 (Min Cost to Connect All Points)](https://leetcode.cn/problems/min-cost-to-connect-all-points/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`数组`、`Kruskal 算法`、`最小生成树`、`Prim 算法`、`Boruvka 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/min-cost-to-connect-all-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/min-cost-to-connect-all-points/description/) | 源码：[JavaScript](./1584%20Min%20Cost%20to%20Connect%20All%20Points.js) · [Go](./1584%20Min%20Cost%20to%20Connect%20All%20Points.go) · [Rust](./1584%20Min%20Cost%20to%20Connect%20All%20Points.rs)

## 题目描述

<p>给你一个<code>points</code>&nbsp;数组，表示 2D 平面上的一些点，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;。</p>

<p>连接点&nbsp;<code>[x<sub>i</sub>, y<sub>i</sub>]</code> 和点&nbsp;<code>[x<sub>j</sub>, y<sub>j</sub>]</code>&nbsp;的费用为它们之间的 <strong>曼哈顿距离</strong>&nbsp;：<code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>&nbsp;，其中&nbsp;<code>|val|</code>&nbsp;表示&nbsp;<code>val</code>&nbsp;的绝对值。</p>

<p>请你返回将所有点连接的最小总费用。只有任意两点之间 <strong>有且仅有</strong>&nbsp;一条简单路径时，才认为所有点都已连接。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/d.png" style="height:268px; width:214px; background:#e5e5e5" /></p>

<pre>
<strong>输入：</strong>points = [[0,0],[2,2],[3,10],[5,2],[7,0]]
<strong>输出：</strong>20
<strong>解释：
</strong><img alt="" src="./images/c.png" style="height:268px; width:214px; background:#e5e5e5" />
我们可以按照上图所示连接所有点得到最小总费用，总费用为 20 。
注意到任意两个点之间只有唯一一条路径互相到达。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[3,12],[-2,5],[-4,1]]
<strong>输出：</strong>18
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>points = [[0,0],[1,1],[1,0],[-1,1]]
<strong>输出：</strong>4
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>points = [[-1000000,-1000000],[1000000,1000000]]
<strong>输出：</strong>4000000
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>points = [[0,0]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 1000</code></li>
	<li><code>-10<sup>6</sup>&nbsp;&lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li>所有点&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;两两不同。</li>
</ul>

## 解题思路（中文）

### 方法一：朴素 Prim 算法

> **思考**
>
> 用曼哈顿距离连接全部点，求最小生成树。点数 $n\le 1000$，完全图有 $O(n^2)$ 条边，适合稠密图算法。
>
> 朴素 Prim：维护每个点到当前树的距离，每次选未访问的最近顶点加入，并用它更新其余点。 $n$ 轮、每轮扫 $n$ 个点，时间为 $O(n^2)$。

我们定义一个数组 $\textit{dist}$，其中 $\textit{dist}[i]$ 表示点 $i$ 到当前生成树的距离，初始时 $\textit{dist}[0] = 0$，其余均为 $+\infty$，定义一个数组 $\textit{vis}$，其中 $\textit{vis}[i]$ 表示点 $i$ 是否在生成树中，初始时所有点均不在生成树中，定义一个二维数组 $g$，其中 $g[i][j]$ 表示点 $i$ 到点 $j$ 的距离，那么我们的目标是将所有点都加入到生成树中，且总费用最小。

我们每次从不在生成树中的点中选取一个距离最小的点 $i$，将点 $i$ 加入到生成树中，并将 $i$ 到其它点的距离更新到 $\textit{dist}$ 数组中，直到所有点都在生成树中为止。

该算法适用于稠密图，时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为点的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Connect all points by Manhattan distance and take a minimum spanning tree. $n\le 1000$ yields a dense complete graph, which suits a dense MST algorithm.
>
> Plain Prim keeps each vertex's distance to the current tree, repeatedly adds the closest unused vertex, and relaxes the others. $n$ rounds of an $n$-scan cost $O(n^2)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["计算任意两点曼哈顿距离，设 dist[0] = 0 其余为无穷"]
    A --> B["循环 n 轮构建最小生成树"]
    B --> C["选取未访问且 dist[u] 最小的点 u 标记已访问"]
    C --> D["将 dist[u] 累加到总费用 ans"]
    D --> E["用 g[u][v] 更新其余未访问点的 dist[v]"]
    E -->|"下一轮"| B
    B -->|"n 个点全部入树"| Z(["返回最小总费用 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1584 Min Cost to Connect All Points.js](./1584%20Min%20Cost%20to%20Connect%20All%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/min-cost-to-connect-all-points/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function minCostConnectPoints(points) {
    const n = points.length;
    const g = Array(n).fill(0).map(()=>Array(n).fill(0));
    const dist = Array(n).fill(1 << 30);
    const vis = Array(n).fill(false);
    for(let i = 0; i < n; ++i){
        const [x1, y1] = points[i];
        for(let j = i + 1; j < n; ++j){
            const [x2, y2] = points[j];
            const t = Math.abs(x1 - x2) + Math.abs(y1 - y2);
            g[i][j] = t;
            g[j][i] = t;
        }
    }
    let ans = 0;
    dist[0] = 0;
    for(let i = 0; i < n; ++i){
        let j = -1;
        for(let k = 0; k < n; ++k){
            if (!vis[k] && (j === -1 || dist[k] < dist[j])) {
                j = k;
            }
        }
        vis[j] = true;
        ans += dist[j];
        for(let k = 0; k < n; ++k){
            if (!vis[k]) {
                dist[k] = Math.min(dist[k], g[j][k]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1584 Min Cost to Connect All Points.go](./1584%20Min%20Cost%20to%20Connect%20All%20Points.go)

```go
// @desc see:https://leetcode.com/problems/min-cost-to-connect-all-points/description/

func minCostConnectPoints(points [][]int) (ans int) {
	n := len(points)
	g := make([][]int, n)
	vis := make([]bool, n)
	dist := make([]int, n)
	for i := range g {
		g[i] = make([]int, n)
		dist[i] = 1 << 30
	}
	for i := range g {
		x1, y1 := points[i][0], points[i][1]
		for j := i + 1; j < n; j++ {
			x2, y2 := points[j][0], points[j][1]
			t := abs(x1-x2) + abs(y1-y2)
			g[i][j] = t
			g[j][i] = t
		}
	}
	dist[0] = 0
	for i := 0; i < n; i++ {
		j := -1
		for k := 0; k < n; k++ {
			if !vis[k] && (j == -1 || dist[k] < dist[j]) {
				j = k
			}
		}
		vis[j] = true
		ans += dist[j]
		for k := 0; k < n; k++ {
			if !vis[k] {
				dist[k] = min(dist[k], g[j][k])
			}
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1584 Min Cost to Connect All Points.rs](./1584%20Min%20Cost%20to%20Connect%20All%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/min-cost-to-connect-all-points/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Edge {
    distance: u32,
    from: u16,
    to: u16,
}

impl PartialEq for Edge {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Edge {}

impl PartialOrd for Edge {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Edge {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    fn find_root(union_find: &mut [(u16, u16)], node: u16) -> u16 {
        let parent = union_find[usize::from(node)].0;

        if parent == u16::MAX {
            node
        } else {
            let root = Self::find_root(union_find, parent);

            union_find[usize::from(node)].0 = root;

            root
        }
    }

    fn union(union_find: &mut [(u16, u16)], left: u16, right: u16) -> bool {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if left_root == right_root {
            false
        } else {
            match union_find[usize::from(left_root)]
                .1
                .cmp(&union_find[usize::from(right_root)].1)
            {
                Ordering::Less => union_find[usize::from(left_root)].0 = right_root,
                Ordering::Equal => {
                    union_find[usize::from(left_root)].1 += 1;
                    union_find[usize::from(right_root)].0 = left_root;
                }
                Ordering::Greater => union_find[usize::from(right_root)].0 = left_root,
            }

            true
        }
    }

    pub fn min_cost_connect_points(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();

        let mut iter = (0..).zip(
            points
                .iter()
                .map(|point| <[_; 2]>::try_from(point.as_slice()).ok().unwrap()),
        );

        let mut edges = Vec::with_capacity(n * (n - 1) / 2);

        while let Some((from, [x_i, y_i])) = iter.next() {
            for (to, [x_j, y_j]) in iter.clone() {
                edges.push(Edge {
                    distance: ((x_j - x_i).abs() + (y_j - y_i).abs()).cast_unsigned(),
                    from,
                    to,
                });
            }
        }

        let mut queue = BinaryHeap::from(edges);
        let mut union_find = vec![(u16::MAX, 0); n].into_boxed_slice();
        let mut cost = 0;

        for _ in 1..n {
            loop {
                let edge = queue.pop().unwrap();

                if Self::union(&mut union_find, edge.from, edge.to) {
                    cost += edge.distance;

                    break;
                }
            }
        }

        cost as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1584](https://leetcode.cn/problems/min-cost-to-connect-all-points/description/) · [LeetCode #1584](https://leetcode.com/problems/min-cost-to-connect-all-points/description/)。
