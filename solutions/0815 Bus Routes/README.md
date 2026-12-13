# [815. 公交路线 (Bus Routes)](https://leetcode.cn/problems/bus-routes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/bus-routes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bus-routes/description/) | 源码：[JavaScript](./815%20Bus%20Routes.js) · [Go](./815%20Bus%20Routes.go) · [Rust](./815%20Bus%20Routes.rs)

## 题目描述

<p>给你一个数组 <code>routes</code> ，表示一系列公交线路，其中每个 <code>routes[i]</code> 表示一条公交线路，第 <code>i</code> 辆公交车将会在上面循环行驶。</p>

<ul>
	<li>例如，路线 <code>routes[0] = [1, 5, 7]</code> 表示第 <code>0</code> 辆公交车会一直按序列 <code>1 -> 5 -> 7 -> 1 -> 5 -> 7 -> 1 -> ...</code> 这样的车站路线行驶。</li>
</ul>

<p>现在从 <code>source</code> 车站出发（初始时不在公交车上），要前往 <code>target</code> 车站。 期间仅可乘坐公交车。</p>

<p>求出 <strong>最少乘坐的公交车数量</strong> 。如果不可能到达终点车站，返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>routes = [[1,2,7],[3,6,7]], source = 1, target = 6
<strong>输出：</strong>2
<strong>解释：</strong>最优策略是先乘坐第一辆公交车到达车站 7 , 然后换乘第二辆公交车到车站 6 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>routes = [[7,12],[4,5,15],[6],[15,19],[9,12,13]], source = 15, target = 12
<strong>输出：</strong>-1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= routes.length <= 500</code>.</li>
	<li><code>1 <= routes[i].length <= 10<sup>5</sup></code></li>
	<li><code>routes[i]</code> 中的所有值 <strong>互不相同</strong></li>
	<li><code>sum(routes[i].length) <= 10<sup>5</sup></code></li>
	<li><code>0 <= routes[i][j] < 10<sup>6</sup></code></li>
	<li><code>0 <= source, target < 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 每次乘坐一辆公交可到达该线路上的任意站点，求最少乘坐次数。按站点逐步走边会把同一辆车重复展开；站点与线路规模较大，应把「换乘」作为 BFS 的一层。
>
> 先建站点到线路的倒排。队列中存站点与已乘车次数，每条线路只展开一次，把它的全部未访问站点入队。这样每辆车至多处理一遍。

我们首先判断 $\textit{source}$ 和 $\textit{target}$ 是否相同，如果相同则直接返回 $0$。

然后我们使用一个哈希表 $g$ 来构建站点到公交线路的映射。对于每一条公交线路，我们遍历其经过的所有站点，将每个站点映射到该公交线路，即 $g[\textit{stop}]$ 为经过站点 $\textit{stop}$ 的所有公交线路。

接着我们判断 $\textit{source}$ 和 $\textit{target}$ 是否在站点映射中，如果不在则返回 $-1$。

我们使用一个队列 $q$ 来进行广度优先搜索，队列中的每个元素为一个二元组 $(\textit{stop}, \textit{busCount})$，表示当前站点 $\textit{stop}$ 和到达当前站点所需的公交次数 $\textit{busCount}$。

我们初始化一个集合 $\textit{visBus}$ 来记录已经访问过的公交线路，一个集合 $\textit{visStop}$ 来记录已经访问过的站点。然后我们将 $\textit{source}$ 加入到 $\textit{visStop}$ 中，并将 $(\textit{source}, 0)$ 加入到队列 $q$ 中。

接下来我们开始广度优先搜索，当队列 $q$ 不为空时，我们取出队列的第一个元素，即当前站点 $\textit{stop}$ 和到达当前站点所需的公交次数 $\textit{busCount}$。

如果当前站点 $\textit{stop}$ 是目标站点 $\textit{target}$，我们返回到达目标站点所需的公交次数 $\textit{busCount}$。

否则，我们遍历经过当前站点的所有公交线路，对于每一条公交线路，我们遍历该线路上的所有站点，如果某个站点 $\textit{nextStop}$ 没有被访问过，则将其加入到 $\textit{visStop}$ 中，并将 $(\textit{nextStop}, \textit{busCount} + 1)$ 加入到队列 $q$ 中。

