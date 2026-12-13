# [2940. 找到 Alice 和 Bob 可以相遇的建筑 (Find Building Where Alice and Bob Can Meet)](https://leetcode.cn/problems/find-building-where-alice-and-bob-can-meet/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`树状数组`、`线段树`、`数组`、`二分查找`、`单调栈`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-building-where-alice-and-bob-can-meet/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/) | 源码：[JavaScript](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.js) · [Go](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.go) · [Rust](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的正整数数组&nbsp;<code>heights</code>&nbsp;，其中&nbsp;<code>heights[i]</code>&nbsp;表示第 <code>i</code>&nbsp;栋建筑的高度。</p>

<p>如果一个人在建筑&nbsp;<code>i</code>&nbsp;，且存在&nbsp;<code>i &lt; j</code>&nbsp;的建筑&nbsp;<code>j</code>&nbsp;满足&nbsp;<code>heights[i] &lt; heights[j]</code>&nbsp;，那么这个人可以移动到建筑&nbsp;<code>j</code>&nbsp;。</p>

<p>给你另外一个数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;。第&nbsp;<code>i</code>&nbsp;个查询中，Alice 在建筑&nbsp;<code>a<sub>i</sub></code> ，Bob 在建筑&nbsp;<code>b<sub>i</sub></code><sub>&nbsp;</sub>。</p>

