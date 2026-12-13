# [1724. 检查边长度限制的路径是否存在 II (Checking Existence of Edge Length Limited Paths II) 🔒](https://leetcode.cn/problems/checking-existence-of-edge-length-limited-paths-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`并查集`、`图`、`设计`、`最小生成树`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/checking-existence-of-edge-length-limited-paths-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/) | 源码：[JavaScript](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.js) · [Go](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.go) · [Rust](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.rs)

## 题目描述

<p>一张有&nbsp;<code>n</code>&nbsp;个节点的无向图以边的列表&nbsp;<code>edgeList</code>&nbsp;的形式定义，其中&nbsp;<code>edgeList[i] = [u<sub>i</sub>, v<sub>i</sub>, dis<sub>i</sub>]</code>&nbsp;表示一条连接&nbsp;<code>u<sub>i</sub></code>&nbsp;和&nbsp;<code>v<sub>i</sub></code>&nbsp;，距离为&nbsp;<code>dis<sub>i</sub></code>&nbsp;的边。注意，同一对节点间可能有<strong>多条</strong>边，且该图可能不是连通的。</p>

<p>实现&nbsp;<code>DistanceLimitedPathsExist</code>&nbsp;类：</p>

<ul>
	<li><code>DistanceLimitedPathsExist(int n, int[][] edgeList)</code>&nbsp;以给定的无向图初始化对象。</li>
	<li><code>boolean query(int p, int q, int limit)</code>&nbsp;当存在一条从&nbsp;<code>p</code>&nbsp;到 <code>q</code> 的路径，且路径中每条边的距离都<strong>严格小于</strong> <code>limit</code> 时，返回 <code>true</code> ，否则返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<p><img alt="" src="./images/messed.png" style="width: 400px;" /><img alt="" src="./images/messed.png" style="width: 400px; height: 352px;" /></p>

<pre>
<b>输入：</b>
["DistanceLimitedPathsExist", "query", "query", "query", "query"]
[[6, [[0, 2, 4], [0, 3, 2], [1, 2, 3], [2, 3, 1], [4, 5, 5]]], [2, 3, 2], [1, 3, 3], [2, 0, 3], [0, 5, 6]]
<b>输出：</b>
[null, true, false, true, false]

<b>解释：</b>
DistanceLimitedPathsExist distanceLimitedPathsExist = new DistanceLimitedPathsExist(6, [[0, 2, 4], [0, 3, 2], [1, 2, 3], [2, 3, 1], [4, 5, 5]]);
distanceLimitedPathsExist.query(2, 3, 2); // 返回 true。存在一条从 2 到 3 ，距离为 1 的边，
&nbsp;                                         // 这条边的距离小于 2。
distanceLimitedPathsExist.query(1, 3, 3); // 返回 false。从 1 到 3 之间不存在每条边的距离都
                                          // <strong>严格</strong>小于 3 的路径。
distanceLimitedPathsExist.query(2, 0, 3); // 返回 true。存在一条从 2 到 0 的路径，使得每条边的
                                          // 距离 &lt; 3：从 2 到 3 到 0 行进即可。
