# [2163. 删除元素后和的最小差值 (Minimum Difference in Sums After Removal of Elements)](https://leetcode.cn/problems/minimum-difference-in-sums-after-removal-of-elements/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-difference-in-sums-after-removal-of-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/description/) | 源码：[JavaScript](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.js) · [Go](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.go) · [Rust](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，它包含&nbsp;<code>3 * n</code>&nbsp;个元素。</p>

<p>你可以从 <code>nums</code>&nbsp;中删除 <strong>恰好</strong>&nbsp;<code>n</code>&nbsp;个元素，剩下的 <code>2 * n</code>&nbsp;个元素将会被分成两个 <strong>相同大小</strong>&nbsp;的部分。</p>

<ul>
	<li>前面&nbsp;<code>n</code>&nbsp;个元素属于第一部分，它们的和记为&nbsp;<code>sum<sub>first</sub></code>&nbsp;。</li>
	<li>后面&nbsp;<code>n</code>&nbsp;个元素属于第二部分，它们的和记为&nbsp;<code>sum<sub>second</sub></code>&nbsp;。</li>
</ul>

<p>两部分和的 <strong>差值</strong>&nbsp;记为&nbsp;<code>sum<sub>first</sub> - sum<sub>second</sub></code>&nbsp;。</p>

<ul>
	<li>比方说，<code>sum<sub>first</sub> = 3</code> 且&nbsp;<code>sum<sub>second</sub> = 2</code>&nbsp;，它们的差值为&nbsp;<code>1</code>&nbsp;。</li>
	<li>再比方，<code>sum<sub>first</sub> = 2</code> 且&nbsp;<code>sum<sub>second</sub> = 3</code>&nbsp;，它们的差值为&nbsp;<code>-1</code>&nbsp;。</li>
</ul>

<p>请你返回删除 <code>n</code>&nbsp;个元素之后，剩下两部分和的 <strong>差值的最小值</strong>&nbsp;是多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,1,2]
<b>输出：</b>-1
<b>解释：</b>nums 有 3 个元素，所以 n = 1 。
所以我们需要从 nums 中删除 1 个元素，并将剩下的元素分成两部分。
- 如果我们删除 nums[0] = 3 ，数组变为 [1,2] 。两部分和的差值为 1 - 2 = -1 。
- 如果我们删除 nums[1] = 1 ，数组变为 [3,2] 。两部分和的差值为 3 - 2 = 1 。
- 如果我们删除 nums[2] = 2 ，数组变为 [3,1] 。两部分和的差值为 3 - 1 = 2 。
两部分和的最小差值为 min(-1,1,2) = -1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [7,9,5,8,1,3]
<b>输出：</b>1
<b>解释：</b>n = 2 。所以我们需要删除 2 个元素，并将剩下元素分为 2 部分。
如果我们删除元素 nums[2] = 5 和 nums[3] = 8 ，剩下元素为 [7,9,1,3] 。和的差值为 (7+9) - (1+3) = 12 。
为了得到最小差值，我们应该删除 nums[1] = 9 和 nums[4] = 1 ，剩下的元素为 [7,5,8,3] 。和的差值为 (7+5) - (8+3) = 1 。
观察可知，最优答案为 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == 3 * n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大小根堆）+ 前后缀和 + 枚举分割点

> **思考**
>
> 删去 $n$ 个元素后，前 $n$ 个之和与后 $n$ 个之和的差要最小。等价于选一个分割点，左边保留最小的 $n$ 个，右边保留最大的 $n$ 个。枚举保留集合为组合数，不可行。
>
> 用大根堆维护前缀中最小 $n$ 元的和 $\textit{pre}[i]$，用小根堆维护后缀中最大 $n$ 元的和 $\textit{suf}[i]$。分割点 $i\in[n,2n]$ 处差为 $\textit{pre}[i]-\textit{suf}[i+1]$。
>
> 两边各扫一遍堆，再枚举分割点取最小差。

题目实际上等价于在 $\textit{nums}$ 中找到一个分割点，将数组分成左右两部分，在前一部分中选取最小的 $n$ 个元素，在后一部分中选取最大的 $n$ 个元素，使得两部分和的差值最小。

我们可以用一个大根堆维护前缀中最小的 $n$ 个元素，用一个小根堆维护后缀中最大的 $n$ 个元素。我们定义 $\textit{pre}[i]$ 表示在数组 $\textit{nums}$ 的前 $i$ 个元素中选择最小的 $n$ 个元素的和，定义 $\textit{suf}[i]$ 表示从数组第 $i$ 个元素到最后一个元素中选择最大的 $n$ 个元素的和。在维护大小根堆的过程中，更新 $\textit{pre}[i]$ 和 $\textit{suf}[i]$ 的值。

最后，我们在 $i \in [n, 2n]$ 的范围内枚举分割点，计算 $\textit{pre}[i] - \textit{suf}[i + 1]$ 的值，取最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max and Min Heap) + Prefix and Suffix Sum + Enumeration of Split Points