<p>请你能返回一个数组&nbsp;<code>ans</code>&nbsp;，其中&nbsp;<code>ans[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个查询中，Alice 和 Bob 可以相遇的&nbsp;<strong>最左边的建筑</strong>&nbsp;。如果对于查询&nbsp;<code>i</code>&nbsp;，Alice<em> </em>和<em> </em>Bob 不能相遇，令&nbsp;<code>ans[i]</code> 为&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>heights = [6,4,8,5,2,7], queries = [[0,1],[0,3],[2,4],[3,4],[2,2]]
<b>输出：</b>[2,5,-1,5,2]
<b>解释：</b>第一个查询中，Alice 和 Bob 可以移动到建筑 2 ，因为 heights[0] &lt; heights[2] 且 heights[1] &lt; heights[2] 。
第二个查询中，Alice 和 Bob 可以移动到建筑 5 ，因为 heights[0] &lt; heights[5] 且 heights[3] &lt; heights[5] 。
第三个查询中，Alice 无法与 Bob 相遇，因为 Alice 不能移动到任何其他建筑。
第四个查询中，Alice 和 Bob 可以移动到建筑 5 ，因为 heights[3] &lt; heights[5] 且 heights[4] &lt; heights[5] 。
第五个查询中，Alice 和 Bob 已经在同一栋建筑中。
对于 ans[i] != -1 ，ans[i] 是 Alice 和 Bob 可以相遇的建筑中最左边建筑的下标。
对于 ans[i] == -1 ，不存在 Alice 和 Bob 可以相遇的建筑。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>heights = [5,3,8,2,6,1,4,6], queries = [[0,7],[3,5],[5,2],[3,0],[1,6]]
<b>输出：</b>[7,6,-1,4,6]
<strong>解释：</strong>第一个查询中，Alice 可以直接移动到 Bob 的建筑，因为 heights[0] &lt; heights[7] 。
第二个查询中，Alice 和 Bob 可以移动到建筑 6 ，因为 heights[3] &lt; heights[6] 且 heights[5] &lt; heights[6] 。
第三个查询中，Alice 无法与 Bob 相遇，因为 Bob 不能移动到任何其他建筑。
第四个查询中，Alice 和 Bob 可以移动到建筑 4 ，因为 heights[3] &lt; heights[4] 且 heights[0] &lt; heights[4] 。
第五个查询中，Alice 可以直接移动到 Bob 的建筑，因为 heights[1] &lt; heights[6] 。
对于 ans[i] != -1 ，ans[i] 是 Alice 和 Bob 可以相遇的建筑中最左边建筑的下标。
对于 ans[i] == -1 ，不存在 Alice 和 Bob 可以相遇的建筑。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= heights.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= heights[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= heights.length - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 两人要走到某一栋 $j \ge \max(a,b)$ 且严格高于较矮者（若较矮者就在右侧且已更矮，则可直接在右侧会面）。在线对每个询问扫右侧不可行， $q$ 与 $n$ 均为 $5 \times 10^4$。
>
> 将询问按右端点从大到小处理，指针 $j$ 把 $r$ 右侧的楼插入树状数组：下标为离散化后的「高度后缀」，值是最小下标。查询「高度大于 $\textit{heights}[l]$ 的最小下标」即为会面楼。

我们不妨记 $\textit{queries}[i] = [l_i, r_i]$，其中 $l_i \le r_i$。如果 $l_i = r_i$ 或者 $\textit{heights}[l_i] \lt \textit{heights}[r_i]$，那么答案就是 $r_i$。否则，我们需要在所有满足 $j \gt r_i$，且 $\textit{heights}[j] \gt \textit{heights}[l_i]$ 的 $j$ 中找到最小的 $j$。

我们可以将 $\textit{queries}$ 按照 $r_i$ 从大到小排序，用一个指针 $j$ 指向当前遍历到的 $\textit{heights}$ 的下标。

接下来，我们遍历每个查询 $\textit{queries}[i] = (l, r)$，对于当前查询，如果 $j \gt r$，那么我们循环将 $\textit{heights}[j]$ 插入树状数组中。树状数组维护的是后缀高度（离散化后的高度）的下标的最小值。然后，我们判断是否满足 $l = r$ 或者 $\textit{heights}[l] \lt \textit{heights}[r]$，如果满足，那么当前查询的答案就是 $r$，否则，我们在树状数组中查询 $\textit{heights}[l]$ 的下标的最小值，即为当前查询的答案。

时间复杂度 $O((n + m) \log n + m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为 $\textit{heights}$ 和 $\textit{queries}$ 的长度。

相似题目：

- [2736. 最大和查询](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2736.Maximum%20Sum%20Queries/README.md)

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> They meet at some $j \ge \max(a,b)$ strictly taller than the shorter one (or simply at the right building when it is already taller). Scanning the suffix per query is too slow for $n,q \le 5 \times 10^4$.
>
> Process queries by decreasing right endpoint and insert buildings to the right of $r$ into a Fenwick tree keyed by compressed height and storing the smallest index. A query for the smallest index taller than $\textit{heights}[l]$ is the meeting building.

Let's denote $\textit{queries}[i] = [l_i, r_i]$, where $l_i \le r_i$. If $l_i = r_i$ or $\textit{heights}[l_i] < \textit{heights}[r_i]$, then the answer is $r_i$. Otherwise, we need to find the smallest $j$ among all $j > r_i$ and $\textit{heights}[j] > \textit{heights}[l_i]$.

We can sort $\textit{queries}$ in descending order of $r_i$, and use a pointer $j$ to point to the current index of $\textit{heights}$ being traversed.

Next, we traverse each query $\textit{queries}[i] = (l, r)$. For the current query, if $j > r$, then we loop to insert $\textit{heights}[j]$ into the binary indexed tree. The binary indexed tree maintains the minimum index of the suffix height (after discretization). Then, we judge whether $l = r$ or $\textit{heights}[l] < \textit{heights}[r]$. If it is, then the answer to the current query is $r$. Otherwise, we query the minimum index of $\textit{heights}[l]$ in the binary indexed tree, which is the answer to the current query.

The time complexity is $O((n + m) \log n + m \log m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{heights}$ and $\textit{queries}$ respectively.

Similar problems:

- [2736. Maximum Sum Queries](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2736.Maximum%20Sum%20Queries/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 heights 与询问 queries"]) --> A["规范 l ≤ r 并直接回答同栋或右侧严格更高者"]
    A --> B["其余询问按 r 降序排列并初始化最小树状数组"]
    B --> C["指针 j 从右向左将楼高后缀插入树状数组"]
    C --> D["查询高度严格大于 heights[l] 的最小楼号"]
    D --> E{"所有询问处理完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回全部询问答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2940 Find Building Where Alice and Bob Can Meet.js](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/
 */

class BinaryIndexedTree {
    n;
    c;
    inf = 1 << 30;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(this.inf);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.min(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mi = this.inf;
        while(x > 0){
            mi = Math.min(mi, this.c[x]);
            x -= x & -x;
        }
        return mi === this.inf ? -1 : mi;
    }
}
/**
 * @param {number[]} heights
 * @param {number[][]} queries
 * @return {number[]}
 */
function leftmostBuildingQueries(heights, queries) {
    const n = heights.length;
    const m = queries.length;
    for (const q of queries){
        if (q[0] > q[1]) {
            [q[0], q[1]] = [
                q[1],
                q[0]
            ];
        }
    }
    const idx = Array(m).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>queries[j][1] - queries[i][1]);
    const tree = new BinaryIndexedTree(n);
    const ans = Array(m).fill(-1);
    const s = [
        ...heights
    ];
    s.sort((a, b)=>a - b);
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (s[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    let j = n - 1;
    for (const i of idx){
        const [l, r] = queries[i];
        while(j > r){
            const k = n - search(heights[j]) + 1;
            tree.update(k, j);
            --j;
        }
        if (l === r || heights[l] < heights[r]) {
            ans[i] = r;
        } else {
            const k = n - search(heights[l]);
            ans[i] = tree.query(k);
        }
    }
    return ans;
}
```

### Go

> 源码：[2940 Find Building Where Alice and Bob Can Meet.go](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.go)

```go
// @desc see:https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/

const inf int = 1 << 30

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) BinaryIndexedTree {
	c := make([]int, n+1)
	for i := range c {
		c[i] = inf
	}
	return BinaryIndexedTree{n: n, c: c}
}

func (bit *BinaryIndexedTree) update(x, v int) {
	for x <= bit.n {
		bit.c[x] = min(bit.c[x], v)
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	mi := inf
	for x > 0 {
		mi = min(mi, bit.c[x])
		x -= x & -x
	}
	if mi == inf {
		return -1
	}
	return mi
}

func leftmostBuildingQueries(heights []int, queries [][]int) []int {
	n, m := len(heights), len(queries)
	for _, q := range queries {
		if q[0] > q[1] {
			q[0], q[1] = q[1], q[0]
		}
	}
	idx := make([]int, m)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return queries[idx[j]][1] < queries[idx[i]][1] })
	s := make([]int, n)
	copy(s, heights)
	sort.Ints(s)
	ans := make([]int, m)
	tree := NewBinaryIndexedTree(n)
	j := n - 1
	for _, i := range idx {
		l, r := queries[i][0], queries[i][1]
		for ; j > r; j-- {
			k := n - sort.SearchInts(s, heights[j]) + 1
			tree.update(k, j)
		}
		if l == r || heights[l] < heights[r] {
			ans[i] = r
		} else {
			k := n - sort.SearchInts(s, heights[l])
			ans[i] = tree.query(k)
		}
	}
	return ans
}
```

### Rust

> 源码：[2940 Find Building Where Alice and Bob Can Meet.rs](./2940%20Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet.rs)

```rust
// @desc see:https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    const INF: i32 = 1 << 30;

    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![Self::INF; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i32) {
        while x <= self.n {
            self.c[x] = self.c[x].min(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut mi = Self::INF;
        while x > 0 {
            mi = mi.min(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        if mi == Self::INF {
            -1
        } else {
            mi
        }
    }
}

impl Solution {
    pub fn leftmost_building_queries(heights: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = heights.len();
        let m = queries.len();
        let qs: Vec<(usize, usize)> = queries
            .into_iter()
            .map(|q| (q[0].min(q[1]) as usize, q[0].max(q[1]) as usize))
            .collect();
        let mut idx: Vec<usize> = (0..m).collect();
        idx.sort_unstable_by(|&i, &j| qs[j].1.cmp(&qs[i].1));
        let mut s = heights.clone();
        s.sort_unstable();
        let mut ans = vec![0i32; m];
        let mut tree = BinaryIndexedTree::new(n);
        let mut j = n - 1;
        for i in idx {
            let (l, r) = qs[i];
            while j > r {
                let k = n - s.partition_point(|&v| v < heights[j]) + 1;
                tree.update(k, j as i32);
                j -= 1;
            }
            if l == r || heights[l] < heights[r] {
                ans[i] = r as i32;
            } else {
                let k = n - s.partition_point(|&v| v < heights[l]);
                ans[i] = tree.query(k);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2940](https://leetcode.cn/problems/find-building-where-alice-and-bob-can-meet/description/) · [LeetCode #2940](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/)。
