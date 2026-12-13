# [1786. 从第一个节点出发到最后一个节点的受限路径数 (Number of Restricted Paths From First to Last Node)](https://leetcode.cn/problems/number-of-restricted-paths-from-first-to-last-node/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`动态规划`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-restricted-paths-from-first-to-last-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/description/) | 源码：[JavaScript](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.js) · [Go](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.go) · [Rust](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.rs)

## 题目描述

<p>现有一个加权无向连通图。给你一个正整数 <code>n</code> ，表示图中有 <code>n</code> 个节点，并按从 <code>1</code> 到 <code>n</code> 给节点编号；另给你一个数组 <code>edges</code> ，其中每个 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, weight<sub>i</sub>]</code> 表示存在一条位于节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间的边，这条边的权重为 <code>weight<sub>i</sub></code> 。</p>

<p>从节点 <code>start</code> 出发到节点 <code>end</code> 的路径是一个形如 <code>[z<sub>0</sub>, z<sub>1</sub>,<sub> </sub>z<sub>2</sub>, ..., z<sub>k</sub>]</code> 的节点序列，满足 <code>z<sub>0 </sub>= start</code> 、<code>z<sub>k</sub> = end</code> 且在所有符合 <code>0 <= i <= k-1</code> 的节点 <code>z<sub>i</sub></code> 和 <code>z<sub>i+1</sub></code> 之间存在一条边。</p>

<p>路径的距离定义为这条路径上所有边的权重总和。用 <code>distanceToLastNode(x)</code> 表示节点 <code>n</code> 和 <code>x</code> 之间路径的最短距离。<strong>受限路径</strong> 为满足 <code>distanceToLastNode(z<sub>i</sub>) > distanceToLastNode(z<sub>i+1</sub>)</code> 的一条路径，其中 <code>0 <= i <= k-1</code> 。</p>

<p>返回从节点 <code>1</code> 出发到节点 <code>n</code> 的 <strong>受限路径数</strong> 。由于数字可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/restricted_paths_ex1.png" style="width: 351px; height: 341px;" />
<pre>
<strong>输入：</strong>n = 5, edges = [[1,2,3],[1,3,3],[2,3,1],[1,4,2],[5,2,2],[3,5,1],[5,4,10]]
<strong>输出：</strong>3
<strong>解释：</strong>每个圆包含黑色的节点编号和蓝色的 distanceToLastNode 值。三条受限路径分别是：
1) 1 --> 2 --> 5
2) 1 --> 2 --> 3 --> 5
3) 1 --> 3 --> 5
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/restricted_paths_ex22.png" style="width: 356px; height: 401px;" />
<pre>
<strong>输入：</strong>n = 7, edges = [[1,3,1],[4,1,2],[7,3,4],[2,5,3],[5,6,1],[6,7,2],[7,5,3],[2,6,4]]
<strong>输出：</strong>1
<strong>解释：</strong>每个圆包含黑色的节点编号和蓝色的 distanceToLastNode 值。唯一一条受限路径是：1 --> 3 --> 7 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 2 * 10<sup>4</sup></code></li>
	<li><code>n - 1 <= edges.length <= 4 * 10<sup>4</sup></code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>1 <= u<sub>i</sub>, v<sub>i</sub> <= n</code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li><code>1 <= weight<sub>i</sub> <= 10<sup>5</sup></code></li>
	<li>任意两个节点之间至多存在一条边</li>
	<li>任意两个节点之间至少存在一条路径</li>
</ul>

## 解题思路（中文）

### 方法一：堆优化 Dijkstra + 记忆化搜索

> **思考**
>
> 限制路径要求沿途到 $n$ 的最短路严格下降。先要求出每个点到 $n$ 的距离，再在这张「距离递减」的 DAG 上计数。
>
> 从 $n$ 做堆优化 Dijkstra 得到 $\textit{dist}$。记忆化 $\textit{dfs}(i)$：走向 $\textit{dist}$ 更小的邻居，到达 $n$ 计 $1$，对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1: Dijkstra + Memoization

> **Thinking**
>
> A restricted path must strictly decrease the distance to $n$. Compute those distances, then count paths on the DAG of decreasing distance.
>
> Dijkstra from $n$ fills $\textit{dist}$. Memoized $\textit{dfs}(i)$ walks neighbours with smaller $\textit{dist}$, returns $1$ at $n$, and reduces modulo $10^9+7$.

