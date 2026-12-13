# [2473. 购买苹果的最低成本 (Minimum Cost to Buy Apples) 🔒](https://leetcode.cn/problems/minimum-cost-to-buy-apples/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-buy-apples/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-buy-apples/description/) | 源码：[JavaScript](./2473%20Minimum%20Cost%20to%20Buy%20Apples.js) · [Go](./2473%20Minimum%20Cost%20to%20Buy%20Apples.go) · [Rust](./2473%20Minimum%20Cost%20to%20Buy%20Apples.rs)

## 题目描述

<p>给你一个正整数&nbsp; <code>n</code>，表示从 <code>1</code> 到 <code>n</code> 的 <code>n</code> 个城市。还给你一个&nbsp;<strong>二维&nbsp;</strong>数组 <code>roads</code>，其中 <code>roads[i] = [a<sub>i</sub>, b<sub>i</sub>, cost<sub>i</sub>]</code> 表示在城市 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间有一条双向道路，其旅行成本等于 <code>cost<sub>i</sub></code>。</p>

<p>你可以在&nbsp;<strong>任何&nbsp;</strong>城市买到苹果，但是有些城市买苹果的费用不同。给定数组 <code>appleCost</code> ，其中 <code>appleCost[i]</code>&nbsp;是从城市 <code>i</code> 购买一个苹果的成本。</p>

<p>你从某个城市开始，穿越各种道路，最终从&nbsp;<strong>任何一个&nbsp;</strong>城市买&nbsp;<strong>一个&nbsp;</strong>苹果。在你买了那个苹果之后，你必须回到你&nbsp;<strong>开始的&nbsp;</strong>城市，但现在所有道路的成本将&nbsp;<strong>乘以&nbsp;</strong>一个给定的因子 <code>k</code>。</p>

