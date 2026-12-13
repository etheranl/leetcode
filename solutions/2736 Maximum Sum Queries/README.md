# [2736. 最大和查询 (Maximum Sum Queries)](https://leetcode.cn/problems/maximum-sum-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`树状数组`、`线段树`、`数组`、`二分查找`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-queries/description/) | 源码：[JavaScript](./2736%20Maximum%20Sum%20Queries.js) · [Go](./2736%20Maximum%20Sum%20Queries.go) · [Rust](./2736%20Maximum%20Sum%20Queries.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，另给你一个下标从 <strong>1</strong> 开始的二维数组 <code>queries</code> ，其中 <code>queries[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。</p>

<p>对于第 <code>i</code> 个查询，在所有满足 <code>nums1[j] &gt;= x<sub>i</sub></code> 且 <code>nums2[j] &gt;= y<sub>i</sub></code> 的下标 <code>j</code> <code>(0 &lt;= j &lt; n)</code> 中，找出 <code>nums1[j] + nums2[j]</code> 的 <strong>最大值</strong> ，如果不存在满足条件的 <code>j</code> 则返回 <strong>-1</strong> 。</p>

<p>返回数组<em> </em><code>answer</code><em> ，</em>其中<em> </em><code>answer[i]</code><em> </em>是第 <code>i</code> 个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums1 = [4,3,1,2], nums2 = [2,4,9,5], queries = [[4,1],[1,3],[2,5]]
<strong>输出：</strong>[6,10,7]
<strong>解释：</strong>
对于第 1 个查询：<code>x<sub>i</sub> = 4</code>&nbsp;且&nbsp;<code>y<sub>i</sub> = 1</code> ，可以选择下标&nbsp;<code>j = 0</code>&nbsp;，此时 <code>nums1[j] &gt;= 4</code>&nbsp;且&nbsp;<code>nums2[j] &gt;= 1</code> 。<code>nums1[j] + nums2[j]</code>&nbsp;等于 6 ，可以证明 6 是可以获得的最大值。
对于第 2 个查询：<code>x<sub>i</sub> = 1</code>&nbsp;且&nbsp;<code>y<sub>i</sub> = 3</code> ，可以选择下标&nbsp;<code>j = 2</code>&nbsp;，此时 <code>nums1[j] &gt;= 1</code>&nbsp;且&nbsp;<code>nums2[j] &gt;= 3</code> 。<code>nums1[j] + nums2[j]</code>&nbsp;等于 10 ，可以证明 10 是可以获得的最大值。
对于第 3 个查询：<code>x<sub>i</sub> = 2</code>&nbsp;且&nbsp;<code>y<sub>i</sub> = 5</code> ，可以选择下标&nbsp;<code>j = 3</code>&nbsp;，此时 <code>nums1[j] &gt;= 2</code>&nbsp;且&nbsp;<code>nums2[j] &gt;= 5</code> 。<code>nums1[j] + nums2[j]</code>&nbsp;等于 7 ，可以证明 7 是可以获得的最大值。
因此，我们返回&nbsp;<code>[6,10,7]</code> 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums1 = [3,2,5], nums2 = [2,3,4], queries = [[4,4],[3,2],[1,1]]
<strong>输出：</strong>[9,9,9]
<strong>解释：</strong>对于这个示例，我们可以选择下标&nbsp;<code>j = 2</code>&nbsp;，该下标可以满足每个查询的限制。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums1 = [2,1], nums2 = [2,3], queries = [[3,3]]
<strong>输出：</strong>[-1]
<strong>解释：</strong>示例中的查询 <code>x<sub>i</sub></code> = 3 且 <code>y<sub>i</sub></code> = 3 。对于每个下标 j ，都只满足 nums1[j] &lt; <code>x<sub>i</sub></code> 或者 nums2[j] &lt; <code>y<sub>i</sub></code> 。因此，不存在答案。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums1.length == nums2.length</code>&nbsp;</li>
	<li><code>n ==&nbsp;nums1.length&nbsp;</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup>&nbsp;</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length ==&nbsp;2</code></li>
	<li><code>x<sub>i</sub>&nbsp;== queries[i][1]</code></li>
	<li><code>y<sub>i</sub> == queries[i][2]</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 每个询问要在 $\textit{nums1}\ge x$ 且 $\textit{nums2}\ge y$ 的点中最大化 $\textit{nums1}+\textit{nums2}$。点数与询问均为 $10^5$，对每个询问扫描全部点不可行。