> **Thinking**
>
> After dropping $n$ elements, we want the smallest difference between the sum of the first $n$ remaining and the last $n$. That is a split where the left keeps its $n$ smallest and the right its $n$ largest. Choosing the dropped set by brute force is impossible.
>
> A max-heap maintains the sum $\textit{pre}[i]$ of the $n$ smallest in a prefix; a min-heap maintains $\textit{suf}[i]$ of the $n$ largest in a suffix. At split $i\in[n,2n]$ the difference is $\textit{pre}[i]-\textit{suf}[i+1]$.
>
> Build both arrays with heaps, then minimize over the split.

The problem is essentially equivalent to finding a split point in $\textit{nums}$, dividing the array into two parts. In the first part, select the smallest $n$ elements, and in the second part, select the largest $n$ elements, so that the difference between the sums of the two parts is minimized.

We can use a max heap to maintain the smallest $n$ elements in the prefix, and a min heap to maintain the largest $n$ elements in the suffix. We define $\textit{pre}[i]$ as the sum of the smallest $n$ elements among the first $i$ elements of the array $\textit{nums}$, and $\textit{suf}[i]$ as the sum of the largest $n$ elements from the $i$-th element to the last element of the array. During the process of maintaining the max and min heaps, update the values of $\textit{pre}[i]$ and $\textit{suf}[i]$.

Finally, we enumerate the split points in the range of $i \in [n, 2n]$, calculate the value of $\textit{pre}[i] - \textit{suf}[i + 1]$, and take the minimum value.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长 3n 的整数数组 nums"]) --> A["前向扫描 1..2n 用大根堆保留最小 n 项得前缀和 pre[i]"]
    S --> B["反向扫描 3n..n+1 用小根堆保留最大 n 项得后缀和 suf[i]"]
    A --> C["枚举分割点 i = n..2n, 计算差值 pre[i] - suf[i + 1]"]
    B --> C
    C --> D["持续更新所有分割点差值的最小值 ans"]
    D --> Z(["返回前后两段最小差值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2163 Minimum Difference in Sums After Removal of Elements.js](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumDifference(nums) {
    const m = nums.length;
    const n = Math.floor(m / 3);
    let s = 0;
    const pre = Array(m + 1);
    const q1 = new _PQ((a, b) => b - a);
    for(let i = 1; i <= n * 2; ++i){
        const x = nums[i - 1];
        s += x;
        q1.enqueue(x);
        if (q1.size() > n) {
            s -= q1.dequeue();
        }
        pre[i] = s;
    }
    s = 0;
    const suf = Array(m + 1);
    const q2 = new _PQ((a, b) => a - b);
    for(let i = m; i > n; --i){
        const x = nums[i - 1];
        s += x;
        q2.enqueue(x);
        if (q2.size() > n) {
            s -= q2.dequeue();
        }
        suf[i] = s;
    }
    let ans = Number.MAX_SAFE_INTEGER;
    for(let i = n; i <= n * 2; ++i){
        ans = Math.min(ans, pre[i] - suf[i + 1]);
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

> 源码：[2163 Minimum Difference in Sums After Removal of Elements.go](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/description/

func minimumDifference(nums []int) int64 {
	m := len(nums)
	n := m / 3
	s := 0
	pre := make([]int, m+1)
	q1 := hp{}
	for i := 1; i <= n*2; i++ {
		x := nums[i-1]
		s += x
		heap.Push(&q1, -x)
		if q1.Len() > n {
			s -= -heap.Pop(&q1).(int)
		}
		pre[i] = s
	}
	s = 0
	suf := make([]int, m+1)
	q2 := hp{}
	for i := m; i > n; i-- {
		x := nums[i-1]
		s += x
		heap.Push(&q2, x)
		if q2.Len() > n {
			s -= heap.Pop(&q2).(int)
		}
		suf[i] = s
	}
	ans := int64(1e18)
	for i := n; i <= n*2; i++ {
		ans = min(ans, int64(pre[i]-suf[i+1]))
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[2163 Minimum Difference in Sums After Removal of Elements.rs](./2163%20Minimum%20Difference%20in%20Sums%20After%20Removal%20of%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn minimum_difference(nums: Vec<i32>) -> i64 {
        let m = nums.len();
        let n = m / 3;
        let mut s = 0i64;
        let mut pre = vec![0i64; m + 1];
        let mut pq = BinaryHeap::new(); // max-heap

        for i in 1..=2 * n {
            let x = nums[i - 1] as i64;
            s += x;
            pq.push(x);
            if pq.len() > n {
                if let Some(top) = pq.pop() {
                    s -= top;
                }
            }
            pre[i] = s;
        }

        s = 0;
        let mut suf = vec![0i64; m + 1];
        let mut pq = BinaryHeap::new();

        for i in (n + 1..=m).rev() {
            let x = nums[i - 1] as i64;
            s += x;
            pq.push(Reverse(x));
            if pq.len() > n {
                if let Some(Reverse(top)) = pq.pop() {
                    s -= top;
                }
            }
            suf[i] = s;
        }

        let mut ans = i64::MAX;
        for i in n..=2 * n {
            ans = ans.min(pre[i] - suf[i + 1]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2163](https://leetcode.cn/problems/minimum-difference-in-sums-after-removal-of-elements/description/) · [LeetCode #2163](https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/description/)。
