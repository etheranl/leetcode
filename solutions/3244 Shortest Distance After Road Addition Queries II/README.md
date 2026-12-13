# [3244. 新增道路查询后的最短距离 II (Shortest Distance After Road Addition Queries II)](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`图`、`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/) | 源码：[JavaScript](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.js) · [Go](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.go) · [Rust](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个二维整数数组 <code>queries</code>。</p>

<p>有 <code>n</code> 个城市，编号从 <code>0</code> 到 <code>n - 1</code>。初始时，每个城市 <code>i</code> 都有一条<strong>单向</strong>道路通往城市 <code>i + 1</code>（ <code>0 &lt;= i &lt; n - 1</code>）。</p>

<p><code>queries[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示新建一条从城市 <code>u<sub>i</sub></code> 到城市 <code>v<sub>i</sub></code> 的<strong>单向</strong>道路。每次查询后，你需要找到从城市 <code>0</code> 到城市 <code>n - 1</code> 的<strong>最短路径</strong>的<strong>长度</strong>。</p>

<p>所有查询中不会存在两个查询都满足 <code>queries[i][0] &lt; queries[j][0] &lt; queries[i][1] &lt; queries[j][1]</code>。</p>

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

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= queries[i][0] &lt; queries[i][1] &lt; n</code></li>
	<li><code>1 &lt; queries[i][1] - queries[i][0]</code></li>
	<li>查询中不存在重复的道路。</li>
	<li>不存在两个查询都满足 <code>i != j</code> 且 <code>queries[i][0] &lt; queries[j][0] &lt; queries[i][1] &lt; queries[j][1]</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 记录跳转位置

> **思考**
>
> 与上一题类似，但查询保证新边互不交叉覆盖，规模更大，每次 BFS 不再可行。一条 $u\to v$ 会吃掉中间所有必须经过的城市，最短路长度减少被覆盖的点数。
>
> 用 $\textit{nxt}[i]$ 表示 $i$ 当前跳到的下一城。若新边真正缩短，则沿 $\textit{nxt}$ 把 $[u,v)$ 内旧跳重置并减少 $\textit{cnt}$。每个位置至多被删一次，总时间线性。

我们定义一个长度为 $n - 1$ 的数组 $\textit{nxt}$，其中 $\textit{nxt}[i]$ 表示从城市 $i$ 可以到达的下一个城市的编号。初始时 $\textit{nxt}[i] = i + 1$。

对于每次查询 $[u, v]$，如果此前已经连通了 $u'$ 和 $v'$，且 $u' \le u < v \le v'$，那么我们可以跳过这次查询。否则，我们需要将 $\textit{nxt}[u]$ 到 $\textit{nxt}[v - 1]$ 这些城市的下一个城市编号设置为 $0$，并将 $\textit{nxt}[u]$ 设置为 $v$。

在这个过程中，我们维护一个变量 $\textit{cnt}$，表示从城市 $0$ 到城市 $n - 1$ 的最短路径的长度。初始时 $\textit{cnt} = n - 1$。每一次，如果我们将 $[\textit{nxt}[u], v)$ 这些城市的下一个城市编号设置为 $0$，那么 $\textit{cnt}$ 就会减少 $1$。

时间复杂度 $O(n + q)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别是城市数量和查询数量。

## Solution Explanation (English)

### Solution 1: Greedy + Recording Jump Positions

> **Thinking**
>
> Same setting as the previous problem, but new edges do not nest across one another and the limits rule out BFS per query. An edge $u\to v$ swallows the cities that had to be visited in between, so the distance drops by the number of covered nodes.
>
> $\textit{nxt}[i]$ is the city currently reached from $i$. If the new edge actually shortens, walk $\textit{nxt}$ through $[u,v)$, clear those jumps, and decrease $\textit{cnt}$. Each index is deleted at most once, so the total time is linear.

We define an array $\textit{nxt}$ of length $n - 1$, where $\textit{nxt}[i]$ represents the next city that can be reached from city $i$. Initially, $\textit{nxt}[i] = i + 1$.

For each query $[u, v]$, if $u'$ and $v'$ have already been connected before, and $u' \leq u < v \leq v'$, then we can skip this query. Otherwise, we need to set the next city number for cities from $\textit{nxt}[u]$ to $\textit{nxt}[v - 1]$ to $0$, and set $\textit{nxt}[u]$ to $v$.

During this process, we maintain a variable $\textit{cnt}$, which represents the length of the shortest path from city $0$ to city $n - 1$. Initially, $\textit{cnt} = n - 1$. Each time we set the next city number for cities in $[\textit{nxt}[u], v)$ to $0$, $\textit{cnt}$ decreases by $1$.

The time complexity is $O(n + q)$, and the space complexity is $O(n)$, where $n$ and $q$ are the number of cities and the number of queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与互不交叉查询 queries"]) --> A["初始化 nxt[i] = i+1 与初始距离 cnt = n-1"]
    A --> B["遍历查询 [u, v]"]
    B --> C{"nxt[u] 大于 0 且 nxt[u] 小于 v?"}
    C -->|"否"| B
    C -->|"是"| D["沿 i = nxt[u] 循环跳转至 v 前"]
    D --> E["置 nxt[i] = 0 并减少距离 cnt -= 1"]
    E --> D
    D -->|"到达 v"| F["更新 nxt[u] = v 并记录 cnt"]
    F --> B
    B -->|"查询结束"| Z(["返回距离数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3244 Shortest Distance After Road Addition Queries II.js](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function shortestDistanceAfterQueries(n, queries) {
    const nxt = Array.from({
        length: n - 1
    }, (_, i)=>i + 1);
    const ans = [];
    let cnt = n - 1;
    for (const [u, v] of queries){
        if (nxt[u] && nxt[u] < v) {
            let i = nxt[u];
            while(i < v){
                --cnt;
                [nxt[i], i] = [
                    0,
                    nxt[i]
                ];
            }
            nxt[u] = v;
        }
        ans.push(cnt);
    }
    return ans;
}
```

### Go

> 源码：[3244 Shortest Distance After Road Addition Queries II.go](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/

func shortestDistanceAfterQueries(n int, queries [][]int) (ans []int) {
	nxt := make([]int, n-1)
	for i := range nxt {
		nxt[i] = i + 1
	}
	cnt := n - 1
	for _, q := range queries {
		u, v := q[0], q[1]
		if nxt[u] > 0 && nxt[u] < v {
			i := nxt[u]
			for i < v {
				cnt--
				nxt[i], i = 0, nxt[i]
			}
			nxt[u] = v
		}
		ans = append(ans, cnt)
	}
	return
}
```

### Rust

> 源码：[3244 Shortest Distance After Road Addition Queries II.rs](./3244%20Shortest%20Distance%20After%20Road%20Addition%20Queries%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/

use std::mem;

impl Solution {
    pub fn shortest_distance_after_queries(n: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n.cast_unsigned();
        let mut links = (1..n).collect::<Box<_>>();
        let mut count = n - 1;

        queries
            .into_iter()
            .map(|query| {
                let [from, to] = query.try_into().ok().unwrap();
                let from = from.cast_unsigned() as usize;
                let to = to.cast_unsigned();
                let target = &mut links[from];

                if to > *target {
                    let mut to_delete = mem::replace(target, to);

                    loop {
                        to_delete = mem::replace(&mut links[to_delete as usize], u32::MAX);
                        count -= 1;

                        if to_delete == to {
                            break;
                        }
                    }
                }

                count.cast_signed()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3244](https://leetcode.cn/problems/shortest-distance-after-road-addition-queries-ii/description/) · [LeetCode #3244](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/)。
