# [3691. 最大子数组总值 II (Maximum Total Subarray Value II)](https://leetcode.cn/problems/maximum-total-subarray-value-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`线段树`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-subarray-value-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-subarray-value-ii/description/) | 源码：[JavaScript](./3691%20Maximum%20Total%20Subarray%20Value%20II.js) · [Go](./3691%20Maximum%20Total%20Subarray%20Value%20II.go) · [Rust](./3691%20Maximum%20Total%20Subarray%20Value%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你必须从 <code>nums</code> 中选择 <strong>恰好</strong> <code>k</code> 个 <strong>不同</strong> 的 <span data-keyword="subarray-nonempty">子数组</span> <code>nums[l..r]</code>。子数组可以重叠，但同一个子数组（相同的 <code>l</code> 和 <code>r</code>）<strong>不能</strong> 被选择超过一次。</p>

<p>子数组 <code>nums[l..r]</code> 的 <strong>值</strong> 定义为：<code>max(nums[l..r]) - min(nums[l..r])</code>。</p>

<p><strong>总值</strong> 是所有被选子数组的 <strong>值</strong> 之和。</p>

<p>返回你能实现的 <strong>最大</strong> 可能总值。</p>
<strong>子数组</strong> 是数组中连续的 <b>非空</b> 元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,3,2], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>一种最优的方法是：</p>

<ul>
	<li>选择 <code>nums[0..1] = [1, 3]</code>。最大值为 3，最小值为 1，得到的值为 <code>3 - 1 = 2</code>。</li>
	<li>选择 <code>nums[0..2] = [1, 3, 2]</code>。最大值仍为 3，最小值仍为 1，所以值也是 <code>3 - 1 = 2</code>。</li>
</ul>

<p>将它们相加得到 <code>2 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,2,5,1], k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<p>一种最优的方法是：</p>

<ul>
	<li>选择 <code>nums[0..3] = [4, 2, 5, 1]</code>。最大值为 5，最小值为 1，得到的值为 <code>5 - 1 = 4</code>。</li>
	<li>选择 <code>nums[1..3] = [2, 5, 1]</code>。最大值为 5，最小值为 1，所以值也是 <code>4</code>。</li>
	<li>选择 <code>nums[2..3] = [5, 1]</code>。最大值为 5，最小值为 1，所以值同样是 <code>4</code>。</li>
</ul>

<p>将它们相加得到 <code>4 + 4 + 4 = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(10<sup>5</sup>, n * (n + 1) / 2)</code></li>
</ul>

## 解题思路（中文）

### 方法一：ST 表 + 优先队列

> **思考**
>
> 与 I 不同，这里选出的 $k$ 个子数组必须互不相同，不能反复取同一段。固定左端 $l$ 后，值随右端增大而单调不减。
>
> 于是有 $n$ 条单调序列，要求它们之中前 $k$ 大之和。每条序列的最大项是 $[l,n-1]$，放入最大堆；弹出后若还能缩短右端，则把次大项入堆。
>
> 任意区间最值用 ST 表 $O(1)$ 查询。一共弹出 $k$ 次，每次 $O(\log n)$。

考虑枚举子数组的左边界 $l$，随着右边界 $r$ 向右移动，子数组 $\textit{nums}[l..r]$ 的值是单调递增的，因为区间的最大值只会增大（或保持不变），最小值只会减小（或保持不变），因此二者的差值 $\max(\textit{nums}[l..r]) - \min(\textit{nums}[l..r])$ 具有单调不减的性质。

这意味着，对于每个固定的左端点 $l$，我们都有一个长度为 $n - l$ 的单调递增序列，序列的第 $i$ 个元素是 $\textit{nums}[l..l+i]$ 的值。问题由此转化为：**给定 $n$ 个单调递增序列，求所有序列中前 $k$ 大的元素之和。**

由于每个序列的末尾元素（即 $r = n - 1$ 时）是该序列的最大值，我们可以使用**最大堆（优先队列）**来高效筛选：

1. **初始化**：将每个序列的最后一个元素（即 $r = n - 1$）及其坐标 $(\textit{val}, l, n - 1)$ 放入最大堆中。
2. **迭代贪心**：重复 $k$ 次操作。每次弹出堆顶元素 $(\textit{val}, l, r)$，将 $\textit{val}$ 累加到答案中。如果此时 $r > l$，说明该序列中还有更小的次大值，我们将同一序列的前一个元素 $(l, r - 1)$ 的值计算后继续放入堆中。
3. **区间最值查询优化**：为了在 $O(1)$ 时间内快速查询任意子数组 $[l, r]$ 的最大值和最小值，我们可以预处理 **ST 表（Sparse Table）**。

