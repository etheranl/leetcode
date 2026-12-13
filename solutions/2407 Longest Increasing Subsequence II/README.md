# [2407. 最长递增子序列 II (Longest Increasing Subsequence II)](https://leetcode.cn/problems/longest-increasing-subsequence-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`队列`、`数组`、`分治`、`动态规划`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-increasing-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-increasing-subsequence-ii/description/) | 源码：[JavaScript](./2407%20Longest%20Increasing%20Subsequence%20II.js) · [Go](./2407%20Longest%20Increasing%20Subsequence%20II.go) · [Rust](./2407%20Longest%20Increasing%20Subsequence%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>找到&nbsp;<code>nums</code>&nbsp;中满足以下要求的最长子序列：</p>

<ul>
	<li>子序列 <strong>严格递增</strong></li>
	<li>子序列中相邻元素的差值 <strong>不超过</strong>&nbsp;<code>k</code>&nbsp;。</li>
</ul>

<p>请你返回满足上述要求的 <strong>最长子序列</strong>&nbsp;的长度。</p>

<p><strong>子序列</strong>&nbsp;是从一个数组中删除部分元素后，剩余元素不改变顺序得到的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [4,2,1,4,3,4,5,8,15], k = 3
<b>输出：</b>5
<strong>解释：</strong>
满足要求的最长子序列是 [1,3,4,5,8] 。
子序列长度为 5 ，所以我们返回 5 。
注意子序列 [1,3,4,5,8,15] 不满足要求，因为 15 - 8 = 7 大于 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [7,4,5,1,8,12,4,7], k = 5
<b>输出：</b>4
<strong>解释：</strong>
满足要求的最长子序列是 [4,5,8,12] 。
子序列长度为 4 ，所以我们返回 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1,5], k = 1
<b>输出：</b>1
<strong>解释：</strong>
满足要求的最长子序列是 [1] 。
子序列长度为 1 ，所以我们返回 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 经典 LIS 为 $O(n^2)$， $n \le 10^5$ 无法通过，且本题还要求相邻差不超过 $k$。以值 $v$ 结尾的最长长度等于区间 $[v-k,v-1]$ 上的最大 $f$ 再加一，需要在值域上做区间最值查询与单点更新。
>
> 值域为 $[1,10^5]$，用线段树维护 $f[v]$ 的区间最大值：对每个 $v$ 先查询再更新，即可在 $O(n \log V)$ 内完成。

我们假设 $f[v]$ 表示以数字 $v$ 结尾的最长递增子序列的长度。

我们遍历数组 $\textit{nums}$ 中的每个元素 $v$，有状态转移方程： $f[v] = \max(f[v], f[x])$，其中 $x$ 的取值范围是 $[v-k, v-1]$。

因此，我们需要一个数据结构，来维护区间的最大值，不难想到使用线段树。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1,N]$；
- 线段树的每个叶子节点代表一个长度为 $1$ 的元区间 $[x, x]$；
- 对于每个内部节点 $[l,r]$，它的左儿子是 $[l,\textit{mid}]$，右儿子是 $[\textit{mid}+1,r]$, 其中 $\textit{mid} = \left \lfloor \frac{l+r}{2} \right \rfloor$。

对于本题，线段树节点维护的信息是区间范围内的最大值。

