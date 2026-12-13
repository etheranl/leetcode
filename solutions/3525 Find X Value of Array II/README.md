# [3525. 求出数组的 X 值 II (Find X Value of Array II)](https://leetcode.cn/problems/find-x-value-of-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-x-value-of-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-x-value-of-array-ii/description/) | 源码：[JavaScript](./3525%20Find%20X%20Value%20of%20Array%20II.js) · [Go](./3525%20Find%20X%20Value%20of%20Array%20II.go) · [Rust](./3525%20Find%20X%20Value%20of%20Array%20II.rs)

## 题目描述

<p>给你一个由&nbsp;<strong>正整数&nbsp;</strong>组成的数组 <code>nums</code> 和一个&nbsp;<strong>正整数</strong> <code>k</code>。同时给你一个二维数组 <code>queries</code>，其中 <code>queries[i] = [index<sub>i</sub>, value<sub>i</sub>, start<sub>i</sub>, x<sub>i</sub>]</code>。</p>

<p>你可以对 <code>nums</code> 执行&nbsp;<strong>一次&nbsp;</strong>操作，移除 <code>nums</code> 的任意&nbsp;<strong>后缀&nbsp;</strong>，使得&nbsp;<code>nums</code> 仍然<strong>非空</strong>。</p>

<p>给定一个 <code>x</code>，<code>nums</code> 的&nbsp;<strong>x值&nbsp;</strong>定义为执行以上操作后剩余元素的&nbsp;<strong>乘积&nbsp;</strong>除以 <code>k</code> 的&nbsp;<strong>余数&nbsp;</strong>为 <code>x</code>&nbsp;的方案数。</p>

<p>对于 <code>queries</code> 中的每个查询，你需要执行以下操作，然后确定 <code>x<sub>i</sub></code> 对应的 <code>nums</code> 的&nbsp;<strong>x值</strong>：</p>

<ul>
	<li>将 <code>nums[index<sub>i</sub>]</code> 更新为 <code>value<sub>i</sub></code>。仅这个更改在接下来的所有查询中保留。</li>
	<li><strong>移除&nbsp;</strong>前缀 <code>nums[0..(start<sub>i</sub> - 1)]</code>（<code>nums[0..(-1)]</code> 表示&nbsp;<strong>空前缀&nbsp;</strong>）。</li>
</ul>

