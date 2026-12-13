# [787. K 站中转内最便宜的航班 (Cheapest Flights Within K Stops)](https://leetcode.cn/problems/cheapest-flights-within-k-stops/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`动态规划`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/cheapest-flights-within-k-stops/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cheapest-flights-within-k-stops/description/) | 源码：[JavaScript](./787%20Cheapest%20Flights%20Within%20K%20Stops.js) · [Go](./787%20Cheapest%20Flights%20Within%20K%20Stops.go) · [Rust](./787%20Cheapest%20Flights%20Within%20K%20Stops.rs)

## 题目描述

<p>有 <code>n</code> 个城市通过一些航班连接。给你一个数组&nbsp;<code>flights</code> ，其中&nbsp;<code>flights[i] = [from<sub>i</sub>, to<sub>i</sub>, price<sub>i</sub>]</code> ，表示该航班都从城市 <code>from<sub>i</sub></code> 开始，以价格 <code>price<sub>i</sub></code> 抵达 <code>to<sub>i</sub></code>。</p>

<p>现在给定所有的城市和航班，以及出发城市 <code>src</code> 和目的地 <code>dst</code>，你的任务是找到出一条最多经过 <code>k</code>&nbsp;站中转的路线，使得从 <code>src</code> 到 <code>dst</code> 的 <strong>价格最便宜</strong> ，并返回该价格。 如果不存在这样的路线，则输出 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/cheapest-flights-within-k-stops-3drawio.png" style="width: 332px; height: 392px;" />
<pre>
<strong>输入:</strong> 
n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1
<strong>输出:</strong> 700 
<strong>解释:</strong> 城市航班图如上
从城市 0 到城市 3 经过最多 1 站的最佳路径用红色标记，费用为 100 + 600 = 700。
请注意，通过城市 [0, 1, 2, 3] 的路径更便宜，但无效，因为它经过了 2 站。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/cheapest-flights-within-k-stops-1drawio.png" style="width: 332px; height: 242px;" />
<pre>
<strong>输入:</strong> 
n = 3, edges = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1
<strong>输出:</strong> 200
<strong>解释:</strong> 
城市航班图如上
从城市 0 到城市 2 经过最多 1 站的最佳路径标记为红色，费用为 100 + 100 = 200。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/cheapest-flights-within-k-stops-2drawio.png" style="width: 332px; height: 242px;" />
<pre>
<b>输入：</b>n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 0
<b>输出：</b>500
<strong>解释：</strong>
城市航班图如上
从城市 0 到城市 2 不经过站点的最佳路径标记为红色，费用为 500。
</pre>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= flights.length &lt;= (n * (n - 1) / 2)</code></li>
	<li><code>flights[i].length == 3</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub> &lt; n</code></li>
	<li><code>from<sub>i</sub> != to<sub>i</sub></code></li>
	<li><code>1 &lt;= price<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>航班没有重复，且不存在自环</li>
	<li><code>0 &lt;= src, dst, k &lt; n</code></li>
	<li><code>src != dst</code></li>
</ul>

## 解题思路（中文）

### 方法一：Bellman Ford 算法

