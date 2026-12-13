# [1851. 包含每个查询的最小区间 (Minimum Interval to Include Each Query)](https://leetcode.cn/problems/minimum-interval-to-include-each-query/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`、`扫描线`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-interval-to-include-each-query/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-interval-to-include-each-query/description/) | 源码：[JavaScript](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.js) · [Go](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.go) · [Rust](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.rs)

## 题目描述

<p>给你一个二维整数数组 <code>intervals</code> ，其中 <code>intervals[i] = [left<sub>i</sub>, right<sub>i</sub>]</code> 表示第 <code>i</code> 个区间开始于 <code>left<sub>i</sub></code> 、结束于 <code>right<sub>i</sub></code>（包含两侧取值，<strong>闭区间</strong>）。区间的 <strong>长度</strong> 定义为区间中包含的整数数目，更正式地表达是 <code>right<sub>i</sub> - left<sub>i</sub> + 1</code> 。</p>

<p>再给你一个整数数组 <code>queries</code> 。第 <code>j</code> 个查询的答案是满足&nbsp;<code>left<sub>i</sub> &lt;= queries[j] &lt;= right<sub>i</sub></code> 的 <strong>长度最小区间 <code>i</code> 的长度</strong> 。如果不存在这样的区间，那么答案是 <code>-1</code> 。</p>

<p>以数组形式返回对应查询的所有答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]
<strong>输出：</strong>[3,3,1,4]
<strong>解释：</strong>查询处理如下：
- Query = 2 ：区间 [2,4] 是包含 2 的最小区间，答案为 4 - 2 + 1 = 3 。
- Query = 3 ：区间 [2,4] 是包含 3 的最小区间，答案为 4 - 2 + 1 = 3 。
- Query = 4 ：区间 [4,4] 是包含 4 的最小区间，答案为 4 - 4 + 1 = 1 。
- Query = 5 ：区间 [3,6] 是包含 5 的最小区间，答案为 6 - 3 + 1 = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[2,3],[2,5],[1,8],[20,25]], queries = [2,19,5,22]
<strong>输出：</strong>[2,-1,4,6]
<strong>解释：</strong>查询处理如下：
- Query = 2 ：区间 [2,3] 是包含 2 的最小区间，答案为 3 - 2 + 1 = 2 。
- Query = 19：不存在包含 19 的区间，答案为 -1 。
- Query = 5 ：区间 [2,5] 是包含 5 的最小区间，答案为 5 - 2 + 1 = 4 。
- Query = 22：区间 [20,25] 是包含 22 的最小区间，答案为 25 - 20 + 1 = 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>1 &lt;= left<sub>i</sub> &lt;= right<sub>i</sub> &lt;= 10<sup>7</sup></code></li>
	<li><code>1 &lt;= queries[j] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 离线查询 + 优先队列（小根堆）

> **思考**
>
> 每个询问求覆盖该点的最短区间长度。区间与询问均达 $10^5$，对每个点扫描全部区间不可行。
>
> 询问离线按坐标排序，区间按左端排序。用小根堆保存「已加入且可能覆盖当前询问」的 $(\text{长度},\text{右端})$：左端已越过询问的区间入堆，右端已不够的弹出。堆顶即为当前点的最短覆盖。

我们注意到，题目中查询的顺序并不会影响答案，并且涉及到的区间也不会发生变化，因此，我们考虑将所有的查询按照从小到大的顺序进行排序，同时将所有的区间按照左端点从小到大的顺序进行排序。

我们使用一个优先队列（小根堆） $pq$ 来维护当前所有的区间，队列的每个元素是一个二元组 $(v, r)$，表示一个区间长度为 $v$，右端点为 $r$ 的区间。初始时，优先队列为空。另外，我们定义一个指针 $i$，指向当前遍历到的区间，初始时 $i=0$。

我们按照从小到大的顺序依次遍历每个查询 $(x, j)$，并进行如下操作：

- 如果指针 $i$ 尚未遍历完所有的区间，并且当前遍历到的区间 $[a, b]$ 的左端点小于等于 $x$，那么我们将该区间加入优先队列中，并将指针 $i$ 后移一位，循环此过程；
- 如果优先队列不为空，并且堆顶元素的右端点小于 $x$，那么我们将堆顶元素弹出，循环此过程；
- 此时，如果优先队列不为空，那么堆顶元素就是包含 $x$ 的最小区间。我们将其长度 $v$ 加入答案数组 $\textit{ans}$ 中。

在上述过程结束后，我们返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{intervals}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Offline Query + Priority Queue (Min Heap)

> **Thinking**
>
> Each query wants the shortest interval covering that point. Both arrays can have size $10^5$, so scanning all intervals per query is impossible.
>
> Sort queries offline by coordinate and intervals by left endpoint. A min-heap stores $(\textit{length},\textit{right})$ of intervals that already started: push those whose left is at most the query, pop those whose right is too small. The heap top is the shortest cover of the current point.

We notice that the order of queries does not affect the answer, and the intervals involved do not change. Therefore, we consider sorting all queries in ascending order, and sorting all intervals in ascending order of the left endpoint.

