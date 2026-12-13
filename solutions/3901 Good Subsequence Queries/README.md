# [3901. 好子序列查询 (Good Subsequence Queries)](https://leetcode.cn/problems/good-subsequence-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/good-subsequence-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/good-subsequence-queries/description/) | 源码：[JavaScript](./3901%20Good%20Subsequence%20Queries.js) · [Go](./3901%20Good%20Subsequence%20Queries.go) · [Rust](./3901%20Good%20Subsequence%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>p</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong>非空子序列</strong>&nbsp;满足以下条件，则称其为<strong>&nbsp;好子序列</strong>：</p>

<ul>
	<li>其长度<strong>&nbsp;严格小于</strong> <code>n</code>。</li>
	<li>其所有元素的<strong>&nbsp;最大公约数（GCD）</strong>恰好等于 <code>p</code>。</li>
</ul>

<p>另给定一个长度为 <code>q</code> 的二维整数数组 <code>queries</code>，其中 <code>queries[i] = [ind<sub>i</sub>, val<sub>i</sub>]</code> 表示你需要将 <code>nums[ind<sub>i</sub>]</code> 更新为 <code>val<sub>i</sub></code>。</p>

<p>在每次查询更新后，判断当前数组中是否存在<strong>&nbsp;任意一个好子序列</strong>。</p>

<p>返回一个整数，表示使得数组中存在&nbsp;<strong>好子序列</strong>&nbsp;的查询&nbsp;<strong>次数</strong>。</p>

<p><strong>子序列</strong>&nbsp;是指通过删除原序列中的某些元素或不删除任何元素，并且不改变剩余元素相对顺序后得到的序列。</p>