> **思考**
>
> 最多 $k$ 次中转的最便宜机票，边权非负但中转限制使普通 Dijkstra 要带上剩余步数。 $n\le 100$，限制松弛轮次的 Bellman-Ford 更直接。
>
> 最多 $k$ 次中转即最多 $k+1$ 条边。每轮用上一轮的距离备份松弛，避免同一轮内走多条边。
>
> $k+1$ 轮后 $\textit{dist}[\textit{dst}]$ 若仍为无穷则无解。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cheapest path with at most $k$ stops. Dijkstra needs an extra “stops” dimension; Bellman-Ford with $k+1$ rounds is enough for $n\le 100$.
>
> At most $k$ stops means $k+1$ edges. Each round relaxes from a copy of the previous distances so one round is one edge.
>
> After $k+1$ rounds, infinite $\textit{dist}[\textit{dst}]$ means unreachable.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, flights, src, dst, k"]) --> A["设 dist 数组为 +∞，dist[src] = 0"]
    A --> B["进行共 k + 1 轮 Bellman-Ford 松弛"]
    B --> C["备份上一轮距离数组 prev = dist.slice()"]
    C --> D["遍历每条航线 (u, v, w) 用 prev[u] + w 更新 dist[v]"]
    D --> E{"k + 1 轮全部完成?"}
    E -->|"否"| B
    E -->|"是"| Z(["若 dist[dst] 仍为 +∞ 返回 -1，否则返回 dist[dst]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[787 Cheapest Flights Within K Stops.js](./787%20Cheapest%20Flights%20Within%20K%20Stops.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cheapest-flights-within-k-stops/description/
 */

/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function(n, flights, src, dst, k) {
  const MAX_INT = Number.MAX_SAFE_INTEGER;
  let prices = new Array(n).fill(MAX_INT);
  prices[src] = 0;

  for (let i = 0; i <= k; i++) {
    const tempPrices = [...prices];

    for (const [from, to, price] of flights) {
      if (prices[from] === MAX_INT) continue;

      const newPrice = prices[from] + price;
      if (newPrice < tempPrices[to]) {
        tempPrices[to] = newPrice;
      }
    }

    prices = tempPrices;
  }

  return prices[dst] === MAX_INT ? -1 : prices[dst];
};
```

### Go

> 源码：[787 Cheapest Flights Within K Stops.go](./787%20Cheapest%20Flights%20Within%20K%20Stops.go)

```go
// @desc see:https://leetcode.com/problems/cheapest-flights-within-k-stops/description/

func findCheapestPrice(n int, flights [][]int, src int, dst int, k int) int {
	const inf = 0x3f3f3f3f
	dist := make([]int, n)
	backup := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0
	for i := 0; i < k+1; i++ {
		copy(backup, dist)
		for _, e := range flights {
			f, t, p := e[0], e[1], e[2]
			dist[t] = min(dist[t], backup[f]+p)
		}
	}
	if dist[dst] == inf {
		return -1
	}
	return dist[dst]
}
```

### Rust

> 源码：[787 Cheapest Flights Within K Stops.rs](./787%20Cheapest%20Flights%20Within%20K%20Stops.rs)

```rust
// @desc see:https://leetcode.com/problems/cheapest-flights-within-k-stops/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn find_cheapest_price(n: i32, flights: Vec<Vec<i32>>, src: i32, dst: i32, k: i32) -> i32 {
        let (n, src, dst, k) = (
            n.cast_unsigned() as usize,
            src.cast_unsigned(),
            dst.cast_unsigned(),
            k.cast_unsigned(),
        );

        let mut graph = vec![Vec::new(); n];

        for flight in &flights {
            let [from, to, price] = flight.as_slice().try_into().unwrap();

            graph[from.cast_unsigned() as usize].push((to.cast_unsigned(), price.cast_unsigned()));
        }

        let mut queue = VecDeque::from([src]);
        let mut prices = vec![(u32::MAX, u32::MAX); n];
        let mut visited = HashSet::new();

        prices[src as usize] = (0, 0);

        for _ in 0..=k {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();
                let current_price = prices[node as usize].0;

                for &(next_node, price) in &graph[node as usize] {
                    let next_price = &mut prices[next_node as usize].1;
                    let new_price = current_price + price;

                    if new_price < *next_price {
                        *next_price = new_price;

                        if visited.insert(next_node) {
                            queue.push_back(next_node);
                        }
                    }
                }
            }

            visited.clear();

            for &node in &queue {
                let (current_price, next_price) = &mut prices[node as usize];

                *current_price = *next_price;
            }
        }

        prices[dst as usize].0 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #787](https://leetcode.cn/problems/cheapest-flights-within-k-stops/description/) · [LeetCode #787](https://leetcode.com/problems/cheapest-flights-within-k-stops/description/)。