时间复杂度 $O(n \log n + k \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Method 1: Sparse Table (ST) + Priority Queue (Max-Heap)

> **Thinking**
>
> Unlike I, the $k$ subarrays must be distinct, so the same segment cannot be reused. For a fixed left end $l$ the value is monotone in the right end.
>
> We then have $n$ monotone sequences and want the sum of the global top $k$. Push each sequence's last term $[l,n-1]$ into a max-heap; after a pop, if the right end can shrink, push the next term.
>
> A sparse table answers range max/min in $O(1)$. $k$ pops cost $O(\log n)$ each.

Consider enumerating the left boundary $l$ of the subarray. As the right boundary $r$ moves to the right, the value of the subarray $\textit{nums}[l..r]$ increases monotonically. This is because the maximum value within the interval can only increase (or remain unchanged), while the minimum value can only decrease (or remain unchanged). Thus, their difference, $\max(\textit{nums}[l..r]) - \min(\textit{nums}[l..r])$, possesses a monotonically non-decreasing property.

This implies that for each fixed left endpoint $l$, we have a monotonically increasing sequence of length $n - l$, where the $i$-th element represents the value of $\textit{nums}[l..l+i]$. The problem then transforms into: **Given $n$ monotonically increasing sequences, find the sum of the top $k$ largest elements across all sequences.**

Since the last element of each sequence (i.e., when $r = n - 1$) is the maximum value of that sequence, we can utilize a **max-heap (priority queue)** to filter them efficiently:

1. **Initialization**: Push the last element of each sequence (where $r = n - 1$) along with its coordinates, represented as $(\textit{val}, l, n - 1)$, into the max-heap.
2. **Iterative Greedy Choice**: Repeat the operation $k$ times. In each iteration, pop the top element $(\textit{val}, l, r)$ from the heap and accumulate $\textit{val}$ into the total answer. If $r > l$, it indicates that there are still smaller, next-largest values remaining in this sequence. We then compute the value of the previous element in the same sequence, $(l, r - 1)$, and push it back into the heap.
3. **Range Minimum/Maximum Query Optimization**: To query both the maximum and minimum values of any subarray $[l, r]$ in $O(1)$ time, we can precompute a **Sparse Table (ST)**.

The time complexity is $O(n \log n + k \log n)$, and the space complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["建立区间最值 Sparse Table (ST 表)"]
    A --> B["对每个左端 l 将 [l, n-1] 压入最大堆"]
    B --> C["循环弹出 k 次堆顶 [l, r]"]
    C --> D["O(1) 查 ST 表将 max - min 累加进答案"]
    D --> E{"r 大于 l?"}
    E -->|"是"| F["将次大项 [l, r - 1] 压入堆"]
    E -->|"否"| Z(["弹出满 k 次返回总值"])
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3691 Maximum Total Subarray Value II.js](./3691%20Maximum%20Total%20Subarray%20Value%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-subarray-value-ii/description/
 */

class SparseTableRMQ {
    n;
    maxLog;
    fMax;
    fMin;
    lg;
    constructor(data){
        this.n = data.length;
        this.maxLog = Math.floor(Math.log2(this.n)) + 2;
        this.fMax = Array.from({
            length: this.n
        }, ()=>Array(this.maxLog).fill(0));
        this.fMin = Array.from({
            length: this.n
        }, ()=>Array(this.maxLog).fill(0));
        this.lg = Array(this.n + 1).fill(0);
        for(let i = 2; i <= this.n; i++){
            this.lg[i] = this.lg[i >> 1] + 1;
        }
        for(let i = 0; i < this.n; i++){
            this.fMax[i][0] = data[i];
            this.fMin[i][0] = data[i];
        }
        for(let j = 1; j < this.maxLog; j++){
            for(let i = 0; i <= this.n - (1 << j); i++){
                this.fMax[i][j] = Math.max(this.fMax[i][j - 1], this.fMax[i + (1 << j - 1)][j - 1]);
                this.fMin[i][j] = Math.min(this.fMin[i][j - 1], this.fMin[i + (1 << j - 1)][j - 1]);
            }
        }
    }
    queryMax(l, r) {
        const k = this.lg[r - l + 1];
        return Math.max(this.fMax[l][k], this.fMax[r - (1 << k) + 1][k]);
    }
    queryMin(l, r) {
        const k = this.lg[r - l + 1];
        return Math.min(this.fMin[l][k], this.fMin[r - (1 << k) + 1][k]);
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxTotalValue(nums, k) {
    const n = nums.length;
    const st = new SparseTableRMQ(nums);
    const pq = new _PQ((a, b)=>b[0] - a[0]);
    for(let l = 0; l < n; l++){
        const val = st.queryMax(l, n - 1) - st.queryMin(l, n - 1);
        pq.enqueue([
            val,
            l,
            n - 1
        ]);
    }
    let ans = 0;
    for(let i = 0; i < k; i++){
        if (pq.isEmpty()) break;
        const curr = pq.dequeue();
        const [val, l, r] = curr;
        ans += val;
        if (r > l) {
            const nextVal = st.queryMax(l, r - 1) - st.queryMin(l, r - 1);
            pq.enqueue([
                nextVal,
                l,
                r - 1
            ]);
        }
    }
    return ans;
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[3691 Maximum Total Subarray Value II.go](./3691%20Maximum%20Total%20Subarray%20Value%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-subarray-value-ii/description/

type SparseTableRMQ struct {
	n      int
	maxLog int
	fMax   [][]int
	fMin   [][]int
	lg     []int
}

func NewSparseTableRMQ(data []int) *SparseTableRMQ {
	n := len(data)
	maxLog := bits.Len(uint(n)) + 1
	fMax := make([][]int, n)
	fMin := make([][]int, n)
	for i := range fMax {
		fMax[i] = make([]int, maxLog)
		fMin[i] = make([]int, maxLog)
	}
	lg := make([]int, n+1)

	for i := 2; i <= n; i++ {
		lg[i] = lg[i>>1] + 1
	}

	for i := 0; i < n; i++ {
		fMax[i][0] = data[i]
		fMin[i][0] = data[i]
	}

	for j := 1; j < maxLog; j++ {
		for i := 0; i <= n-(1<<j); i++ {
			fMax[i][j] = max(fMax[i][j-1], fMax[i+(1<<(j-1))][j-1])
			fMin[i][j] = min(fMin[i][j-1], fMin[i+(1<<(j-1))][j-1])
		}
	}

	return &SparseTableRMQ{n: n, maxLog: maxLog, fMax: fMax, fMin: fMin, lg: lg}
}

func (st *SparseTableRMQ) queryMax(l, r int) int {
	k := st.lg[r-l+1]
	return max(st.fMax[l][k], st.fMax[r-(1<<k)+1][k])
}

func (st *SparseTableRMQ) queryMin(l, r int) int {
	k := st.lg[r-l+1]
	return min(st.fMin[l][k], st.fMin[r-(1<<k)+1][k])
}

type Item struct {
	val  int64
	l, r int
}
type PriorityQueue []*Item

func (pq PriorityQueue) Len() int           { return len(pq) }
func (pq PriorityQueue) Less(i, j int) bool { return pq[i].val > pq[j].val }
func (pq PriorityQueue) Swap(i, j int)      { pq[i], pq[j] = pq[j], pq[i] }
func (pq *PriorityQueue) Push(x any)        { *pq = append(*pq, x.(*Item)) }
func (pq *PriorityQueue) Pop() any {
	old := *pq
	n := len(old)
	item := old[n-1]
	*pq = old[0 : n-1]
	return item
}

func maxTotalValue(nums []int, k int) int64 {
	n := len(nums)
	st := NewSparseTableRMQ(nums)
	pq := &PriorityQueue{}
	heap.Init(pq)

	for l := 0; l < n; l++ {
		val := int64(st.queryMax(l, n-1) - st.queryMin(l, n-1))
		heap.Push(pq, &Item{val: val, l: l, r: n - 1})
	}

	var ans int64 = 0
	for i := 0; i < k; i++ {
		curr := heap.Pop(pq).(*Item)
		ans += curr.val
		if curr.r > curr.l {
			nextVal := int64(st.queryMax(curr.l, curr.r-1) - st.queryMin(curr.l, curr.r-1))
			heap.Push(pq, &Item{val: nextVal, l: curr.l, r: curr.r - 1})
		}
	}
	return ans
}
```

### Rust

> 源码：[3691 Maximum Total Subarray Value II.rs](./3691%20Maximum%20Total%20Subarray%20Value%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-subarray-value-ii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_total_value(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let max_log = (usize::BITS - n.leading_zeros()) as usize + 1;
        let mut f_max = vec![vec![0i32; max_log]; n];
        let mut f_min = vec![vec![0i32; max_log]; n];
        let mut lg = vec![0usize; n + 1];

        for i in 2..=n {
            lg[i] = lg[i >> 1] + 1;
        }
        for i in 0..n {
            f_max[i][0] = nums[i];
            f_min[i][0] = nums[i];
        }
        for j in 1..max_log {
            let step = 1 << j;
            if step > n {
                break;
            }
            for i in 0..=n - step {
                f_max[i][j] = f_max[i][j - 1].max(f_max[i + (1 << (j - 1))][j - 1]);
                f_min[i][j] = f_min[i][j - 1].min(f_min[i + (1 << (j - 1))][j - 1]);
            }
        }

        let query_val = |l: usize, r: usize| -> i64 {
            let p = lg[r - l + 1];
            let mx = f_max[l][p].max(f_max[r + 1 - (1 << p)][p]);
            let mn = f_min[l][p].min(f_min[r + 1 - (1 << p)][p]);
            mx as i64 - mn as i64
        };

        let mut pq = BinaryHeap::with_capacity(n);
        for l in 0..n {
            pq.push((query_val(l, n - 1), l, n - 1));
        }

        let mut ans = 0i64;
        for _ in 0..k {
            if let Some((val, l, r)) = pq.pop() {
                ans += val;
                if r > l {
                    pq.push((query_val(l, r - 1), l, r - 1));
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
- 题目来源：[力扣中文 #3691](https://leetcode.cn/problems/maximum-total-subarray-value-ii/description/) · [LeetCode #3691](https://leetcode.com/problems/maximum-total-subarray-value-ii/description/)。