时间复杂度 $O(n \log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> Classic LIS is $O(n^2)$, which fails at $n\le 10^5$, and adjacent values may differ by at most $k$. The best length ending at $v$ is one plus the maximum $f$ on $[v-k,v-1]$, so we need range-max queries and point updates on the value domain.
>
> Values lie in $[1,10^5]$. A segment tree stores $f[v]$; for each $v$ query then update, in $O(n \log V)$.

We assume that $f[v]$ represents the length of the longest increasing subsequence ending with the number $v$.

We traverse each element $v$ in the array $\textit{nums}$, with the state transition equation: $f[v] = \max(f[v], f[x])$, where the range of $x$ is $[v-k, v-1]$.

Therefore, we need a data structure to maintain the maximum value of the interval. It is not difficult to think of using a segment tree.

The segment tree divides the entire interval into multiple discontinuous subintervals, and the number of subintervals does not exceed $\log(\textit{width})$. To update the value of an element, only $\log(\textit{width})$ intervals need to be updated, and these intervals are all contained in a large interval that contains the element.

- Each node of the segment tree represents an interval;
- The segment tree has a unique root node, which represents the entire statistical range, such as $[1,N]$;
- Each leaf node of the segment tree represents an elementary interval of length $1$, $[x, x]$;
- For each internal node $[l,r]$, its left child is $[l,\textit{mid}]$, and the right child is $[\textit{mid}+1,r]$, where $\textit{mid} = \left \lfloor \frac{l+r}{2} \right \rfloor$.

For this problem, the information maintained by the segment tree node is the maximum value within the interval range.

The time complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与差值限制 k"]) --> A["建立值域 [1, maxVal] 的最大值线段树 tree"]
    A --> B["顺序遍历元素 v = nums[i]"]
    B --> C["在线段树查询区间 [max(1, v - k), v - 1] 的最大值 best"]
    C --> D["以 v 结尾的最长长度为 cur = best + 1"]
    D --> E["单点更新线段树位置 v 为 max(原值, cur)"]
    E --> F{"是否遍历完所有元素?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回线段树全局最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2407 Longest Increasing Subsequence II.js](./2407%20Longest%20Increasing%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-increasing-subsequence-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var lengthOfLIS = function(nums, k) {
  const maxValue = Math.max(...nums);
  const tree = new Array(4 * maxValue).fill(0);

  for (const currentNum of nums) {
    const rangeStart = Math.max(1, currentNum - k);
    const rangeEnd = currentNum - 1;

    const bestPreviousLength = rangeEnd >= rangeStart
      ? queryRange(1, 1, maxValue, rangeStart, rangeEnd) : 0;
    updatePosition(1, 1, maxValue, currentNum, bestPreviousLength + 1);
  }

  return queryRange(1, 1, maxValue, 1, maxValue);

  function updatePosition(nodeIndex, treeStart, treeEnd, position, newLength) {
    if (treeStart === treeEnd) {
      tree[nodeIndex] = Math.max(tree[nodeIndex], newLength);
    } else {
      const treeMid = Math.floor((treeStart + treeEnd) / 2);
      if (position <= treeMid) {
        updatePosition(2 * nodeIndex, treeStart, treeMid, position, newLength);
      } else {
        updatePosition(2 * nodeIndex + 1, treeMid + 1, treeEnd, position, newLength);
      }
      tree[nodeIndex] = Math.max(tree[2 * nodeIndex], tree[2 * nodeIndex + 1]);
    }
  }

  function queryRange(nodeIndex, treeStart, treeEnd, queryStart, queryEnd) {
    if (queryEnd < treeStart || treeEnd < queryStart) {
      return 0;
    }
    if (queryStart <= treeStart && treeEnd <= queryEnd) {
      return tree[nodeIndex];
    }
    const mid = Math.floor((treeStart + treeEnd) / 2);
    return Math.max(
      queryRange(2 * nodeIndex, treeStart, mid, queryStart, queryEnd),
      queryRange(2 * nodeIndex + 1, mid + 1, treeEnd, queryStart, queryEnd)
    );
  }
};
```

### Go

> 源码：[2407 Longest Increasing Subsequence II.go](./2407%20Longest%20Increasing%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-increasing-subsequence-ii/description/

func lengthOfLIS(nums []int, k int) int {
	mx := slices.Max(nums)
	tree := newSegmentTree(mx)
	ans := 1
	for _, v := range nums {
		t := tree.query(1, v-k, v-1) + 1
		ans = max(ans, t)
		tree.modify(1, v, t)
	}
	return ans
}

type node struct {
	l int
	r int
	v int
}

type segmentTree struct {
	tr []*node
}

func newSegmentTree(n int) *segmentTree {
	tr := make([]*node, n<<2)
	for i := range tr {
		tr[i] = &node{}
	}
	t := &segmentTree{tr}
	t.build(1, 1, n)
	return t
}

func (t *segmentTree) build(u, l, r int) {
	t.tr[u].l, t.tr[u].r = l, r
	if l == r {
		return
	}
	mid := (l + r) >> 1
	t.build(u<<1, l, mid)
	t.build(u<<1|1, mid+1, r)
	t.pushup(u)
}

func (t *segmentTree) modify(u, x, v int) {
	if t.tr[u].l == x && t.tr[u].r == x {
		t.tr[u].v = v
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

func (t *segmentTree) query(u, l, r int) int {
	if t.tr[u].l >= l && t.tr[u].r <= r {
		return t.tr[u].v
	}
	mid := (t.tr[u].l + t.tr[u].r) >> 1
	v := 0
	if l <= mid {
		v = t.query(u<<1, l, r)
	}
	if r > mid {
		v = max(v, t.query(u<<1|1, l, r))
	}
	return v
}

func (t *segmentTree) pushup(u int) {
	t.tr[u].v = max(t.tr[u<<1].v, t.tr[u<<1|1].v)
}
```

### Rust

> 源码：[2407 Longest Increasing Subsequence II.rs](./2407%20Longest%20Increasing%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-increasing-subsequence-ii/description/

impl Solution {
    pub fn length_of_lis(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2407](https://leetcode.cn/problems/longest-increasing-subsequence-ii/description/) · [LeetCode #2407](https://leetcode.com/problems/longest-increasing-subsequence-ii/description/)。
