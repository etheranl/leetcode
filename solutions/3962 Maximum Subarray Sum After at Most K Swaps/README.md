# [3962. 至多 K 次交换后最大子数组和 (Maximum Subarray Sum After at Most K Swaps)](https://leetcode.cn/problems/maximum-subarray-sum-after-at-most-k-swaps/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`树状数组`、`数组`、`哈希表`、`有序集合`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-after-at-most-k-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/) | 源码：[JavaScript](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.js) · [Go](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.go) · [Rust](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你可以对数组执行 <strong>至多</strong> <code>k</code> 次交换操作。</p>

<p>在一次交换操作中，你可以选择任意两个下标 <code>i</code> 和 <code>j</code> 并交换 <code>nums[i]</code> 和 <code>nums[j]</code>。</p>

<p>返回一个整数，表示在执行交换后 <strong>可能的最大 <span data-keyword="subarray-nonempty">子数组</span> 和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,0,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们可以交换下标 1 和 3，得到数组 <code>[1, 2, 0, -1]</code>。</li>
	<li>子数组 <code>[1, 2]</code> 的和为 3，这是在至多 <code>k = 1</code> 次交换后可能的最大子数组和。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">13</span></p>

<p><strong>解释：</strong></p>

<p>在至多 <code>k = 2</code> 次交换后，可能的最大子数组和是整个数组的和，即 13。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,-2], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>允许进行 <code>k = 0</code> 次交换。</li>
	<li>可能的子数组为 <code>[-1]</code>、<code>[-2]</code> 和 <code>[-1, -2]</code>，其和分别为 -1、-2 和 -3。</li>
	<li>在这些和中，最大值为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1500</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举子数组 + 树状数组

> **思考**
>
> 任意交换里，对最终选中的那一段有用的，只是把段外更大的数换进来。 $n \le 1500$，每一段都可以枚举；若每段都把段内、段外重新排序，就会多花一个 $O(n \log n)$，总数到 $O(n^3 \log n)$。
>
> 段内按升序、段外按降序对齐以后，收益是单调的。第 $t$ 对仍是段内更小，则前 $t$ 对都值得换；这一对已经不赚，后面的交换也不会赚。所以该换几次，二分就能定下来。
>
> 值域离散之后，两棵树状数组分别记下段内和段外的个数与和，按名次就能取出最小或最大的若干个。左端点固定、右端点向右扩展时，把当前数从段外树移到段内树即可。

我们先把 $\textit{nums}$ 里出现过的值去重并排序，当作离散化后的值域。两棵树状数组分别维护段内和段外：每个值出现了多少次，以及这些值的和。这样可以在 $O(\log n)$ 内找到第 $k$ 小的值，也可以求出最小或最大若干个数的和。

枚举左端点 $l$。开始时全部元素都在段外。右端点 $r$ 从 $l$ 扫到 $n - 1$，把 $\textit{nums}[r]$ 从段外移入段内，同时累加这段的和 $s$。

设段内元素个数为 $c$，则交换次数不超过 $t = \min(k, c, n - c)$。在 $[1, t]$ 上二分最大的 $\textit{mid}$，使段内第 $\textit{mid}$ 小的值小于段外第 $\textit{mid}$ 大的值，记为 $\textit{best}$。若 $\textit{best} > 0$，候选答案是 $s$ 加上段外最大的 $\textit{best}$ 个数之和，再减去段内最小的 $\textit{best}$ 个数之和。所有区间候选中的最大值就是答案。

