# [743. 网络延迟时间 (Network Delay Time)](https://leetcode.cn/problems/network-delay-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/network-delay-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/network-delay-time/description/) | 源码：[JavaScript](./743%20Network%20Delay%20Time.js) · [Go](./743%20Network%20Delay%20Time.go) · [Rust](./743%20Network%20Delay%20Time.rs)

## 题目描述

<p>有 <code>n</code> 个网络节点，标记为&nbsp;<code>1</code>&nbsp;到 <code>n</code>。</p>

<p>给你一个列表&nbsp;<code>times</code>，表示信号经过 <strong>有向</strong> 边的传递时间。&nbsp;<code>times[i] = (u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>)</code>，其中&nbsp;<code>u<sub>i</sub></code>&nbsp;是源节点，<code>v<sub>i</sub></code>&nbsp;是目标节点， <code>w<sub>i</sub></code>&nbsp;是一个信号从源节点传递到目标节点的时间。</p>

<p>现在，从某个节点&nbsp;<code>K</code>&nbsp;发出一个信号。需要多久才能使所有节点都收到信号？如果不能使所有节点收到信号，返回&nbsp;<code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/931_example_1.png" style="height: 220px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>times = [[1,2,1]], n = 2, k = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>times = [[1,2,1]], n = 2, k = 2
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= times.length &lt;= 6000</code></li>
	<li><code>times[i].length == 3</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>0 &lt;= w<sub>i</sub> &lt;= 100</code></li>
	<li>所有 <code>(u<sub>i</sub>, v<sub>i</sub>)</code> 对都 <strong>互不相同</strong>（即，不含重复边）</li>
</ul>

## 解题思路（中文）

### 方法一：朴素 Dijkstra 算法

> **思考**
>
> 有向带权图上从 $k$ 出发，使所有节点都收到信号的最短时间，即最长那条最短路。 $n\le 100$，朴素 Dijkstra 的 $O(n^2)$ 可以通过。
>
> 每次在未访问点中取当前距离最小者并松弛其出边，与非负边权的最短路标准过程一致。用邻接矩阵存边，无边为 $+\infty$。
>
> 全部松弛后取 $\textit{dist}$ 的最大值；若仍为无穷则有点不可达，返回 $-1$。

我们定义 $g[u][v]$ 表示节点 $u$ 到节点 $v$ 的边权，如果节点 $u$ 到节点 $v$ 之间没有边，则 $g[u][v] = +\infty$。

我们维护一个数组 $\textit{dist}$，其中 $\textit{dist}[i]$ 表示节点 $k$ 到节点 $i$ 的最短路径长度。初始时，我们将 $\textit{dist}[i]$ 全部初始化为 $+\infty$，但 $\textit{dist}[k - 1] = 0$。定义一个数组 $\textit{vis}$，其中 $\textit{vis}[i]$ 表示节点 $i$ 是否被访问过，初始时，我们将 $\textit{vis}[i]$ 全部初始化为 $\textit{false}$。

我们每次找到未被访问的距离最小的节点 $t$，然后以节点 $t$ 为中心进行松弛操作，即对于每个节点 $j$，如果 $\textit{dist}[j] > \textit{dist}[t] + g[t][j]$，则更新 $\textit{dist}[j] = \textit{dist}[t] + g[t][j]$。

最后，我们返回 $\textit{dist}$ 中的最大值，即为答案。如果答案为 $+\infty$，则说明存在无法到达的节点，返回 $-1$。

时间复杂度 $O(n^2 + m)$，空间复杂度 $O(n^2)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: Naive Dijkstra Algorithm

> **Thinking**
>
> The time for every node to hear a signal from $k$ is the longest shortest-path distance. $n\le 100$ admits naive Dijkstra in $O(n^2)$.
>
> Repeatedly pick the unused node with smallest tentative distance and relax its outgoing edges. An adjacency matrix stores weights, missing edges as $+\infty$.
>
> The answer is $\max(\textit{dist})$, or $-1$ if that value is still infinite.

We define $g[u][v]$ to represent the edge weight from node $u$ to node $v$. If there is no edge between node $u$ and node $v$, then $g[u][v] = +\infty$.

We maintain an array $\textit{dist}$, where $\textit{dist}[i]$ represents the shortest path length from node $k$ to node $i$. Initially, we set all $\textit{dist}[i]$ to $+\infty$, except for $\textit{dist}[k - 1] = 0$. We define an array $\textit{vis}$, where $\textit{vis}[i]$ indicates whether node $i$ has been visited. Initially, we set all $\textit{vis}[i]$ to $\textit{false}$.

