# [3928. 购买苹果的最低成本 II (Minimum Cost to Buy Apples II)](https://leetcode.cn/problems/minimum-cost-to-buy-apples-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-buy-apples-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/) | 源码：[JavaScript](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.js) · [Go](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.go) · [Rust](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个长度为 <code>n</code> 的整数数组 <code>prices</code>，其中 <code>prices[i]</code> 表示商店 <code>i</code> 中苹果的价格。</p>

<p>另给定一个二维整数数组 <code>roads</code>，其中 <code>roads[i] = [u<sub>i</sub>, v<sub>i</sub>, cost<sub>i</sub>, tax<sub>i</sub>]</code> 表示一条<strong>&nbsp;双向&nbsp;</strong>道路：</p>

<ul>
	<li><code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 是该道路连接的两个商店。</li>
	<li><code>cost<sub>i</sub></code> 表示在&nbsp;<strong>不携带苹果&nbsp;</strong>时通过该道路的花费。</li>
	<li><code>tax<sub>i</sub></code> 表示在&nbsp;<strong>携带苹果</strong>&nbsp;时，该道路费用相对于 <code>cost<sub>i</sub></code> 的乘数。</li>
</ul>

<p>对于每个商店 <code>i</code>，你可以选择其中之一：</p>

<ul>
	<li>直接在商店 <code>i</code> 购买苹果，花费为 <code>prices[i]</code>。</li>
	<li>以<strong>&nbsp;空手&nbsp;</strong>状态，通过&nbsp;<strong>任意数量&nbsp;</strong>的道路前往任意一家商店 <code>j</code>，以 <code>prices[j]</code> 的价格购买苹果，然后携带苹果返回商店 <code>i</code>。返回途中，每条道路的费用为 <code>cost * tax</code>。</li>
</ul>

<p>前往商店时（空手）和返回时（携带苹果）所经过的路径可以<strong>&nbsp;不同</strong>。</p>

