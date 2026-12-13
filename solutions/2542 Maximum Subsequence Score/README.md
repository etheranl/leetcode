# [2542. 最大子序列的分数 (Maximum Subsequence Score)](https://leetcode.cn/problems/maximum-subsequence-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subsequence-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subsequence-score/description/) | 源码：[JavaScript](./2542%20Maximum%20Subsequence%20Score.js) · [Go](./2542%20Maximum%20Subsequence%20Score.go) · [Rust](./2542%20Maximum%20Subsequence%20Score.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，两者长度都是&nbsp;<code>n</code>&nbsp;，再给你一个正整数&nbsp;<code>k</code>&nbsp;。你必须从&nbsp;<code>nums1</code>&nbsp;中选一个长度为 <code>k</code>&nbsp;的 <strong>子序列</strong>&nbsp;对应的下标。</p>

<p>对于选择的下标&nbsp;<code>i<sub>0</sub></code>&nbsp;，<code>i<sub>1</sub></code>&nbsp;，...，&nbsp;<code>i<sub>k - 1</sub></code>&nbsp;，你的&nbsp;<strong>分数</strong>&nbsp;定义如下：</p>

<ul>
	<li><code>nums1</code>&nbsp;中下标对应元素求和，乘以&nbsp;<code>nums2</code>&nbsp;中下标对应元素的&nbsp;<strong>最小值</strong>&nbsp;。</li>
	<li>用公式表示：&nbsp;<code>(nums1[i<sub>0</sub>] + nums1[i<sub>1</sub>] +...+ nums1[i<sub>k - 1</sub>]) * min(nums2[i<sub>0</sub>] , nums2[i<sub>1</sub>], ... ,nums2[i<sub>k - 1</sub>])</code>&nbsp;。</li>
</ul>

<p>请你返回 <strong>最大</strong>&nbsp;可能的分数。</p>

<p>一个数组的 <strong>子序列</strong>&nbsp;下标是集合&nbsp;<code>{0, 1, ..., n-1}</code>&nbsp;中删除若干元素得到的剩余集合，也可以不删除任何元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,3,3,2], nums2 = [2,1,3,4], k = 3
<b>输出：</b>12
<b>解释：</b>
四个可能的子序列分数为：
- 选择下标 0 ，1 和 2 ，得到分数 (1+3+3) * min(2,1,3) = 7 。
- 选择下标 0 ，1 和 3 ，得到分数 (1+3+2) * min(2,1,4) = 6 。
- 选择下标 0 ，2 和 3 ，得到分数 (1+3+2) * min(2,3,4) = 12 。
- 选择下标 1 ，2 和 3 ，得到分数 (3+3+2) * min(1,3,4) = 8 。
所以最大分数为 12 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums1 = [4,2,3,1,1], nums2 = [7,5,10,9,6], k = 1
<b>输出：</b>30
<b>解释：</b>
选择下标 2 最优：nums1[2] * nums2[2] = 3 * 10 = 30 是最大可能分数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[j] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 优先队列（小根堆）

> **思考**
>
> 从下标中选 $k$ 个，得分是 $\textit{nums1}$ 所选之和乘以 $\textit{nums2}$ 所选的最小值。枚举全部 $k$ 元子集不可行。
>
> 若最小值被定为某个 $a$，则只能在 $\textit{nums2}\ge a$ 的位置中选 $k$ 个 $\textit{nums1}$。按 $\textit{nums2}$ 降序扫描时，最小值恰好是当前的 $a$，前面的候选都合法。小根堆保留最大的 $k$ 个 $\textit{nums1}$，堆满时用和乘 $a$ 更新答案并弹出最小者，为后续腾出位置。

将 $\textit{nums2}$ 与 $\textit{nums1}$ 按照 $\textit{nums2}$ 降序排序，然后从前往后遍历，维护一个小根堆，堆中存储 $\textit{nums1}$ 中的元素，堆中元素个数不超过 $k$ 个，同时维护一个变量 $s$，表示堆中元素的和，遍历过程中不断更新答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums1}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Priority Queue (Min Heap)

