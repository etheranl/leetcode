# [3422. 将子数组元素变为相等所需的最小操作数 (Minimum Operations to Make Subarray Elements Equal) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-subarray-elements-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-subarray-elements-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/) | 源码：[JavaScript](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.js) · [Go](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.go) · [Rust](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。你可以进行任意次以下操作：</p>

<ul>
	<li>给&nbsp;<code>nums</code>&nbsp;的任何元素增加或减少 1。</li>
</ul>

<p>返回确保&nbsp;<strong>至少</strong> 有一个大小为 <code>k</code> 的&nbsp;<code>nums</code>&nbsp;中的 <span data-keyword="subarray">子数组</span> 的所有元素都相等的所需的 <strong>最小</strong> 操作数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,-3,2,1,-4,6], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用 4 次操作来给&nbsp;<code>nums[1]</code>&nbsp;增加 4。结果数组为&nbsp;<span class="example-io"><code>[4, 1, 2, 1, -4, 6]</code>。</span></li>
	<li><span class="example-io">使用 1 次操作来给&nbsp;<code>nums[2]</code>&nbsp;减少 1。结果数组为&nbsp;<code>[4, 1, 1, 1, -4, 6]</code>。</span></li>
	<li><span class="example-io">现在数组包含一个大小为&nbsp;<code>k = 3</code>&nbsp;的子数组&nbsp;<code>[1, 1, 1]</code>，所有元素都想等。因此，答案为 5。</span></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-2,-2,3,1,4], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>大小为&nbsp;<code>k = 2</code>&nbsp;的子数组&nbsp;<code>[-2, -2]</code> 已经包含了所有相等的元素，所以不需要操作。因此答案为 0。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>2 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 把一段数都变成同一个目标，最优目标是中位数，代价为各元素到中位数的距离和。 $n\le 10^5$，窗口长 $k$，需要对每个长度为 $k$ 的窗口求该代价。
>
> 若每个窗口重新排序，时间为 $O(nk \log k)$。需要在滑窗时动态维护中位数两侧的有序集合与元素和。
>
> 用两个有序集合 $l$、 $r$ 分存较小半与较大半，并保持 $|r|-|l|\in\{0,1\}$，则 $r$ 的最小值即中位数。两侧和 $s_1,s_2$ 可 $O(1)$ 算出距离和。窗口滑出时按所属集合删除。

根据题目描述，我们需要找到一个长度为 $k$ 的子数组，通过最少的操作使得子数组中的所有元素相等，即我们需要找到一个长度为 $k$ 的子数组，使得子数组中所有元素变成这 $k$ 个元素的中位数所需的操作次数最小。

我们可以使用两个有序集合 $l$ 和 $r$ 分别维护 $k$ 个元素的左右两部分，其中 $l$ 用于存储 $k$ 个元素中较小的一部分， $r$ 用于存储 $k$ 个元素中较大的一部分，并且 $l$ 的元素个数要么等于 $r$ 的元素个数，要么比 $r$ 的元素个数少一个，这样 $r$ 的最小值就是 $k$ 个元素中的中位数。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> Making every element of a window equal is cheapest at the median; the cost is the $L_1$ distance to it. We need that cost for every window of length $k$ with $n\le 10^5$.
>
> Sorting each window is $O(nk \log k)$. The two sides of the median must be maintained as the window slides.
>
> Two ordered sets $l$ and $r$ store the lower and upper halves with $|r|-|l|\in\{0,1\}$, so $\min r$ is the median. Side sums $s_1,s_2$ give the distance in $O(1)$. The outgoing element is removed from the set that contains it.

According to the problem description, we need to find a subarray of length $k$ and make all elements in the subarray equal with the minimum number of operations. That is, we need to find a subarray of length $k$ such that the minimum number of operations required to make all elements in the subarray equal to the median of these $k$ elements is minimized.

