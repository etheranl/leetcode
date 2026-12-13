# [3264. K 次乘运算后的最终数组 I (Final Array State After K Multiplication Operations I)](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/description/) | 源码：[JavaScript](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.js) · [Go](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.go) · [Rust](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，一个整数&nbsp;<code>k</code>&nbsp;&nbsp;和一个整数&nbsp;<code>multiplier</code>&nbsp;。</p>

<p>你需要对 <code>nums</code>&nbsp;执行 <code>k</code>&nbsp;次操作，每次操作中：</p>

<ul>
	<li>找到 <code>nums</code>&nbsp;中的 <strong>最小</strong>&nbsp;值&nbsp;<code>x</code>&nbsp;，如果存在多个最小值，选择最 <strong>前面</strong>&nbsp;的一个。</li>
	<li>将 <code>x</code>&nbsp;替换为&nbsp;<code>x * multiplier</code>&nbsp;。</li>
</ul>

<p>请你返回执行完 <code>k</code>&nbsp;次乘运算之后，最终的 <code>nums</code>&nbsp;数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,1,3,5,6], k = 5, multiplier = 2</span></p>

<p><span class="example-io"><b>输出：</b>[8,4,6,5,6]</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>操作</th>
			<th>结果</th>
		</tr>
		<tr>
			<td>1 次操作后</td>
			<td>[2, 2, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>2 次操作后</td>
			<td>[4, 2, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>3 次操作后</td>
			<td>[4, 4, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>4 次操作后</td>
			<td>[4, 4, 6, 5, 6]</td>
		</tr>
		<tr>
			<td>5 次操作后</td>
			<td>[8, 4, 6, 5, 6]</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span>nums = [1,2], k = 3, multiplier = 4</p>

<p><span class="example-io"><b>输出：</b></span>[16,8]</p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>操作</th>
			<th>结果</th>
		</tr>
		<tr>
			<td>1 次操作后</td>
			<td>[4, 2]</td>
		</tr>
		<tr>
			<td>2 次操作后</td>
			<td>[4, 8]</td>
		</tr>
		<tr>
			<td>3 次操作后</td>
			<td>[16, 8]</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
	<li><code>1 &lt;= multiplier &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）+ 模拟

> **思考**
>
> 每次把最小值乘上 $\textit{multiplier}$（并列取更小下标）。 $n,k$ 都很小，模拟 $k$ 次即可。找最小值若每次线性扫，常数仍可接受，堆更贴题意。
>
> 堆中存 $(\text{值}, \text{下标})$，弹出最小者原地乘回再压入。 $k$ 轮后数组即为最终状态。

我们可以用一个小根堆来维护数组 $\textit{nums}$ 中的元素，每次从小根堆中取出最小值，将其乘以 $\textit{multiplier}$ 后再放回小根堆中。在实现过程中，我们往小根堆插入的是元素的下标，然后自定义比较函数，使得小根堆按照 $\textit{nums}$ 中元素的大小作为第一关键字，下标作为第二关键字进行排序。

最后，我们返回数组 $\textit{nums}$ 即可。

时间复杂度 $O((n + k) \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap) + Simulation

> **Thinking**
>
> Each step multiplies the current minimum by $\textit{multiplier}$, breaking ties by the smaller index. $n$ and $k$ are tiny, so $k$ simulations suffice. A linear scan for the min would pass; a heap matches the rule.
>
> Store $(\textit{value},\textit{index})$, pop the min, multiply in place, and push back. After $k$ rounds the array is the answer.

We can use a min-heap to maintain the elements in the array $\textit{nums}$. Each time, we extract the minimum value from the min-heap, multiply it by $\textit{multiplier}$, and then put it back into the min-heap. During the implementation, we insert the indices of the elements into the min-heap and define a custom comparator function to sort the min-heap based on the values of the elements in $\textit{nums}$ as the primary key and the indices as the secondary key.

Finally, we return the array $\textit{nums}$.

The time complexity is $O((n + k) \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k 与 multiplier"]) --> A["将下标 0..n-1 按 (nums[i], i) 建小根堆"]
    A --> B{"操作次数 k 大于 0?"}
    B -->|"是"| C["弹出堆顶下标 i 并令 nums[i] ×= multiplier"]
    C --> D["将下标 i 重新压回小根堆，k -= 1"]
    D --> B
    B -->|"否"| Z(["返回最终数组 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3264 Final Array State After K Multiplication Operations I.js](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
function getFinalState(nums, k, multiplier) {
    const pq = new _PQ((i, j)=>nums[i] === nums[j] ? i - j : nums[i] - nums[j]);
    for(let i = 0; i < nums.length; ++i){
        pq.enqueue(i);
    }
    while(k--){
        const i = pq.dequeue();
        nums[i] *= multiplier;
        pq.enqueue(i);
    }
    return nums;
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

> 源码：[3264 Final Array State After K Multiplication Operations I.go](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.go)

```go
// @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/description/

func getFinalState(nums []int, k int, multiplier int) []int {
	h := &hp{nums: nums}
	for i := range nums {
		heap.Push(h, i)
	}

	for k > 0 {
		i := heap.Pop(h).(int)
		nums[i] *= multiplier
		heap.Push(h, i)
		k--
	}

	return nums
}

type hp struct {
	sort.IntSlice
	nums []int
}

func (h *hp) Less(i, j int) bool {
	if h.nums[h.IntSlice[i]] == h.nums[h.IntSlice[j]] {
		return h.IntSlice[i] < h.IntSlice[j]
	}
	return h.nums[h.IntSlice[i]] < h.nums[h.IntSlice[j]]
}

func (h *hp) Pop() any {
	old := h.IntSlice
	n := len(old)
	x := old[n-1]
	h.IntSlice = old[:n-1]
	return x
}

func (h *hp) Push(x any) {
	h.IntSlice = append(h.IntSlice, x.(int))
}
```

### Rust

> 源码：[3264 Final Array State After K Multiplication Operations I.rs](./3264%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item<'a>(&'a mut i32);

impl PartialEq for Item<'_> {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item<'_> {}

impl PartialOrd for Item<'_> {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item<'_> {
    fn cmp(&self, other: &Self) -> Ordering {
        fn ptr_cmp<T>(lhs: *const T, rhs: *const T) -> Ordering {
            lhs.cmp(&rhs)
        }

        i32::cmp(other.0, self.0).then_with(|| ptr_cmp(other.0, self.0))
    }
}

impl Solution {
    pub fn get_final_state(nums: Vec<i32>, k: i32, multiplier: i32) -> Vec<i32> {
        let mut nums = nums;
        let k = k.cast_unsigned();
        let mut queue = nums.iter_mut().map(Item).collect::<BinaryHeap<_>>();

        assert!(!queue.is_empty());

        for _ in 0..k {
            *queue.peek_mut().unwrap().0 *= multiplier;
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3264](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-i/description/) · [LeetCode #3264](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/description/)。
