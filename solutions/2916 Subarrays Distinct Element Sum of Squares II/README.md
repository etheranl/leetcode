# [2916. 子数组不同元素数目的平方和 II (Subarrays Distinct Element Sum of Squares II)](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/description/) | 源码：[JavaScript](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.js) · [Go](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.go) · [Rust](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>定义 <code>nums</code>&nbsp;一个子数组的 <strong>不同计数</strong>&nbsp;值如下：</p>

<ul>
	<li>令&nbsp;<code>nums[i..j]</code>&nbsp;表示 <code>nums</code> 中所有下标在 <code>i</code> 到 <code>j</code> 范围内的元素构成的子数组（满足 <code>0 &lt;= i &lt;= j &lt; nums.length</code> ），那么我们称子数组&nbsp;<code>nums[i..j]</code>&nbsp;中不同值的数目为&nbsp;<code>nums[i..j]</code>&nbsp;的不同计数。</li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中所有子数组的 <strong>不同计数</strong>&nbsp;的 <strong>平方</strong>&nbsp;和。</p>

<p>由于答案可能会很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>子数组指的是一个数组里面一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1]
<b>输出：</b>15
<b>解释：</b>六个子数组分别为：
[1]: 1 个互不相同的元素。
[2]: 1 个互不相同的元素。
[1]: 1 个互不相同的元素。
[1,2]: 2 个互不相同的元素。
[2,1]: 2 个互不相同的元素。
[1,2,1]: 2 个互不相同的元素。
所有不同计数的平方和为 1<sup>2</sup> + 1<sup>2</sup> + 1<sup>2</sup> + 2<sup>2</sup> + 2<sup>2</sup> + 2<sup>2</sup> = 15 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,2]
<b>输出：3</b>
<strong>解释：</strong>三个子数组分别为：
[2]: 1 个互不相同的元素。
[2]: 1 个互不相同的元素。
[2,2]: 1 个互不相同的元素。
所有不同计数的平方和为 1<sup>2</sup> + 1<sup>2</sup> + 1<sup>2</sup> = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树 + 哈希表

> **思考**
>
> 直接枚举每个子数组，统计不同元素后再平方累加，在 $n \le 10^5$ 时会超时。即使固定右端点 $r$ 再向左扩展，每个子数组仍被单独计算，时间仍是 $O(n^2)$。
>
> 令 $f(l, r)$ 表示 $\textit{nums}[l..r]$ 的不同元素个数。若 $\textit{nums}[r]$ 上一次出现在 $p$（首次出现则 $p = -1$），则只有 $l > p$ 时 $f(l, r) = f(l, r - 1) + 1$。由 $(x + 1)^2 = x^2 + 2x + 1$，对这段左端点做一次区间加一，平方和可以同步更新。
>
> $f(\cdot, r)$ 的变化因此只是一段区间加，而答案需要全体左端点的平方和。线段树在每个节点保存区间和与平方和，并用懒标记推迟加一。从左到右处理 $r$，更新 $[p + 1, r]$ 后读取根节点，即得到以 $r$ 结尾的贡献。

我们按右端点 $r$ 从左到右扫描数组。用哈希表 $\textit{last}$ 记录每个值最近一次出现的下标，没有出现过则为 $-1$。记 $f(l)$ 为子数组 $\textit{nums}[l..r]$ 的不同元素个数。若 $\textit{nums}[r]$ 上一次出现在 $p$，则只有 $l \in [p + 1, r]$ 的 $f(l)$ 增加 $1$。

线段树的每个节点维护区间和 $\textit{sum}$、平方和 $\textit{sumSq}$，以及区间加的懒标记。区间长度为 $\textit{len}$、整体加上 $v$ 时：

$$
\begin{aligned}
\textit{sumSq} &\leftarrow \textit{sumSq} + 2 \cdot v \cdot \textit{sum} + v^{2} \cdot \textit{len}, \\
\textit{sum} &\leftarrow \textit{sum} + v \cdot \textit{len}.
\end{aligned}
$$

$r$ 右侧的位置保持 $0$，因此更新后根节点的 $\textit{sumSq}$ 就是所有以 $r$ 结尾的子数组的平方和。将这些贡献累加，并对 $10^9 + 7$ 取模，得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Segment Tree + Hash Table

> **Thinking**
>
> Enumerating every subarray and squaring its distinct count is too slow once $n \le 10^5$. Fixing the right endpoint $r$ and scanning left still evaluates each subarray on its own, so the cost remains $O(n^2)$.
>
> Let $f(l, r)$ be the number of distinct values in $\textit{nums}[l..r]$. If $\textit{nums}[r]$ last appeared at $p$, or $p = -1$ on its first occurrence, then $f(l, r) = f(l, r - 1) + 1$ only when $l > p$. The identity $(x + 1)^2 = x^2 + 2x + 1$ turns that increment into an update of the sum of squares.
>
> Thus $f(\cdot, r)$ changes by one range addition, while the answer needs the sum of squares over every left endpoint. A segment tree stores both the range sum and the sum of squares, and a lazy tag defers the increment. Scanning $r$ from left to right, we add one on $[p + 1, r]$ and read the value at the root.

