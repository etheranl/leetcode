# [1976. 到达目的地的方案数 (Number of Ways to Arrive at Destination)](https://leetcode.cn/problems/number-of-ways-to-arrive-at-destination/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`动态规划`、`最短路`、`Dijkstra 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-arrive-at-destination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/) | 源码：[JavaScript](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.js) · [Go](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.go) · [Rust](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.rs)

## 题目描述

<p>你在一个城市里，城市由 <code>n</code>&nbsp;个路口组成，路口编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，某些路口之间有 <strong>双向</strong>&nbsp;道路。输入保证你可以从任意路口出发到达其他任意路口，且任意两个路口之间最多有一条路。</p>

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和二维整数数组&nbsp;<code>roads</code>&nbsp;，其中&nbsp;<code>roads[i] = [u<sub>i</sub>, v<sub>i</sub>, time<sub>i</sub>]</code>&nbsp;表示在路口&nbsp;<code>u<sub>i</sub></code>&nbsp;和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条需要花费&nbsp;<code>time<sub>i</sub></code>&nbsp;时间才能通过的道路。你想知道花费 <strong>最少时间</strong>&nbsp;从路口&nbsp;<code>0</code>&nbsp;出发到达路口&nbsp;<code>n - 1</code>&nbsp;的方案数。</p>

<p>请返回花费 <strong>最少时间</strong>&nbsp;到达目的地的 <strong>路径数目</strong>&nbsp;。由于答案可能很大，将结果对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1976_corrected.png" style="width: 255px; height: 400px;" />
<pre>
<b>输入：</b>n = 7, roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]
<b>输出：</b>4
<b>解释：</b>从路口 0 出发到路口 6 花费的最少时间是 7 分钟。
四条花费 7 分钟的路径分别为：
- 0 ➝ 6
- 0 ➝ 4 ➝ 6
- 0 ➝ 1 ➝ 2 ➝ 5 ➝ 6
- 0 ➝ 1 ➝ 3 ➝ 5 ➝ 6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 2, roads = [[1,0,10]]
<b>输出：</b>1
<b>解释：</b>只有一条从路口 0 到路口 1 的路，花费 10 分钟。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>n - 1 &lt;= roads.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>roads[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= time<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li>任意两个路口之间至多有一条路。</li>
	<li>从任意路口出发，你能够到达其他任意路口。</li>
</ul>

## 解题思路（中文）

### 方法一：朴素 Dijkstra 算法

> **思考**
>
> 既要最短路又要统计条数。 $n\le 200$，朴素 Dijkstra 的 $O(n^2)$ 可接受，不必堆优化。
>
> 松弛时若找到更短距离则重置方案数为来源点数；若距离相同则累加。终点方案数对 $10^9+7$ 取模。

我们定义以下几个数组，其中：

- `g` 表示图的邻接矩阵，`g[i][j]` 表示点 `i` 到点 `j` 的最短路径长度，初始时全部为 $\infty$，而 `g[0][0]` 为 $0$；然后我们遍历 `roads`，将 `g[u][v]` 和 `g[v][u]` 更新为 `t`；
- `dist[i]` 表示从起点到点 `i` 的最短路径长度，初始时全部为 $\infty$，而 `dist[0]` 为 $0$；
- `f[i]` 表示从起点到点 `i` 的最短路径的条数，初始时全部为 $0$，而 `f[0]` 为 $1$；
- `vis[i]` 表示点 `i` 是否已经被访问过，初始时全部为 `False`。

然后，我们使用朴素 Dijkstra 算法求出从起点到终点的最短路径长度，过程中同时记录下每个点的最短路径的条数。

最后，我们返回 `f[n - 1]` 即可。由于答案可能很大，我们需要对 $10^9 + 7$ 取模。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为点的个数。

## Solution Explanation (English)

### Solution 1: Naive Dijkstra Algorithm

> **Thinking**
>
> We need both the shortest path and the number of such paths. $n\le 200$ makes dense Dijkstra $O(n^2)$ acceptable.
>
> When a strictly better distance appears, copy the predecessor's count; when the distance ties, add it. The destination count is taken modulo $10^9+7$.

We define the following arrays:

- `g` represents the adjacency matrix of the graph. `g[i][j]` represents the shortest path length from point `i` to point `j`. Initially, all are infinity, while `g[0][0]` is 0. Then we traverse `roads` and update `g[u][v]` and `g[v][u]` to `t`.
- `dist[i]` represents the shortest path length from the starting point to point `i`. Initially, all are infinity, while `dist[0]` is 0.
- `f[i]` represents the number of shortest paths from the starting point to point `i`. Initially, all are 0, while `f[0]` is 1.
- `vis[i]` represents whether point `i` has been visited. Initially, all are `False`.

Then, we use the naive Dijkstra algorithm to find the shortest path length from the starting point to the end point, and record the number of shortest paths for each point during the process.

Finally, we return `f[n - 1]`. Since the answer may be very large, we need to take the modulus of $10^9 + 7$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与带权无向边 roads"]) --> A["初始化 dist[0]=0, ways[0]=1 及邻接矩阵 g"]
    A --> B["循环 n 次执行朴素 Dijkstra"]
    B --> C["选取未访问且 dist 最小的点 u 标记已确定"]
    C --> D["遍历邻居 v，计算新距离 nd = dist[u] + g[u][v]"]
    D --> E{"nd 与 dist[v] 大小关系?"}
    E -->|"nd 小于 dist[v]"| F["更新 dist[v] = nd，ways[v] = ways[u]"]
    E -->|"nd == dist[v]"| G["累加方案数 ways[v] = (ways[v] + ways[u]) mod M"]
    F --> B
    G --> B
    B -->|"全部确定"| Z(["返回终点方案数 ways[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1976 Number of Ways to Arrive at Destination.js](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
function countPaths(n, roads) {
    const mod = 1e9 + 7;
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(Infinity));
    for (const [u, v, t] of roads){
        g[u][v] = t;
        g[v][u] = t;
    }
    g[0][0] = 0;
    const dist = Array(n).fill(Infinity);
    dist[0] = 0;
    const f = Array(n).fill(0);
    f[0] = 1;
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
            if (j === t) {
                continue;
            }
            const ne = dist[t] + g[t][j];
            if (dist[j] > ne) {
                dist[j] = ne;
                f[j] = f[t];
            } else if (dist[j] === ne) {
                f[j] = (f[j] + f[t]) % mod;
            }
        }
    }
    return f[n - 1];
}
```

### Go

> 源码：[1976 Number of Ways to Arrive at Destination.go](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/

func countPaths(n int, roads [][]int) int {
	const inf = math.MaxInt64 / 2
	const mod = int(1e9 + 7)

	g := make([][]int, n)
	dist := make([]int, n)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			g[i][j] = inf
			dist[i] = inf
		}
	}

	for _, r := range roads {
		u, v, t := r[0], r[1], r[2]
		g[u][v] = t
		g[v][u] = t
	}

	f := make([]int, n)
	vis := make([]bool, n)
	f[0] = 1
	g[0][0] = 0
	dist[0] = 0

	for i := 0; i < n; i++ {
		t := -1
		for j := 0; j < n; j++ {
			if !vis[j] && (t == -1 || dist[j] < dist[t]) {
				t = j
			}
		}
		vis[t] = true
		for j := 0; j < n; j++ {
			if j == t {
				continue
			}
			ne := dist[t] + g[t][j]
			if dist[j] > ne {
				dist[j] = ne
				f[j] = f[t]
			} else if dist[j] == ne {
				f[j] = (f[j] + f[t]) % mod
			}
		}
	}
	return f[n-1]
}
```