Compute distances to node $n$, then memoize the number of restricted paths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与带权无向图 edges"]) --> A["以终点 n 为源点跑堆优化 Dijkstra 求 dist 数组"]
    A --> B["按 dist 严格递减隐式构成有向无环图"]
    B --> C["记忆化搜索 dfs(u): 边界 u == n 返回 1"]
    C --> D["枚举邻居 v，若 dist[u] 大于 dist[v] 则累加 dfs(v)"]
    D --> E["对 10^9 + 7 取模并缓存记忆化结果"]
    E --> Z(["返回 dfs(1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1786 Number of Restricted Paths From First to Last Node.js](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countRestrictedPaths = function(n, edges) {
  const MODULO = 1e9 + 7;
  const graph = {};
  for (const [u, v, weight] of edges) {
    (graph[u] ??= []).push({ edge: v, weight });
    (graph[v] ??= []).push({ edge: u, weight });
  }

  const distances = new Array(n + 1).fill(Number.MAX_SAFE_INTEGER);
  distances[n] = 0;

  const NOT_VISITED = 0;
  const VISITED = 1;
  const IN_QUEUE = 2;
  const states = new Array(n + 1).fill(NOT_VISITED);
  const queue = [n];

  while (queue.length) {
    const node = queue.shift();
    states[node] = IN_QUEUE;

    for (const { edge, weight } of graph[node]) {
      if (distances[node] + weight >= distances[edge]) continue;

      distances[edge] = distances[node] + weight;

      if (states[edge] === NOT_VISITED) {
        queue.push(edge);
        states[edge] = VISITED;
      } else if (states[edge] === IN_QUEUE) {
        queue.unshift(edge);
      }
    }
  }

  const memo = new Map([[n, 1]]);

  return countPaths(1);

  function countPaths(node) {
    if (memo.has(node)) return memo.get(node);

    let count = 0;
    for (const { edge } of graph[node]) {
      if (distances[edge] < distances[node]) {
        count = (count + countPaths(edge)) % MODULO;
      }
    }

    memo.set(node, count);
    return count;
  }
};
```

### Go

> 源码：[1786 Number of Restricted Paths From First to Last Node.go](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.go)

```go
// @desc see:https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/description/

const inf = math.MaxInt32
const mod = 1e9 + 7

type pair struct {
	first  int
	second int
}

var _ heap.Interface = (*pairs)(nil)

type pairs []pair

func (a pairs) Len() int { return len(a) }
func (a pairs) Less(i int, j int) bool {
	return a[i].first < a[j].first || a[i].first == a[j].first && a[i].second < a[j].second
}
func (a pairs) Swap(i int, j int) { a[i], a[j] = a[j], a[i] }
func (a *pairs) Push(x any)       { *a = append(*a, x.(pair)) }
func (a *pairs) Pop() any         { l := len(*a); t := (*a)[l-1]; *a = (*a)[:l-1]; return t }

func countRestrictedPaths(n int, edges [][]int) int {
	g := make([]pairs, n+1)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], pair{v, w})
		g[v] = append(g[v], pair{u, w})
	}
	dist := make([]int, n+1)
	f := make([]int, n+1)
	for i := range dist {
		dist[i] = inf
		f[i] = -1
	}
	dist[n] = 0
	h := make(pairs, 0)
	heap.Push(&h, pair{0, n})
	for len(h) > 0 {
		u := heap.Pop(&h).(pair).second
		for _, ne := range g[u] {
			v, w := ne.first, ne.second
			if dist[v] > dist[u]+w {
				dist[v] = dist[u] + w
				heap.Push(&h, pair{dist[v], v})
			}
		}
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if f[i] != -1 {
			return f[i]
		}
		if i == n {
			return 1
		}
		ans := 0
		for _, ne := range g[i] {
			j := ne.first
			if dist[i] > dist[j] {
				ans = (ans + dfs(j)) % mod
			}
		}
		f[i] = ans
		return ans
	}
	return dfs(1)
}
```

### Rust

> 源码：[1786 Number of Restricted Paths From First to Last Node.rs](./1786%20Number%20of%20Restricted%20Paths%20From%20First%20to%20Last%20Node.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    distance: u32,
    node: u32,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    pub fn count_restricted_paths(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut states = vec![(u32::MAX, 0_u32); n].into_boxed_slice();
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to, weight] = edge.try_into().ok().unwrap();
            let from = from.cast_unsigned() - 1;
            let to = to.cast_unsigned() - 1;
            let weight = weight.cast_unsigned();

            graph[from as usize].push((to, weight));
            graph[to as usize].push((from, weight));
        }

        *states.last_mut().unwrap() = (0, 1);

        let mut queue = BinaryHeap::new();

        let mut item = Item {
            distance: 0,
            node: n as u32 - 1,
        };

        'outer: loop {
            let node_paths = states[item.node as usize].1;

            for &(neighbor, weight) in &graph[item.node as usize] {
                let (neighbor_distance, neighbor_paths) = &mut states[neighbor as usize];
                let candidate_distance = item.distance + weight;

                if candidate_distance < *neighbor_distance {
                    *neighbor_distance = candidate_distance;

                    queue.push(Item {
                        distance: candidate_distance,
                        node: neighbor,
                    });
                }

                if item.distance < *neighbor_distance {
                    *neighbor_paths += node_paths;
                    *neighbor_paths = neighbor_paths.checked_sub(1_000_000_007).unwrap_or(*neighbor_paths);
                }
            }

            loop {
                if let Some(next_item) = queue.pop() {
                    if next_item.distance == states[next_item.node as usize].0 {
                        item = next_item;

                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        states[0].1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1786](https://leetcode.cn/problems/number-of-restricted-paths-from-first-to-last-node/description/) · [LeetCode #1786](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/description/)。
