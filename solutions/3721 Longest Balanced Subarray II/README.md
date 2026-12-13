# [3721. 最长平衡子数组 II (Longest Balanced Subarray II)](https://leetcode.cn/problems/longest-balanced-subarray-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`分治`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-balanced-subarray-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-balanced-subarray-ii/description/) | 源码：[JavaScript](./3721%20Longest%20Balanced%20Subarray%20II.js) · [Go](./3721%20Longest%20Balanced%20Subarray%20II.go) · [Rust](./3721%20Longest%20Balanced%20Subarray%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果子数组中&nbsp;<strong class="something">不同偶数&nbsp;</strong>的数量等于&nbsp;<strong class="something">不同奇数&nbsp;</strong>的数量，则称该&nbsp;<strong class="something">子数组&nbsp;</strong>是&nbsp;<strong class="something">平衡的&nbsp;</strong>。</p>

<p>返回&nbsp;<strong class="something">最长&nbsp;</strong>平衡子数组的长度。</p>

<p><strong class="something">子数组&nbsp;</strong>是数组中连续且<strong class="something">&nbsp;</strong><strong class="something">非空&nbsp;</strong>的一段元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,5,4,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[2, 5, 4, 3]</code>。</li>
	<li>它有 2 个不同的偶数 <code>[2, 4]</code> 和 2 个不同的奇数 <code>[5, 3]</code>。因此，答案是 4 。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,2,2,5,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[3, 2, 2, 5, 4]</code>&nbsp;。</li>
	<li>它有 2 个不同的偶数 <code>[2, 4]</code> 和 2 个不同的奇数 <code>[3, 5]</code>。因此，答案是 5。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[2, 3, 2]</code>。</li>
	<li>它有 1 个不同的偶数 <code>[2]</code> 和 1 个不同的奇数 <code>[3]</code>。因此，答案是 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong class="something">提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树 + 前缀和 + 哈希表

> **思考**
>
> 上一题的平方枚举在更长数组上不够。把奇数记 $+1$、偶数记 $-1$，平衡即某段贡献和为 $0$；同一值再次出现时须撤销旧贡献。贡献是区间加减，查询最早出现的前缀和，线段树同时维护区间最值与懒标记即可。

我们可以将问题转化为前缀和问题。定义一个前缀和变量 $\textit{now}$，表示当前子数组中奇数和偶数的差值：

$$
\textit{now} = \text{不同奇数} - \text{不同偶数}
$$

对于奇数元素记为 $+1$，偶数元素记为 $-1$。使用哈希表 $\textit{last}$ 记录每个数字上一次出现的位置，如果数字重复出现，需要撤销其之前的贡献。

为了高效计算每次右端点加入元素后子数组长度，我们使用线段树维护区间前缀和的最小值和最大值，同时支持区间加操作和线段树上二分查询。当遍历到右端点 $i$ 时，先更新当前元素的贡献，然后使用线段树查询最早出现当前前缀和 $\textit{now}$ 的位置 $\textit{pos}$，当前子数组长度为 $i - \textit{pos}$，更新答案：

$$
\textit{ans} = \max(\textit{ans}, i - \textit{pos})
$$

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。每次修改和查询线段树操作的时间复杂度为 $O(\log n)$，枚举右端点共 $n$ 次。

## Solution Explanation (English)

### Solution 1: Segment Tree + Prefix Sum + Hash Table

> **Thinking**
>
> The quadratic scan of the previous problem does not scale. Mapping odds to $+1$ and evens to $-1$, balance becomes a zero-sum segment; a repeated value must undo its earlier contribution. Those updates are range adds, and we query the earliest prefix equal to the current sum, which a segment tree with min/max and lazy tags supports.

We can transform the problem into a prefix sum problem. Define a prefix sum variable $\textit{now}$, representing the difference between odd and even numbers in the current subarray:

$$
\textit{now} = \text{distinct odd numbers} - \text{distinct even numbers}
$$

For odd elements, record as $+1$, and for even elements, record as $-1$. Use a hash table $\textit{last}$ to record the last occurrence position of each number. If a number appears repeatedly, we need to revoke its previous contribution.

To efficiently calculate the subarray length each time a right endpoint element is added, we use a segment tree to maintain the minimum and maximum values of the interval prefix sum, while supporting interval addition operations and binary search queries on the segment tree. When iterating to right endpoint $i$, first update the contribution of the current element, then use the segment tree to query the earliest position $\textit{pos}$ where the current prefix sum $\textit{now}$ appears. The current subarray length is $i - \textit{pos}$, and we update the answer:

