# [4137. 通过反转前缀对数组排序 II (Sort Array Using Prefix Reversals II)](https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/) | 源码：[JavaScript](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.js) · [Go](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.go) · [Rust](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是区间 <code>[0, n - 1]</code> 内所有整数的一个 <strong>排列</strong>。</p>

<p>另给你两个长度相同的整数数组 <code>pre</code> 和 <code>cost</code>。</p>

<p>每次操作，选择一个下标 <code>i</code>，反转 <code>nums</code> 的前 <code>pre[i]</code> 个元素，代价为 <code>cost[i]</code>。你可以执行任意次操作。</p>

<p>例如，反转 <code>[3, 0, 2, 1]</code> 的前 3 个元素，得到 <code>[2, 0, 3, 1]</code>。</p>

<p>返回将数组按 <strong>升序</strong> 排列所需的 <strong>最小总代价</strong>。如果 <strong>无法</strong> 对数组完成排序，则返回 -1。</p>

<p>数组的 <strong>前缀</strong> 由其前 <code>x</code> 个元素组成，其中 <code>1 &lt;= x &lt;= n</code>。</p>

<p><strong>排列</strong> 是将一个数组的所有元素重新排列后得到的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 7</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 2</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>7 + 2 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,0], pre = [2,1], cost = [5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>使用给定的前缀长度无法完成排序，因此答案为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [3, 1, 0, 2]</code>。</li>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 9</code>，得到 <code>nums = [2, 0, 1, 3]</code>。</li>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 1</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>1 + 9 + 1 + 1 = 12</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 8</code></li>
	<li><code>0 &lt;= nums[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= pre.length == cost.length &lt;= n</code></li>
	<li><code>1 &lt;= pre[i] &lt;= n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 是从 0 到 <code>n - 1</code> 的所有整数的一个排列。</li>
	<li><code>pre</code> 中的整数 <strong>互不相同</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：最短路

> **思考**
>
> $n$ 不超过 $8$，全部排列只有 $n!$ 种，至多 $40320$ 个状态。操作序列本身可以很长，按操作次数枚举无法通过。
>
> 每次反转的代价不同。只判断能不能排好序不够，要算的是最小总代价。
>
> 把当前排列当作图上的点。选择下标 $i$，反转前 $\textit{pre}[i]$ 个元素，就连出一条权为 $\textit{cost}[i]$ 的边。起点是 $\textit{nums}$，终点是 $0,1,\ldots,n-1$。
>
> 边权为正，用 Dijkstra。堆里允许同一个排列出现多次，弹出时若代价已经大于记录的最短距离就丢弃。第一次弹出终点时，这个代价就是答案。队列走空仍未到达则返回 $-1$。

排列共有 $n!$ 个。用小根堆做 Dijkstra，堆里保存当前代价和对应排列，距离表记录每个排列的最小代价。

起点代价为 $0$。每次取出代价最小的排列。若该代价大于已经记录的最短距离，跳过。若排列等于 $0,1,\ldots,n-1$，返回这个代价。否则对每个操作 $i$，反转前 $\textit{pre}[i]$ 个元素，新代价等于当前代价加上 $\textit{cost}[i]$。新代价更小时才更新距离并入堆。

全部状态处理完仍未到达目标，返回 $-1$。

时间复杂度 $O(n!\cdot m\log(n!))$，空间复杂度 $O(n\cdot n!)$。其中 $n$ 是排列长度， $m$ 是 $\textit{pre}$ 的长度。

## Solution Explanation (English)

### Solution 1: Shortest Path

> **Thinking**
>
> $n$ is at most $8$, so there are only $n!$ permutations, at most $40320$ states. A sequence of reversals can be long, and enumerating sequences by length does not fit.
>
> The reversals have different costs. Reachability is not enough. The required value is the minimum total cost.
>
> Treat the current permutation as a vertex. Choosing index $i$ and reversing the first $\textit{pre}[i]$ elements adds an edge of weight $\textit{cost}[i]$. The source is $\textit{nums}$, and the target is $0,1,\ldots,n-1$.
>
> Edge weights are positive, so Dijkstra applies. The heap may contain the same permutation more than once. A popped entry whose cost is already worse than the recorded distance is discarded. The first time the target is popped, that cost is the answer. If the queue runs out, return $-1$.

There are $n!$ permutations. Run Dijkstra with a min-heap of the current cost and the corresponding permutation. A distance table stores the minimum cost of each permutation.

The source has cost $0$. Pop the permutation with the smallest cost. Skip it when that cost is worse than the recorded distance. If the permutation is $0,1,\ldots,n-1$, return the cost. Otherwise, for each operation $i$, reverse the first $\textit{pre}[i]$ elements. The new cost is the current cost plus $\textit{cost}[i]$. Update the distance and push the permutation only when the new cost is smaller.

If every reached state is processed and the target is still absent, return $-1$.

The time complexity is $O(n!\cdot m\log(n!))$, and the space complexity is $O(n\cdot n!)$, where $n$ is the length of the permutation and $m$ is the length of $\textit{pre}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums、pre 与 cost"]) --> A["将初始排列编码为起点状态并置 dist[start] = 0"]
    A --> B["以总代价从小到大维护小根堆 pq"]
    B --> C{"弹出堆顶状态等于目标升序排列?"}
    C -->|"是"| D(["返回当前最小总代价"])
    C -->|"否"| E["枚举反转前缀长度 pre[i] 生成新排列与新代价 d + cost[i]"]
    E --> F{"新代价严格小于已知 dist?"}
    F -->|"是"| G["更新 dist 并压入小根堆 pq"]
    F -->|"否"| B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4137 Sort Array Using Prefix Reversals II.js](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} pre
 * @param {number[]} cost
 * @return {number}
 */
function sortArray(nums, pre, cost) {
    const n = nums.length;
    const start = nums.join(',');
    const target = Array.from({
        length: n
    }, (_, i)=>i).join(',');
    const dist = new Map([
        [
            start,
            0
        ]
    ]);
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        start
    ]);
    while(!pq.isEmpty()){
        const [d, x] = pq.dequeue();
        if (d > dist.get(x)) {
            continue;
        }
        if (x === target) {
            return d;
        }
        const a = x.split(',').map(Number);
        for (const [i, k] of pre.entries()){
            const y = [
                ...a.slice(0, k).reverse(),
                ...a.slice(k)
            ].join(',');
            const nd = d + cost[i];
            if (nd < (dist.get(y) ?? Infinity)) {
                dist.set(y, nd);
                pq.enqueue([
                    nd,
                    y
                ]);
            }
        }
    }
    return -1;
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

