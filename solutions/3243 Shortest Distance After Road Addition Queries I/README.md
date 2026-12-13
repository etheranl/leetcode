# [3243. 新增道路查询后的最短距离 I (Shortest Distance After Road Addition Queries I)](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/description/) | 源码：[JavaScript](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.js) · [Go](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.go) · [Rust](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个二维整数数组 <code>queries</code>。</p>

<p>有 <code>n</code> 个城市，编号从 <code>0</code> 到 <code>n - 1</code>。初始时，每个城市 <code>i</code> 都有一条<strong>单向</strong>道路通往城市 <code>i + 1</code>（ <code>0 &lt;= i &lt; n - 1</code>）。</p>

<p><code>queries[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示新建一条从城市 <code>u<sub>i</sub></code> 到城市 <code>v<sub>i</sub></code> 的<strong>单向</strong>道路。每次查询后，你需要找到从城市 <code>0</code> 到城市 <code>n - 1</code> 的<strong>最短路径</strong>的<strong>长度</strong>。</p>

<p>返回一个数组 <code>answer</code>，对于范围 <code>[0, queries.length - 1]</code> 中的每个 <code>i</code>，<code>answer[i]</code> 是处理完<strong>前</strong> <code>i + 1</code> 个查询后，从城市 <code>0</code> 到城市 <code>n - 1</code> 的最短路径的<em>长度</em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, queries = [[2, 4], [0, 2], [0, 4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3, 2, 1]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image8.jpg" style="width: 350px; height: 60px;" /></p>

<p>新增一条从 2 到 4 的道路后，从 0 到 4 的最短路径长度为 3。</p>

<p><img alt="" src="./images/image9.jpg" style="width: 350px; height: 60px;" /></p>

<p>新增一条从 0 到 2 的道路后，从 0 到 4 的最短路径长度为 2。</p>

<p><img alt="" src="./images/image10.jpg" style="width: 350px; height: 96px;" /></p>

<p>新增一条从 0 到 4 的道路后，从 0 到 4 的最短路径长度为 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, queries = [[0, 3], [0, 2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1, 1]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image11.jpg" style="width: 300px; height: 70px;" /></p>

<p>新增一条从 0 到 3 的道路后，从 0 到 3 的最短路径长度为 1。</p>

<p><img alt="" src="./images/image12.jpg" style="width: 300px; height: 70px;" /></p>

<p>新增一条从 0 到 2 的道路后，从 0 到 3 的最短路径长度仍为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= queries.length &lt;= 500</code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= queries[i][0] &lt; queries[i][1] &lt; n</code></li>
	<li><code>1 &lt; queries[i][1] - queries[i][0]</code></li>
	<li>查询中没有重复的道路。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 初始为链 $0\to 1\to\cdots\to n-1$，每次加一条向前的边后问 $0$ 到 $n-1$ 的最短路。 $n,q\le 500$，每次重新最短路可以接受。
>
> 边权为 $1$，BFS 即可。加边后从 $0$ 再搜一层，把距离写入答案。总时间 $O(q(n+q))$。

我们先建立一个有向图 $g$，其中 $g[i]$ 表示从城市 $i$ 出发可以到达的城市列表，初始时，每个城市 $i$ 都有一条单向道路通往城市 $i + 1$。

然后，我们对每个查询 $[u, v]$，将 $v$ 添加到 $u$ 的可达城市列表中，然后使用 BFS 求出从城市 $0$ 到城市 $n - 1$ 的最短路径长度，将结果添加到答案数组中。

最后返回答案数组即可。

时间复杂度 $O(q(n + q))$，空间复杂度 $O(n + q)$。其中 $n$ 和 $q$ 分别为城市数量和查询数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The graph starts as the path $0\to 1\to\cdots\to n-1$; after each forward edge we want the distance from $0$ to $n-1$. $n,q\le 500$, so a fresh shortest path per query is acceptable.
>
> Edges have weight $1$, so BFS from $0$ after each insertion records the distance. The total time is $O(q(n+q))$.

We first build a directed graph $g$, where $g[i]$ represents the list of cities that can be reached from city $i$. Initially, each city $i$ has a one-way road to city $i + 1$.

Then, for each query $[u, v]$, we add $v$ to the list of reachable cities from $u$, and then use BFS to find the shortest path length from city $0$ to city $n - 1$, adding the result to the answer array.

Finally, we return the answer array.

The time complexity is $O(q(n + q))$, and the space complexity is $O(n + q)$, where $n$ and $q$ are the number of cities and the number of queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与加边查询 queries"]) --> A["建有向邻接表，初始化 i → i+1 链"]
    A --> B["读取当前查询 [u, v]，添加有向边 u → v"]
    B --> C["从起点 0 开始层序 BFS 搜索至 n-1"]
    C --> D["记录首次到达 n-1 的最短层数写入 ans"]
    D --> E{"是否还有剩余查询?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回各次查询最短路数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3243 Shortest Distance After Road Addition Queries I.js](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function shortestDistanceAfterQueries(n, queries) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n - 1; ++i){
        g[i].push(i + 1);
    }
    const bfs = (i)=>{
        const q = [
            i
        ];
        const vis = Array(n).fill(false);
        vis[i] = true;
        for(let d = 0;; ++d){
            const nq = [];
            for (const u of q){
                if (u === n - 1) {
                    return d;
                }
                for (const v of g[u]){
                    if (!vis[v]) {
                        vis[v] = true;
                        nq.push(v);
                    }
                }
            }
            q.splice(0, q.length, ...nq);
        }
    };
    const ans = [];
    for (const [u, v] of queries){
        g[u].push(v);
        ans.push(bfs(0));
    }
    return ans;
}
```

### Go

> 源码：[3243 Shortest Distance After Road Addition Queries I.go](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/description/

func shortestDistanceAfterQueries(n int, queries [][]int) []int {
	g := make([][]int, n)
	for i := range g {
		g[i] = append(g[i], i+1)
	}
	bfs := func(i int) int {
		q := []int{i}
		vis := make([]bool, n)
		vis[i] = true
		for d := 0; ; d++ {
			for k := len(q); k > 0; k-- {
				u := q[0]
				if u == n-1 {
					return d
				}
				q = q[1:]
				for _, v := range g[u] {
					if !vis[v] {
						vis[v] = true
						q = append(q, v)
					}
				}
			}
		}
	}
	ans := make([]int, len(queries))
	for i, q := range queries {
		g[q[0]] = append(g[q[0]], q[1])
		ans[i] = bfs(0)
	}
	return ans
}
```

### Rust

> 源码：[3243 Shortest Distance After Road Addition Queries I.rs](./3243%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/description/

use std::collections::VecDeque;

impl Solution {
    pub fn shortest_distance_after_queries(n: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n.cast_unsigned() as usize;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();
        let mut distances = (0..n as u16).collect::<Box<_>>();
        let mut queue = VecDeque::new();

        queries
            .into_iter()
            .map(|query| {
                let [from, to] = query.try_into().ok().unwrap();
                let from = from.cast_unsigned() as usize;
                let to = to.cast_unsigned() as usize;

                graph[from].push(to as u16);

                let mut candidate = distances[from] + 1;
                let to_distance = &mut distances[to];

                if candidate < *to_distance {
                    *to_distance = candidate;

                    queue.push_back(to as u16);

                    loop {
                        candidate += 1;

                        for _ in 0..queue.len() {
                            let node = usize::from(queue.pop_front().unwrap());

                            for &next in &graph[node] {
                                let next_distance = &mut distances[usize::from(next)];

                                if candidate < *next_distance {
                                    *next_distance = candidate;
                                    queue.push_back(next);
                                }
                            }

                            let next = node + 1;

                            if let Some(next_distance) = distances.get_mut(next)
                                && candidate < *next_distance
                            {
                                *next_distance = candidate;
                                queue.push_back(next as u16);
                            }
                        }

                        if queue.is_empty() {
                            break;
                        }
                    }
                }

                i32::from(*distances.last().unwrap())
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3243](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-i/description/) · [LeetCode #3243](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/description/)。
