# [3161. 物块放置查询 (Block Placement Queries)](https://leetcode.cn/problems/block-placement-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/block-placement-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/block-placement-queries/description/) | 源码：[JavaScript](./3161%20Block%20Placement%20Queries.js) · [Go](./3161%20Block%20Placement%20Queries.go) · [Rust](./3161%20Block%20Placement%20Queries.rs)

## 题目描述

<p>有一条无限长的数轴，原点在 0 处，沿着 x 轴 <strong>正</strong>&nbsp;方向无限延伸。</p>

<p>给你一个二维数组&nbsp;<code>queries</code>&nbsp;，它包含两种操作：</p>

<ol>
	<li>操作类型 1 ：<code>queries[i] = [1, x]</code>&nbsp;。在距离原点 <code>x</code>&nbsp;处建一个障碍物。数据保证当操作执行的时候，位置 <code>x</code>&nbsp;处 <strong>没有</strong>&nbsp;任何障碍物。</li>
	<li>操作类型 2 ：<code>queries[i] = [2, x, sz]</code>&nbsp;。判断在数轴范围&nbsp;<code>[0, x]</code>&nbsp;内是否可以放置一个长度为&nbsp;<code>sz</code>&nbsp;的物块，这个物块需要&nbsp;<strong>完全</strong>&nbsp;放置在范围&nbsp;<code>[0, x]</code>&nbsp;内。如果物块与任何障碍物有重合，那么这个物块&nbsp;<strong>不能</strong>&nbsp;被放置，但物块可以与障碍物刚好接触。注意，你只是进行查询，并&nbsp;<strong>不是</strong>&nbsp;真的放置这个物块。每个查询都是相互独立的。</li>
</ol>

