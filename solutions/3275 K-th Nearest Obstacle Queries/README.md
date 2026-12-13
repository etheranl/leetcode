# [3275. 第 K 近障碍物查询 (K-th Nearest Obstacle Queries)](https://leetcode.cn/problems/k-th-nearest-obstacle-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-nearest-obstacle-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-nearest-obstacle-queries/description/) | 源码：[JavaScript](./3275%20K-th%20Nearest%20Obstacle%20Queries.js) · [Go](./3275%20K-th%20Nearest%20Obstacle%20Queries.go) · [Rust](./3275%20K-th%20Nearest%20Obstacle%20Queries.rs)

## 题目描述

<p>有一个无限大的二维平面。</p>

<p>给你一个正整数&nbsp;<code>k</code>&nbsp;，同时给你一个二维数组&nbsp;<code>queries</code>&nbsp;，包含一系列查询：</p>

<ul>
	<li><code>queries[i] = [x, y]</code>&nbsp;：在平面上坐标&nbsp;<code>(x, y)</code>&nbsp;处建一个障碍物，数据保证之前的查询 <strong>不会</strong> 在这个坐标处建立任何障碍物。</li>
</ul>

<p>每次查询后，你需要找到离原点第 <code>k</code>&nbsp;<strong>近</strong>&nbsp;障碍物到原点的 <strong>距离</strong>&nbsp;。</p>

<p>请你返回一个整数数组&nbsp;<code>results</code>&nbsp;，其中&nbsp;<code>results[i]</code>&nbsp;表示建立第 <code>i</code>&nbsp;个障碍物以后，离原地第 <code>k</code>&nbsp;近障碍物距离原点的距离。如果少于 <code>k</code>&nbsp;个障碍物，<code>results[i] == -1</code>&nbsp;。</p>

<p><strong>注意</strong>，一开始&nbsp;<strong>没有</strong>&nbsp;任何障碍物。</p>

