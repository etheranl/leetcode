# [2569. 更新数组后处理求和查询 (Handling Sum Queries After Update)](https://leetcode.cn/problems/handling-sum-queries-after-update/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/handling-sum-queries-after-update/description/) · [LeetCode 英文题面](https://leetcode.com/problems/handling-sum-queries-after-update/description/) | 源码：[JavaScript](./2569%20Handling%20Sum%20Queries%20After%20Update.js) · [Go](./2569%20Handling%20Sum%20Queries%20After%20Update.go) · [Rust](./2569%20Handling%20Sum%20Queries%20After%20Update.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，和一个二维数组&nbsp;<code>queries</code>&nbsp;表示一些操作。总共有 3 种类型的操作：</p>

<ol>
	<li>操作类型 1 为&nbsp;<code>queries[i]&nbsp;= [1, l, r]</code>&nbsp;。你需要将 <code>nums1</code>&nbsp;从下标&nbsp;<code>l</code>&nbsp;到下标 <code>r</code>&nbsp;的所有 <code>0</code>&nbsp;反转成 <code>1</code> 并且所有&nbsp;<code>1</code>&nbsp;反转成 <code>0</code>&nbsp;。<code>l</code>&nbsp;和 <code>r</code>&nbsp;下标都从 <strong>0</strong>&nbsp;开始。</li>
	<li>操作类型 2 为&nbsp;<code>queries[i]&nbsp;= [2, p, 0]</code>&nbsp;。对于&nbsp;<code>0 &lt;= i &lt; n</code>&nbsp;中的所有下标，令&nbsp;<code>nums2[i] =&nbsp;nums2[i]&nbsp;+ nums1[i]&nbsp;* p</code>&nbsp;。</li>
	<li>操作类型 3 为&nbsp;<code>queries[i]&nbsp;= [3, 0, 0]</code>&nbsp;。求&nbsp;<code>nums2</code>&nbsp;中所有元素的和。</li>
</ol>