<p>返回一个长度为 <code>n</code> 的整数数组 <code>ans</code>，其中 <code>ans[i]</code> 表示从商店 <code>i</code> 出发购买到苹果所需的&nbsp;<strong>最小&nbsp;</strong>总花费。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, prices = [8,3], roads = [[0,1,1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,3]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-08-23-at-23341-am.png" style="width: 230px; height: 85px;" /></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th>商店 <code>i</code></th>
			<th><code>prices[i]</code></th>
			<th>商店 <code>j</code></th>
			<th><code>prices[j]</code></th>
			<th><code>cost<sub>i</sub></code></th>
			<th><code>tax<sub>i</sub></code></th>
			<th>去程花费</th>
			<th>返程花费</th>
			<th>总花费</th>
			<th>最小值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>8</td>
			<td>1</td>
			<td>3</td>
			<td>1</td>
			<td>2</td>
			<td>1</td>
			<td><code>1 * 2 = 2</code></td>
			<td><code>1 + 2 + 3 = 6</code></td>
			<td><code>min(8, 6) = 6</code></td>
		</tr>
		<tr>
			<td>1</td>
			<td>3</td>
			<td>0</td>
			<td>8</td>
			<td>1</td>
			<td>2</td>
			<td>1</td>
			<td><code>1 * 2 = 2</code></td>
			<td><code>1 + 2 + 8 = 11</code></td>
			<td><code>min(3, 11) = 3</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>[6, 3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, prices = [9,4,6], roads = [[0,1,1,3],[1,2,4,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[8,4,6]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-08-23-at-23736-am.png" style="width: 346px; height: 80px;" /></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th>商店 <code>i</code></th>
			<th><code>prices[i]</code></th>
			<th>商店 <code>j</code></th>
			<th><code>prices[j]</code></th>
			<th><code>cost<sub>i</sub></code></th>
			<th><code>tax<sub>i</sub></code></th>
			<th>去程花费</th>
			<th>返程花费</th>
			<th>总花费</th>
			<th>最小值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>9</td>
			<td>1</td>
			<td>4</td>
			<td>1</td>
			<td>3</td>
			<td>1</td>
			<td><code>1 * 3 = 3</code></td>
			<td><code>1 + 3 + 4 = 8</code></td>
			<td><code>min(9, 8) = 8</code></td>
		</tr>
		<tr>
			<td>1</td>
			<td>4</td>
			<td>2</td>
			<td>6</td>
			<td>4</td>
			<td>2</td>
			<td>4</td>
			<td><code>4 * 2 = 8</code></td>
			<td><code>4 + 8 + 6 = 18</code></td>
			<td><code>min(4, 18) = 4</code></td>
		</tr>
		<tr>
			<td>2</td>
			<td>6</td>
			<td>1</td>
			<td>4</td>
			<td>4</td>
			<td>2</td>
			<td>4</td>
			<td><code>4 * 2 = 8</code></td>
			<td><code>4 + 8 + 4 = 16</code></td>
			<td><code>min(6, 16) = 6</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>[8, 4, 6]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, prices = [10,11,1], roads = [[0,2,1,3],[1,2,3,4],[0,1,5,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[5,11,1]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-08-23-at-24644-am.png" style="width: 250px; height: 181px;" /></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th>商店 <code>i</code></th>
			<th><code>prices[i]</code></th>
			<th>商店 <code>j</code></th>
			<th><code>prices[j]</code></th>
			<th><code>cost<sub>i</sub></code></th>
			<th><code>tax<sub>i</sub></code></th>
			<th>去程花费</th>
			<th>返程花费</th>
			<th>总花费</th>
			<th>最小值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>10</td>
			<td>2</td>
			<td>1</td>
			<td>1</td>
			<td>3</td>
			<td>1</td>
			<td><code>1 * 3 = 3</code></td>
			<td><code>1 + 3 + 1 = 5</code></td>
			<td><code>min(10, 5) = 5</code></td>
		</tr>
		<tr>
			<td>1</td>
			<td>11</td>
			<td>2</td>
			<td>1</td>
			<td>3</td>
			<td>4</td>
			<td>3</td>
			<td><code>3 * 4 = 12</code></td>
			<td><code>3 + 12 + 1 = 16</code></td>
			<td><code>min(11, 16) = 11</code></td>
		</tr>
		<tr>
			<td>2</td>
			<td>1</td>
			<td>0</td>
			<td>10</td>
			<td>1</td>
			<td>3</td>
			<td>1</td>
			<td><code>1 * 3 = 3</code></td>
			<td><code>1 + 3 + 10 = 14</code></td>
			<td><code>min(1, 14) = 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>[5, 11, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>prices.length == n</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= roads.length &lt;= min(n × (n - 1) / 2, 2000)</code></li>
	<li><code>roads[i] = [u<sub>i</sub>, v<sub>i</sub>, cost<sub>i</sub>, tax<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= cost<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= tax<sub>i</sub> &lt;= 100</code></li>
	<li>不存在重复边。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个起点分别枚举买果商店，朴素最短路达 $O(n^2 \log n)$ 量级， $n\le 1000$ 偏紧。去程空手、返程乘 $\textit{tax}$，两条方向的边权不同，不能共用同一张距离表。
>
> 应分别计算「从各点空手出发」与「从各点负果返回」的最短路：后者等价于在边权改为 $\textit{cost}\cdot\textit{tax}$ 的图上求距离。对商店 $i$，答案为 $\min_j(\textit{dist}_{\textit{empty}}(i,j)+\textit{prices}[j]+\textit{dist}_{\textit{load}}(j,i))$。
>
> 仓库中该题尚无实现代码，思考止于「去程与返程两套边权、对买果点取最小」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A separate shortest-path search from every shop toward every other shop is about $O(n^2 \log n)$, which is tight for $n\le 1000$. Outbound travel is empty-handed while the return multiplies by $\textit{tax}$, so the two directions do not share one distance table.
>
> Compute empty-handed distances and loaded distances separately — the latter is shortest paths on edges $\textit{cost}\cdot \textit{tax}$. For shop $i$ the answer is $\min_j(\textit{dist}_{\textit{empty}}(i,j)+\textit{prices}[j]+\textit{dist}_{\textit{load}}(j,i))$.
>
> This directory has no implemented solution yet; the walkthrough stops at that two-weight reduction.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入道路图、苹果价 prices 与 tax"]) --> A["对每个起点建图并计算往返等价边权"]
    A --> B["使用最小堆 Dijkstra 求到各点最短路 dist"]
    B --> C["枚举买苹果商店 j 计算路费加 prices[j]"]
    C --> D["取所有商店 j 的最小总成本"]
    D --> Z(["汇总各起点最低成本返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3928 Minimum Cost to Buy Apples II.js](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/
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
 * @param {number} n
 * @param {number[]} prices
 * @param {number[][]} roads
 * @return {number[]}
 */
var minCost = function(n, prices, roads) {
  const adj = Array.from({ length: 2 * n }, () => []);
  for (let i = 0; i < roads.length; i++) {
    const u = roads[i][0], v = roads[i][1], c = roads[i][2], t = roads[i][3];
    const ret = c * t;
    adj[u].push([v, c]);
    adj[v].push([u, c]);
    adj[u + n].push([v + n, ret]);
    adj[v + n].push([u + n, ret]);
  }
  for (let i = 0; i < n; i++) {
    adj[i].push([i + n, prices[i]]);
  }

  const best = new Float64Array(2 * n);
  const result = new Array(n);

  for (let start = 0; start < n; start++) {
    const target = start + n;
    best.fill(Infinity);
    best[start] = 0;
    best[target] = prices[start];
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, start]);
    while (heap.size) {
      const [curr, u] = heap.pop();
      if (curr >= best[target]) break;
      if (curr !== best[u]) continue;
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i][0], w = neighbors[i][1];
        const nd = curr + w;
        if (nd < best[v] && nd < best[target]) {
          best[v] = nd;
          if (v !== target) heap.push([nd, v]);
        }
      }
    }
    result[start] = best[target];
  }
  return result;
};
```

### Go

> 源码：[3928 Minimum Cost to Buy Apples II.go](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/

import (
	"container/heap"
	"math"
)

type appleEdge struct {
	to int
	w  int64
}

type appleState struct {
	dist int64
	node int
}

type appleHeap []appleState

func (h appleHeap) Len() int           { return len(h) }
func (h appleHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h appleHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *appleHeap) Push(x any)        { *h = append(*h, x.(appleState)) }
func (h *appleHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minCost(n int, prices []int, roads [][]int) []int {
	adj := make([][]appleEdge, 2*n)
	for _, r := range roads {
		u, v, c, t := r[0], r[1], int64(r[2]), int64(r[3])
		ret := c * t
		adj[u] = append(adj[u], appleEdge{to: v, w: c})
		adj[v] = append(adj[v], appleEdge{to: u, w: c})
		adj[u+n] = append(adj[u+n], appleEdge{to: v + n, w: ret})
		adj[v+n] = append(adj[v+n], appleEdge{to: u + n, w: ret})
	}
	for i := 0; i < n; i++ {
		adj[i] = append(adj[i], appleEdge{to: i + n, w: int64(prices[i])})
	}

	best := make([]int64, 2*n)
	result := make([]int, n)
	var h appleHeap

	for start := 0; start < n; start++ {
		target := start + n
		for i := range best {
			best[i] = math.MaxInt64
		}
		best[start] = 0
		best[target] = int64(prices[start])
		h = h[:0]
		heap.Push(&h, appleState{dist: 0, node: start})
		for h.Len() > 0 {
			top := heap.Pop(&h).(appleState)
			curr, u := top.dist, top.node
			if curr >= best[target] {
				break
			}
			if curr != best[u] {
				continue
			}
			for _, e := range adj[u] {
				nd := curr + e.w
				if nd < best[e.to] && nd < best[target] {
					best[e.to] = nd
					if e.to != target {
						heap.Push(&h, appleState{dist: nd, node: e.to})
					}
				}
			}
		}
		result[start] = int(best[target])
	}
	return result
}
```

### Rust

> 源码：[3928 Minimum Cost to Buy Apples II.rs](./3928%20Minimum%20Cost%20to%20Buy%20Apples%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(n: i32, prices: Vec<i32>, roads: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut adj = vec![Vec::new(); 2 * n];
        for r in roads {
            let (u, v, c, t) = (r[0] as usize, r[1] as usize, r[2] as i64, r[3] as i64);
            let ret = c * t;
            adj[u].push((v, c));
            adj[v].push((u, c));
            adj[u + n].push((v + n, ret));
            adj[v + n].push((u + n, ret));
        }
        for i in 0..n {
            adj[i].push((i + n, prices[i] as i64));
        }

        let mut best = vec![i64::MAX; 2 * n];
        let mut result = vec![0i32; n];
        let mut heap = BinaryHeap::new();

        for start in 0..n {
            let target = start + n;
            best.fill(i64::MAX);
            best[start] = 0;
            best[target] = prices[start] as i64;
            heap.clear();
            heap.push(Reverse((0_i64, start)));

            while let Some(Reverse((curr, u))) = heap.pop() {
                if curr >= best[target] {
                    break;
                }
                if curr != best[u] {
                    continue;
                }
                for &(v, w) in &adj[u] {
                    let nd = curr + w;
                    if nd < best[v] && nd < best[target] {
                        best[v] = nd;
                        if v != target {
                            heap.push(Reverse((nd, v)));
                        }
                    }
                }
            }
            result[start] = best[target] as i32;
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3928](https://leetcode.cn/problems/minimum-cost-to-buy-apples-ii/description/) · [LeetCode #3928](https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/)。
