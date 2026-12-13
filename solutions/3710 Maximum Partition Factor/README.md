# [3710. 最大划分因子 (Maximum Partition Factor)](https://leetcode.cn/problems/maximum-partition-factor/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-partition-factor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-partition-factor/description/) | 源码：[JavaScript](./3710%20Maximum%20Partition%20Factor.js) · [Go](./3710%20Maximum%20Partition%20Factor.go) · [Rust](./3710%20Maximum%20Partition%20Factor.rs)

## 题目描述

<p>给你一个二维整数数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示笛卡尔平面上第 <code><font>i</font></code>&nbsp;个点的坐标。</p>

<p>两个点 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 和 <code>points[j] = [x<sub>j</sub>, y<sub>j</sub>]</code> 之间的&nbsp;<strong>曼哈顿距离&nbsp;</strong>是 <code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>。</p>

<p>将这 <code>n</code> 个点分成&nbsp;<strong>恰好两个非空 </strong>的组。一个划分的&nbsp;<strong>划分因子&nbsp;</strong>是位于同一组内的所有无序点对之间&nbsp;<strong>最小&nbsp;</strong>的曼哈顿距离。</p>

<p>返回所有有效划分中&nbsp;<strong>最大&nbsp;</strong>可能的&nbsp;<strong>划分因子&nbsp;</strong>。</p>

<p>注意: 大小为 1 的组不存在任何组内点对。当 <code>n = 2</code> 时（两个组大小都为 1），没有组内点对，划分因子为 0。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span>points = [[0,0],[0,2],[2,0],[2,2]]</span></p>

<p><strong>输出:</strong> <span>4</span></p>

<p><strong>解释:</strong></p>

<p>我们将点分成两组： <code>{[0, 0], [2, 2]}</code> 和 <code>{[0, 2], [2, 0]}</code>。</p>

<ul>
	<li>
	<p>在第一组中，唯一的点对之间的曼哈顿距离是 <code>|0 - 2| + |0 - 2| = 4</code>。</p>
	</li>
	<li>
	<p>在第二组中，唯一的点对之间的曼哈顿距离也是 <code>|0 - 2| + |2 - 0| = 4</code>。</p>
	</li>
</ul>

<p>此划分的划分因子是 <code>min(4, 4) = 4</code>，这是最大值。</p>
</div>

<p><strong>示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span>points = [[0,0],[0,1],[10,0]]</span></p>

<p><strong>输出:</strong> <span>11</span></p>

<p><strong>解释:</strong></p>

<p>我们将点分成两组： <code>{[0, 1], [10, 0]}</code> 和 <code>{[0, 0]}</code>。</p>

<ul>
	<li>
	<p>在第一组中，唯一的点对之间的曼哈顿距离是 <code>|0 - 10| + |1 - 0| = 11</code>。</p>
	</li>
	<li>
	<p>第二组是单元素组，因此不存在任何点对。</p>
	</li>
</ul>