<p><code>gcd(a, b)</code> 表示 <code>a</code> 和 <code>b</code> 的<strong>&nbsp;最大公约数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,8,12,16], p = 2, queries = [[0,3],[2,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;"><code>[ind<sub>i</sub>, val<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">更新后的 <code>nums</code></th>
			<th style="border: 1px solid black;">是否存在好子序列</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[0, 3]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[0]</code> 更新为 <code>3</code></td>
			<td style="border: 1px solid black;"><code>[3, 8, 12, 16]</code></td>
			<td style="border: 1px solid black;">否，因为不存在最大公约数恰好为 <code>p = 2</code> 的子序列</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[2, 6]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[2]</code> 更新为 <code>6</code></td>
			<td style="border: 1px solid black;"><code>[3, 8, 6, 16]</code></td>
			<td style="border: 1px solid black;">是，子序列 <code>[8, 6]</code> 的最大公约数恰好为 <code>p = 2</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,5,7,8], p = 3, queries = [[0,6],[1,9],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;"><code>[ind<sub>i</sub>, val<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">更新后的 <code>nums</code></th>
			<th style="border: 1px solid black;">是否存在好子序列</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[0, 6]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[0]</code> 更新为 <code>6</code></td>
			<td style="border: 1px solid black;"><code>[6, 5, 7, 8]</code></td>
			<td style="border: 1px solid black;">否，因为不存在最大公约数恰好为 <code>p = 3</code> 的子序列</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[1, 9]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[1]</code> 更新为 <code>9</code></td>
			<td style="border: 1px solid black;"><code>[6, 9, 7, 8]</code></td>
			<td style="border: 1px solid black;">是，子序列 <code>[6, 9]</code> 的最大公约数恰好为 <code>p = 3</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[2, 3]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[2]</code> 更新为 <code>3</code></td>
			<td style="border: 1px solid black;"><code>[6, 9, 3, 8]</code></td>
			<td style="border: 1px solid black;">是，子序列 <code>[6, 9, 3]</code> 的最大公约数恰好为 <code>p = 3</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,7,9], p = 2, queries = [[1,4],[2,8]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;"><code>[ind<sub>i</sub>, val<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">更新后的 <code>nums</code></th>
			<th style="border: 1px solid black;">是否存在好子序列</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[1, 4]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[1]</code> 更新为 <code>4</code></td>
			<td style="border: 1px solid black;"><code>[5, 4, 9]</code></td>
			<td style="border: 1px solid black;">否，因为不存在最大公约数恰好为 <code>p = 2</code> 的子序列</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[2, 8]</code></td>
			<td style="border: 1px solid black;">将 <code>nums[2]</code> 更新为 <code>8</code></td>
			<td style="border: 1px solid black;"><code>[5, 4, 8]</code></td>
			<td style="border: 1px solid black;">否，因为不存在最大公约数恰好为 <code>p = 2</code> 的子序列</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i] = [ind<sub>i</sub>, val<sub>i</sub>]</code></li>
	<li><code>1 &lt;= val<sub>i</sub>, p &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= ind<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树 + GCD

> **思考**
>
> 每次询问后都重新枚举子序列并计算 GCD，在 $n,q\le 5\times 10^4$ 下无法接受。注意到只有 $p$ 的倍数可能进入 GCD 恰为 $p$ 的子序列，非倍数可视为不参与。
>
> 将每个位置存为「是 $p$ 的倍数则取其值，否则为 $0$」，全体候选的 GCD $g$ 即可在线段树上维护。若 $g\neq p$，答案必为否；若 $g=p$ 且并非全部元素都是倍数，直接取全部候选即可，长度已小于 $n$。
>
> 仅当 $n\le 6$ 且全部元素都是倍数时，才需要删去一个位置并用区间 GCD 判断剩余是否仍为 $p$。 $n>6$ 时，整体 GCD 已为 $p$ 则必可删去一个元素而不破坏该条件。

我们只关心 $p$ 的倍数，因为如果一个数不是 $p$ 的倍数，那么它不可能出现在 GCD 恰好为 $p$ 的子序列中。

因此，可以将数组中不是 $p$ 的倍数的位置视为 $0$，只在线段树中维护每个位置对应的值：

- 如果 $\textit{nums}[i]$ 是 $p$ 的倍数，则在线段树中存储它本身；
- 否则在线段树中存储 $0$。

这样一来，整棵线段树维护的就是当前所有 $p$ 的倍数的 GCD。记这个值为 $g$：

- 如果 $g \ne p$，那么无论怎么选，所有候选元素的 GCD 都不可能恰好为 $p$，答案一定为否；
- 如果 $g = p$，则说明所有 $p$ 的倍数整体已经满足 GCD 为 $p$。

接下来还需要满足子序列长度严格小于 $n$。

- 如果当前并不是所有元素都是 $p$ 的倍数，即满足条件的元素个数 $\textit{cnt} < n$，那么我们直接取所有 $p$ 的倍数即可，它本身就是一个长度小于 $n$ 的好子序列；
- 如果 $\textit{cnt} = n$，说明所有元素都是 $p$ 的倍数，此时必须删去至少一个元素，判断剩余元素的 GCD 是否仍然为 $p$。

这里有一个结论：如果 $n > 6$ 且所有元素都是 $p$ 的倍数，并且整体 GCD 已经是 $p$，那么一定可以删去一个元素后仍然满足 GCD 为 $p$。因此只有在 $n \le 6$ 且所有元素都是 $p$ 的倍数时，才需要暴力枚举删除哪个位置，并通过线段树查询其左右两部分的 GCD，再合并判断是否等于 $p$。

线段树支持两种操作：

- 单点修改：某个位置的值变为新值或变为 $0$；
- 区间查询：求某一段区间的 GCD。

每次查询更新后，按照上面的规则判断即可。

时间复杂度 $O((n + q) \log n)$，最坏情况下当 $n \le 6$ 时每次还要额外枚举删除位置，但这是常数级的，因此总复杂度仍为 $O((n + q) \log n)$。空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $q$ 是查询次数。

## Solution Explanation (English)

### Solution 1: Segment Tree + GCD

> **Thinking**
>
> Recomputing subsequence GCDs after every update is impossible for $n,q\le 5\times 10^4$. Only multiples of $p$ can appear in a subsequence whose GCD is exactly $p$; other entries can be ignored.
>
> Store $\textit{nums}[i]$ itself when it is a multiple of $p$, and $0$ otherwise, then maintain the GCD $g$ of all candidates in a segment tree. If $g\neq p$ the answer is no; if $g=p$ and not every element is a multiple, the full candidate set already has length less than $n$.
>
> Only when $n\le 6$ and every element is a multiple do we delete one index and query the remaining GCD. For $n>6$, a global GCD of $p$ already guarantees that some deletion keeps the GCD equal to $p$.

We only care about numbers that are multiples of $p$, because if a number is not divisible by $p$, it can never belong to a subsequence whose GCD is exactly $p$.

Therefore, we can treat positions whose values are not divisible by $p$ as $0$, and only maintain the following value for each position in the segment tree:

- If $\textit{nums}[i]$ is divisible by $p$, store its actual value in the segment tree.
- Otherwise, store $0$.

In this way, the whole segment tree maintains the GCD of all current multiples of $p$. Denote it by $g$:

- If $g \ne p$, then no matter how we choose, the GCD of all candidate elements cannot be exactly $p$, so the answer is definitely false.
- If $g = p$, then all multiples of $p$ together already have GCD equal to $p$.

Next, we still need the subsequence length to be strictly smaller than $n$.

- If not all elements are divisible by $p$, that is, the number of valid elements satisfies $\textit{cnt} < n$, then we can directly take all multiples of $p$, and this is already a good subsequence of length less than $n$.
- If $\textit{cnt} = n$, then every element is divisible by $p$, so we must delete at least one element and check whether the GCD of the remaining elements is still $p$.

Here we use the following fact: if $n > 6$, all elements are divisible by $p$, and the overall GCD is already $p$, then we can always delete one element and still keep the GCD equal to $p$. So we only need to brute-force the deleted position when $n \le 6$ and all elements are divisible by $p$. In that case, we query the GCD of the left part and the right part with the segment tree, and then merge them.

The segment tree supports two operations:

- Point update: change one position to the new value or to $0$.
- Range query: get the GCD of a given interval.

After each query update, we just apply the rules above to determine whether a good subsequence exists.

The time complexity is $O((n + q) \log n)$. In the worst case, when $n \le 6$, we additionally enumerate the deleted position for each query, but that is only a constant factor. So the total complexity remains $O((n + q) \log n)$. The space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$ and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums、质数 p 与查询序列"]) --> A["仅保留 p 的倍数 (非倍数置 0)，线段树维护区间 GCD"]
    A --> B["处理修改或查询: 单点更新后读取全局根 GCD 值 g"]
    B --> C{"g 等于 p?"}
    C -->|"否"| D["无法凑出 GCD 为 p，记为 false"]
    C -->|"是"| E{"存在非倍数或长度 n 大于 6?"}
    E -->|"是"| F["必可取真子序列满足条件，记为 true"]
    E -->|"否"| G["n ≤ 6 且全为倍数，枚举删去 1 个位置验证其余 GCD"]
    D --> Z(["返回每次查询的布尔结果"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3901 Good Subsequence Queries.js](./3901%20Good%20Subsequence%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/good-subsequence-queries/description/
 */

function gcd(a, b) {
    while(b !== 0){
        [a, b] = [
            b,
            a % b
        ];
    }
    return a;
}
class SegNode {
    l;
    r;
    g;
    constructor(l, r){
        this.l = l;
        this.r = r;
        this.g = 0;
    }
}
class SegmentTree {
    tr;
    constructor(n){
        this.tr = Array(n << 2);
        this.build(1, 1, n);
    }
    build(u, l, r) {
        this.tr[u] = new SegNode(l, r);
        if (l === r) {
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid);
        this.build(u << 1 | 1, mid + 1, r);
    }
    pushup(u) {
        this.tr[u].g = gcd(this.tr[u << 1].g, this.tr[u << 1 | 1].g);
    }
    modify(u, x, v) {
        if (this.tr[u].l === this.tr[u].r) {
            this.tr[u].g = v;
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
        if (l > r) {
            return 0;
        }
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u].g;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (r <= mid) {
            return this.query(u << 1, l, r);
        }
        if (l > mid) {
            return this.query(u << 1 | 1, l, r);
        }
        return gcd(this.query(u << 1, l, mid), this.query(u << 1 | 1, mid + 1, r));
    }
}
/**
 * @param {number[]} nums
 * @param {number} p
 * @param {number[][]} queries
 * @return {number}
 */
function countGoodSubseq(nums, p, queries) {
    const n = nums.length;
    const tree = new SegmentTree(n);
    let cnt = 0;
    for(let i = 0; i < n; ++i){
        if (nums[i] % p === 0) {
            tree.modify(1, i + 1, nums[i]);
            ++cnt;
        }
    }
    let ans = 0;
    for (const [idx, val] of queries){
        if (nums[idx] % p === 0) {
            tree.modify(1, idx + 1, 0);
            --cnt;
        }
        if (val % p === 0) {
            tree.modify(1, idx + 1, val);
            ++cnt;
        }
        nums[idx] = val;
        if (tree.tr[1].g !== p) {
            continue;
        }
        if (cnt < n || n > 6) {
            ++ans;
            continue;
        }
        for(let i = 1; i <= n; ++i){
            const leftG = tree.query(1, 1, i - 1);
            const rightG = tree.query(1, i + 1, n);
            if (gcd(leftG, rightG) === p) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3901 Good Subsequence Queries.go](./3901%20Good%20Subsequence%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/good-subsequence-queries/description/

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

type Node struct {
	l, r int
	g    int
}

func NewNode(l, r int) *Node {
	return &Node{l: l, r: r, g: 0}
}

type SegmentTree struct {
	tr []*Node
}

func NewSegmentTree(n int) *SegmentTree {
	tree := &SegmentTree{tr: make([]*Node, n<<2)}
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

func (st *SegmentTree) pushup(u int) {
	st.tr[u].g = gcd(st.tr[u<<1].g, st.tr[u<<1|1].g)
}

func (st *SegmentTree) modify(u, x, v int) {
	if st.tr[u].l == st.tr[u].r {
		st.tr[u].g = v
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

func (st *SegmentTree) query(u, l, r int) int {
	if l > r {
		return 0
	}
	if st.tr[u].l >= l && st.tr[u].r <= r {
		return st.tr[u].g
	}
	mid := (st.tr[u].l + st.tr[u].r) >> 1
	if r <= mid {
		return st.query(u<<1, l, r)
	}
	if l > mid {
		return st.query(u<<1|1, l, r)
	}
	return gcd(st.query(u<<1, l, mid), st.query(u<<1|1, mid+1, r))
}

func countGoodSubseq(nums []int, p int, queries [][]int) int {
	n := len(nums)
	tree := NewSegmentTree(n)
	cnt := 0
	for i, x := range nums {
		if x%p == 0 {
			tree.modify(1, i+1, x)
			cnt++
		}
	}

	ans := 0
	for _, q := range queries {
		idx, val := q[0], q[1]
		if nums[idx]%p == 0 {
			tree.modify(1, idx+1, 0)
			cnt--
		}
		if val%p == 0 {
			tree.modify(1, idx+1, val)
			cnt++
		}
		nums[idx] = val

		if tree.tr[1].g != p {
			continue
		}
		if cnt < n || n > 6 {
			ans++
			continue
		}
		for i := 1; i <= n; i++ {
			leftG := tree.query(1, 1, i-1)
			rightG := tree.query(1, i+1, n)
			if gcd(leftG, rightG) == p {
				ans++
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3901 Good Subsequence Queries.rs](./3901%20Good%20Subsequence%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/good-subsequence-queries/description/

impl Solution {
    pub fn count_good_subseq(mut nums: Vec<i32>, p: i32, queries: Vec<Vec<i32>>) -> i32 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        struct SegTree {
            n: usize,
            tr: Vec<i32>,
        }

        impl SegTree {
            fn new(n: usize) -> Self {
                Self {
                    n,
                    tr: vec![0; 2 * n],
                }
            }

            fn modify(&mut self, mut i: usize, v: i32) {
                i += self.n;
                self.tr[i] = v;
                while i > 1 {
                    i >>= 1;
                    self.tr[i] = gcd(self.tr[i << 1], self.tr[i << 1 | 1]);
                }
            }

            fn query(&self, mut l: usize, mut r: usize) -> i32 {
                let mut res = 0;
                l += self.n;
                r += self.n;
                while l < r {
                    if l & 1 == 1 {
                        res = gcd(res, self.tr[l]);
                        l += 1;
                    }
                    if r & 1 == 1 {
                        r -= 1;
                        res = gcd(res, self.tr[r]);
                    }
                    l >>= 1;
                    r >>= 1;
                }
                res
            }
        }

        let n = nums.len();
        if n == 0 {
            return 0;
        }
        let mut tree = SegTree::new(n);
        let mut cnt = 0usize;
        for (i, &x) in nums.iter().enumerate() {
            if x % p == 0 {
                tree.modify(i, x);
                cnt += 1;
            }
        }

        let mut ans = 0;
        for q in queries {
            let idx = q[0] as usize;
            let val = q[1];
            if nums[idx] % p == 0 {
                tree.modify(idx, 0);
                cnt -= 1;
            }
            if val % p == 0 {
                tree.modify(idx, val);
                cnt += 1;
            }
            nums[idx] = val;

            if tree.tr[1] != p {
                continue;
            }
            if cnt < n || n > 6 {
                ans += 1;
                continue;
            }
            for i in 0..n {
                let left_g = tree.query(0, i);
                let right_g = tree.query(i + 1, n);
                if gcd(left_g, right_g) == p {
                    ans += 1;
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3901](https://leetcode.cn/problems/good-subsequence-queries/description/) · [LeetCode #3901](https://leetcode.com/problems/good-subsequence-queries/description/)。
