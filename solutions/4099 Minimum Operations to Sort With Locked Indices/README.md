# [4099. 将锁定数组排序的最少操作次数 (Minimum Operations to Sort With Locked Indices)](https://leetcode.cn/problems/minimum-operations-to-sort-with-locked-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-sort-with-locked-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/) | 源码：[JavaScript](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.js) · [Go](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.go) · [Rust](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是范围 <code>[1, n]</code> 内整数的一个&nbsp;<strong><span data-keyword="permutation-array">排列</span></strong>。</p>

<p>同时给你一个长度为 <code>n</code> 的&nbsp;<strong><span data-keyword="binary-array">二进制</span>&nbsp;</strong>数组 <code>locked</code> 和一个整数 <code>k</code>。</p>

<ul>
	<li><code>locked[i] = 1</code> 表示下标 <code>i</code> 已锁定。</li>
	<li><code>locked[i] = 0</code> 表示下标 <code>i</code> 已解锁。</li>
</ul>

<p>你可以按&nbsp;<strong>任意顺序&nbsp;</strong>执行以下操作：</p>

<ul>
	<li><strong>交换：</strong>选择一个下标 <code>i</code>，需满足下标 <code>i</code> 和 <code>i + 1</code> 当前都处于解锁状态，然后交换 <code>nums[i]</code> 和 <code>nums[i + 1]</code>。</li>
	<li><strong>解锁：</strong>选择一个下标 <code>i</code>，满足 <code>locked[i] = 1</code>，并通过将 <code>locked[i] = 0</code> 来&nbsp;<strong>永久&nbsp;</strong>解锁它。</li>
</ul>

<p>你可以执行任意次数的交换操作，但&nbsp;<strong>最多&nbsp;</strong>只能执行 <code>k</code> 次解锁操作。</p>

<p>返回将 <code>nums</code>&nbsp;排序为&nbsp;<strong><span data-keyword="strictly-increasing-array">严格递增</span>&nbsp;</strong>顺序所需的&nbsp;<strong>最小总操作次数&nbsp;</strong>。如果不可能，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,3,4], locked = [0,1,0,1], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>解锁下标 1。数组 <code>locked</code> 变为 <code>[0,0,0,1]</code>。</li>
	<li>交换 <code>nums[0]</code> 和 <code>nums[1]</code>。数组 <code>nums</code> 变为 <code>[1,2,3,4]</code>。</li>
</ul>

<p>总操作次数为 <code>1 + 1 = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2], locked = [1,0,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>解锁下标 0 和 2。此时所有下标都已解锁。</li>
	<li>交换下标 0 和 1。数组 <code>nums</code> 变为 <code>[1,3,2]</code>。</li>
	<li>交换下标 1 和 2。数组 <code>nums</code> 变为 <code>[1,2,3]</code>。</li>
</ul>

<p>总操作次数为 <code>2 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,1], locked = [1,0,0], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>下标 0 被锁定，因此它的值无法被移动。由于 <code>k = 0</code>，无法解锁任何下标。因此，无法对数组进行排序。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == locked.length &lt;= 2000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
	<li><code>0 &lt;= locked[i] &lt;= 1</code></li>
	<li><code>nums</code> 是范围 <code>[1, n]</code> 内整数的一个排列。</li>
	<li><code>0 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组 + 贪心

> **思考**
>
> 只允许交换相邻元素来将排列还原为递增顺序，最少交换次数始终等于排列的逆序对数；而要统计全部逆序对，如果双重循环枚举需要 $O(n^2)$，进阶要求提示我们应当做到 $O(n \log n)$。
>
> 解锁操作并不会减少所需的相邻交换次数，它只决定哪些下标可以参与相邻交换。由于 $\textit{nums}$ 是 $1 \sim n$ 的排列，每当某个前缀 $[0..i]$ 的最大值恰好等于 $i + 1$ 时，前缀与后缀中的元素便不再需要跨过分界点 $i$ 进行交换，数组由此被切分为若干个极小的独立区间 $[j..i]$。若区间长度为 $1$，唯一的元素已在目标位置上，无需参与交换；若区间长度大于 $1$，区间无法再细分，即对于任意 $p \in [j, i - 1]$，前缀 $[j..p]$ 与后缀 $[p + 1..i]$ 之间必定有元素需要跨过分界 $(p, p + 1)$，因此整个区间 $[j..i]$ 内的所有下标都必须处于解锁状态。
>
> 据此，我们先倒序遍历 $\textit{nums}$，用树状数组在 $O(n \log n)$ 时间内统计逆序对总数 $\textit{inv}$；随后正序遍历并维护前缀最大值 $mx$，每当 $mx = i + 1$ 就结算当前极小区间，若 $i > j$ 则将该区间内 $\textit{locked}$ 的和累加到所需解锁次数 $\textit{cnt}$ 中。