> 源码：[4137 Sort Array Using Prefix Reversals II.go](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/

func sortArray(nums []int, pre []int, cost []int) int {
	n := len(nums)
	start, target := make([]byte, n), make([]byte, n)

	for i, x := range nums {
		start[i] = byte(x)
		target[i] = byte(i)
	}

	s, t := string(start), string(target)
	dist := map[string]int{s: 0}
	pq := &PriorityQueue{{0, s}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(Node)
		d, x := cur.d, cur.s

		if d > dist[x] {
			continue
		}
		if x == t {
			return d
		}

		for i, k := range pre {
			y := []byte(x)
			slices.Reverse(y[:k])
			ns := string(y)
			nd := d + cost[i]

			if old, ok := dist[ns]; !ok || nd < old {
				dist[ns] = nd
				heap.Push(pq, Node{nd, ns})
			}
		}
	}

	return -1
}

type Node struct {
	d int
	s string
}

type PriorityQueue []Node

func (h PriorityQueue) Len() int           { return len(h) }
func (h PriorityQueue) Less(i, j int) bool { return h[i].d < h[j].d }
func (h PriorityQueue) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *PriorityQueue) Push(x any)        { *h = append(*h, x.(Node)) }
func (h *PriorityQueue) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}
```

### Rust

> 源码：[4137 Sort Array Using Prefix Reversals II.rs](./4137%20Sort%20Array%20Using%20Prefix%20Reversals%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn sort_array(nums: Vec<i32>, pre: Vec<i32>, cost: Vec<i32>) -> i32 {
        let n = nums.len();
        let start: Vec<u8> = nums.iter().map(|&x| x as u8).collect();
        let target: Vec<u8> = (0..n as u8).collect();

        let mut dist: HashMap<Vec<u8>, i32> = HashMap::new();
        dist.insert(start.clone(), 0);
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, start)));

        while let Some(Reverse((d, x))) = pq.pop() {
            if d > *dist.get(&x).unwrap_or(&i32::MAX) {
                continue;
            }
            if x == target {
                return d;
            }

            for (&k, &c) in pre.iter().zip(cost.iter()) {
                let mut y = x.clone();
                y[..k as usize].reverse();
                let nd = d + c;
                if nd < *dist.get(&y).unwrap_or(&i32::MAX) {
                    dist.insert(y.clone(), nd);
                    pq.push(Reverse((nd, y)));
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4137](https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii/description/) · [LeetCode #4137](https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/)。