<p>坐标在&nbsp;<code>(x, y)</code>&nbsp;处的点距离原点的距离定义为&nbsp;<code>|x| + |y|</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>queries = [[1,2],[3,4],[2,3],[-3,0]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>[-1,7,5,3]</span></p>

<p><strong>解释：</strong></p>

<p>最初，不存在障碍物。</p>

<ul>
	<li><code>queries[0]</code>&nbsp;之后，少于 2 个障碍物。</li>
	<li><code>queries[1]</code>&nbsp;之后，&nbsp;两个障碍物距离原点的距离分别为 3 和 7 。</li>
	<li><code>queries[2]</code>&nbsp;之后，障碍物距离原点的距离分别为 3 ，5 和 7 。</li>
	<li><code>queries[3]</code>&nbsp;之后，障碍物距离原点的距离分别为 3，3，5 和 7 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>queries = [[5,5],[4,4],[3,3]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>[10,8,6]</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>queries[0]</code>&nbsp;之后，只有一个障碍物，距离原点距离为 10 。</li>
	<li><code>queries[1]</code>&nbsp;之后，障碍物距离原点距离分别为 8 和 10 。</li>
	<li><code>queries[2]</code>&nbsp;之后，障碍物距离原点的距离分别为 6， 8 和10 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li>所有&nbsp;<code>queries[i]</code>&nbsp;互不相同。</li>
	<li><code>-10<sup>9</sup> &lt;= queries[i][0], queries[i][1] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> 障碍逐个出现，每次问当前第 $k$ 近的曼哈顿距离。 $q\le 2\times 10^5$，若每次排序则过慢。只需维持最小的 $k$ 个距离，其中最大者即第 $k$ 近。
>
> 大根堆存这 $k$ 个距离的相反数（或负距离）。不足 $k$ 个时答案为 $-1$，超过则弹出堆顶。在线 $O(\log k)$ 每次。

我们可以使用一个优先队列（大根堆）来维护离原点最近的 $k$ 个障碍物。

遍历 $\textit{queries}$，每次计算 $x$ 和 $y$ 的绝对值之和，然后将其加入优先队列。如果优先队列的大小超过 $k$，则弹出堆顶元素。如果当前优先队列的大小等于 $k$，则将堆顶元素加入答案数组，否则将 $-1$ 加入答案数组。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max-Heap)

> **Thinking**
>
> Obstacles arrive one by one; after each we want the current $k$-th nearest Manhattan distance. $q\le 2\times 10^5$ forbids sorting every time. We only need the $k$ smallest distances; the largest among them is the $k$-th.
>
> A max-heap stores those $k$ distances (as negatives). Before $k$ points the answer is $-1$; afterwards the heap top is the answer. Each update is $O(\log k)$.

We can use a priority queue (max-heap) to maintain the $k$ obstacles closest to the origin.

Traverse $\textit{queries}$, and for each query, calculate the sum of the absolute values of $x$ and $y$, then add it to the priority queue. If the size of the priority queue exceeds $k$, pop the top element. If the current size of the priority queue is equal to $k$, add the top element to the answer array; otherwise, add $-1$ to the answer array.

After the traversal, return the answer array.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入查询坐标 queries 与 k"]) --> A["初始化空大根堆 pq 与结果数组 ans"]
    A --> B["遍历坐标 [x, y]，计算曼哈顿距离 |x| + |y| 入堆"]
    B --> C{"堆大小 pq.size 大于 k?"}
    C -->|"是"| D["弹出当前最大距离，保持堆中仅留最小 k 个"]
    C -->|"否"| E{"pq.size == k?"}
    D --> E
    E -->|"是"| F["取堆顶第 k 近距离加入 ans"]
    E -->|"否"| G["数量不足 k 个，加入 -1"]
    F --> B
    G --> B
    B -->|"查询结束"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3275 K-th Nearest Obstacle Queries.js](./3275%20K-th%20Nearest%20Obstacle%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-nearest-obstacle-queries/description/
 */

/**
 * @param {number[][]} queries
 * @param {number} k
 * @return {number[]}
 */
function resultsArray(queries, k) {
    const pq = new _PQ((a, b) => b - a);
    const ans = [];
    for (const [x, y] of queries){
        pq.enqueue(Math.abs(x) + Math.abs(y));
        if (pq.size() > k) {
            pq.dequeue();
        }
        ans.push(pq.size() === k ? pq.front() : -1);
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

> 源码：[3275 K-th Nearest Obstacle Queries.go](./3275%20K-th%20Nearest%20Obstacle%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/k-th-nearest-obstacle-queries/description/

func resultsArray(queries [][]int, k int) (ans []int) {
	pq := &hp{}
	for _, q := range queries {
		x := abs(q[0]) + abs(q[1])
		pq.push(x)
		if pq.Len() > k {
			pq.pop()
		}
		if pq.Len() == k {
			ans = append(ans, pq.IntSlice[0])
		} else {
			ans = append(ans, -1)
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) push(v int) { heap.Push(h, v) }
func (h *hp) pop() int   { return heap.Pop(h).(int) }
```

### Rust

> 源码：[3275 K-th Nearest Obstacle Queries.rs](./3275%20K-th%20Nearest%20Obstacle%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-nearest-obstacle-queries/description/

use std::collections::BinaryHeap;
use std::iter;

impl Solution {
    pub fn results_array(queries: Vec<Vec<i32>>, k: i32) -> Vec<i32> {
        let k = k.cast_unsigned() as usize;

        if k <= queries.len() {
            let mut queries = queries
                .into_iter()
                .map(|query| query.into_iter().map(i32::unsigned_abs).sum::<u32>());

            let mut queue = queries.by_ref().take(k).collect::<BinaryHeap<_>>();

            iter::repeat_n(-1, k - 1)
                .chain(Some(queue.peek().unwrap().cast_signed()))
                .chain(queries.map(|distance| {
                    let mut peek_mut = queue.peek_mut().unwrap();
                    let target = &mut *peek_mut;

                    if distance < *target {
                        *target = distance;
                    }

                    drop(peek_mut);

                    queue.peek().unwrap().cast_signed()
                }))
                .collect()
        } else {
            let n = queries.len();

            drop(queries);

            vec![-1; n]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3275](https://leetcode.cn/problems/k-th-nearest-obstacle-queries/description/) · [LeetCode #3275](https://leetcode.com/problems/k-th-nearest-obstacle-queries/description/)。