我们可以将总操作次数拆分为**最少交换次数**和**最少解锁次数**两部分分别计算：

1. **最少交换次数**：每次操作只能交换相邻的两个元素，将数组还原为严格递增顺序所需的最少相邻交换次数等于数组 $\textit{nums}$ 的**逆序对**数量 $\textit{inv}$。我们可以倒序遍历数组 $\textit{nums}$，利用树状数组统计每个元素右侧比它小的元素个数，从而在 $O(n \log n)$ 时间内求出 $\textit{inv}$。
2. **最少解锁次数**：由于 $\textit{nums}$ 是 $[1, n]$ 的一个排列，当我们从左到右遍历数组并维护前缀最大值 $mx$ 时，一旦在下标 $i$ 处满足 $mx = i + 1$，说明前缀 $\textit{nums}[0..i]$ 恰好包含了 $[1, i + 1]$ 中的所有整数。这意味着前缀 $[0..i]$ 与后缀 $[i + 1..n - 1]$ 之间没有任何元素需要跨界交换。因此，整个数组可以被划分为若干个极小的独立区间 $[j..i]$：
    - 若 $i = j$（区间长度为 $1$），则 $\textit{nums}[i] = i + 1$ 已经在正确的位置上，无需与任何元素交换，因此下标 $i$ 即使被锁定也无需解锁。
    - 若 $i > j$（区间长度大于 $1$），由于该区间是极小的，对于任意 $p \in [j, i - 1]$，前缀 $[0..p]$ 的最大值都严格大于 $p + 1$，必然有元素需要在 $p$ 和 $p + 1$ 之间发生交换。因此，区间 $[j..i]$ 内的所有下标都必须参与交换，其中所有满足 $\textit{locked}[p] = 1$ 的下标都必须被解锁。

遍历结束后，如果累计需要解锁的下标数量 $\textit{cnt} > k$，则无法完成排序，返回 $-1$；否则返回 $\textit{cnt} + \textit{inv}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree + Greedy

> **Thinking**
>
> Sorting a permutation using only adjacent swaps always requires a minimum number of swaps equal to its inversion count; while a nested loop counts inversions in $O(n^2)$, the follow-up asks for $O(n \log n)$.
>
> Unlocking indices does not change the number of required swaps—it only determines which indices can participate in swaps. Because $\textit{nums}$ is a permutation of $1 \dots n$, whenever the maximum of a prefix $[0..i]$ equals $i + 1$, no element needs to cross index $i$, partitioning the array into minimal independent segments $[j..i]$. A segment of length $1$ already has its sole element in place and needs no swaps; a segment of length greater than $1$ cannot be split further, meaning every boundary $(p, p + 1)$ for $p \in [j, i - 1]$ must be crossed by some swap, so every index in $[j..i]$ must be unlocked.
>
> Thus, we first scan $\textit{nums}$ from right to left with a Binary Indexed Tree to count total inversions $\textit{inv}$ in $O(n \log n)$ time, and then scan from left to right tracking the prefix maximum $mx$: whenever $mx = i + 1$, we close the current minimal segment $[j..i]$ and, if $i > j$, add the sum of $\textit{locked}[j..i]$ to the required unlock count $\textit{cnt}$.

We can decompose the total number of operations into the **minimum number of swaps** and the **minimum number of unlocks**, and compute them separately:

1. **Minimum number of swaps**: Since each swap only exchanges two adjacent elements, the minimum number of adjacent swaps needed to sort $\textit{nums}$ in strictly increasing order equals the number of **inversions** $\textit{inv}$ in $\textit{nums}$. We can traverse $\textit{nums}$ from right to left and use a Binary Indexed Tree to count how many elements to the right of each element are smaller than it, finding $\textit{inv}$ in $O(n \log n)$ time.
2. **Minimum number of unlocks**: Since $\textit{nums}$ is a permutation of $[1, n]$, as we scan the array from left to right while maintaining the prefix maximum $mx$, whenever $mx = i + 1$ at index $i$, the prefix $\textit{nums}[0..i]$ contains all integers in $[1, i + 1]$. This means no element needs to be swapped across the boundary between $[0..i]$ and $[i + 1..n - 1]$. Consequently, the array can be partitioned into minimal independent segments $[j..i]$:
    - If $i = j$ (segment length is $1$), then $\textit{nums}[i] = i + 1$ is already in its final position and does not need to participate in any swap, so index $i$ does not need to be unlocked even if $\textit{locked}[i] = 1$.
    - If $i > j$ (segment length is greater than $1$), because the segment is minimal, for every $p \in [j, i - 1]$ the maximum of $\textit{nums}[0..p]$ is strictly greater than $p + 1$, so at least one swap must occur between $p$ and $p + 1$. Therefore, all indices in $[j..i]$ must participate in swaps, and every locked index in this segment must be unlocked.

