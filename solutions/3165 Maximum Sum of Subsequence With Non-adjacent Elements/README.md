# [3165. 不包含相邻元素的子序列的最大和 (Maximum Sum of Subsequence With Non-adjacent Elements)](https://leetcode.cn/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`分治`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/) | 源码：[JavaScript](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.js) · [Go](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.go) · [Rust](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个二维数组 <code>queries</code>，其中 <code>queries[i] = [pos<sub>i</sub>, x<sub>i</sub>]</code>。</p>

<p>对于每个查询 <code>i</code>，首先将 <code>nums[pos<sub>i</sub>]</code> 设置为 <code>x<sub>i</sub></code>，然后计算查询 <code>i</code> 的答案，该答案为 <code>nums</code> 中 <strong>不包含相邻元素 </strong>的 <span data-keyword="subsequence-array">子序列</span> 的 <strong>最大 </strong>和。</p>

<p>返回所有查询的答案之和。</p>

<p>由于最终答案可能非常大，返回其对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p><strong>子序列</strong> 是指从另一个数组中删除一些或不删除元素而不改变剩余元素顺序得到的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,5,9], queries = [[1,-2],[0,-3]]</span></p>

<p><strong>输出：</strong><span class="example-io">21</span></p>

<p><strong>解释：</strong><br />
执行第 1 个查询后，<code>nums = [3,-2,9]</code>，不包含相邻元素的子序列的最大和为 <code>3 + 9 = 12</code>。<br />
执行第 2 个查询后，<code>nums = [-3,-2,9]</code>，不包含相邻元素的子序列的最大和为 9 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [0,-1], queries = [[0,-5]]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong><br />
执行第 1 个查询后，<code>nums = [-5,-1]</code>，不包含相邻元素的子序列的最大和为 0（选择空子序列）。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i] == [pos<sub>i</sub>, x<sub>i</sub>]</code></li>
	<li><code>0 &lt;= pos<sub>i</sub> &lt;= nums.length - 1</code></li>
	<li><code>-10<sup>5</sup> &lt;= x<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 每次改一个位置后求不相邻子序列的最大和，询问多达 $10^5$。每次重做线性 DP 是 $O(nq)$。
>
> 不相邻选取在线段合并时只需区分左右端点是否被选，四个状态 $s_{00},s_{01},s_{10},s_{11}$ 即可拼出父区间。
>
> 建树后单点修改并查询整段的 $s_{11}$（可选两端）。每次询问累加该值并对 $10^9+7$ 取模。

根据题目描述，我们需要进行多次单点修改和区间查询，这种场景下，我们考虑使用线段树来解决。

首先，我们定义一个 $\textit{Node}$ 类，用于存储线段树的节点信息，包括左右端点 $l$ 和 $r$，以及四个状态值 $s_{00}$, $s_{01}$, $s_{10}$ 和 $s_{11}$。其中：

- $s_{00}$ 表示不包含当前节点左右端点的子序列的最大和；
- $s_{01}$ 表示不包含当前节点左端点的子序列的最大和；
- $s_{10}$ 表示不包含当前节点右端点的子序列的最大和；
- $s_{11}$ 表示包含当前节点左右端点的子序列的最大和。

接着，我们定义一个 $\textit{SegmentTree}$ 类，用于构建线段树。在构建线段树的过程中，我们需要递归地构建左右子树，并根据左右子树的状态值来更新当前节点的状态值。

在主函数中，我们首先根据给定的数组 $\textit{nums}$ 构建线段树，并对每个查询进行处理。对于每个查询，我们首先进行单点修改，然后查询整个区间的状态值，并将结果累加到答案中。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n)$。其中 $n$ 表示数组 $\textit{nums}$ 的长度，而 $q$ 表示查询的次数。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> After each point update the maximum non-adjacent subsequence sum is required. Recomputing linear DP per query is $O(nq)$.
>
> When merging segments it is enough to know whether each endpoint is taken, giving four states $s_{00},s_{01},s_{10},s_{11}$.
>
> Build a segment tree, apply each assignment, and query $s_{11}$ on the whole range. Sum those answers modulo $10^9+7$.

According to the problem description, we need to perform multiple point updates and range queries. In this scenario, we consider using a segment tree to solve the problem.