### Rust

> 源码：[1976 Number of Ways to Arrive at Destination.rs](./1976%20Number%20of%20Ways%20to%20Arrive%20at%20Destination.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Node {
    distance: u64,
    node: u8,
}

impl PartialEq for Node {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Node {}

impl PartialOrd for Node {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Node {
    fn cmp(&self, other: &Self) -> Ordering {
        other.distance.cmp(&self.distance)
    }
}

impl Solution {
    pub fn count_paths(n: i32, roads: Vec<Vec<i32>>) -> i32 {
        let n = n as u8;
        let mut graph = vec![Vec::new(); usize::from(n)].into_boxed_slice();
        let mut states = vec![(u64::MAX, 0_u32); usize::from(n)].into_boxed_slice();

        for road in roads {
            let [from, to, time] = road.try_into().ok().unwrap();
            let from = from as u8 as usize;
            let to = to as u8 as usize;
            let time = time.cast_unsigned();

            graph[from].push((to as u8, time));
            graph[to].push((from as u8, time));
        }

        states[usize::from(n) - 1] = (0, 1);

        let mut queue = BinaryHeap::new();

        let mut node = Node {
            distance: 0,
            node: n - 1,
        };

        let mut node_ways = 1;

        while node.node != 0 {
            for &(neighbor, time) in &graph[usize::from(node.node)] {
                let candidate_distance = node.distance + u64::from(time);
                let state = &mut states[usize::from(neighbor)];

                match candidate_distance.cmp(&state.0) {
                    Ordering::Less => {
                        *state = (candidate_distance, node_ways);

                        queue.push(Node {
                            distance: candidate_distance,
                            node: neighbor,
                        });
                    }
                    Ordering::Equal => {
                        let ways = state.1 + node_ways;

                        state.1 = ways.checked_sub(1_000_000_007).unwrap_or(ways);
                    }
                    Ordering::Greater => {}
                }
            }

            loop {
                let next = queue.pop().unwrap();
                let state = states[usize::from(next.node)];

                if next.distance == state.0 {
                    node = next;
                    node_ways = state.1;

                    break;
                }
            }
        }

        states.first().unwrap().1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1976](https://leetcode.cn/problems/number-of-ways-to-arrive-at-destination/description/) · [LeetCode #1976](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/)。