最后，如果无法到达目标站点，则返回 $-1$。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为所有公交线路上的站点总数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Riding one bus reaches every stop on that route; we want the fewest rides. Walking stop-to-stop would expand the same bus many times. The right BFS layer is a transfer.
>
> Build a stop-to-routes index. The queue stores a stop and the ride count; each route is expanded once, enqueueing its unseen stops. Every bus is processed at most once.

First, we check if $\textit{source}$ and $\textit{target}$ are the same. If they are, we directly return $0$.

Next, we use a hash table $g$ to build a mapping from stops to bus routes. For each bus route, we traverse all the stops it passes through and map each stop to that bus route, i.e., $g[\textit{stop}]$ represents all bus routes passing through stop $\textit{stop}$.

Then, we check if $\textit{source}$ and $\textit{target}$ are in the stop mapping. If they are not, we return $-1$.

We use a queue $q$ to perform a breadth-first search (BFS). Each element in the queue is a tuple $(\textit{stop}, \textit{busCount})$, representing the current stop $\textit{stop}$ and the number of buses taken to reach the current stop $\textit{busCount}$.

We initialize a set $\textit{visBus}$ to record the bus routes that have been visited and a set $\textit{visStop}$ to record the stops that have been visited. Then, we add $\textit{source}$ to $\textit{visStop}$ and $(\textit{source}, 0)$ to the queue $q$.

Next, we start the BFS. While the queue $q$ is not empty, we take out the first element from the queue, which is the current stop $\textit{stop}$ and the number of buses taken to reach the current stop $\textit{busCount}$.

If the current stop $\textit{stop}$ is the target stop $\textit{target}$, we return the number of buses taken to reach the target stop $\textit{busCount}$.

Otherwise, we traverse all bus routes passing through the current stop. For each bus route, we traverse all stops on that route. If a stop $\textit{nextStop}$ has not been visited, we add it to $\textit{visStop}$ and add $(\textit{nextStop}, \textit{busCount} + 1)$ to the queue $q$.

