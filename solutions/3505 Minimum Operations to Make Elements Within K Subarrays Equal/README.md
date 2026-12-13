# [3505. 使 K 个子数组内元素相等的最少操作数 (Minimum Operations to Make Elements Within K Subarrays Equal)](https://leetcode.cn/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`动态规划`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/) | 源码：[JavaScript](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.js) · [Go](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.go) · [Rust](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>x</code> 和 <code>k</code>。你可以执行以下操作任意次（<strong>包括零次</strong>）：</p>

<ul>
	<li>将 <code>nums</code> 中的任意一个元素加 1 或减 1。</li>
</ul>

<p>返回为了使 <code>nums</code> 中<strong> 至少 </strong>包含 <code>k</code> 个长度&nbsp;<strong>恰好&nbsp;</strong>为 <code>x</code> 的<strong>不重叠子数组</strong>（每个子数组中的所有元素都相等）所需要的 <strong>最少</strong> 操作数。</p>

<p><strong>子数组</strong> 是数组中连续、非空的一段元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,-2,1,3,7,3,6,4,-1], x = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>进行 3 次操作，将 <code>nums[1]</code> 加 3；进行 2 次操作，将 <code>nums[3]</code> 减 2。得到的数组为 <code>[5, 1, 1, 1, 7, 3, 6, 4, -1]</code>。</li>
	<li>进行 1 次操作，将 <code>nums[5]</code> 加 1；进行 2 次操作，将 <code>nums[6]</code> 减 2。得到的数组为 <code>[5, 1, 1, 1, 7, 4, 4, 4, -1]</code>。</li>
	<li>现在，子数组 <code>[1, 1, 1]</code>（下标 1 到 3）和 <code>[4, 4, 4]</code>（下标 5 到 7）中的所有元素都相等。总共进行了 8 次操作，因此输出为 8。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,-2,-2,-2,1,5], x = 2, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>进行 3 次操作，将 <code>nums[4]</code> 减 3。得到的数组为 <code>[9, -2, -2, -2, -2, 5]</code>。</li>
	<li>现在，子数组 <code>[-2, -2]</code>（下标 1 到 2）和 <code>[-2, -2]</code>（下标 3 到 4）中的所有元素都相等。总共进行了 3 次操作，因此输出为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>2 &lt;= x &lt;= nums.length</code></li>
	<li><code>1 &lt;= k &lt;= 15</code></li>
	<li><code>2 &lt;= k * x &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 动态规划

> **思考**
>
> $n \le 10^5$ 且 $k \le 15$，不能对每个长度为 $x$ 的窗口暴力排序后再搜索组合。将一段子数组变为全相等的最少操作数是各元素到中位数的距离之和，需要用两个有序集合 $l$ 和 $r$ 分别维护滑动窗口的较小半与较大半以及各自的元素和，从而在窗口滑动时以 $O(\log x)$ 更新、 $O(1)$ 查询当前窗口的最小代价。
>
> 选取 $k$ 个不重叠窗口可以通过动态规划求解：令 $f[i][j]$ 为考虑前 $i$ 个元素、已选出 $j$ 个长度为 $x$ 的子数组的最小操作数，转移时要么不以第 $i$ 个元素作为子数组结尾（即 $f[i - 1][j]$），要么将 $[i - x, i - 1]$ 作为第 $j$ 个子数组（即 $f[i - x][j - 1] + w$）。由于 $k$ 很小，总时间复杂度 $O(n(\log x + k))$ 可以通过。

要使一个长度为 $x$ 的子数组内所有元素相等，最少操作数是将所有元素都变为该子数组的中位数。为了在滑动窗口过程中高效求出每个长度为 $x$ 的子数组的最小操作数，我们设计一个数据结构 $\textit{MedianCost}$，内部维护两个有序多重集合 $l$ 和 $r$ 以及它们的元素和 $\textit{s1}$ 和 $\textit{s2}$：