First, we define a $\textit{Node}$ class to store the information of the segment tree nodes, including the left and right endpoints $l$ and $r$, as well as four state values $s_{00}$, $s_{01}$, $s_{10}$, and $s_{11}$. Specifically:

- $s_{00}$ represents the maximum sum of the subsequence that does not include the left and right endpoints of the current node;
- $s_{01}$ represents the maximum sum of the subsequence that does not include the left endpoint of the current node;
- $s_{10}$ represents the maximum sum of the subsequence that does not include the right endpoint of the current node;
- $s_{11}$ represents the maximum sum of the subsequence that includes the left and right endpoints of the current node.

Next, we define a $\textit{SegmentTree}$ class to construct the segment tree. During the construction of the segment tree, we need to recursively build the left and right subtrees and update the state values of the current node based on the state values of the left and right subtrees.

In the main function, we first construct the segment tree based on the given array $\textit{nums}$ and process each query. For each query, we first perform a point update, then query the state values of the entire range, and accumulate the result into the answer.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n)$, where $n$ represents the length of the array $\textit{nums}$, and $q$ represents the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["构建线段树, 节点维护 s00,s01,s10,s11"]
    A --> B["读取修改操作 (pos, x)"]
    B --> C["单点更新叶子节点 s11 = max(0, x)"]
    C --> D["自底向上按不相邻规则合并左右区间"]
    D --> E["累加根节点 tr[1].s11 取模 10^9+7"]
    E --> B
    B --> Z(["返回总和结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3165 Maximum Sum of Subsequence With Non-adjacent Elements.js](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/
 */

class Node {
    l;
    r;
    s00 = 0;
    s01 = 0;
    s10 = 0;
    s11 = 0;
    constructor(l, r){
        this.l = l;
        this.r = r;
    }
}
class SegmentTree {
    tr;
    constructor(n){
        this.tr = Array(n * 4);
        this.build(1, 1, n);
    }
    build(u, l, r) {
        this.tr[u] = new Node(l, r);
        if (l === r) {
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid);
        this.build(u << 1 | 1, mid + 1, r);
    }
    query(u, l, r) {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u].s11;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        let ans = 0;
        if (r <= mid) {
            ans = this.query(u << 1, l, r);
        }
        if (l > mid) {
            ans = Math.max(ans, this.query(u << 1 | 1, l, r));
        }
        return ans;
    }
    pushup(u) {
        const left = this.tr[u << 1];
        const right = this.tr[u << 1 | 1];
        this.tr[u].s00 = Math.max(left.s00 + right.s10, left.s01 + right.s00);
        this.tr[u].s01 = Math.max(left.s00 + right.s11, left.s01 + right.s01);
        this.tr[u].s10 = Math.max(left.s10 + right.s10, left.s11 + right.s00);
        this.tr[u].s11 = Math.max(left.s10 + right.s11, left.s11 + right.s01);
    }
    modify(u, x, v) {
        if (this.tr[u].l === this.tr[u].r) {
            this.tr[u].s11 = Math.max(0, v);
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
}
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
function maximumSumSubsequence(nums, queries) {
    const n = nums.length;
    const tree = new SegmentTree(n);
    for(let i = 0; i < n; i++){
        tree.modify(1, i + 1, nums[i]);
    }
    let ans = 0;
    const mod = 1e9 + 7;
    for (const [i, x] of queries){
        tree.modify(1, i + 1, x);
        ans = (ans + tree.query(1, 1, n)) % mod;
    }
    return ans;
}
```

### Go

> 源码：[3165 Maximum Sum of Subsequence With Non-adjacent Elements.go](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/

type Node struct {
	l, r               int
	s00, s01, s10, s11 int
}

func NewNode(l, r int) *Node {
	return &Node{l: l, r: r, s00: 0, s01: 0, s10: 0, s11: 0}
}

type SegmentTree struct {
	tr []*Node
}

func NewSegmentTree(n int) *SegmentTree {
	tr := make([]*Node, n*4)
	tree := &SegmentTree{tr: tr}
	tree.build(1, 1, n)
	return tree
}

func (st *SegmentTree) build(u, l, r int) {
	st.tr[u] = NewNode(l, r)
	if l == r {
		return
	}
	mid := (l + r) >> 1
	st.build(u<<1, l, mid)
	st.build(u<<1|1, mid+1, r)
}

func (st *SegmentTree) query(u, l, r int) int {
	if st.tr[u].l >= l && st.tr[u].r <= r {
		return st.tr[u].s11
	}
	mid := (st.tr[u].l + st.tr[u].r) >> 1
	ans := 0
	if r <= mid {
		ans = st.query(u<<1, l, r)
	}
	if l > mid {
		ans = max(ans, st.query(u<<1|1, l, r))
	}
	return ans
}

func (st *SegmentTree) pushup(u int) {
	left := st.tr[u<<1]
	right := st.tr[u<<1|1]
	st.tr[u].s00 = max(left.s00+right.s10, left.s01+right.s00)
	st.tr[u].s01 = max(left.s00+right.s11, left.s01+right.s01)
	st.tr[u].s10 = max(left.s10+right.s10, left.s11+right.s00)
	st.tr[u].s11 = max(left.s10+right.s11, left.s11+right.s01)
}

func (st *SegmentTree) modify(u, x, v int) {
	if st.tr[u].l == st.tr[u].r {
		st.tr[u].s11 = max(0, v)
		return
	}
	mid := (st.tr[u].l + st.tr[u].r) >> 1
	if x <= mid {
		st.modify(u<<1, x, v)
	} else {
		st.modify(u<<1|1, x, v)
	}
	st.pushup(u)
}

func maximumSumSubsequence(nums []int, queries [][]int) (ans int) {
	n := len(nums)
	tree := NewSegmentTree(n)
	for i, x := range nums {
		tree.modify(1, i+1, x)
	}
	const mod int = 1e9 + 7
	for _, q := range queries {
		tree.modify(1, q[0]+1, q[1])
		ans = (ans + tree.query(1, 1, n)) % mod
	}
	return
}
```

### Rust

> 源码：[3165 Maximum Sum of Subsequence With Non-adjacent Elements.rs](./3165%20Maximum%20Sum%20of%20Subsequence%20With%20Non-adjacent%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/

#[derive(Clone, Copy, Default)]
struct SegNode {
    s00: i64,
    s01: i64,
    s10: i64,
    s11: i64,
}

struct SegmentTree {
    n: usize,
    tr: Vec<SegNode>,
}

impl SegmentTree {
    fn new(nums: &[i32]) -> Self {
        let n = nums.len();
        let mut st = Self {
            n,
            tr: vec![SegNode::default(); n * 4],
        };
        st.build(1, 0, n - 1, nums);
        st
    }

    fn build(&mut self, u: usize, l: usize, r: usize, nums: &[i32]) {
        if l == r {
            self.tr[u].s11 = (nums[l] as i64).max(0);
            return;
        }
        let mid = (l + r) >> 1;
        self.build(u << 1, l, mid, nums);
        self.build(u << 1 | 1, mid + 1, r, nums);
        self.pushup(u);
    }

    fn pushup(&mut self, u: usize) {
        let left = self.tr[u << 1];
        let right = self.tr[u << 1 | 1];
        self.tr[u] = SegNode {
            s00: (left.s00 + right.s10).max(left.s01 + right.s00),
            s01: (left.s00 + right.s11).max(left.s01 + right.s01),
            s10: (left.s10 + right.s10).max(left.s11 + right.s00),
            s11: (left.s10 + right.s11).max(left.s11 + right.s01),
        };
    }

    fn modify(&mut self, u: usize, l: usize, r: usize, pos: usize, val: i32) {
        if l == r {
            self.tr[u].s11 = (val as i64).max(0);
            return;
        }
        let mid = (l + r) >> 1;
        if pos <= mid {
            self.modify(u << 1, l, mid, pos, val);
        } else {
            self.modify(u << 1 | 1, mid + 1, r, pos, val);
        }
        self.pushup(u);
    }
}

impl Solution {
    pub fn maximum_sum_subsequence(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut tree = SegmentTree::new(&nums);
        let mut ans = 0i64;
        for q in queries {
            tree.modify(1, 0, tree.n - 1, q[0] as usize, q[1]);
            ans = (ans + tree.tr[1].s11) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3165](https://leetcode.cn/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/) · [LeetCode #3165](https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/)。