<p>返回一个长度为 <code>queries.length</code> 的数组 <code>result</code>，其中 <code>result[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p>数组的一个&nbsp;<strong>前缀&nbsp;</strong>是从数组开始位置到任意位置的子数组。</p>

<p>数组的一个&nbsp;<strong>后缀&nbsp;</strong>是从数组中任意位置开始直到结束的子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中一段连续的元素序列。</p>

<p><strong>注意</strong>：操作中所选的前缀或后缀可以是&nbsp;<strong>空的&nbsp;</strong>。</p>

<p><strong>注意</strong>：x值在本题中与问题 I 有不同的定义。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5], k = 3, queries = [[2,2,0,2],[3,3,3,0],[0,1,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,2,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于查询 0，<code>nums</code> 变为 <code>[1, 2, 2, 4, 5]</code>&nbsp;。移除空前缀后，可选操作包括：
	<ul>
		<li>移除后缀 <code>[2, 4, 5]</code>&nbsp;，<code>nums</code> 变为 <code>[1, 2]</code>。</li>
		<li>不移除任何后缀。<code>nums</code> 保持为 <code>[1, 2, 2, 4, 5]</code>，乘积为 80，对 3 取余为 2。</li>
	</ul>
	</li>
	<li>对于查询 1，<code>nums</code> 变为 <code>[1, 2, 2, 3, 5]</code>&nbsp;。移除前缀 <code>[1, 2, 2]</code>&nbsp;后，可选操作包括：
	<ul>
		<li>不移除任何后缀，<code>nums</code> 为 <code>[3, 5]</code>。</li>
		<li>移除后缀 <code>[5]</code>&nbsp;，<code>nums</code> 为 <code>[3]</code>。</li>
	</ul>
	</li>
	<li>对于查询 2，<code>nums</code> 保持为 <code>[1, 2, 2, 3, 5]</code>&nbsp;。移除空前缀后。可选操作包括：
	<ul>
		<li>移除后缀 <code>[2, 2, 3, 5]</code>。<code>nums</code> 为 <code>[1]</code>。</li>
		<li>移除后缀 <code>[3, 5]</code>。<code>nums</code> 为 <code>[1, 2, 2]</code>。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4,8,16,32], k = 4, queries = [[0,2,0,2],[0,2,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于查询 0，<code>nums</code> 变为 <code>[2, 2, 4, 8, 16, 32]</code>。唯一可行的操作是：
	<ul>
		<li>移除后缀 <code>[2, 4, 8, 16, 32]</code>。</li>
	</ul>
	</li>
	<li>对于查询 1，<code>nums</code> 仍为 <code>[2, 2, 4, 8, 16, 32]</code>。没有任何操作能使余数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,1,1], k = 2, queries = [[2,1,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[5]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 5</code></li>
	<li><code>1 &lt;= queries.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>queries[i] == [index<sub>i</sub>, value<sub>i</sub>, start<sub>i</sub>, x<sub>i</sub>]</code></li>
	<li><code>0 &lt;= index<sub>i</sub> &lt;= nums.length - 1</code></li>
	<li><code>1 &lt;= value<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= nums.length - 1</code></li>
	<li><code>0 &lt;= x<sub>i</sub> &lt;= k - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 静态统计在单点修改与强制删除前缀后不再适用， $n$ 与询问次数都很大。 $k \le 5$，一段的有用信息是乘积模 $k$ 以及「从左端切掉后缀后各余数的方案数」。
>
> 将这些信息放进线段树结点并定义合并，即可在修改后查询 $[\textit{start}, n)$ 上目标余数的方案数。

每次询问先把 $\textit{nums}[\textit{index}]$ 改成 $\textit{value}$（该修改对后续询问保留），再强制去掉前缀 $\textit{nums}[0..\textit{start}-1]$。之后只能再删后缀，剩余部分是 $\textit{nums}[\textit{start}..n-1]$ 的某个非空前缀。因此询问等价于：统计区间 $[\textit{start}, n)$ 上有多少前缀的乘积模 $k$ 等于 $x$。

$k \le 5$。线段树每个结点维护：

- $\textit{prod}$：该区间全部元素之积模 $k$
- $\textit{cnt}[r]$：该区间自身有多少前缀的乘积模 $k$ 为 $r$

叶子： $a = \textit{nums}[i] \bmod k$， $\textit{prod} = a$， $\textit{cnt}[a] = 1$。

合并左右儿子 $L$、 $R$：

$$
P.\textit{prod} = (L.\textit{prod} \times R.\textit{prod}) \bmod k
$$

完全落在左段的前缀直接累加 $L.\textit{cnt}$；跨过左段再取右段前缀的，余数为 $(L.\textit{prod} \times r) \bmod k$，个数为 $R.\textit{cnt}[r]$。

单点修改后查询 $[\textit{start}+1, n]$（下标从 $1$ 开始）的 $\textit{cnt}[x]$。查询合并必须先左后右。

时间复杂度 $O((n + q)k \log n)$，空间复杂度 $O(nk)$。其中 $n$ 是数组长度， $q$ 是询问次数。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> The static count from the previous problem does not survive point updates and a forced prefix deletion. $k \le 5$, so a segment only needs its product modulo $k$ and the number of ways each remainder arises after dropping a suffix.
>
> Store that payload in a segment tree and define a merge. After each update, query the target remainder on $[\textit{start}, n)$.

Each query first sets $\textit{nums}[\textit{index}]$ to $\textit{value}$ (the update persists), then drops the prefix $\textit{nums}[0..\textit{start}-1]$. After that we may only drop a suffix, so the remainder is a non-empty prefix of $\textit{nums}[\textit{start}..n-1]$. The query therefore counts how many prefixes of $[\textit{start}, n)$ have product congruent to $x$ modulo $k$.

Since $k \le 5$, each segment-tree node stores:

- $\textit{prod}$: the product of the whole segment modulo $k$
- $\textit{cnt}[r]$: how many prefixes of this segment have product $r$ modulo $k$

A leaf with $a = \textit{nums}[i] \bmod k$ has $\textit{prod} = a$ and $\textit{cnt}[a] = 1$.

Merging left and right children $L$ and $R$:

$$
P.\textit{prod} = (L.\textit{prod} \times R.\textit{prod}) \bmod k
$$

Prefixes lying entirely in $L$ copy $L.\textit{cnt}$. Prefixes that take all of $L$ and then a prefix of $R$ contribute $R.\textit{cnt}[r]$ to remainder $(L.\textit{prod} \times r) \bmod k$.

After a point update, query $\textit{cnt}[x]$ on $[\textit{start}+1, n]$ (1-indexed). Merges during a query must combine left then right.

The time complexity is $O((n + q)k \log n)$, and the space complexity is $O(nk)$, where $n$ is the array length and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、k 与查询 queries"]) --> A["建线段树维护区间总积与前缀余数计数"]
    A --> B["读取本次查询修改与起始下标 start"]
    B --> C["单点更新线段树节点值并向上合并"]
    C --> D["在区间 [start, n - 1] 查询目标余数计数"]
    D --> E["将结果写入答案数组"]
    E --> Z(["返回全部查询答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3525 Find X Value of Array II.js](./3525%20Find%20X%20Value%20of%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-x-value-of-array-ii/description/
 */

class Node {
    l;
    r;
    prod;
    cnt;
    constructor(l, r, k){
        this.l = l;
        this.r = r;
        this.prod = 1;
        this.cnt = Array(k).fill(0);
    }
}
class SegmentTree {
    k;
    tr;
    constructor(nums, k){
        this.k = k;
        this.tr = Array(nums.length << 2);
        this.build(1, 1, nums.length, nums);
    }
    merge(a, b) {
        const c = new Node(0, 0, this.k);
        c.prod = a.prod * b.prod % this.k;
        c.cnt = a.cnt.slice();
        for(let r = 0; r < this.k; ++r){
            c.cnt[a.prod * r % this.k] += b.cnt[r];
        }
        return c;
    }
    pushup(u) {
        const p = this.merge(this.tr[u << 1], this.tr[u << 1 | 1]);
        this.tr[u].prod = p.prod;
        this.tr[u].cnt = p.cnt;
    }
    build(u, l, r, nums) {
        this.tr[u] = new Node(l, r, this.k);
        if (l === r) {
            const v = nums[l - 1] % this.k;
            this.tr[u].prod = v;
            this.tr[u].cnt[v] = 1;
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid, nums);
        this.build(u << 1 | 1, mid + 1, r, nums);
        this.pushup(u);
    }
    modify(u, x, v) {
        if (this.tr[u].l === this.tr[u].r) {
            v %= this.k;
            this.tr[u].prod = v;
            this.tr[u].cnt.fill(0);
            this.tr[u].cnt[v] = 1;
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
    query(u, l, r) {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u];
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (r <= mid) {
            return this.query(u << 1, l, r);
        }
        if (l > mid) {
            return this.query(u << 1 | 1, l, r);
        }
        return this.merge(this.query(u << 1, l, r), this.query(u << 1 | 1, l, r));
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
function resultArray(nums, k, queries) {
    const n = nums.length;
    const tree = new SegmentTree(nums, k);
    const ans = [];
    for (const [idx, val, start, x] of queries){
        tree.modify(1, idx + 1, val);
        ans.push(tree.query(1, start + 1, n).cnt[x]);
    }
    return ans;
}
```

### Go

> 源码：[3525 Find X Value of Array II.go](./3525%20Find%20X%20Value%20of%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-x-value-of-array-ii/description/

type node struct {
	l, r, prod int
	cnt        []int
}

type segmentTree struct {
	k  int
	tr []*node
}

func newSegmentTree(nums []int, k int) *segmentTree {
	n := len(nums)
	tr := make([]*node, n<<2)
	t := &segmentTree{k, tr}
	t.build(1, 1, n, nums)
	return t
}

func (t *segmentTree) merge(a, b *node) *node {
	c := &node{prod: a.prod * b.prod % t.k, cnt: make([]int, t.k)}
	copy(c.cnt, a.cnt)
	for r, v := range b.cnt {
		c.cnt[a.prod*r%t.k] += v
	}
	return c
}

func (t *segmentTree) pushup(u int) {
	p := t.merge(t.tr[u<<1], t.tr[u<<1|1])
	t.tr[u].prod = p.prod
	copy(t.tr[u].cnt, p.cnt)
}

func (t *segmentTree) build(u, l, r int, nums []int) {
	t.tr[u] = &node{l: l, r: r, prod: 1, cnt: make([]int, t.k)}
	if l == r {
		v := nums[l-1] % t.k
		t.tr[u].prod = v
		t.tr[u].cnt[v] = 1
		return
	}
	mid := (l + r) >> 1
	t.build(u<<1, l, mid, nums)
	t.build(u<<1|1, mid+1, r, nums)
	t.pushup(u)
}

func (t *segmentTree) modify(u, x, v int) {
	if t.tr[u].l == t.tr[u].r {
		v %= t.k
		t.tr[u].prod = v
		for i := range t.tr[u].cnt {
			t.tr[u].cnt[i] = 0
		}
		t.tr[u].cnt[v] = 1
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

func (t *segmentTree) query(u, l, r int) *node {
	if t.tr[u].l >= l && t.tr[u].r <= r {
		return t.tr[u]
	}
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	if r <= mid {
		return t.query(u<<1, l, r)
	}
	if l > mid {
		return t.query(u<<1|1, l, r)
	}
	return t.merge(t.query(u<<1, l, r), t.query(u<<1|1, l, r))
}

func resultArray(nums []int, k int, queries [][]int) []int {
	n := len(nums)
	tree := newSegmentTree(nums, k)
	ans := make([]int, len(queries))
	for i, q := range queries {
		tree.modify(1, q[0]+1, q[1])
		ans[i] = tree.query(1, q[2]+1, n).cnt[q[3]]
	}
	return ans
}
```

### Rust

> 源码：[3525 Find X Value of Array II.rs](./3525%20Find%20X%20Value%20of%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-x-value-of-array-ii/description/

impl Solution {
    pub fn result_array(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let ku = k as usize;
        let n = nums.len();

        #[derive(Clone)]
        struct Node {
            prod: usize,
            cnt: Vec<i32>,
        }

        let merge = |a: &Node, b: &Node| -> Node {
            let mut cnt = a.cnt.clone();
            for r in 0..ku {
                cnt[a.prod * r % ku] += b.cnt[r];
            }
            Node {
                prod: a.prod * b.prod % ku,
                cnt,
            }
        };

        let id = || Node {
            prod: 1,
            cnt: vec![0; ku],
        };

        let mut tr = vec![id(); 2 * n];
        for i in 0..n {
            let v = nums[i].rem_euclid(k) as usize;
            tr[n + i].prod = v;
            tr[n + i].cnt[v] = 1;
        }
        for i in (1..n).rev() {
            tr[i] = merge(&tr[i << 1], &tr[i << 1 | 1]);
        }

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let mut pos = q[0] as usize + n;
            let v = q[1].rem_euclid(k) as usize;
            tr[pos].prod = v;
            tr[pos].cnt.fill(0);
            tr[pos].cnt[v] = 1;
            while pos > 1 {
                pos >>= 1;
                tr[pos] = merge(&tr[pos << 1], &tr[pos << 1 | 1]);
            }

            let mut l = q[2] as usize + n;
            let mut r = 2 * n;
            let mut res_l = id();
            let mut res_r = id();
            while l < r {
                if l & 1 == 1 {
                    res_l = merge(&res_l, &tr[l]);
                    l += 1;
                }
                if r & 1 == 1 {
                    r -= 1;
                    res_r = merge(&tr[r], &res_r);
                }
                l >>= 1;
                r >>= 1;
            }
            let res = merge(&res_l, &res_r);
            ans.push(res.cnt[q[3] as usize]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3525](https://leetcode.cn/problems/find-x-value-of-array-ii/description/) · [LeetCode #3525](https://leetcode.com/problems/find-x-value-of-array-ii/description/)。