- 集合 $l$ 保存窗口中较小的一半元素，集合 $r$ 保存较大的一半元素，并通过 $\textit{adjust}$ 操作保持 $0 \le |l| - |r| \le 1$，此时 $l$ 中的最大元素即为窗口的中位数 $\textit{mid}$。
- $\textit{add}(v)$：先将元素 $v$ 加入 $r$ 并累加到 $\textit{s2}$，再将 $r$ 中的最小元素移入 $l$ 并更新 $\textit{s1}$、 $\textit{s2}$，最后调用 $\textit{adjust}$ 平衡两个集合的大小。
- $\textit{remove}(v)$：若 $v \in l$ 则从 $l$ 中移除并从 $\textit{s1}$ 中减去 $v$，否则从 $r$ 中移除并从 $\textit{s2}$ 中减去 $v$，最后调用 $\textit{adjust}$ 平衡大小。
- $\textit{query}()$：记中位数 $\textit{mid}$ 为 $l$ 的最大元素，将窗口内所有元素变为 $\textit{mid}$ 的操作数为 $|l| \times \textit{mid} - \textit{s1} + \textit{s2} - |r| \times \textit{mid}$。

接下来使用动态规划求解。定义 $f[i][j]$ 表示在数组 $\textit{nums}$ 的前 $i$ 个元素中，选出 $j$ 个长度为 $x$ 的不重叠子数组并使每个子数组内元素相等所需的最少操作数。初始时 $f[0][0] = 0$，其余状态均为 $+\infty$。

我们从 $i = 1$ 到 $n$ 依次遍历，将 $\textit{nums}[i - 1]$ 加入 $\textit{mc}$，查询当前窗口的操作代价 $w = \textit{mc}.\textit{query}()$。对于每个 $j \in [0, k]$：

- 若不在第 $i$ 个元素处结束子数组，则 $f[i][j] = f[i - 1][j]$；
- 若 $j > 0$ 且 $i \ge x$，可以选择子数组 $\textit{nums}[i - x .. i - 1]$ 作为第 $j$ 个子数组，此时有状态转移：

$$
f[i][j] = \min(f[i - 1][j], f[i - x][j - 1] + w)
$$

当 $i \ge x$ 时，在进入下一轮前将滑出窗口的元素 $\textit{nums}[i - x]$ 从 $\textit{mc}$ 中移除。遍历结束后， $f[n][k]$ 即为答案。

时间复杂度 $O(n(\log x + k))$，空间复杂度 $O(nk)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered Set + Dynamic Programming

> **Thinking**
>
> $n \le 10^5$ and $k \le 15$, so we cannot brute-force sort every window of length $x$ and then search combinations. The minimum operations to make a subarray all equal is the sum of distances to its median. By maintaining two ordered sets $l$ and $r$ for the lower and upper halves of the sliding window along with their sums, we can update the window in $O(\log x)$ time and query its minimum cost in $O(1)$ time.
>
> Choosing $k$ non-overlapping windows can be solved with dynamic programming: let $f[i][j]$ be the minimum cost to choose $j$ subarrays of length $x$ from the first $i$ elements. At step $i$, we either skip ending a subarray at $i$ (cost $f[i - 1][j]$) or place the $j$-th subarray at $[i - x, i - 1]$ (cost $f[i - x][j - 1] + w$). Since $k$ is small, the total time complexity $O(n(\log x + k))$ easily passes.

To make all elements in a subarray of length $x$ equal, the minimum number of operations is achieved by changing every element to the median of the subarray. To efficiently compute this minimum cost for every sliding window of length $x$, we design a helper structure $\textit{MedianCost}$ that maintains two ordered multisets $l$ and $r$ along with their element sums $\textit{s1}$ and $\textit{s2}$:

- Multiset $l$ stores the smaller half of the elements in the window and $r$ stores the larger half. The $\textit{adjust}$ method keeps $0 \le |l| - |r| \le 1$, so the largest element in $l$ is always the median $\textit{mid}$ of the window.
- $\textit{add}(v)$: inserts $v$ into $r$ and adds $v$ to $\textit{s2}$, then moves the smallest element of $r$ into $l$ (updating $\textit{s2}$ and $\textit{s1}$), and calls $\textit{adjust}$ to rebalance the sizes.
- $\textit{remove}(v)$: if $v \in l$, removes $v$ from $l$ and subtracts $v$ from $\textit{s1}$; otherwise removes $v$ from $r$ and subtracts $v$ from $\textit{s2}$, and then calls $\textit{adjust}$ to rebalance.
- $\textit{query}()$: letting $\textit{mid}$ be the largest element in $l$, the number of operations to make all elements in the window equal to $\textit{mid}$ is $|l| \times \textit{mid} - \textit{s1} + \textit{s2} - |r| \times \textit{mid}$.