<p>此划分的划分因子是 <code>11</code>，这是最大值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= points.length &lt;= 500</code></li>
	<li><code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code></li>
	<li><code>-10<sup>8</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 划分因子是组内最小曼哈顿距离，目标是最大化该值，适合对答案二分。阈值定为 $d$ 时，距离小于 $d$ 的两点不能同组，于是在「边权小于 $d$」的图上检验是否二分即可。点数不大时，建图与染色都能承受。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The partition factor is the minimum intra-group Manhattan distance, and we want to maximize it, so binary search on the answer is natural. For a candidate $d$, two points closer than $d$ cannot share a group; it remains only to test whether the graph of edges shorter than $d$ is bipartite.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A{"点数 n ≤ 2?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["收集点对曼哈顿距离并二分阈值 d"]
    C --> D["将距离 小于 d 的点对连边构建冲突图"]
    D --> E{"DFS/BFS 二染色是否为二分图?"}
    E -->|"是"| F["下界右移尝试更大 d"]
    E -->|"否"| G["上界左移减小 d"]
    F --> Z(["二分结束返回最大划分因子"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3710 Maximum Partition Factor.js](./3710%20Maximum%20Partition%20Factor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-partition-factor/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPartitionFactor = function(points) {
    const n = points.length;
    if (n <= 2) return 0;

    const totalEdges = (n * (n - 1)) >> 1;
    const edges = new Float64Array(totalEdges);
    const n2 = n * n;
    let idx = 0;
    for (let u = 0; u < n; u++) {
        const xu = points[u][0], yu = points[u][1];
        for (let v = u + 1; v < n; v++) {
            const d = Math.abs(xu - points[v][0]) + Math.abs(yu - points[v][1]);
            edges[idx++] = d * n2 + u * n + v;
        }
    }
    edges.sort();

    const parent = new Int32Array(2 * n);
    const rank = new Int32Array(2 * n);
    for (let i = 0; i < 2 * n; i++) parent[i] = i;

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    const unite = (x, y) => {
        x = find(x);
        y = find(y);
        if (x === y) return;
        if (rank[x] < rank[y]) {
            parent[x] = y;
        } else if (rank[x] > rank[y]) {
            parent[y] = x;
        } else {
            parent[y] = x;
            rank[x]++;
        }
    };

    for (let i = 0; i < totalEdges; i++) {
        const e = edges[i];
        const v = e % n;
        const tmp = (e - v) / n;
        const u = tmp % n;
        const d = (tmp - u) / n;
        if (find(u) === find(v)) return d;
        unite(u, v + n);
        unite(u + n, v);
    }
    return 0;
};
```

### Go

> 源码：[3710 Maximum Partition Factor.go](./3710%20Maximum%20Partition%20Factor.go)

```go
// @desc see:https://leetcode.com/problems/maximum-partition-factor/description/

import (
	"slices"
	"sort"
)

// 原理见 785. 判断二分图
func isBipartite(points [][]int, low int) bool {
	colors := make([]int8, len(points))

	var dfs func(int, int8) bool
	dfs = func(x int, c int8) bool {
		colors[x] = c
		p := points[x]
		for y, q := range points {
			if y == x || abs(p[0]-q[0])+abs(p[1]-q[1]) >= low { // 符合要求
				continue
			}
			if colors[y] == c || colors[y] == 0 && !dfs(y, -c) {
				return false // 不是二分图
			}
		}
		return true
	}

	// 可能有多个连通块
	for i, c := range colors {
		if c == 0 && !dfs(i, 1) {
			return false
		}
	}
	return true
}

func maxPartitionFactor1(points [][]int) int {
	n := len(points)
	if n == 2 {
		return 0
	}

	// 不想算的话可以写 maxDis = int(2e8)
	maxDis := 0
	for i, p := range points {
		for _, q := range points[:i] {
			maxDis = max(maxDis, abs(p[0]-q[0])+abs(p[1]-q[1]))
		}
	}

	return sort.Search(maxDis, func(low int) bool {
		// 二分最小的不满足要求的 low+1，就可以得到最大的满足要求的 low
		return !isBipartite(points, low+1)
	})
}

//

type unionFind struct {
	fa  []int
	dis []int8 // dis[x] 表示 x 到其代表元的距离
}

func newUnionFind(n int) unionFind {
	fa := make([]int, n)
	dis := make([]int8, n)
	for i := range fa {
		fa[i] = i
	}
	return unionFind{fa, dis}
}

// 返回 x 所在集合的代表元
// 同时做路径压缩，也就是把 x 所在集合中的所有元素的 fa 都改成代表元
func (u unionFind) find(x int) int {
	if u.fa[x] != x {
		rt := u.find(u.fa[x])
		u.dis[x] ^= u.dis[u.fa[x]] // 更新 x 到其代表元的距离
		u.fa[x] = rt
	}
	return u.fa[x]
}

// 合并两个互斥的点
// 如果已经合并，返回是否与已知条件矛盾
func (u *unionFind) merge(from, to int) bool {
	x, y := u.find(from), u.find(to)
	if x == y { // from 和 to 在同一个集合，不合并
		return u.dis[from] != u.dis[to] // 是否与已知信息矛盾
	}
	//    2 ------ 4
	//   /        /
	//  1 ------ 3
	// 如果知道 1->2 的距离和 3->4 的距离，现在合并 1 和 3，并传入 1->3 的距离（本题等于 1）
	// 由于 1->3->4 和 1->2->4 的距离相等
	// 所以 2->4 的距离为 (1->3) + (3->4) - (1->2)
	u.dis[x] = 1 ^ u.dis[to] ^ u.dis[from]
	u.fa[x] = y
	return true
}

func maxPartitionFactor(points [][]int) int {
	n := len(points)
	type tuple struct{ dis, x, y int }
	manhattanTuples := make([]tuple, 0, n*(n-1)/2) // 预分配空间
	for i, p := range points {
		for j, q := range points[:i] {
			manhattanTuples = append(manhattanTuples, tuple{abs(p[0]-q[0]) + abs(p[1]-q[1]), i, j})
		}
	}
	slices.SortFunc(manhattanTuples, func(a, b tuple) int { return a.dis - b.dis })

	uf := newUnionFind(n)
	for _, t := range manhattanTuples {
		if !uf.merge(t.x, t.y) {
			return t.dis // t.x 和 t.y 必须在同一个集合，t.dis 就是这一划分的最小划分因子
		}
	}
	return 0
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3710 Maximum Partition Factor.rs](./3710%20Maximum%20Partition%20Factor.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-partition-factor/description/

impl Solution {
    pub fn max_partition_factor(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut tuples = Vec::with_capacity(n * n.saturating_sub(1) / 2);
        for i in 0..n {
            for j in 0..i {
                let dis = (points[i][0] as i64 - points[j][0] as i64).abs()
                    + (points[i][1] as i64 - points[j][1] as i64).abs();
                tuples.push((dis, i, j));
            }
        }
        tuples.sort_unstable_by_key(|&(dis, _, _)| dis);

        struct UnionFind {
            fa: Vec<usize>,
            dis: Vec<u8>,
        }
        impl UnionFind {
            fn new(n: usize) -> Self {
                Self {
                    fa: (0..n).collect(),
                    dis: vec![0; n],
                }
            }
            fn find(&mut self, x: usize) -> usize {
                if self.fa[x] != x {
                    let p = self.fa[x];
                    let rt = self.find(p);
                    self.dis[x] ^= self.dis[p];
                    self.fa[x] = rt;
                }
                self.fa[x]
            }
            fn merge(&mut self, from: usize, to: usize) -> bool {
                let x = self.find(from);
                let y = self.find(to);
                if x == y {
                    return self.dis[from] != self.dis[to];
                }
                self.dis[x] = 1 ^ self.dis[to] ^ self.dis[from];
                self.fa[x] = y;
                true
            }
        }

        let mut uf = UnionFind::new(n);
        for (dis, x, y) in tuples {
            if !uf.merge(x, y) {
                return dis as i32;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3710](https://leetcode.cn/problems/maximum-partition-factor/description/) · [LeetCode #3710](https://leetcode.com/problems/maximum-partition-factor/description/)。