>
> 这是二维偏序上的最大值。将点与询问都按第一维降序处理，则扫描到询问 $(x,y)$ 时，所有 $\textit{nums1}\ge x$ 的点已插入。树状数组在离散化后的 $\textit{nums2}$ 上维护前缀最大和（将坐标反转后变成前缀），查询 $\textit{nums2}\ge y$ 的最大和。

本题属于二维偏序问题。

二维偏序是这样一类问题：给定若干个点对 $(a_1, b_1)$, $(a_2, b_2)$, $\cdots$, $(a_n, b_n)$，并定义某种偏序关系，现在给定点 $(a_i, b_i)$，求满足偏序关系的点对 $(a_j, b_j)$ 中的数量/最值。即：

$$
\left(a_{j}, b_{j}\right) \prec\left(a_{i}, b_{i}\right) \stackrel{\text{def}}{=} a_{j} \lesseqgtr a_{i} \text{ and } b_{j} \lesseqgtr b_{i}
$$

二维偏序的一般解决方法是排序一维，用数据结构处理第二维（这种数据结构一般是树状数组）。

对于本题，我们可以创建一个数组 $\textit{nums}$，其中 $\textit{nums}[i]=(\textit{nums}_1[i], \textit{nums}_2[i])$，然后对 $\textit{nums}$ 按照 $\textit{nums}_1$ 从大到小的顺序排序，将查询 $\textit{queries}$ 也按照 $x$ 从大到小的顺序排序。

接下来，遍历每个查询 $\textit{queries}[i] = (x, y)$，对于当前查询，我们循环将 $\textit{nums}$ 中所有大于等于 $x$ 的元素的 $\textit{nums}_2$ 的值插入到树状数组中，树状数组维护的是离散化后的 $\textit{nums}_2$ 的区间中 $\textit{nums}_1 + \textit{nums}_2$ 的最大值。那么我们只需要在树状数组中查询大于等于离散化后的 $y$ 区间对应的最大值即可。注意，由于树状数组维护的是前缀最大值，所以我们在实现上，可以将 $\textit{nums}_2$ 反序插入到树状数组中。