Each time, we find the unvisited node $t$ with the smallest distance, and then perform relaxation operations centered on node $t$. For each node $j$, if $\textit{dist}[j] > \textit{dist}[t] + g[t][j]$, we update $\textit{dist}[j] = \textit{dist}[t] + g[t][j]$.

Finally, we return the maximum value in $\textit{dist}$ as the answer. If the answer is $+\infty$, it means there are unreachable nodes, and we return $-1$.

The time complexity is $O(n^2 + m)$, and the space complexity is $O(n^2)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向带权边、n 与起点 k"]) --> A["建图并置 dist[k] = 0，其余为无穷"]
    A --> B["循环 n 轮挑选未访问且 dist 最小的点 u"]
    B --> C["标记 u 已访问并松弛其所有出边"]
    C --> D["取 dist 数组最大值 mx"]
    D --> E{"mx 仍为无穷?"}
    E -->|"是"| F(["返回 -1"])
    E -->|"否"| G(["返回最短时间 mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[743 Network Delay Time.js](./743%20Network%20Delay%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/network-delay-time/description/
 */

/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function networkDelayTime(times, n, k) {
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(Infinity));
    for (const [u, v, w] of times){
        g[u - 1][v - 1] = w;
    }
    const dist = Array(n).fill(Infinity);
    dist[k - 1] = 0;
    const vis = Array(n).fill(false);
    for(let i = 0; i < n; ++i){
        let t = -1;
        for(let j = 0; j < n; ++j){
            if (!vis[j] && (t === -1 || dist[j] < dist[t])) {
                t = j;
            }
        }
        vis[t] = true;
        for(let j = 0; j < n; ++j){
            dist[j] = Math.min(dist[j], dist[t] + g[t][j]);
        }
    }
    const ans = Math.max(...dist);
    return ans === Infinity ? -1 : ans;
}
```

### Go

> 源码：[743 Network Delay Time.go](./743%20Network%20Delay%20Time.go)

```go
// @desc see:https://leetcode.com/problems/network-delay-time/description/

func networkDelayTime(times [][]int, n int, k int) int {
	const inf = 1 << 29
	g := make([][]int, n)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = inf
		}
	}
	for _, e := range times {
		g[e[0]-1][e[1]-1] = e[2]
	}

	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[k-1] = 0

	vis := make([]bool, n)
	for i := 0; i < n; i++ {
		t := -1
		for j := 0; j < n; j++ {
			if !vis[j] && (t == -1 || dist[t] > dist[j]) {
				t = j
			}
		}
		vis[t] = true
		for j := 0; j < n; j++ {
			dist[j] = min(dist[j], dist[t]+g[t][j])
		}
	}

	if ans := slices.Max(dist); ans != inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[743 Network Delay Time.rs](./743%20Network%20Delay%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/network-delay-time/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    node: usize,
    distance: u32,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        Ord::cmp(self, other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(Ord::cmp(self, other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        Ord::cmp(&other.distance, &self.distance)
    }
}

impl Solution {
    fn relax(queue: &mut BinaryHeap<Item>, distances: &mut [u32], node: usize, distance: u32) {
        let current_distance = &mut distances[node];

        if distance < *current_distance {
            *current_distance = distance;

            queue.push(Item { node, distance });
        }
    }

    pub fn network_delay_time(times: Vec<Vec<i32>>, n: i32, k: i32) -> i32 {
        let n = n.cast_unsigned() as _;
        let mut graph = vec![Vec::new(); n];

        for edge in times {
            let [from, to, weight] = edge.as_slice().try_into().unwrap();

            graph[(from - 1).cast_unsigned() as usize]
                .push(((to - 1).cast_unsigned() as usize, weight.cast_unsigned()));
        }

        let mut item = Item {
            node: (k - 1).cast_unsigned() as _,
            distance: 0,
        };

        let mut queue = BinaryHeap::new();
        let mut distances = vec![u32::MAX; n];

        distances[item.node] = 0;

        'outer: loop {
            for &(next_node, weight) in &graph[item.node] {
                Self::relax(&mut queue, &mut distances, next_node, item.distance + weight);
            }

            loop {
                if let Some(next_item) = queue.pop() {
                    if next_item.distance == distances[next_item.node] {
                        item = next_item;

                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        distances.iter().copied().max().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #743](https://leetcode.cn/problems/network-delay-time/description/) · [LeetCode #743](https://leetcode.com/problems/network-delay-time/description/)。