<p>给定整数 <code>k</code>，返回一个大小为 <code>n</code> 的从 1 开始的数组 <code>answer</code>，其中 <code>answer[i]</code>&nbsp;是从城市 <code>i</code> 开始购买一个苹果的&nbsp;<strong>最小&nbsp;</strong>总成本。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/graph55.png" style="width: 241px; height: 309px;" />
<pre>
<strong>输入:</strong> n = 4, roads = [[1,2,4],[2,3,2],[2,4,5],[3,4,1],[1,3,4]], appleCost = [56,42,102,301], k = 2
<strong>输出:</strong> [54,42,48,51]
<strong>解释:</strong> 每个起始城市的最低费用如下:
- 从城市 1 开始:你走路径 1 -&gt; 2，在城市 2 买一个苹果，最后走路径 2 -&gt; 1。总成本是 4 + 42 + 4 * 2 = 54。
- 从城市 2 开始:你直接在城市 2 买一个苹果。总费用是 42。
- 从城市 3 开始:你走路径 3 -&gt; 2，在城市 2 买一个苹果，最后走路径 2 -&gt; 3。总成本是 2 + 42 + 2 * 2 = 48。
- 从城市 4 开始:你走路径 4 -&gt; 3 -&gt; 2，然后你在城市 2 购买，最后走路径 2 -&gt; 3 -&gt; 4。总成本是 1 + 2 + 42 + 1 * 2 + 2 * 2 = 51。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/graph4.png" style="width: 167px; height: 309px;" />
<pre>
<strong>输入:</strong> n = 3, roads = [[1,2,5],[2,3,1],[3,1,2]], appleCost = [2,3,1], k = 3
<strong>输出:</strong> [2,3,1]
<strong>解释:</strong> 在起始城市买苹果总是最优的。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= roads.length &lt;= 1000</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>1 &lt;= cost<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>appleCost.length == n</code></li>
	<li><code>1 &lt;= appleCost[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li>
	<p data-group="1-1">没有重复的边。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：堆优化版 Dijkstra 算法

> **思考**
>
> 可在任一城市买苹果，回家路费按 $(k+1)$ 倍计（去程每条边还要付 $k$ 的返程加成）。对每个起点做一次最短路，途中用 $\textit{appleCost}[u]+\textit{dist}[u]\cdot(k+1)$ 更新该起点的最优买法。
>
> 堆优化 Dijkstra 在稀疏图上为 $O(m \log n)$，对每个起点各跑一次。

我们枚举起点，对于每个起点，使用 Dijkstra 算法求出到其他所有点的最短距离，更新最小值即可。

时间复杂度 $O(nm \log m)$。其中 $n$ 和 $m$ 分别是城市数量和道路数量。

## Solution Explanation (English)

### Solution 1: Heap-optimized Dijkstra's Algorithm

> **Thinking**
>
> Apples may be bought in any city; travel is charged $(k+1)$ times the distance (the extra $k$ is the return). From each start, Dijkstra updates $\textit{appleCost}[u]+\textit{dist}[u]\cdot(k+1)$ along the way.
>
> Heap Dijkstra is $O(m \log n)$ per source on a sparse graph.

We enumerate the starting point, and for each starting point, we use Dijkstra's algorithm to find the shortest distance to all other points, and update the minimum value accordingly.

The time complexity is $O(nm \log m)$, where $n$ and $m$ are the number of cities and roads, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、roads、appleCost、k"]) --> A["构建无向带权邻接表 graph"]
    A --> B["枚举每个城市 start 作为起点"]
    B --> C["运行堆优化 Dijkstra 求到各城市最短路 dist"]
    C --> D["计算各城购果往返总价 appleCost[u] + dist[u] × (k + 1)"]
    D --> E["取所有城市中最小值作为 ans[start]"]
    E -->|"继续下一起点"| B
    B -->|"全部完成"| Z(["返回各城市最低成本数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2473 Minimum Cost to Buy Apples.js](./2473%20Minimum%20Cost%20to%20Buy%20Apples.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @param {number[]} appleCost
 * @param {number} k
 * @return {number[]}
 */
var minCost = function(n, roads, appleCost, k) {
  const graph = new Array(n).fill().map(() => []);
  for (const [cityA, cityB, cost] of roads) {
    graph[cityA - 1].push([cityB - 1, cost]);
    graph[cityB - 1].push([cityA - 1, cost]);
  }

  const result = new Array(n);
  for (let startCity = 0; startCity < n; startCity++) {
    result[startCity] = appleCost[startCity];
  }

  const heap = [];
  for (let startCity = 0; startCity < n; startCity++) {
    heap.push([appleCost[startCity], startCity]);
  }
  heap.sort((a, b) => a[0] - b[0]);

  while (heap.length > 0) {
    const [totalCost, currCity] = heap.shift();

    if (result[currCity] < totalCost) continue;

    for (const [neighbor, cost] of graph[currCity]) {
      const newCost = result[currCity] + (k + 1) * cost;
      if (result[neighbor] > newCost) {
        result[neighbor] = newCost;

        let insertIndex = 0;
        while (insertIndex < heap.length && heap[insertIndex][0] <= newCost) {
          insertIndex++;
        }
        heap.splice(insertIndex, 0, [newCost, neighbor]);
      }
    }
  }

  return result;
};
```

### Go

> 源码：[2473 Minimum Cost to Buy Apples.go](./2473%20Minimum%20Cost%20to%20Buy%20Apples.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples/description/

func minCost(n int, roads [][]int, appleCost []int, k int) []int64 {
	g := make([]pairs, n)
	for _, e := range roads {
		a, b, c := e[0]-1, e[1]-1, e[2]
		g[a] = append(g[a], pair{b, c})
		g[b] = append(g[b], pair{a, c})
	}
	const inf int = 0x3f3f3f3f
	dist := make([]int, n)
	dijkstra := func(u int) int64 {
		var ans int64 = math.MaxInt64
		for i := range dist {
			dist[i] = inf
		}
		dist[u] = 0
		q := make(pairs, 0)
		heap.Push(&q, pair{0, u})
		for len(q) > 0 {
			p := heap.Pop(&q).(pair)
			d := p.first
			u = p.second
			ans = min(ans, int64(appleCost[u]+d*(k+1)))
			for _, ne := range g[u] {
				v, w := ne.first, ne.second
				if dist[v] > dist[u]+w {
					dist[v] = dist[u] + w
					heap.Push(&q, pair{dist[v], v})
				}
			}
		}
		return ans
	}
	ans := make([]int64, n)
	for i := range ans {
		ans[i] = dijkstra(i)
	}
	return ans
}

type pair struct{ first, second int }

var _ heap.Interface = (*pairs)(nil)

type pairs []pair

func (a pairs) Len() int { return len(a) }
func (a pairs) Less(i int, j int) bool {
	return a[i].first < a[j].first || a[i].first == a[j].first && a[i].second < a[j].second
}
func (a pairs) Swap(i int, j int) { a[i], a[j] = a[j], a[i] }
func (a *pairs) Push(x any)       { *a = append(*a, x.(pair)) }
func (a *pairs) Pop() any         { l := len(*a); t := (*a)[l-1]; *a = (*a)[:l-1]; return t }
```

### Rust

> 源码：[2473 Minimum Cost to Buy Apples.rs](./2473%20Minimum%20Cost%20to%20Buy%20Apples.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(n: i32, roads: Vec<Vec<i32>>, apple_cost: Vec<i32>, k: i32) -> Vec<i64> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &roads {
            let a = e[0] as usize - 1;
            let b = e[1] as usize - 1;
            let c = e[2] as i64;
            g[a].push((b, c));
            g[b].push((a, c));
        }

        let factor = k as i64 + 1;
        let mut dist = vec![i64::MAX; n];
        let mut ans = vec![0i64; n];

        for start in 0..n {
            dist.fill(i64::MAX);
            dist[start] = 0;
            let mut pq = BinaryHeap::new();
            pq.push(Reverse((0i64, start)));
            let mut best = i64::MAX;
            while let Some(Reverse((d, u))) = pq.pop() {
                if d > dist[u] {
                    continue;
                }
                best = best.min(apple_cost[u] as i64 + d * factor);
                for &(v, w) in &g[u] {
                    if dist[v] > d + w {
                        dist[v] = d + w;
                        pq.push(Reverse((dist[v], v)));
                    }
                }
            }
            ans[start] = best;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2473](https://leetcode.cn/problems/minimum-cost-to-buy-apples/description/) · [LeetCode #2473](https://leetcode.com/problems/minimum-cost-to-buy-apples/description/)。