时间复杂度 $O(n^2 \log^2 n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Subarrays + Binary Indexed Tree

> **Thinking**
>
> A swap helps the chosen subarray only when it brings in a larger value from outside. With $n \le 1500$ every segment can be enumerated; sorting the inside and the outside of each one would add another $O(n \log n)$ and push the total to $O(n^3 \log n)$.
>
> Once the inside is ordered ascending and the outside descending, the gains are monotone. If the $t$-th pair still has the smaller value inside, the first $t$ pairs are all worth swapping; once a pair does not increase the sum, later pairs do not either. How many swaps to take can be found by binary search.
>
> After coordinate compression, two Fenwick trees store the counts and sums inside and outside the segment, so the smallest or largest values can be read by rank. With the left end fixed, extending the right end moves the current value from the outside tree into the inside tree.

Deduplicate and sort the values in $\textit{nums}$, and use that list as the compressed value domain. Two Fenwick trees keep, for the inside and the outside, how many times each value occurs and what those occurrences sum to. Either tree can report the $k$-th smallest value, or the sum of the smallest or largest several values, in $O(\log n)$.

Enumerate the left end $l$. Every element starts outside the segment. The right end $r$ runs from $l$ to $n - 1$: move $\textit{nums}[r]$ from the outside tree into the inside tree and add it to the segment sum $s$.

Let $c$ be the number of elements inside. At most $t = \min(k, c, n - c)$ swaps are possible. Binary search the largest $\textit{mid}$ in $[1, t]$ such that the $\textit{mid}$-th smallest inside value is strictly smaller than the $\textit{mid}$-th largest outside value, and call it $\textit{best}$. If $\textit{best} > 0$, a candidate is $s$ plus the sum of the $\textit{best}$ largest outside values, minus the sum of the $\textit{best}$ smallest inside values. The answer is the maximum candidate over all segments.

The time complexity is $O(n^2 \log^2 n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与最大交换次数 k"]) --> A["值域离散化并枚举所有子数组 [l, r]"]
    A --> B["两棵树状数组或对顶结构分别维护段内与段外频次和"]
    B --> C["二分可交换次数 t 不超过 k"]
    C --> D["检查段内第 t 小是否仍小于段外第 t 大"]
    D --> E["计算最优交换后区间和并更新全局最大"]
    E --> A
    A -->|"枚举结束"| Z(["返回最大子数组和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3962 Maximum Subarray Sum After at Most K Swaps.js](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSum = function(nums, k) {
  const n = nums.length;
  let negCnt = 0;
  let maxVal = -Infinity;
  let posSum = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    if (x < 0) negCnt++;
    else posSum += x;
    if (x > maxVal) maxVal = x;
  }
  if (negCnt === n) return maxVal;
  if (negCnt <= k) return posSum;

  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const update = (heap, total, x) => {
    if (k === 0) return total;
    if (heap.size < k) {
      heap.push(x);
      return total + x;
    }
    if (x > heap.peek()) {
      total += x - heap.pop();
      heap.push(x);
    }
    return total;
  };

  let result = 0;
  const dp = new Float64Array(n);
  const cmp = (a, b) => a - b;

  for (let i = 0; i < n; i++) {
    const negHeap = new Heap(cmp);
    let total1 = 0;
    for (let j = i; j < n; j++) {
      if (nums[j] < 0) total1 = update(negHeap, total1, -nums[j]);
      dp[j] = total1;
    }
    const posHeap = new Heap(cmp);
    let total2 = 0;
    for (let j = 0; j < i; j++) {
      if (nums[j] >= 0) total2 = update(posHeap, total2, nums[j]);
    }
    for (let j = n - 1; j >= i; j--) {
      const cand = (prefix[j + 1] - prefix[i]) + dp[j] + total2;
      if (cand > result) result = cand;
      if (nums[j] >= 0) {
        total2 = update(posHeap, total2, nums[j]);
        if (total2 > result) result = total2;
      }
    }
  }
  return result;
};
```

### Go

> 源码：[3962 Maximum Subarray Sum After at Most K Swaps.go](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/

import "math"

type swapMinHeap []int64

func (h *swapMinHeap) push(v int64) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i] >= (*h)[p] {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *swapMinHeap) pop() int64 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	if len(s) > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < len(s) && s[l] < s[best] {
				best = l
			}
			if r < len(s) && s[r] < s[best] {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func maxSum(nums []int, k int) int64 {
	n := len(nums)
	negCnt := 0
	var maxVal int64 = math.MinInt64
	var posSum int64
	for _, x := range nums {
		v := int64(x)
		if v < 0 {
			negCnt++
		} else {
			posSum += v
		}
		if v > maxVal {
			maxVal = v
		}
	}
	if negCnt == n {
		return maxVal
	}
	if negCnt <= k {
		return posSum
	}

	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	update := func(h *swapMinHeap, total, x int64) int64 {
		if k == 0 {
			return total
		}
		if len(*h) < k {
			h.push(x)
			return total + x
		}
		if x > (*h)[0] {
			total += x - h.pop()
			h.push(x)
		}
		return total
	}

	var result int64
	dp := make([]int64, n)
	var negHeap, posHeap swapMinHeap

	for i := 0; i < n; i++ {
		negHeap = negHeap[:0]
		var total1 int64
		for j := i; j < n; j++ {
			if nums[j] < 0 {
				total1 = update(&negHeap, total1, -int64(nums[j]))
			}
			dp[j] = total1
		}
		posHeap = posHeap[:0]
		var total2 int64
		for j := 0; j < i; j++ {
			if nums[j] >= 0 {
				total2 = update(&posHeap, total2, int64(nums[j]))
			}
		}
		for j := n - 1; j >= i; j-- {
			cand := (prefix[j+1] - prefix[i]) + dp[j] + total2
			if cand > result {
				result = cand
			}
			if nums[j] >= 0 {
				total2 = update(&posHeap, total2, int64(nums[j]))
				if total2 > result {
					result = total2
				}
			}
		}
	}
	return result
}
```

### Rust

> 源码：[3962 Maximum Subarray Sum After at Most K Swaps.rs](./3962%20Maximum%20Subarray%20Sum%20After%20at%20Most%20K%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_sum(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k_us = k as usize;
        let mut neg_cnt = 0usize;
        let mut max_val = i64::MIN;
        let mut pos_sum = 0i64;
        for &x in &nums {
            let x = x as i64;
            if x < 0 {
                neg_cnt += 1;
            } else {
                pos_sum += x;
            }
            max_val = max_val.max(x);
        }
        if neg_cnt == n {
            return max_val;
        }
        if neg_cnt <= k_us {
            return pos_sum;
        }

        let mut prefix = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + x as i64;
        }

        fn update(heap: &mut BinaryHeap<Reverse<i64>>, total: i64, x: i64, k: usize) -> i64 {
            if k == 0 {
                return total;
            }
            if heap.len() < k {
                heap.push(Reverse(x));
                return total + x;
            }
            if let Some(&Reverse(top)) = heap.peek()
                && x > top
            {
                heap.pop();
                heap.push(Reverse(x));
                return total + x - top;
            }
            total
        }

        let mut result = 0i64;
        let mut dp = vec![0i64; n];
        for i in 0..n {
            let mut neg_heap = BinaryHeap::new();
            let mut total1 = 0i64;
            for j in i..n {
                if nums[j] < 0 {
                    total1 = update(&mut neg_heap, total1, -(nums[j] as i64), k_us);
                }
                dp[j] = total1;
            }
            let mut pos_heap = BinaryHeap::new();
            let mut total2 = 0i64;
            for &x in &nums[..i] {
                if x >= 0 {
                    total2 = update(&mut pos_heap, total2, x as i64, k_us);
                }
            }
            for j in (i..n).rev() {
                let cand = (prefix[j + 1] - prefix[i]) + dp[j] + total2;
                result = result.max(cand);
                if nums[j] >= 0 {
                    total2 = update(&mut pos_heap, total2, nums[j] as i64, k_us);
                    result = result.max(total2);
                }
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3962](https://leetcode.cn/problems/maximum-subarray-sum-after-at-most-k-swaps/description/) · [LeetCode #3962](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/)。