We scan the array by the right endpoint $r$ from left to right. A hash map $\textit{last}$ stores the latest index of each value, or $-1$ if it has not appeared. Let $f(l)$ be the number of distinct elements in $\textit{nums}[l..r]$. If $\textit{nums}[r]$ previously occurred at $p$, only the values $f(l)$ with $l \in [p + 1, r]$ increase by $1$.

Each segment-tree node keeps the range sum $\textit{sum}$, the sum of squares $\textit{sumSq}$, and a lazy tag for range addition. Adding $v$ to a range of length $\textit{len}$ updates them by

$$
\begin{aligned}
\textit{sumSq} &\leftarrow \textit{sumSq} + 2 \cdot v \cdot \textit{sum} + v^{2} \cdot \textit{len}, \\
\textit{sum} &\leftarrow \textit{sum} + v \cdot \textit{len}.
\end{aligned}
$$

Positions to the right of $r$ stay $0$, so the root's $\textit{sumSq}$ after each update is the sum of squares of distinct counts of every subarray ending at $r$. Summing these contributions modulo $10^9 + 7$ gives the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长数组 nums"]) --> A["建线段树维护区间和 sum 与平方和 sumSq"]
    A --> B["遍历右端点 r 查 nums[r] 上次位置 p"]
    B --> C["对区间 [p+1, r] 执行区间加 1"]
    C --> D["懒标记按 x^2+2x+1 同步更新 sumSq"]
    D --> E["将当前根节点 sumSq 取模累加到 ans"]
    E --> F{"右端遍历完成?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回平方和总计 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2916 Subarrays Distinct Element Sum of Squares II.js](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/description/
 */

const MOD = 1_000_000_007;
/**
 * @param {number[]} nums
 * @return {number}
 */
function sumCounts(nums) {
    const n = nums.length;
    const tr = Array.from({
        length: n << 2
    }, ()=>({
            l: 0,
            r: 0,
            sum: 0,
            sumSq: 0,
            lazy: 0
        }));
    const build = (u, l, r)=>{
        tr[u].l = l;
        tr[u].r = r;
        if (l === r) {
            return;
        }
        const mid = l + r >> 1;
        build(u << 1, l, mid);
        build(u << 1 | 1, mid + 1, r);
    };
    const apply = (u, v)=>{
        const len = tr[u].r - tr[u].l + 1;
        tr[u].sumSq += 2 * v * tr[u].sum + v * v * len;
        tr[u].sum += v * len;
        tr[u].lazy += v;
    };
    const pushdown = (u)=>{
        if (tr[u].lazy !== 0) {
            apply(u << 1, tr[u].lazy);
            apply(u << 1 | 1, tr[u].lazy);
            tr[u].lazy = 0;
        }
    };
    const pushup = (u)=>{
        tr[u].sum = tr[u << 1].sum + tr[u << 1 | 1].sum;
        tr[u].sumSq = tr[u << 1].sumSq + tr[u << 1 | 1].sumSq;
    };
    const modify = (u, l, r, v)=>{
        if (tr[u].l >= l && tr[u].r <= r) {
            apply(u, v);
            return;
        }
        pushdown(u);
        const mid = tr[u].l + tr[u].r >> 1;
        if (l <= mid) {
            modify(u << 1, l, r, v);
        }
        if (r > mid) {
            modify(u << 1 | 1, l, r, v);
        }
        pushup(u);
    };
    build(1, 0, n - 1);
    const last = new Map();
    let ans = 0;
    for(let i = 0; i < n; i++){
        const p = last.get(nums[i]) ?? -1;
        modify(1, p + 1, i, 1);
        last.set(nums[i], i);
        ans = (ans + tr[1].sumSq) % MOD;
    }
    return ans;
}
```

### Go

> 源码：[2916 Subarrays Distinct Element Sum of Squares II.go](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.go)

```go
// @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/description/

const mod = 1_000_000_007

type node struct {
	l, r       int
	sum, sumSq int
	lazy       int
}

type segmentTree struct {
	tr []node
}

func newSegmentTree(n int) *segmentTree {
	st := &segmentTree{tr: make([]node, n<<2)}
	st.build(1, 0, n-1)
	return st
}

func (st *segmentTree) build(u, l, r int) {
	st.tr[u].l, st.tr[u].r = l, r
	if l == r {
		return
	}
	mid := (l + r) >> 1
	st.build(u<<1, l, mid)
	st.build(u<<1|1, mid+1, r)
}

func (st *segmentTree) apply(u, v int) {
	length := st.tr[u].r - st.tr[u].l + 1
	st.tr[u].sumSq += 2*v*st.tr[u].sum + v*v*length
	st.tr[u].sum += v * length
	st.tr[u].lazy += v
}

func (st *segmentTree) pushdown(u int) {
	if st.tr[u].lazy != 0 {
		st.apply(u<<1, st.tr[u].lazy)
		st.apply(u<<1|1, st.tr[u].lazy)
		st.tr[u].lazy = 0
	}
}

func (st *segmentTree) pushup(u int) {
	st.tr[u].sum = st.tr[u<<1].sum + st.tr[u<<1|1].sum
	st.tr[u].sumSq = st.tr[u<<1].sumSq + st.tr[u<<1|1].sumSq
}

func (st *segmentTree) modify(u, l, r, v int) {
	if st.tr[u].l >= l && st.tr[u].r <= r {
		st.apply(u, v)
		return
	}
	st.pushdown(u)
	mid := (st.tr[u].l + st.tr[u].r) >> 1
	if l <= mid {
		st.modify(u<<1, l, r, v)
	}
	if r > mid {
		st.modify(u<<1|1, l, r, v)
	}
	st.pushup(u)
}

func sumCounts(nums []int) int {
	n := len(nums)
	st := newSegmentTree(n)
	last := map[int]int{}
	ans := 0
	for i, x := range nums {
		p, ok := last[x]
		if !ok {
			p = -1
		}
		st.modify(1, p+1, i, 1)
		last[x] = i
		ans = (ans + st.tr[1].sumSq) % mod
	}
	return ans
}
```

### Rust

> 源码：[2916 Subarrays Distinct Element Sum of Squares II.rs](./2916%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/description/

use std::collections::HashMap;

const MOD: i64 = 1_000_000_007;

#[derive(Clone, Copy)]
struct Node {
    l: i32,
    r: i32,
    sum: i64,
    sum_sq: i64,
    lazy: i32,
}

struct SegmentTree {
    tr: Vec<Node>,
}

impl SegmentTree {
    fn new(n: i32) -> Self {
        let mut st = Self {
            tr: vec![
                Node {
                    l: 0,
                    r: 0,
                    sum: 0,
                    sum_sq: 0,
                    lazy: 0,
                };
                (n as usize) << 2
            ],
        };
        st.build(1, 0, n - 1);
        st
    }

    fn build(&mut self, u: usize, l: i32, r: i32) {
        self.tr[u].l = l;
        self.tr[u].r = r;
        if l == r {
            return;
        }
        let mid = (l + r) >> 1;
        self.build(u << 1, l, mid);
        self.build(u << 1 | 1, mid + 1, r);
    }

    fn apply(&mut self, u: usize, v: i32) {
        let len = (self.tr[u].r - self.tr[u].l + 1) as i64;
        let add = v as i64;
        self.tr[u].sum_sq += 2 * add * self.tr[u].sum + add * add * len;
        self.tr[u].sum += add * len;
        self.tr[u].lazy += v;
    }

    fn pushdown(&mut self, u: usize) {
        if self.tr[u].lazy != 0 {
            let lazy = self.tr[u].lazy;
            self.apply(u << 1, lazy);
            self.apply(u << 1 | 1, lazy);
            self.tr[u].lazy = 0;
        }
    }

    fn pushup(&mut self, u: usize) {
        self.tr[u].sum = self.tr[u << 1].sum + self.tr[u << 1 | 1].sum;
        self.tr[u].sum_sq = self.tr[u << 1].sum_sq + self.tr[u << 1 | 1].sum_sq;
    }

    fn modify(&mut self, u: usize, l: i32, r: i32, v: i32) {
        if self.tr[u].l >= l && self.tr[u].r <= r {
            self.apply(u, v);
            return;
        }
        self.pushdown(u);
        let mid = (self.tr[u].l + self.tr[u].r) >> 1;
        if l <= mid {
            self.modify(u << 1, l, r, v);
        }
        if r > mid {
            self.modify(u << 1 | 1, l, r, v);
        }
        self.pushup(u);
    }
}

impl Solution {
    pub fn sum_counts(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        let mut st = SegmentTree::new(n);
        let mut last = HashMap::new();
        let mut ans = 0_i64;
        for (i, &x) in nums.iter().enumerate() {
            let p = *last.get(&x).unwrap_or(&-1);
            st.modify(1, p + 1, i as i32, 1);
            last.insert(x, i as i32);
            ans = (ans + st.tr[1].sum_sq) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2916](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-ii/description/) · [LeetCode #2916](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/description/)。