We use a priority queue (min heap) $pq$ to maintain all current intervals. Each element in the queue is a pair $(v, r)$, representing an interval with length $v$ and right endpoint $r$. Initially, the priority queue is empty. In addition, we define a pointer $i$ that points to the current interval being traversed, and initially $i=0$.

We traverse each query $(x, j)$ in ascending order and perform the following operations:

- If the pointer $i$ has not traversed all intervals, and the left endpoint of the current interval $[a, b]$ is less than or equal to $x$, then we add this interval to the priority queue and move the pointer $i$ one step forward. Repeat this process.
- If the priority queue is not empty, and the right endpoint of the heap top element is less than $x$, then we pop the heap top element. Repeat this process.
- At this point, if the priority queue is not empty, then the heap top element is the smallest interval containing $x$. We add its length $v$ to the answer array $\textit{ans}$.

After the above process is over, we return the answer array $\textit{ans}$.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of the arrays $\textit{intervals}$ and $\textit{queries}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["区间按左端升序, 查询附下标按值升序"]) --> A["遍历每个查询 q"]
    A --> B["左端 ≤ q 的区间以 (长度, 右端) 入小根堆"]
    B --> C["弹出堆顶右端 小于 q 的过期区间"]
    C --> D{"堆非空?"}
    D -->|"是"| E["记录堆顶最小长度到 ans[idx]"]
    D -->|"否"| F["记录 -1 到 ans[idx]"]
    E --> A
    F --> A
    A -->|"全部完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1851 Minimum Interval to Include Each Query.js](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-interval-to-include-each-query/description/
 */

/**
 * @param {number[][]} intervals
 * @param {number[]} queries
 * @return {number[]}
 */
function minInterval(intervals, queries) {
    const n = intervals.length;
    const m = queries.length;
    intervals.sort((a, b)=>a[0] - b[0]);
    const qs = queries.map((x, i)=>[
            x,
            i
        ]).sort((a, b)=>a[0] - b[0]);
    const ans = Array(m).fill(-1);
    const pq = new _PQ((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    let i = 0;
    for (const [x, idx] of qs){
        while(i < n && intervals[i][0] <= x){
            const [l, r] = intervals[i];
            pq.enqueue([
                r - l + 1,
                r
            ]);
            i++;
        }
        while(pq.size() > 0 && pq.front()[1] < x){
            pq.dequeue();
        }
        if (pq.size() > 0) {
            ans[idx] = pq.front()[0];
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

> 源码：[1851 Minimum Interval to Include Each Query.go](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.go)

```go
// @desc see:https://leetcode.com/problems/minimum-interval-to-include-each-query/description/

func minInterval(intervals [][]int, queries []int) []int {
	n, m := len(intervals), len(queries)
	sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] })
	qs := make([][2]int, m)
	ans := make([]int, m)
	for i := range qs {
		qs[i] = [2]int{queries[i], i}
		ans[i] = -1
	}
	sort.Slice(qs, func(i, j int) bool { return qs[i][0] < qs[j][0] })
	pq := hp{}
	i := 0
	for _, q := range qs {
		x, j := q[0], q[1]
		for i < n && intervals[i][0] <= x {
			a, b := intervals[i][0], intervals[i][1]
			heap.Push(&pq, pair{b - a + 1, b})
			i++
		}
		for len(pq) > 0 && pq[0].r < x {
			heap.Pop(&pq)
		}
		if len(pq) > 0 {
			ans[j] = pq[0].v
		}
	}
	return ans
}

type pair struct{ v, r int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].v < h[j].v }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1851 Minimum Interval to Include Each Query.rs](./1851%20Minimum%20Interval%20to%20Include%20Each%20Query.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-interval-to-include-each-query/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_interval(intervals: Vec<Vec<i32>>, queries: Vec<i32>) -> Vec<i32> {
        let mut intervals = intervals;
        intervals.sort_by_key(|v| v[0]);

        let mut sorted_queries: Vec<(i32, usize)> = queries
            .into_iter()
            .enumerate()
            .map(|(i, x)| (x, i))
            .collect();
        sorted_queries.sort_by_key(|&(x, _)| x);

        let mut ans = vec![-1; sorted_queries.len()];
        let mut heap: BinaryHeap<Reverse<(i32, i32)>> = BinaryHeap::new();
        let mut i = 0usize;

        for (x, idx) in sorted_queries {
            while i < intervals.len() && intervals[i][0] <= x {
                let l = intervals[i][0];
                let r = intervals[i][1];
                heap.push(Reverse((r - l + 1, r)));
                i += 1;
            }

            while let Some(&Reverse((_, r))) = heap.peek() {
                if r < x {
                    heap.pop();
                } else {
                    break;
                }
            }

            if let Some(&Reverse((len, _))) = heap.peek() {
                ans[idx] = len;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1851](https://leetcode.cn/problems/minimum-interval-to-include-each-query/description/) · [LeetCode #1851](https://leetcode.com/problems/minimum-interval-to-include-each-query/description/)。