$$
\textit{ans} = \max(\textit{ans}, i - \textit{pos})
$$

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array. Each segment tree modification and query operation takes $O(\log n)$, and enumerating the right endpoint $n$ times gives a total time complexity of $O(n \log n)$, and segment tree nodes and the hash table each occupy $O(n)$ space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化维护区间最值 mn/mx 与懒标记的线段树"]
    A --> B{"遍历 nums[i]: 奇记 +1，偶记 -1?"}
    B -->|"是"| C["若 nums[i] 曾出现于 last，区间撤销旧贡献"]
    C --> D["对 [i, n] 施加当前贡献，更新 last[nums[i]] = i"]
    D --> E["线段树二分查找最早前缀和为 0 的位置更新 ans"]
    E --> B
    B -->|"否"| Z(["返回最长平衡长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3721 Longest Balanced Subarray II.js](./3721%20Longest%20Balanced%20Subarray%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-balanced-subarray-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestBalanced(nums) {
    const n = nums.length;
    const tr = Array.from({
        length: (n + 1) * 4
    }, ()=>({
            l: 0,
            r: 0,
            mn: 0,
            mx: 0,
            lazy: 0
        }));
    function build(u, l, r) {
        tr[u].l = l;
        tr[u].r = r;
        if (l === r) return;
        const mid = l + r >> 1;
        build(u << 1, l, mid);
        build(u << 1 | 1, mid + 1, r);
    }
    function apply(u, v) {
        tr[u].mn += v;
        tr[u].mx += v;
        tr[u].lazy += v;
    }
    function pushdown(u) {
        if (tr[u].lazy !== 0) {
            apply(u << 1, tr[u].lazy);
            apply(u << 1 | 1, tr[u].lazy);
            tr[u].lazy = 0;
        }
    }
    function pushup(u) {
        tr[u].mn = Math.min(tr[u << 1].mn, tr[u << 1 | 1].mn);
        tr[u].mx = Math.max(tr[u << 1].mx, tr[u << 1 | 1].mx);
    }
    function modify(u, l, r, v) {
        if (tr[u].l >= l && tr[u].r <= r) {
            apply(u, v);
            return;
        }
        pushdown(u);
        const mid = tr[u].l + tr[u].r >> 1;
        if (l <= mid) modify(u << 1, l, r, v);
        if (r > mid) modify(u << 1 | 1, l, r, v);
        pushup(u);
    }
    function query(u, target) {
        if (tr[u].l === tr[u].r) return tr[u].l;
        pushdown(u);
        if (tr[u << 1].mn <= target && target <= tr[u << 1].mx) {
            return query(u << 1, target);
        }
        return query(u << 1 | 1, target);
    }
    build(1, 0, n);
    const last = new Map();
    let now = 0, ans = 0;
    nums.forEach((x, idx)=>{
        const i = idx + 1;
        const det = x & 1 ? 1 : -1;
        if (last.has(x)) {
            modify(1, last.get(x), n, -det);
            now -= det;
        }
        last.set(x, i);
        modify(1, i, n, det);
        now += det;
        const pos = query(1, now);
        ans = Math.max(ans, i - pos);
    });
    return ans;
}
```

### Go

> 源码：[3721 Longest Balanced Subarray II.go](./3721%20Longest%20Balanced%20Subarray%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-balanced-subarray-ii/description/

// Segment tree node
type Node struct {
	l, r   int // segment range
	mn, mx int // minimum / maximum prefix sum
	lazy   int // lazy propagation (range add)
}

// Segment tree
type SegmentTree struct {
	tr []Node
}

// Build a segment tree for range [0, n]
func NewSegmentTree(n int) *SegmentTree {
	st := &SegmentTree{
		tr: make([]Node, n<<2),
	}
	st.build(1, 0, n)
	return st
}

// Initialize all prefix sums to 0
func (st *SegmentTree) build(u, l, r int) {
	st.tr[u] = Node{l: l, r: r, mn: 0, mx: 0, lazy: 0}
	if l == r {
		return
	}
	mid := (l + r) >> 1
	st.build(u<<1, l, mid)
	st.build(u<<1|1, mid+1, r)
}

// Add v to all prefix sums in [l, r]
func (st *SegmentTree) modify(u, l, r, v int) {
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

// Binary search on the segment tree
// Find the smallest index where prefix sum == target
func (st *SegmentTree) query(u, target int) int {
	if st.tr[u].l == st.tr[u].r {
		return st.tr[u].l
	}
	st.pushdown(u)
	left, right := u<<1, u<<1|1
	if st.tr[left].mn <= target && target <= st.tr[left].mx {
		return st.query(left, target)
	}
	return st.query(right, target)
}

// Apply range addition
func (st *SegmentTree) apply(u, v int) {
	st.tr[u].mn += v
	st.tr[u].mx += v
	st.tr[u].lazy += v
}

// Update from children
func (st *SegmentTree) pushup(u int) {
	st.tr[u].mn = min(st.tr[u<<1].mn, st.tr[u<<1|1].mn)
	st.tr[u].mx = max(st.tr[u<<1].mx, st.tr[u<<1|1].mx)
}

// Push lazy value down
func (st *SegmentTree) pushdown(u int) {
	if st.tr[u].lazy != 0 {
		v := st.tr[u].lazy
		st.apply(u<<1, v)
		st.apply(u<<1|1, v)
		st.tr[u].lazy = 0
	}
}

// Main function
func longestBalanced(nums []int) int {
	n := len(nums)
	st := NewSegmentTree(n)

	// last[x] = last position where value x appeared
	last := make(map[int]int)

	now := 0 // current prefix sum
	ans := 0 // answer

	// Enumerate right endpoint
	for i := 1; i <= n; i++ {
		x := nums[i-1]
		det := -1
		if x&1 == 1 {
			det = 1
		}

		// Remove previous contribution if x appeared before
		if pos, ok := last[x]; ok {
			st.modify(1, pos, n, -det)
			now -= det
		}

		// Add current contribution
		last[x] = i
		st.modify(1, i, n, det)
		now += det

		// Find earliest position with same prefix sum
		pos := st.query(1, now)
		ans = max(ans, i-pos)
	}

	return ans
}
```

### Rust

> 源码：[3721 Longest Balanced Subarray II.rs](./3721%20Longest%20Balanced%20Subarray%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-balanced-subarray-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_balanced(nums: Vec<i32>) -> i32 {
        #[derive(Clone, Default)]
        struct Node {
            l: usize,
            r: usize,
            mn: i32,
            mx: i32,
            lazy: i32,
        }

        struct SegmentTree {
            tr: Vec<Node>,
        }

        impl SegmentTree {
            fn new(n: usize) -> Self {
                let mut st = Self {
                    tr: vec![Node::default(); (n + 1) * 4],
                };
                st.build(1, 0, n);
                st
            }

            fn build(&mut self, u: usize, l: usize, r: usize) {
                self.tr[u] = Node {
                    l,
                    r,
                    mn: 0,
                    mx: 0,
                    lazy: 0,
                };
                if l == r {
                    return;
                }
                let mid = (l + r) >> 1;
                self.build(u << 1, l, mid);
                self.build(u << 1 | 1, mid + 1, r);
            }

            fn apply(&mut self, u: usize, v: i32) {
                self.tr[u].mn += v;
                self.tr[u].mx += v;
                self.tr[u].lazy += v;
            }

            fn pushup(&mut self, u: usize) {
                self.tr[u].mn = self.tr[u << 1].mn.min(self.tr[u << 1 | 1].mn);
                self.tr[u].mx = self.tr[u << 1].mx.max(self.tr[u << 1 | 1].mx);
            }

            fn pushdown(&mut self, u: usize) {
                let v = self.tr[u].lazy;
                if v != 0 {
                    self.apply(u << 1, v);
                    self.apply(u << 1 | 1, v);
                    self.tr[u].lazy = 0;
                }
            }

            fn modify(&mut self, u: usize, l: usize, r: usize, v: i32) {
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

            fn query(&mut self, u: usize, target: i32) -> usize {
                if self.tr[u].l == self.tr[u].r {
                    return self.tr[u].l;
                }
                self.pushdown(u);
                let left = u << 1;
                let right = u << 1 | 1;
                if self.tr[left].mn <= target && target <= self.tr[left].mx {
                    self.query(left, target)
                } else {
                    self.query(right, target)
                }
            }
        }

        let n = nums.len();
        let mut st = SegmentTree::new(n);
        let mut last = HashMap::new();
        let mut now = 0i32;
        let mut ans = 0usize;

        for (idx, &x) in nums.iter().enumerate() {
            let i = idx + 1;
            let det = if x & 1 == 1 { 1 } else { -1 };
            if let Some(&pos) = last.get(&x) {
                st.modify(1, pos, n, -det);
                now -= det;
            }
            last.insert(x, i);
            st.modify(1, i, n, det);
            now += det;

            let pos = st.query(1, now);
            ans = ans.max(i - pos);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3721](https://leetcode.cn/problems/longest-balanced-subarray-ii/description/) · [LeetCode #3721](https://leetcode.com/problems/longest-balanced-subarray-ii/description/)。