时间复杂度 $O((n + m) \log n + m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $m$ 是数组 $\textit{queries}$ 的长度。

相似题目：

- [2940. 找到 Alice 和 Bob 可以相遇的建筑](https://github.com/doocs/leetcode/blob/main/solution/2900-2999/2940.Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet/README.md)

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> Each query asks for the maximum $\textit{nums1}+\textit{nums2}$ among points with $\textit{nums1}\ge x$ and $\textit{nums2}\ge y$. Both arrays have length $10^5$, so scanning every point per query is impossible.
>
> This is a two-dimensional dominance maximum. Process points and queries in decreasing first coordinate so that when $(x,y)$ arrives, every point with $\textit{nums1}\ge x$ is already inserted. A Fenwick tree stores prefix maxima of the sums on reversed, discretized $\textit{nums2}$, which answers $\textit{nums2}\ge y$.

This problem belongs to the category of two-dimensional partial order problems.

A two-dimensional partial order problem is defined as follows: given several pairs of points $(a_1, b_1)$, $(a_2, b_2)$, ..., $(a_n, b_n)$, and a defined partial order relation, now given a point $(a_i, b_i)$, we need to find the number/maximum value of point pairs $(a_j, b_j)$ that satisfy the partial order relation. That is:

$$
\left(a_{j}, b_{j}\right) \prec\left(a_{i}, b_{i}\right) \stackrel{\text{def}}{=} a_{j} \lesseqgtr a_{i} \text{ and } b_{j} \lesseqgtr b_{i}
$$

The general solution to two-dimensional partial order problems is to sort one dimension and use a data structure to handle the second dimension (this data structure is generally a binary indexed tree).

For this problem, we can create an array $\textit{nums}$, where $\textit{nums}[i]=(\textit{nums}_1[i], \textit{nums}_2[i])$, and then sort $\textit{nums}$ in descending order according to $\textit{nums}_1$. We also sort the queries $\textit{queries}$ in descending order according to $x$.

Next, we iterate through each query $\textit{queries}[i] = (x, y)$. For the current query, we loop to insert the value of $\textit{nums}_2$ for all elements in $\textit{nums}$ that are greater than or equal to $x$ into the binary indexed tree. The binary indexed tree maintains the maximum value of $\textit{nums}_1 + \textit{nums}_2$ in the discretized $\textit{nums}_2$ interval. Therefore, we only need to query the maximum value corresponding to the interval greater than or equal to the discretized $y$ in the binary indexed tree. Note that since the binary indexed tree maintains the prefix maximum value, we can insert $\textit{nums}_2$ in reverse order into the binary indexed tree in the implementation.

The time complexity is $O((n + m) \log n + m \log m)$, and the space complexity is $O(n + m)$, where $n$ is the length of the array $\textit{nums}$, and $m$ is the length of the array $\textit{queries}$.

Similar problems:

- [2940. Find Building Where Alice and Bob Can Meet](https://github.com/doocs/leetcode/blob/main/solution/2900-2999/2940.Find%20Building%20Where%20Alice%20and%20Bob%20Can%20Meet/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2 与查询数组 queries"]) --> A["点与询问按第一维降序，离散化第二维坐标"]
    A --> B["初始化树状数组维护反转后缀上的最大和"]
    B --> C["遍历降序询问 (x, y)"]
    C --> D["将所有 nums1 ≥ x 的点加入树状数组更新最大值"]
    D --> E["查询树状数组中 nums2 ≥ y 对应的前缀最大值"]
    E --> F{"是否处理完所有询问?"}
    F -->|"否"| C
    F -->|"是"| Z(["按原下标返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2736 Maximum Sum Queries.js](./2736%20Maximum%20Sum%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-queries/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(-1);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.max(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mx = -1;
        while(x > 0){
            mx = Math.max(mx, this.c[x]);
            x -= x & -x;
        }
        return mx;
    }
}
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
function maximumSumQueries(nums1, nums2, queries) {
    const n = nums1.length;
    const m = queries.length;
    const nums = [];
    for(let i = 0; i < n; ++i){
        nums.push([
            nums1[i],
            nums2[i]
        ]);
    }
    nums.sort((a, b)=>b[0] - a[0]);
    nums2.sort((a, b)=>a - b);
    const idx = Array(m).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>queries[j][0] - queries[i][0]);
    const ans = Array(m).fill(0);
    let j = 0;
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (nums2[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const tree = new BinaryIndexedTree(n);
    for (const i of idx){
        const [x, y] = queries[i];
        for(; j < n && nums[j][0] >= x; ++j){
            const k = n - search(nums[j][1]);
            tree.update(k, nums[j][0] + nums[j][1]);
        }
        const k = n - search(y);
        ans[i] = tree.query(k);
    }
    return ans;
}
```

### Go

> 源码：[2736 Maximum Sum Queries.go](./2736%20Maximum%20Sum%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-queries/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) BinaryIndexedTree {
	c := make([]int, n+1)
	for i := range c {
		c[i] = -1
	}
	return BinaryIndexedTree{n: n, c: c}
}

func (bit *BinaryIndexedTree) update(x, v int) {
	for x <= bit.n {
		bit.c[x] = max(bit.c[x], v)
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	mx := -1
	for x > 0 {
		mx = max(mx, bit.c[x])
		x -= x & -x
	}
	return mx
}

func maximumSumQueries(nums1 []int, nums2 []int, queries [][]int) []int {
	n, m := len(nums1), len(queries)
	nums := make([][2]int, n)
	for i := range nums {
		nums[i] = [2]int{nums1[i], nums2[i]}
	}
	sort.Slice(nums, func(i, j int) bool { return nums[j][0] < nums[i][0] })
	sort.Ints(nums2)
	idx := make([]int, m)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return queries[idx[j]][0] < queries[idx[i]][0] })
	tree := NewBinaryIndexedTree(n)
	ans := make([]int, m)
	j := 0
	for _, i := range idx {
		x, y := queries[i][0], queries[i][1]
		for ; j < n && nums[j][0] >= x; j++ {
			k := n - sort.SearchInts(nums2, nums[j][1])
			tree.update(k, nums[j][0]+nums[j][1])
		}
		k := n - sort.SearchInts(nums2, y)
		ans[i] = tree.query(k)
	}
	return ans
}
```

### Rust

> 源码：[2736 Maximum Sum Queries.rs](./2736%20Maximum%20Sum%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-queries/description/

impl Solution {
    pub fn maximum_sum_queries(
        nums1: Vec<i32>,
        nums2: Vec<i32>,
        queries: Vec<Vec<i32>>,
    ) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2736](https://leetcode.cn/problems/maximum-sum-queries/description/) · [LeetCode #2736](https://leetcode.com/problems/maximum-sum-queries/description/)。