Finally, if we cannot reach the target stop, we return $-1$.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total number of stops on all bus routes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 routes, source, target"]) --> A["若起点即终点直接返回 0，否则建站点到线路映射"]
    A --> B["将 source 入队，按换乘次数展开 BFS"]
    B --> C{"队列非空?"}
    C -->|"否"| Z1(["无法到达，返回 -1"])
    C -->|"是"| D["弹出站点与乘车数，遍历经过该站的未访线路 r"]
    D --> E{"线路 r 包含 target?"}
    E -->|"是"| Z2(["返回 step + 1"])
    E -->|"否"| F["将 r 上未访问站点入队并标记 r 已访"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[815 Bus Routes.js](./815%20Bus%20Routes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bus-routes/description/
 */

/**
 * @param {number[][]} routes
 * @param {number} source
 * @param {number} target
 * @return {number}
 */
function numBusesToDestination(routes, source, target) {
    if (source === target) {
        return 0;
    }
    const g = new Map();
    for(let i = 0; i < routes.length; i++){
        for (const stop of routes[i]){
            if (!g.has(stop)) {
                g.set(stop, []);
            }
            g.get(stop).push(i);
        }
    }
    if (!g.has(source) || !g.has(target)) {
        return -1;
    }
    const q = [
        [
            source,
            0
        ]
    ];
    const visBus = new Set();
    const visStop = new Set([
        source
    ]);
    for (const [stop, busCount] of q){
        if (stop === target) {
            return busCount;
        }
        for (const bus of g.get(stop)){
            if (!visBus.has(bus)) {
                visBus.add(bus);
                for (const nextStop of routes[bus]){
                    if (!visStop.has(nextStop)) {
                        visStop.add(nextStop);
                        q.push([
                            nextStop,
                            busCount + 1
                        ]);
                    }
                }
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[815 Bus Routes.go](./815%20Bus%20Routes.go)

```go
// @desc see:https://leetcode.com/problems/bus-routes/description/

func numBusesToDestination(routes [][]int, source int, target int) int {
	if source == target {
		return 0
	}

	g := make(map[int][]int)
	for i, route := range routes {
		for _, stop := range route {
			g[stop] = append(g[stop], i)
		}
	}

	if g[source] == nil || g[target] == nil {
		return -1
	}

	q := list.New()
	q.PushBack([2]int{source, 0})
	visBus := make(map[int]bool)
	visStop := make(map[int]bool)
	visStop[source] = true

	for q.Len() > 0 {
		front := q.Front()
		q.Remove(front)
		stop, busCount := front.Value.([2]int)[0], front.Value.([2]int)[1]

		if stop == target {
			return busCount
		}

		for _, bus := range g[stop] {
			if !visBus[bus] {
				visBus[bus] = true
				for _, nextStop := range routes[bus] {
					if !visStop[nextStop] {
						visStop[nextStop] = true
						q.PushBack([2]int{nextStop, busCount + 1})
					}
				}
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[815 Bus Routes.rs](./815%20Bus%20Routes.rs)

```rust
// @desc see:https://leetcode.com/problems/bus-routes/description/

use std::collections::{HashMap, HashSet, VecDeque};
use std::iter;

impl Solution {
    pub fn num_buses_to_destination(routes: Vec<Vec<i32>>, source: i32, target: i32) -> i32 {
        if source == target {
            0
        } else {
            // Group routes by stops.

            let mut stop_routes = HashMap::<_, Vec<_>>::new();

            for (route, route_stops) in routes.iter().enumerate() {
                for &stop in route_stops {
                    stop_routes
                        .entry(stop)
                        .and_modify(|routes| routes.push(route))
                        .or_insert_with(|| vec![route]);
                }
            }

            // Build graph.

            let mut graph = HashMap::<_, HashSet<_>>::new();

            let mut add_to_graph = |route_1, route_2| {
                graph
                    .entry(route_1)
                    .and_modify(|nexts| {
                        nexts.insert(route_2);
                    })
                    .or_insert_with(|| iter::once(route_2).collect());
            };

            for routes in stop_routes.values() {
                for (i, &route_1) in (1..).zip(routes) {
                    for &route_2 in &routes[i..] {
                        add_to_graph(route_1, route_2);
                        add_to_graph(route_2, route_1);
                    }
                }
            }

            // Bidirectional BFS.

            if let (Some(left_routes), Some(right_routes)) = (stop_routes.get(&source), stop_routes.get(&target)) {
                let mut states = vec![0; routes.len()];
                let mut left_queue = VecDeque::new();
                let mut right_queue = VecDeque::new();

                for &route in left_routes {
                    states[route] = 1;
                    left_queue.push_back(route);
                }

                for &route in right_routes {
                    match &mut states[route] {
                        state @ 0 => {
                            *state = 2;
                            right_queue.push_back(route);
                        }
                        _ => return 1,
                    }
                }

                let mut result = 2;

                loop {
                    if right_queue.len() < left_queue.len() {
                        for _ in 0..right_queue.len() {
                            if let Some(nexts) = graph.get(&right_queue.pop_front().unwrap()) {
                                for &next in nexts {
                                    match &mut states[next] {
                                        state @ 0 => {
                                            *state = 2;
                                            right_queue.push_front(next);
                                        }
                                        1 => return result,
                                        _ => {}
                                    }
                                }
                            }
                        }

                        if right_queue.is_empty() {
                            break;
                        }
                    } else {
                        for _ in 0..left_queue.len() {
                            if let Some(nexts) = graph.get(&left_queue.pop_front().unwrap()) {
                                for &next in nexts {
                                    match &mut states[next] {
                                        state @ 0 => {
                                            *state = 1;
                                            left_queue.push_front(next);
                                        }
                                        2 => return result,
                                        _ => {}
                                    }
                                }
                            }
                        }

                        if left_queue.is_empty() {
                            break;
                        }
                    }

                    result += 1;
                }
            }

            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #815](https://leetcode.cn/problems/bus-routes/description/) · [LeetCode #815](https://leetcode.com/problems/bus-routes/description/)。