<p>请你返回一个&nbsp;<em>数组</em>，包含&nbsp;<em>所有第三种操作类型&nbsp;</em>的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,0,1], nums2 = [0,0,0], queries = [[1,1,1],[2,1,0],[3,0,0]]
<b>输出：</b>[3]
<strong>解释：</strong>第一个操作后 nums1 变为 [1,1,1] 。第二个操作后，nums2 变成 [1,1,1] ，所以第三个操作的答案为 3 。所以返回 [3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums1 = [1], nums2 = [5], queries = [[2,0,0],[3,0,0]]
<b>输出：</b>[5]
<b>解释：</b>第一个操作后，nums2 保持不变为 [5] ，所以第二个操作的答案是 5 。所以返回 [5] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length,nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums1.length = nums2.length</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length = 3</code></li>
	<li><code>0 &lt;= l &lt;= r &lt;= nums1.length - 1</code></li>
	<li><code>0 &lt;= p &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= nums1[i] &lt;= 1</code></li>
	<li><code>0 &lt;= nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 三类操作： $\textit{nums1}$ 的区间 $0/1$ 翻转； $\textit{nums2}$ 整体加上 $p\times\sum \textit{nums1}$；查询 $\sum \textit{nums2}$。 $n,q\le 10^5$，不能对每次翻转扫区间。
>
> $\sum \textit{nums2}$ 只需一个变量： $\textit{nums1}$ 的区间和决定第二次操作的增量。线段树维护 $\textit{nums1}$ 的区间 $1$ 的个数，懒标记表示整段翻转，翻转后区间和变为长度减去原和。第三次操作把当前 $s$ 记下即可。

根据题目描述：

- 操作 $1$ 是把数组 $\textit{nums1}$ 的下标区间 $[l,..r]$ 的所有数反转，即把 $0$ 变成 $1$，把 $1$ 变成 $0$。
- 操作 $3$ 是求数组 $\textit{nums2}$ 的所有数之和。
- 操作 $2$ 是把数组 $\textit{nums2}$ 的所有数之和加上 $p$ 乘以数组 $\textit{nums1}$ 所有数之和，即 $\textit{sum}(\textit{nums2}) = \textit{sum}(\textit{nums2}) + p * \textit{sum}(\textit{nums1})$。

因此，我们实际上只需要维护数组 $\textit{nums1}$ 的区间和即可，我们可以通过线段树来实现。

我们定义线段树的每个节点为 `Node`，每个节点包含如下属性：

- `l`：节点的左端点，下标从 $1$ 开始。
- `r`：节点的右端点，下标从 $1$ 开始。
- `s`：节点的区间和。
- `lazy`：节点的懒标记。

线段树主要有以下几个操作：

- `build(u, l, r)`：建立线段树。
- `pushdown(u)`：下传懒标记。
- `pushup(u)`：用子节点的信息更新父节点的信息。
- `modify(u, l, r)`：修改区间和，本题中是反转区间中的每个数，那么区间和 $s = r - l + 1 - s$。
- `query(u, l, r)`：查询区间和。

我们先算出数组 $\textit{nums2}$ 的所有数之和，记为 $s$。

执行操作 $1$ 时，我们只需要调用 `modify(1, l + 1, r + 1)` 即可。

执行操作 $2$ 时，我们更新 $s = s + p \times \textit{query}(1, 1, n)$ 即可。

执行操作 $3$ 时，我们只需要将 $s$ 加入答案数组即可。

时间复杂度 $O(n + m \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums1}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> Three operations: flip a range of $\textit{nums1}$; add $p\times\sum \textit{nums1}$ to every element of $\textit{nums2}$; report $\sum \textit{nums2}$. $n,q\le 10^5$ forbids walking a range on every flip.
>
> $\sum \textit{nums2}$ is a single running total; only the range sum of $\textit{nums1}$ matters for the second operation. A segment tree stores how many ones sit in each interval, with a lazy flip that replaces a sum $s$ by $\textit{length}-s$. The third operation just records the current total.

According to the problem description:

- Operation $1$ is to reverse all numbers in the index range $[l,..r]$ of array $\textit{nums1}$, that is, change $0$ to $1$ and $1$ to $0$.
- Operation $3$ is to sum all numbers in array $\textit{nums2}$.
- Operation $2$ is to add the sum of all numbers in array $\textit{nums2}$ with $p$ times the sum of all numbers in array $\textit{nums1}$, that is, $\textit{sum}(\textit{nums2}) = \textit{sum}(\textit{nums2}) + p * \textit{sum}(\textit{nums1})$.

Therefore, we actually only need to maintain the segment sum of array $\textit{nums1}$, which can be implemented through a segment tree.

We define each node of the segment tree as `Node`, each node contains the following attributes:

- `l`: The left endpoint of the node, the index starts from $1$.
- `r`: The right endpoint of the node, the index starts from $1$.
- `s`: The segment sum of the node.
- `lazy`: The lazy tag of the node.

The segment tree mainly has the following operations:

- `build(u, l, r)`: Build the segment tree.
- `pushdown(u)`: Propagate the lazy tag.
- `pushup(u)`: Update the information of the parent node with the information of the child nodes.
- `modify(u, l, r)`: Modify the segment sum. In this problem, it is to reverse each number in the segment, so the segment sum $s = r - l + 1 - s$.
- `query(u, l, r)`: Query the segment sum.

First, calculate the sum of all numbers in array $\textit{nums2}$, denoted as $s$.

When executing operation $1$, we only need to call `modify(1, l + 1, r + 1)`.

When executing operation $2$, we update $s = s + p \times \textit{query}(1, 1, n)$.

When executing operation $3$, we just need to add $s$ to the answer array.

The time complexity is $O(n + m \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of arrays $\textit{nums1}$ and $\textit{queries}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1、nums2 与查询序列 queries"]) --> A["建线段树维护 nums1 区间 1 计数与翻转懒标记"]
    A --> B["初始化累加和 sum2 为 nums2 初始总和"]
    B --> C{"遍历查询，判定操作类型 op?"}
    C -->|"op == 1"| D["线段树区间 [l, r] 下传懒标记并翻转 0/1"]
    C -->|"op == 2"| E["sum2 累加 p × 线段树根节点 1 的总数"]
    C -->|"op == 3"| F["将当前 sum2 记录到结果列表"]
    D --> C
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回全部类型 3 查询的结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2569 Handling Sum Queries After Update.js](./2569%20Handling%20Sum%20Queries%20After%20Update.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/handling-sum-queries-after-update/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var handleQuery = function(nums1, nums2, queries) {
  const n = nums1.length;
  const cnt = new Int32Array(n * 4);
  const lazy = new Uint8Array(n * 4);

  const build = (u, l, r) => {
    if (l === r) {
      cnt[u] = nums1[l];
      return;
    }
    const mid = (l + r) >> 1;
    build(u << 1, l, mid);
    build((u << 1) | 1, mid + 1, r);
    cnt[u] = cnt[u << 1] + cnt[(u << 1) | 1];
  };

  const apply = (u, l, r) => {
    cnt[u] = r - l + 1 - cnt[u];
    lazy[u] ^= 1;
  };

  const modify = (u, l, r, ql, qr) => {
    if (ql <= l && r <= qr) {
      apply(u, l, r);
      return;
    }
    const mid = (l + r) >> 1;
    if (lazy[u]) {
      apply(u << 1, l, mid);
      apply((u << 1) | 1, mid + 1, r);
      lazy[u] = 0;
    }
    if (ql <= mid) modify(u << 1, l, mid, ql, qr);
    if (qr > mid) modify((u << 1) | 1, mid + 1, r, ql, qr);
    cnt[u] = cnt[u << 1] + cnt[(u << 1) | 1];
  };

  build(1, 0, n - 1);
  let sum = 0;
  for (const x of nums2) sum += x;

  const ans = [];
  for (const [op, a, b] of queries) {
    if (op === 1) {
      modify(1, 0, n - 1, a, b);
    } else if (op === 2) {
      sum += a * cnt[1];
    } else {
      ans.push(sum);
    }
  }
  return ans;
};
```

### Go

> 源码：[2569 Handling Sum Queries After Update.go](./2569%20Handling%20Sum%20Queries%20After%20Update.go)

```go
// @desc see:https://leetcode.com/problems/handling-sum-queries-after-update/description/

type node struct {
	l, r, s, lazy int
}

type segmentTree struct {
	nums []int
	tr   []*node
}

func newSegmentTree(nums []int) *segmentTree {
	n := len(nums)
	tr := make([]*node, n<<2)
	for i := range tr {
		tr[i] = &node{}
	}
	t := &segmentTree{nums, tr}
	t.build(1, 1, n)
	return t
}

func (t *segmentTree) build(u, l, r int) {
	t.tr[u].l, t.tr[u].r = l, r
	if l == r {
		t.tr[u].s = t.nums[l-1]
		return
	}
	mid := (l + r) >> 1
	t.build(u<<1, l, mid)
	t.build(u<<1|1, mid+1, r)
	t.pushup(u)
}

func (t *segmentTree) modify(u, l, r int) {
	if t.tr[u].l >= l && t.tr[u].r <= r {
		t.tr[u].lazy ^= 1
		t.tr[u].s = t.tr[u].r - t.tr[u].l + 1 - t.tr[u].s
		return
	}
	t.pushdown(u)
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	if l <= mid {
		t.modify(u<<1, l, r)
	}
	if r > mid {
		t.modify(u<<1|1, l, r)
	}
	t.pushup(u)
}

func (t *segmentTree) query(u, l, r int) int {
	if t.tr[u].l >= l && t.tr[u].r <= r {
		return t.tr[u].s
	}
	t.pushdown(u)
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	res := 0
	if l <= mid {
		res += t.query(u<<1, l, r)
	}
	if r > mid {
		res += t.query(u<<1|1, l, r)
	}
	return res
}

func (t *segmentTree) pushup(u int) {
	t.tr[u].s = t.tr[u<<1].s + t.tr[u<<1|1].s
}

func (t *segmentTree) pushdown(u int) {
	if t.tr[u].lazy == 1 {
		mid := (t.tr[u].l + t.tr[u].r) >> 1
		t.tr[u<<1].s = mid - t.tr[u].l + 1 - t.tr[u<<1].s
		t.tr[u<<1].lazy ^= 1
		t.tr[u<<1|1].s = t.tr[u].r - mid - t.tr[u<<1|1].s
		t.tr[u<<1|1].lazy ^= 1
		t.tr[u].lazy ^= 1
	}
}

func handleQuery(nums1 []int, nums2 []int, queries [][]int) (ans []int64) {
	tree := newSegmentTree(nums1)
	var s int64
	for _, x := range nums2 {
		s += int64(x)
	}
	for _, q := range queries {
		if q[0] == 1 {
			tree.modify(1, q[1]+1, q[2]+1)
		} else if q[0] == 2 {
			s += int64(q[1] * tree.query(1, 1, len(nums1)))
		} else {
			ans = append(ans, s)
		}
	}
	return
}
```

### Rust

> 源码：[2569 Handling Sum Queries After Update.rs](./2569%20Handling%20Sum%20Queries%20After%20Update.rs)

```rust
// @desc see:https://leetcode.com/problems/handling-sum-queries-after-update/description/

impl Solution {
    pub fn handle_query(nums1: Vec<i32>, nums2: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2569](https://leetcode.cn/problems/handling-sum-queries-after-update/description/) · [LeetCode #2569](https://leetcode.com/problems/handling-sum-queries-after-update/description/)。