> **Thinking**
>
> A score is the sum of $k$ chosen $\textit{nums1}$ values times the minimum of the matching $\textit{nums2}$ values. Enumerating $k$-subsets is impossible.
>
> If the minimum is fixed as $a$, we may only pick among indices with $\textit{nums2}\ge a$. Scanning pairs in decreasing $\textit{nums2}$ makes the current $a$ the minimum, and all earlier pairs remain eligible. A min-heap keeps the $k$ largest $\textit{nums1}$ values; when it fills, multiply the sum by $a$ and evict the smallest to make room.

Sort nums2 and nums1 in descending order according to nums2, then traverse from front to back, maintaining a min heap. The heap stores elements from nums1, and the number of elements in the heap does not exceed $k$. At the same time, maintain a variable $s$ representing the sum of the elements in the heap, and continuously update the answer during the traversal process.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array nums1.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1、nums2 与大小 k"]) --> A["配对后按 nums2 降序排序，建小根堆并设 sum=0"]
    A --> B{"还有未扫描的配对 (x, minVal)?"}
    B -->|"是"| C["x 入堆并累加到 sum，若堆大小超 k 则弹出堆顶扣减"]
    C --> D{"堆大小等于 k?"}
    D -->|"是"| E["更新最大分数 ans = max(ans, sum × minVal)"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回最大子序列分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2542 Maximum Subsequence Score.js](./2542%20Maximum%20Subsequence%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subsequence-score/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
var maxScore = function(nums1, nums2, k) {
  const zipped = nums1.map((num1, i) => [num1, nums2[i]]).sort((a, b) => b[1] - a[1]);
  const heap = new _PQ((a, b) => a - b);
  let result = 0;
  let sum = 0;

  for (const [num, min] of zipped) {
    heap.enqueue(num);
    sum += num;

    if (heap.size() == k) {
      result = Math.max(result, sum * min);
      sum -= heap.dequeue();
    }
  }

  return result;
};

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

> 源码：[2542 Maximum Subsequence Score.go](./2542%20Maximum%20Subsequence%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subsequence-score/description/

func maxScore(nums1 []int, nums2 []int, k int) int64 {
	type pair struct{ a, b int }
	nums := []pair{}
	for i, a := range nums1 {
		b := nums2[i]
		nums = append(nums, pair{a, b})
	}
	sort.Slice(nums, func(i, j int) bool { return nums[i].b > nums[j].b })
	q := hp{}
	var ans, s int
	for _, e := range nums {
		a, b := e.a, e.b
		s += a
		heap.Push(&q, a)
		if q.Len() == k {
			ans = max(ans, s*b)
			s -= heap.Pop(&q).(int)
		}
	}
	return int64(ans)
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

> 源码：[2542 Maximum Subsequence Score.rs](./2542%20Maximum%20Subsequence%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subsequence-score/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::{iter, mem};

impl Solution {
    pub fn max_score(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let k = k.cast_unsigned() as usize;

        let mut nums = iter::zip(nums1, nums2)
            .map(|(num_1, num_2)| (num_1.cast_unsigned(), num_2.cast_unsigned()))
            .collect::<Box<_>>();

        nums.sort_unstable_by_key(|&(_, num_2)| num_2);

        let mut sum = 0;

        let mut heap = nums[nums.len() - k..]
            .iter()
            .map(|&(num_1, _)| {
                sum += u64::from(num_1);

                Reverse(num_1)
            })
            .collect::<BinaryHeap<_>>();

        let mut result = sum * u64::from(nums[nums.len() - k].1);

        for &(num_1, num_2) in nums[..nums.len() - k].iter().rev() {
            let old_top = mem::replace(&mut heap.peek_mut().unwrap().0, num_1);

            sum += u64::from(num_1);
            sum -= u64::from(old_top);
            result = result.max(sum * u64::from(num_2));
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2542](https://leetcode.cn/problems/maximum-subsequence-score/description/) · [LeetCode #2542](https://leetcode.com/problems/maximum-subsequence-score/description/)。