After the scan, if the total number of required unlocks $\textit{cnt} > k$, sorting is impossible and we return $-1$; otherwise, we return $\textit{cnt} + \textit{inv}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums 与锁定状态 locked"]) --> A["扫描前缀并用树状数组 BIT 统计逆序对总数"]
    A --> B["按前缀最大值恰好等于 i + 1 将排列切分为极小独立段"]
    B --> C["检验各独立段内部锁定位置是否阻碍交换并累计解锁次数"]
    C --> D["合并所需相邻交换与解锁操作计数"]
    D --> Z(["返回最少总操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4099 Minimum Operations to Sort With Locked Indices.js](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
/**
 * @param {number[]} nums
 * @param {number[]} locked
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, locked, k) {
    const n = nums.length;
    const bit = new BinaryIndexedTree(n);
    let inv = 0;
    for(let i = n - 1; i >= 0; --i){
        inv += bit.query(nums[i] - 1);
        bit.update(nums[i], 1);
    }
    let [cnt, mx, j] = [
        0,
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        mx = Math.max(mx, nums[i]);
        if (mx === i + 1) {
            if (i > j) {
                for(let p = j; p <= i; ++p){
                    cnt += locked[p];
                }
            }
            j = i + 1;
        }
    }
    return cnt > k ? -1 : cnt + inv;
}
```

### Go

> 源码：[4099 Minimum Operations to Sort With Locked Indices.go](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{
		n: n,
		c: make([]int, n+1),
	}
}

func (bit *BinaryIndexedTree) update(x int, delta int) {
	for x <= bit.n {
		bit.c[x] += delta
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += bit.c[x]
		x -= x & -x
	}
	return s
}

func minOperations(nums []int, locked []int, k int) int {
	n := len(nums)
	bit := NewBinaryIndexedTree(n)
	inv := 0
	for i := n - 1; i >= 0; i-- {
		inv += bit.query(nums[i] - 1)
		bit.update(nums[i], 1)
	}

	cnt, mx, j := 0, 0, 0
	for i, x := range nums {
		mx = max(mx, x)
		if mx == i+1 {
			if i > j {
				for p := j; p <= i; p++ {
					cnt += locked[p]
				}
			}
			j = i + 1
		}
	}

	if cnt > k {
		return -1
	}
	return cnt + inv
}
```

### Rust

> 源码：[4099 Minimum Operations to Sort With Locked Indices.rs](./4099%20Minimum%20Operations%20to%20Sort%20With%20Locked%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, locked: Vec<i32>, k: i32) -> i32 {
        struct Bit {
            n: usize,
            c: Vec<i32>,
        }

        impl Bit {
            fn new(n: usize) -> Self {
                Self { n, c: vec![0; n + 1] }
            }

            fn update(&mut self, mut x: usize, delta: i32) {
                while x <= self.n {
                    self.c[x] += delta;
                    x += x & x.wrapping_neg();
                }
            }

            fn query(&self, mut x: usize) -> i32 {
                let mut s = 0;
                while x > 0 {
                    s += self.c[x];
                    x -= x & x.wrapping_neg();
                }
                s
            }
        }

        let n = nums.len();
        let mut bit = Bit::new(n);
        let mut inv = 0i32;
        for &x in nums.iter().rev() {
            let ux = x as usize;
            inv += bit.query(ux - 1);
            bit.update(ux, 1);
        }

        let (mut cnt, mut mx, mut j) = (0i32, 0i32, 0usize);
        for (i, &x) in nums.iter().enumerate() {
            mx = mx.max(x);
            if mx == i as i32 + 1 {
                if i > j {
                    for p in j..=i {
                        cnt += locked[p];
                    }
                }
                j = i + 1;
            }
        }

        if cnt > k {
            return -1;
        }
        cnt + inv
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4099](https://leetcode.cn/problems/minimum-operations-to-sort-with-locked-indices/description/) · [LeetCode #4099](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/)。