We then use dynamic programming. Define $f[i][j]$ as the minimum number of operations to choose $j$ non-overlapping subarrays of length $x$ from the first $i$ elements of $\textit{nums}$ such that all elements within each subarray are equal. Initially, $f[0][0] = 0$ and all other states are set to $+\infty$.

We iterate $i$ from $1$ to $n$, adding $\textit{nums}[i - 1]$ to $\textit{mc}$ and querying the current window cost $w = \textit{mc}.\textit{query}()$. For each $j \in [0, k]$:

- If we do not end a subarray at the $i$-th element, $f[i][j] = f[i - 1][j]$;
- If $j > 0$ and $i \ge x$, we can choose the subarray $\textit{nums}[i - x .. i - 1]$ as the $j$-th subarray, giving the transition:

$$
f[i][j] = \min(f[i - 1][j], f[i - x][j - 1] + w)
$$

When $i \ge x$, we remove the outgoing element $\textit{nums}[i - x]$ from $\textit{mc}$ before moving to the next index. After the loop, $f[n][k]$ is the answer.

The time complexity is $O(n(\log x + k))$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、窗口长 x 与 k"]) --> A["双有序集合维护滑窗与中位数"]
    A --> B["滑窗计算各位置变等最小代价"]
    B --> C["初始化二维 DP 状态 f[i][j]"]
    C --> D["决策第 i 位跳过或选长为 x 窗口"]
    D --> E["状态转移取较小总操作代价"]
    E --> Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3505 Minimum Operations to Make Elements Within K Subarrays Equal.js](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/
 */

class Node {
    key;
    pri;
    cnt;
    left = null;
    right = null;
    constructor(key){
        this.key = key;
        this.pri = Math.random();
        this.cnt = 1;
    }
}
class Treap {
    root = null;
    rotateRight(o) {
        const p = o.left;
        o.left = p.right;
        p.right = o;
        return p;
    }
    rotateLeft(o) {
        const p = o.right;
        o.right = p.left;
        p.left = o;
        return p;
    }
    merge(a, b) {
        if (!a) return b;
        if (!b) return a;
        if (a.pri > b.pri) {
            a.right = this.merge(a.right, b);
            return a;
        }
        b.left = this.merge(a, b.left);
        return b;
    }
    insert(o, x) {
        if (!o) return new Node(x);
        if (x === o.key) {
            o.cnt++;
        } else if (x < o.key) {
            o.left = this.insert(o.left, x);
            if (o.left.pri > o.pri) {
                o = this.rotateRight(o);
            }
        } else {
            o.right = this.insert(o.right, x);
            if (o.right.pri > o.pri) {
                o = this.rotateLeft(o);
            }
        }
        return o;
    }
    erase(o, x) {
        if (!o) return null;
        if (x < o.key) {
            o.left = this.erase(o.left, x);
        } else if (x > o.key) {
            o.right = this.erase(o.right, x);
        } else {
            if (o.cnt > 1) {
                o.cnt--;
            } else {
                return this.merge(o.left, o.right);
            }
        }
        return o;
    }
    add(x) {
        this.root = this.insert(this.root, x);
    }
    remove(x) {
        this.root = this.erase(this.root, x);
    }
    contains(x) {
        let o = this.root;
        while(o){
            if (x === o.key) return true;
            o = x < o.key ? o.left : o.right;
        }
        return false;
    }
    first() {
        let o = this.root;
        while(o.left)o = o.left;
        return o.key;
    }
    last() {
        let o = this.root;
        while(o.right)o = o.right;
        return o.key;
    }
}
class MedianCost {
    l = new Treap();
    r = new Treap();
    n1 = 0;
    n2 = 0;
    s1 = 0;
    s2 = 0;
    adjust() {
        while(this.n1 - this.n2 > 1){
            const x = this.l.last();
            this.l.remove(x);
            this.n1--;
            this.s1 -= x;
            this.r.add(x);
            this.n2++;
            this.s2 += x;
        }
        while(this.n2 > this.n1){
            const x = this.r.first();
            this.r.remove(x);
            this.n2--;
            this.s2 -= x;
            this.l.add(x);
            this.n1++;
            this.s1 += x;
        }
    }
    add(x) {
        this.r.add(x);
        this.n2++;
        this.s2 += x;
        const y = this.r.first();
        this.r.remove(y);
        this.n2--;
        this.s2 -= y;
        this.l.add(y);
        this.n1++;
        this.s1 += y;
        this.adjust();
    }
    remove(x) {
        if (this.l.contains(x)) {
            this.l.remove(x);
            this.n1--;
            this.s1 -= x;
        } else {
            this.r.remove(x);
            this.n2--;
            this.s2 -= x;
        }
        this.adjust();
    }
    query() {
        const mid = this.l.last();
        return this.n1 * mid - this.s1 + this.s2 - this.n2 * mid;
    }
}
/**
 * @param {number[]} nums
 * @param {number} x
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, x, k) {
    const n = nums.length;
    const INF = Number.MAX_SAFE_INTEGER;
    const f = Array.from({
        length: n + 1
    }, ()=>new Array(k + 1).fill(INF));
    f[0][0] = 0;
    const mc = new MedianCost();
    for(let i = 1; i <= n; i++){
        mc.add(nums[i - 1]);
        const w = mc.query();
        for(let j = 0; j <= k; j++){
            f[i][j] = f[i - 1][j];
            if (j > 0 && i >= x) {
                f[i][j] = Math.min(f[i][j], f[i - x][j - 1] + w);
            }
        }
        if (i >= x) {
            mc.remove(nums[i - x]);
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[3505 Minimum Operations to Make Elements Within K Subarrays Equal.go](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/

type MedianCost struct {
	l, r   *redblacktree.Tree
	n1, n2 int
	s1, s2 int64
}

func NewMedianCost() *MedianCost {
	return &MedianCost{
		l: redblacktree.NewWithIntComparator(),
		r: redblacktree.NewWithIntComparator(),
	}
}

func addTo(tree *redblacktree.Tree, x int) {
	v, ok := tree.Get(x)
	if ok {
		tree.Put(x, v.(int)+1)
	} else {
		tree.Put(x, 1)
	}
}

func removeFrom(tree *redblacktree.Tree, x int) {
	v, _ := tree.Get(x)
	if v.(int) == 1 {
		tree.Remove(x)
	} else {
		tree.Put(x, v.(int)-1)
	}
}

func (mc *MedianCost) adjust() {
	for mc.n1-mc.n2 > 1 {
		x := mc.l.Right().Key.(int)
		removeFrom(mc.l, x)
		mc.n1--
		mc.s1 -= int64(x)

		addTo(mc.r, x)
		mc.n2++
		mc.s2 += int64(x)
	}

	for mc.n2 > mc.n1 {
		x := mc.r.Left().Key.(int)
		removeFrom(mc.r, x)
		mc.n2--
		mc.s2 -= int64(x)

		addTo(mc.l, x)
		mc.n1++
		mc.s1 += int64(x)
	}
}

func (mc *MedianCost) add(x int) {
	addTo(mc.r, x)
	mc.n2++
	mc.s2 += int64(x)

	y := mc.r.Left().Key.(int)
	removeFrom(mc.r, y)
	mc.n2--
	mc.s2 -= int64(y)

	addTo(mc.l, y)
	mc.n1++
	mc.s1 += int64(y)

	mc.adjust()
}

func (mc *MedianCost) remove(x int) {
	if _, ok := mc.l.Get(x); ok {
		removeFrom(mc.l, x)
		mc.n1--
		mc.s1 -= int64(x)
	} else {
		removeFrom(mc.r, x)
		mc.n2--
		mc.s2 -= int64(x)
	}
	mc.adjust()
}

func (mc *MedianCost) query() int64 {
	mid := int64(mc.l.Right().Key.(int))
	return int64(mc.n1)*mid - mc.s1 + mc.s2 - int64(mc.n2)*mid
}

func minOperations(nums []int, x int, k int) int64 {
	n := len(nums)
	const INF int64 = math.MaxInt64 / 4

	f := make([][]int64, n+1)
	for i := range f {
		f[i] = make([]int64, k+1)
		for j := range f[i] {
			f[i][j] = INF
		}
	}
	f[0][0] = 0

	mc := NewMedianCost()
	for i := 1; i <= n; i++ {
		mc.add(nums[i-1])
		w := mc.query()

		for j := 0; j <= k; j++ {
			f[i][j] = f[i-1][j]
			if j > 0 && i >= x {
				f[i][j] = min(f[i][j], f[i-x][j-1]+w)
			}
		}

		if i >= x {
			mc.remove(nums[i-x])
		}
	}

	return f[n][k]
}
```

### Rust

> 源码：[3505 Minimum Operations to Make Elements Within K Subarrays Equal.rs](./3505%20Minimum%20Operations%20to%20Make%20Elements%20Within%20K%20Subarrays%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, x: i32, k: i32) -> i64 {
        struct MedianCost {
            l: BTreeMap<i32, usize>,
            r: BTreeMap<i32, usize>,
            n1: usize,
            n2: usize,
            s1: i64,
            s2: i64,
        }

        impl MedianCost {
            fn new() -> Self {
                Self {
                    l: BTreeMap::new(),
                    r: BTreeMap::new(),
                    n1: 0,
                    n2: 0,
                    s1: 0,
                    s2: 0,
                }
            }

            fn insert_to(map: &mut BTreeMap<i32, usize>, val: i32) {
                *map.entry(val).or_insert(0) += 1;
            }

            fn remove_from(map: &mut BTreeMap<i32, usize>, val: i32) {
                if let Some(c) = map.get_mut(&val) {
                    if *c == 1 {
                        map.remove(&val);
                    } else {
                        *c -= 1;
                    }
                }
            }

            fn adjust(&mut self) {
                while self.n1 > self.n2 + 1 {
                    let v = *self.l.last_key_value().unwrap().0;
                    Self::remove_from(&mut self.l, v);
                    self.n1 -= 1;
                    self.s1 -= v as i64;
                    Self::insert_to(&mut self.r, v);
                    self.n2 += 1;
                    self.s2 += v as i64;
                }
                while self.n2 > self.n1 {
                    let v = *self.r.first_key_value().unwrap().0;
                    Self::remove_from(&mut self.r, v);
                    self.n2 -= 1;
                    self.s2 -= v as i64;
                    Self::insert_to(&mut self.l, v);
                    self.n1 += 1;
                    self.s1 += v as i64;
                }
            }

            fn add(&mut self, val: i32) {
                Self::insert_to(&mut self.r, val);
                self.n2 += 1;
                self.s2 += val as i64;

                let y = *self.r.first_key_value().unwrap().0;
                Self::remove_from(&mut self.r, y);
                self.n2 -= 1;
                self.s2 -= y as i64;

                Self::insert_to(&mut self.l, y);
                self.n1 += 1;
                self.s1 += y as i64;
                self.adjust();
            }

            fn remove(&mut self, val: i32) {
                if self.l.contains_key(&val) {
                    Self::remove_from(&mut self.l, val);
                    self.n1 -= 1;
                    self.s1 -= val as i64;
                } else {
                    Self::remove_from(&mut self.r, val);
                    self.n2 -= 1;
                    self.s2 -= val as i64;
                }
                self.adjust();
            }

            fn query(&self) -> i64 {
                let mid = *self.l.last_key_value().unwrap().0 as i64;
                (self.n1 as i64) * mid - self.s1 + self.s2 - (self.n2 as i64) * mid
            }
        }

        let n = nums.len();
        let x = x as usize;
        let k = k as usize;
        const INF: i64 = i64::MAX / 4;

        let mut f = vec![vec![INF; k + 1]; n + 1];
        f[0][0] = 0;

        let mut mc = MedianCost::new();
        for i in 1..=n {
            mc.add(nums[i - 1]);
            let w = mc.query();
            for j in 0..=k {
                f[i][j] = f[i - 1][j];
                if j > 0 && i >= x {
                    f[i][j] = f[i][j].min(f[i - x][j - 1] + w);
                }
            }
            if i >= x {
                mc.remove(nums[i - x]);
            }
        }

        f[n][k]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3505](https://leetcode.cn/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/) · [LeetCode #3505](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/)。