We can use two ordered sets $l$ and $r$ to maintain the left and right parts of the $k$ elements, respectively. $l$ is used to store the smaller part of the $k$ elements, and $r$ is used to store the larger part of the $k$ elements. The number of elements in $l$ is either equal to the number of elements in $r$ or one less than the number of elements in $r$, so the minimum value in $r$ is the median of the $k$ elements.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口长 k"]) --> A["用对顶大小根堆与延迟删除表维护窗内中位数"]
    A --> B["同步维护两堆当前元素个数与各自总和 s1, s2"]
    B --> C["每次窗口滑入新值并标记滑出旧值"]
    C --> D["平衡两堆有效大小并清除堆顶已过期元素"]
    D --> E["根据中位数与 s1, s2 O(1) 算出当前调整代价"]
    E --> Z(["返回所有窗口的最小操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3422 Minimum Operations to Make Subarray Elements Equal.js](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function(nums, k) {
  const n = nums.length;
  const minHeap = new _PQ((a, b) => a[0] < b[0] ? -1 : 1);
  const maxHeap = new _PQ((a, b) => a[0] > b[0] ? -1 : 1);
  const maxHeapSize = Math.ceil(k / 2);
  const minHeapSize = k - maxHeapSize;

  let total = 0;
  for (let i = 0; i < k; i++) {
    total += nums[i];
    maxHeap.enqueue([nums[i], i]);
  }

  let minSum = 0;
  const minHeapIndices = new Set();
  for (let i = 0; i < minHeapSize; i++) {
    const [num, idx] = maxHeap.dequeue();
    minSum += num;
    minHeap.enqueue([num, idx]);
    minHeapIndices.add(idx);
  }

  let maxSum = total - minSum;
  let median = maxHeap.front()[0];
  let result = Math.abs(median * maxHeapSize - maxSum) + Math.abs(minSum - median * minHeapSize);

  for (let i = k; i < n; i++) {
    const num = nums[i];
    const leftOut = i - k;
    total += num - nums[leftOut];

    while (!minHeap.isEmpty() && minHeap.front()[1] <= leftOut) minHeap.dequeue();
    while (!maxHeap.isEmpty() && maxHeap.front()[1] <= leftOut) maxHeap.dequeue();

    if (minHeapIndices.has(leftOut)) {
      minHeapIndices.delete(leftOut);
      minSum -= nums[leftOut];
      maxHeap.enqueue([num, i]);
      const [newNum, newIdx] = maxHeap.dequeue();
      minSum += newNum;
      minHeap.enqueue([newNum, newIdx]);
      minHeapIndices.add(newIdx);
    } else {
      minHeap.enqueue([num, i]);
      minSum += num;
      minHeapIndices.add(i);
      const [newNum, newIdx] = minHeap.dequeue();
      minHeapIndices.delete(newIdx);
      minSum -= newNum;
      maxHeap.enqueue([newNum, newIdx]);
    }

    maxSum = total - minSum;
    while (!maxHeap.isEmpty() && maxHeap.front()[1] <= leftOut) maxHeap.dequeue();
    median = maxHeap.front()[0];
    result = Math.min(
      result,
      Math.abs(median * maxHeapSize - maxSum) + Math.abs(minSum - median * minHeapSize)
    );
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

> 源码：[3422 Minimum Operations to Make Subarray Elements Equal.go](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/

func minOperations(nums []int, k int) int64 {
	l := redblacktree.New[int, int]()
	r := redblacktree.New[int, int]()
	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)
		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}
	var s1, s2, sz1, sz2 int
	ans := math.MaxInt64
	for i, x := range nums {
		merge(l, x, 1)
		s1 += x
		y := l.Right().Key
		merge(l, y, -1)
		s1 -= y
		merge(r, y, 1)
		s2 += y
		sz2++
		if sz2-sz1 > 1 {
			y = r.Left().Key
			merge(r, y, -1)
			s2 -= y
			sz2--
			merge(l, y, 1)
			s1 += y
			sz1++
		}
		if j := i - k + 1; j >= 0 {
			ans = min(ans, s2-r.Left().Key*sz2+r.Left().Key*sz1-s1)
			if _, ok := r.Get(nums[j]); ok {
				merge(r, nums[j], -1)
				s2 -= nums[j]
				sz2--
			} else {
				merge(l, nums[j], -1)
				s1 -= nums[j]
				sz1--
			}
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[3422 Minimum Operations to Make Subarray Elements Equal.rs](./3422%20Minimum%20Operations%20to%20Make%20Subarray%20Elements%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i64 {
        fn add(st: &mut BTreeMap<i32, usize>, x: i32, delta: isize) {
            let entry = st.entry(x).or_insert(0);
            let next = (*entry as isize) + delta;
            if next <= 0 {
                st.remove(&x);
            } else {
                *entry = next as usize;
            }
        }

        let k = k as usize;
        let mut l: BTreeMap<i32, usize> = BTreeMap::new();
        let mut r: BTreeMap<i32, usize> = BTreeMap::new();
        let (mut s1, mut s2, mut sz1, mut sz2) = (0i64, 0i64, 0i64, 0i64);
        let mut ans = i64::MAX;

        for (i, &x) in nums.iter().enumerate() {
            add(&mut l, x, 1);
            s1 += x as i64;
            let y = *l.keys().next_back().unwrap();
            add(&mut l, y, -1);
            s1 -= y as i64;
            add(&mut r, y, 1);
            s2 += y as i64;
            sz2 += 1;

            if sz2 - sz1 > 1 {
                let y = *r.keys().next().unwrap();
                add(&mut r, y, -1);
                s2 -= y as i64;
                sz2 -= 1;
                add(&mut l, y, 1);
                s1 += y as i64;
                sz1 += 1;
            }

            if i + 1 >= k {
                let j = i + 1 - k;
                let med = *r.keys().next().unwrap() as i64;
                ans = ans.min(s2 - med * sz2 + med * sz1 - s1);
                let out = nums[j];
                if r.contains_key(&out) {
                    add(&mut r, out, -1);
                    s2 -= out as i64;
                    sz2 -= 1;
                } else {
                    add(&mut l, out, -1);
                    s1 -= out as i64;
                    sz1 -= 1;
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3422](https://leetcode.cn/problems/minimum-operations-to-make-subarray-elements-equal/description/) · [LeetCode #3422](https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/)。