<p>请你返回一个 boolean 数组<code>results</code>&nbsp;，如果第&nbsp;<code>i</code> 个操作类型 2 的操作你可以放置物块，那么&nbsp;<code>results[i]</code>&nbsp;为&nbsp;<code>true</code>&nbsp;，否则为 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>queries = [[1,2],[2,3,3],[2,3,1],[2,2,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[false,true,true]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/example0block.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 309px; height: 129px;" /></strong></p>

<p>查询 0 ，在&nbsp;<code>x = 2</code>&nbsp;处放置一个障碍物。在&nbsp;<code>x = 3</code>&nbsp;之前任何大小不超过 2 的物块都可以被放置。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>queries = </span>[[1,7],[2,7,6],[1,2],[2,7,5],[2,7,6]]<!-- notionvc: 4a471445-5af1-4d72-b11b-94d351a2c8e9 --></p>

<p><b>输出：</b>[true,true,false]</p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/example1block.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 310px; height: 130px;" /></strong></p>

<ul>
	<li>查询 0 在&nbsp;<code>x = 7</code>&nbsp;处放置一个障碍物。在&nbsp;<code>x = 7</code>&nbsp;之前任何大小不超过 7 的物块都可以被放置。</li>
	<li>查询 2 在&nbsp;<code>x = 2</code>&nbsp;处放置一个障碍物。现在，在&nbsp;<code>x = 7</code>&nbsp;之前任何大小不超过 5 的物块可以被放置，<code>x = 2</code>&nbsp;之前任何大小不超过 2 的物块可以被放置。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= 15 * 10<sup>4</sup></code></li>
	<li><code>2 &lt;= queries[i].length &lt;= 3</code></li>
	<li><code>1 &lt;= queries[i][0] &lt;= 2</code></li>
	<li><code>1 &lt;= x, sz &lt;= min(5 * 10<sup>4</sup>, 3 * queries.length)</code></li>
	<li>输入保证操作 1 中，<code>x</code>&nbsp;处不会有障碍物。</li>
	<li>输入保证至少有一个操作类型 2 。</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组 + 有序集合

> **思考**
>
> 障碍只增不减，询问某前缀内能否放下长 $sz$ 的块。在线对每个询问扫空隙是 $O(q^2)$。
>
> 倒序处理可把「插入障碍」变成「删除障碍」，删除只会使空隙变大。树状数组维护「以某坐标为右端的空隙」的前缀最大值。
>
> 先把全部障碍（加哨兵）放进有序集合并写入空隙，再倒序：询问时看 $x$ 左侧最大空隙与尾巴 $x-\textit{pre}$；删除时把后继空隙更新为 $\textit{nxt}-\textit{pre}$。答案再反转回原序。

障碍物只会增加，因此可以离线倒序处理询问，将「加入障碍物」转化为「删除障碍物」。删除后相邻空隙只会变大，而树状数组可以高效维护前缀最大值。

我们先将所有障碍物放入有序集合，并在两端加入哨兵 $0$ 和 $m+1$（ $m$ 为出现过的最大坐标）。对每一对相邻障碍物 $x_1, x_2$，在树状数组的 $x_2$ 位置更新空隙长度 $x_2 - x_1$。

然后倒序遍历询问：

- 类型 $2$：找到不超过 $x$ 的最后一个障碍物 $\textit{pre}$。若 $[0, \textit{pre}]$ 内的最大空隙或尾部落在 $(\textit{pre}, x]$ 的空隙不小于 $sz$，则可以放置物块。
- 类型 $1$：删除障碍物 $x$，并将后继 $\textit{nxt}$ 处的空隙更新为 $\textit{nxt} - \textit{pre}$。

时间复杂度 $O(q \log m)$，空间复杂度 $O(m)$。其中 $q$ 是询问数， $m$ 是坐标的最大值。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree + Ordered Set

> **Thinking**
>
> Obstacles are inserted only, and a query asks whether a block of size $sz$ fits in $[0,x]$. Scanning gaps online is $O(q^2)$.
>
> Reversed time turns insertions into deletions, which only enlarge gaps. A Fenwick tree can store prefix maxima of gap lengths keyed by the right endpoint.
>
> Load every obstacle plus sentinels, write gaps, then go backward: a query checks the prefix maximum up to $\textit{pre}$ and the tail $x-\textit{pre}$; a deletion updates the successor gap to $\textit{nxt}-\textit{pre}$. Reverse the collected answers.

Obstacles are only inserted, so we can process the queries offline in reverse and turn "insert an obstacle" into "delete an obstacle". After a deletion the adjacent gap only grows, and a Fenwick tree can maintain prefix maxima.

Put all obstacles into an ordered set, and add sentinels $0$ and $m+1$, where $m$ is the maximum coordinate. For every pair of neighboring obstacles $x_1, x_2$, update index $x_2$ in the Fenwick tree with the gap $x_2 - x_1$.

Then scan the queries from back to front:

- Type $2$: find the last obstacle $\textit{pre} \le x$. The block can be placed if the maximum gap in $[0, \textit{pre}]$ or the tail gap $(\textit{pre}, x]$ is at least $sz$.
- Type $1$: delete obstacle $x$, and update the gap at its successor $\textit{nxt}$ to $\textit{nxt} - \textit{pre}$.

The time complexity is $O(q \log m)$, and the space complexity is $O(m)$, where $q$ is the number of queries and $m$ is the maximum coordinate.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入离线操作序列 queries"]) --> A["加入全部障碍与哨兵算初始空隙"]
    A --> B["将空隙写入树状数组维护前缀最大"]
    B --> C["倒序遍历每条查询"]
    C --> D{"操作类型为放置查询?"}
    D -->|"是"| E["查询 x 左侧最大空隙与 x - pre 是否 ≥ sz"]
    D -->|"否"| F["从有序集合删障碍并更新 nxt 空隙为 nxt - pre"]
    E --> C
    F --> C
    C --> Z(["反转答案序列并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3161 Block Placement Queries.js](./3161%20Block%20Placement%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/block-placement-queries/description/
 */

/**
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var getResults = function(queries) {
  let m = 0;
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][1] > m) m = queries[i][1];
  }

  const size = m + 1;
  const isObs = new Uint8Array(size + 1);
  isObs[0] = 1;
  isObs[size] = 1;
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][0] === 1) isObs[queries[i][1]] = 1;
  }

  const prevObs = new Int32Array(size + 1);
  const nextObs = new Int32Array(size + 1);
  const parent = new Int32Array(size + 1);
  const bit = new Int32Array(size + 1);

  function bitUpdate(x, v) {
    while (x <= size) {
      if (v > bit[x]) bit[x] = v;
      x += x & -x;
    }
  }

  function bitQuery(x) {
    let mx = 0;
    while (x > 0) {
      if (bit[x] > mx) mx = bit[x];
      x -= x & -x;
    }
    return mx;
  }

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }

  let last = 0;
  parent[0] = 0;
  for (let i = 1; i <= size; i++) {
    if (isObs[i]) {
      prevObs[i] = last;
      nextObs[last] = i;
      bitUpdate(i, i - last);
      parent[i] = i;
      last = i;
    } else {
      parent[i] = last;
    }
  }

  const ans = [];
  for (let i = queries.length - 1; i >= 0; i--) {
    const q = queries[i];
    const x = q[1];
    if (q[0] === 1) {
      const p = prevObs[x];
      const nx = nextObs[x];
      bitUpdate(nx, nx - p);
      nextObs[p] = nx;
      prevObs[nx] = p;
      parent[x] = p;
    } else {
      const p = find(x);
      ans.push(bitQuery(p) >= q[2] || x - p >= q[2]);
    }
  }
  ans.reverse();
  return ans;
};
```

### Go

> 源码：[3161 Block Placement Queries.go](./3161%20Block%20Placement%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/block-placement-queries/description/

func getResults(queries [][]int) []bool {
	m := 0
	for _, q := range queries {
		m = max(m, q[1])
	}
	st := redblacktree.New[int, struct{}]()
	st.Put(0, struct{}{})
	st.Put(m+1, struct{}{})
	for _, q := range queries {
		if q[0] == 1 {
			st.Put(q[1], struct{}{})
		}
	}
	tree := newBinaryIndexedTree(m + 1)
	it := st.Iterator()
	it.Next()
	pre := it.Key()
	for it.Next() {
		x := it.Key()
		tree.update(x, x-pre)
		pre = x
	}
	ans := []bool{}
	for i := len(queries) - 1; i >= 0; i-- {
		q := queries[i]
		x := q[1]
		if q[0] == 1 {
			nxt, _ := st.Ceiling(x + 1)
			p, _ := st.Floor(x - 1)
			st.Remove(x)
			tree.update(nxt.Key, nxt.Key-p.Key)
		} else {
			node, _ := st.Floor(x)
			p := node.Key
			ans = append(ans, tree.query(p) >= q[2] || x-p >= q[2])
		}
	}
	slices.Reverse(ans)
	return ans
}

type binaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *binaryIndexedTree {
	return &binaryIndexedTree{n: n, c: make([]int, n+1)}
}

func (t *binaryIndexedTree) update(x, v int) {
	for x <= t.n {
		t.c[x] = max(t.c[x], v)
		x += x & -x
	}
}

func (t *binaryIndexedTree) query(x int) int {
	mx := 0
	for x > 0 {
		mx = max(mx, t.c[x])
		x -= x & -x
	}
	return mx
}
```

### Rust

> 源码：[3161 Block Placement Queries.rs](./3161%20Block%20Placement%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/block-placement-queries/description/

use std::collections::BTreeSet;

struct MaxBit {
    n: usize,
    c: Vec<i32>,
}

impl MaxBit {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i32) {
        while x <= self.n {
            self.c[x] = self.c[x].max(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut mx = 0;
        while x > 0 {
            mx = mx.max(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        mx
    }
}

impl Solution {
    pub fn get_results(queries: Vec<Vec<i32>>) -> Vec<bool> {
        let mut m = 0;
        for q in &queries {
            m = m.max(q[1]);
        }

        let mut st = BTreeSet::new();
        st.insert(0);
        st.insert(m + 1);
        for q in &queries {
            if q[0] == 1 {
                st.insert(q[1]);
            }
        }

        let mut tree = MaxBit::new((m + 1) as usize);
        let mut pre = 0;
        for &x in &st {
            if x > 0 {
                tree.update(x as usize, x - pre);
                pre = x;
            }
        }

        let mut ans = Vec::new();
        for q in queries.iter().rev() {
            let x = q[1];
            if q[0] == 1 {
                let nxt = *st.range((x + 1)..).next().unwrap();
                let p = *st.range(..x).next_back().unwrap();
                st.remove(&x);
                tree.update(nxt as usize, nxt - p);
            } else {
                let p = *st.range(..=x).next_back().unwrap();
                ans.push(tree.query(p as usize) >= q[2] || x - p >= q[2]);
            }
        }
        ans.reverse();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3161](https://leetcode.cn/problems/block-placement-queries/description/) · [LeetCode #3161](https://leetcode.com/problems/block-placement-queries/description/)。