distanceLimitedPathsExist.query(0, 5, 6); // 返回 false。从 0 到 5 之间不存在路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edgeList.length &lt;= 10<sup>4</sup></code></li>
	<li><code>edgeList[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub>, p, q &lt;= n-1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>p != q</code></li>
	<li><code>1 &lt;= dis<sub>i</sub>, limit &lt;= 10<sup>9</sup></code></li>
	<li>最多调用&nbsp;<code>10<sup>4</sup></code>&nbsp;次&nbsp;<code>query</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：可持久化并查集

> **思考**
>
> 多次在线询问两点是否能只走权严格小于 $\textit{limit}$ 的边相通。离线按权排序并查集适合一次性询问，这里询问穿插在构造之后且需反复查询。
>
> 把边按权从小到大并入并查集，每次合并记录发生的时刻（即边权）。查询时只沿着「合并时刻 $<\textit{limit}$」的父指针跳，等价于只使用权更小的边。
>
> 可持久化并查集用 $\textit{version}[x]$ 保存结点被挂到父结点的权。 $\textit{find}(x,t)$ 在 $t$ 之前停止上升，两点根相同则连通。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Online queries ask whether $p$ and $q$ are connected using only edges of weight strictly less than $\textit{limit}$. Offline Kruskal works for a batch, but queries arrive later and repeat.
>
> Union edges in increasing weight and timestamp each union by that weight. A query should follow parent links only when the union time is $<\textit{limit}$.
>
> The persistent DSU stores in $\textit{version}[x]$ the weight at which $x$ was attached. $\textit{find}(x,t)$ stops before time $t$; equal roots mean connected.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与边表 edgeList"]) --> A["边按权值升序排列，初始化可持久化并查集"]
    A --> B["按边权 t 依次合并两点，在子节点记录合并时刻 version[x] = t"]
    B --> C["接收在线询问 query(p, q, limit)"]
    C --> D["find(x, limit) 沿 version[x] 严格小于 limit 的父边上升找根"]
    D --> E{"p 与 q 的根相同?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1724 Checking Existence of Edge Length Limited Paths II.js](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/
 */

class PersistentUnionFind {
    rank;
    parent;
    version;
    constructor(n){
        this.rank = Array(n).fill(0);
        this.parent = Array.from({
            length: n
        }, (_, i)=>i);
        this.version = Array(n).fill(Infinity);
    }
    find(x, t) {
        if (this.parent[x] === x || this.version[x] >= t) {
            return x;
        }
        return this.find(this.parent[x], t);
    }
    union(a, b, t) {
        const pa = this.find(a, Infinity);
        const pb = this.find(b, Infinity);
        if (pa === pb) {
            return false;
        }
        if (this.rank[pa] > this.rank[pb]) {
            this.version[pb] = t;
            this.parent[pb] = pa;
        } else {
            this.version[pa] = t;
            this.parent[pa] = pb;
            if (this.rank[pa] === this.rank[pb]) {
                this.rank[pb]++;
            }
        }
        return true;
    }
}
class DistanceLimitedPathsExist {
    puf;
    constructor(n, edgeList){
        this.puf = new PersistentUnionFind(n);
        edgeList.sort((a, b)=>a[2] - b[2]);
        for (const [u, v, dis] of edgeList){
            this.puf.union(u, v, dis);
        }
    }
    query(p, q, limit) {
        return this.puf.find(p, limit) === this.puf.find(q, limit);
    }
}
```

### Go

> 源码：[1724 Checking Existence of Edge Length Limited Paths II.go](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.go)

```go
// @desc see:https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/

type PersistentUnionFind struct {
	rank    []int
	parent  []int
	version []int
}

func NewPersistentUnionFind(n int) *PersistentUnionFind {
	rank := make([]int, n)
	parent := make([]int, n)
	version := make([]int, n)

	for i := 0; i < n; i++ {
		parent[i] = i
	}

	return &PersistentUnionFind{
		rank:    rank,
		parent:  parent,
		version: version,
	}
}

func (uf *PersistentUnionFind) find(x int, t int) int {
	if uf.parent[x] == x || uf.version[x] >= t {
		return x
	}
	return uf.find(uf.parent[x], t)
}

func (uf *PersistentUnionFind) union(a, b, t int) bool {
	pa := uf.find(a, int(^uint(0)>>1))
	pb := uf.find(b, int(^uint(0)>>1))

	if pa == pb {
		return false
	}

	if uf.rank[pa] > uf.rank[pb] {
		uf.version[pb] = t
		uf.parent[pb] = pa
	} else {
		uf.version[pa] = t
		uf.parent[pa] = pb
		if uf.rank[pa] == uf.rank[pb] {
			uf.rank[pb]++
		}
	}

	return true
}

type DistanceLimitedPathsExist struct {
	puf *PersistentUnionFind
}

func Constructor(n int, edgeList [][]int) DistanceLimitedPathsExist {
	sort.Slice(edgeList, func(i, j int) bool {
		return edgeList[i][2] < edgeList[j][2]
	})

	puf := NewPersistentUnionFind(n)

	for _, edge := range edgeList {
		puf.union(edge[0], edge[1], edge[2])
	}

	return DistanceLimitedPathsExist{
		puf: puf,
	}
}

func (dle *DistanceLimitedPathsExist) Query(p, q, limit int) bool {
	return dle.puf.find(p, limit) == dle.puf.find(q, limit)
}

/**
 * Your DistanceLimitedPathsExist object will be instantiated and called as such:
 * obj := Constructor(n, edgeList);
 * param_1 := obj.Query(p,q,limit);
 */
```

### Rust

> 源码：[1724 Checking Existence of Edge Length Limited Paths II.rs](./1724%20Checking%20Existence%20of%20Edge%20Length%20Limited%20Paths%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/

struct PersistentUnionFind {
    rank: Vec<usize>,
    parent: Vec<usize>,
    version: Vec<i64>,
}

impl PersistentUnionFind {
    fn new(n: usize) -> Self {
        Self {
            rank: vec![0; n],
            parent: (0..n).collect(),
            version: vec![0; n],
        }
    }

    fn find(&self, mut x: usize, t: i64) -> usize {
        while self.parent[x] != x && self.version[x] < t {
            x = self.parent[x];
        }
        x
    }

    fn union(&mut self, a: usize, b: usize, t: i64) {
        let pa = self.find(a, i64::MAX);
        let pb = self.find(b, i64::MAX);
        if pa == pb {
            return;
        }
        if self.rank[pa] > self.rank[pb] {
            self.version[pb] = t;
            self.parent[pb] = pa;
        } else {
            self.version[pa] = t;
            self.parent[pa] = pb;
            if self.rank[pa] == self.rank[pb] {
                self.rank[pb] += 1;
            }
        }
    }
}

pub struct DistanceLimitedPathsExist {
    puf: PersistentUnionFind,
}

impl DistanceLimitedPathsExist {
    pub fn new(n: i32, mut edge_list: Vec<Vec<i32>>) -> Self {
        edge_list.sort_unstable_by_key(|e| e[2]);
        let mut puf = PersistentUnionFind::new(n as usize);
        for edge in edge_list {
            puf.union(edge[0] as usize, edge[1] as usize, edge[2] as i64);
        }
        Self { puf }
    }

    pub fn query(&self, p: i32, q: i32, limit: i32) -> bool {
        let limit = limit as i64;
        self.puf.find(p as usize, limit) == self.puf.find(q as usize, limit)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1724](https://leetcode.cn/problems/checking-existence-of-edge-length-limited-paths-ii/description/) · [LeetCode #1724](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/)。
