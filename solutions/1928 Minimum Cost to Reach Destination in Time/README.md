# [1928. 规定时间内到达终点的最小花费 (Minimum Cost to Reach Destination in Time)](https://leetcode.cn/problems/minimum-cost-to-reach-destination-in-time/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`动态规划`、`Dijkstra 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-reach-destination-in-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/) | 源码：[JavaScript](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.js) · [Go](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.go) · [Rust](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.rs)

## 题目描述

<p>一个国家有 <code>n</code> 个城市，城市编号为 <code>0</code> 到 <code>n - 1</code> ，题目保证 <strong>所有城市</strong> 都由双向道路 <b>连接在一起</b> 。道路由二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [x<sub>i</sub>, y<sub>i</sub>, time<sub>i</sub>]</code> 表示城市 <code>x<sub>i</sub></code> 和 <code>y<sub>i</sub></code> 之间有一条双向道路，耗费时间为 <code>time<sub>i</sub></code> 分钟。两个城市之间可能会有多条耗费时间不同的道路，但是不会有道路两头连接着同一座城市。</p>

<p>每次经过一个城市时，你需要付通行费。通行费用一个长度为 <code>n</code> 且下标从 <strong>0</strong> 开始的整数数组 <code>passingFees</code> 表示，其中 <code>passingFees[j]</code> 是你经过城市 <code>j</code> 需要支付的费用。</p>

<p>一开始，你在城市 <code>0</code> ，你想要在 <code>maxTime</code> <strong>分钟以内</strong> （包含 <code>maxTime</code> 分钟）到达城市 <code>n - 1</code> 。旅行的 <strong>费用</strong> 为你经过的所有城市 <strong>通行费之和</strong> （<strong>包括</strong> 起点和终点城市的通行费）。</p>

<p>给你 <code>maxTime</code>，<code>edges</code> 和 <code>passingFees</code> ，请你返回完成旅行的 <strong>最小费用</strong> ，如果无法在 <code>maxTime</code> 分钟以内完成旅行，请你返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/leetgraph1-1.png" style="width: 371px; height: 171px;" /></p>

<pre>
<b>输入：</b>maxTime = 30, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], passingFees = [5,1,2,20,20,3]
<b>输出：</b>11
<b>解释：</b>最优路径为 0 -> 1 -> 2 -> 5 ，总共需要耗费 30 分钟，需要支付 11 的通行费。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/copy-of-leetgraph1-1.png" style="width: 371px; height: 171px;" /></strong></p>

<pre>
<b>输入：</b>maxTime = 29, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], passingFees = [5,1,2,20,20,3]
<b>输出：</b>48
<b>解释：</b>最优路径为 0 -> 3 -> 4 -> 5 ，总共需要耗费 26 分钟，需要支付 48 的通行费。
你不能选择路径 0 -> 1 -> 2 -> 5 ，因为这条路径耗费的时间太长。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>maxTime = 25, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], passingFees = [5,1,2,20,20,3]
<b>输出：</b>-1
<b>解释：</b>无法在 25 分钟以内从城市 0 到达城市 5 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= maxTime <= 1000</code></li>
	<li><code>n == passingFees.length</code></li>
	<li><code>2 <= n <= 1000</code></li>
	<li><code>n - 1 <= edges.length <= 1000</code></li>
	<li><code>0 <= x<sub>i</sub>, y<sub>i</sub> <= n - 1</code></li>
	<li><code>1 <= time<sub>i</sub> <= 1000</code></li>
	<li><code>1 <= passingFees[j] <= 1000</code> </li>
	<li>图中两个节点之间可能有多条路径。</li>
	<li>图中不含有自环。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 边权含时间与过路费两维，最短路若只优化费用会超时限，只优化时间则费用不是最小。 $\textit{maxTime}\le 1000$、 $n\le 1000$，可用时间作为一层 DP。
>
> 令 $f[i][j]$ 为恰好用时 $i$ 到达城市 $j$ 的最小费用。按时间升序，对每条边做一次松弛，相当于在「时间—城市」图上的最短路。
>
> 终点在所有可行时间上取最小费用，不存在则返回 $-1$。

我们定义 $f[i][j]$ 表示经过 $i$ 分钟，从城市 $0$ 到达城市 $j$ 的最小花费。初始时 $f[0][0] = \textit{passingFees}[0]$，其余的 $f[0][j] = +\infty$。

接下来，我们在 $[1, \textit{maxTime}]$ 的时间范围内，遍历所有的边，对于每一条边 $(x, y, t)$，如果 $t \leq i$，那么我们：

- 可以先经过 $i - t$ 分钟，从城市 $0$ 到达城市 $y$，然后再经过 $t$ 分钟，从城市 $y$ 到达城市 $x$，再加上到达城市 $x$ 的通行费，即 $f[i][x] = \min(f[i][x], f[i - t][y] + \textit{passingFees}[x])$；
- 也可以先经过 $i - t$ 分钟，从城市 $0$ 到达城市 $x$，然后再经过 $t$ 分钟，从城市 $x$ 到达城市 $y$，再加上到达城市 $y$ 的通行费，即 $f[i][y] = \min(f[i][y], f[i - t][x] + \textit{passingFees}[y])$。

最终答案即为 $\min\{f[i][n - 1]\}$，其中 $i \in [0, \textit{maxTime}]$。如果答案为 $+\infty$，则返回 $-1$。

时间复杂度 $O(\textit{maxTime}(m + n))$，空间复杂度 $O(\textit{maxTime} n)$。其中 $m$ 和 $n$ 分别是边的数量和城市的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Edges carry both time and a passing fee. Optimizing only one dimension misses either the deadline or the minimum cost. With $\textit{maxTime}\le 1000$ and $n\le 1000$, time can be a DP index.
>
> Let $f[i][j]$ be the cheapest fee to reach city $j$ using exactly $i$ minutes. Increasing $i$ and relaxing every edge is a shortest path on the time–city graph.
>
> The answer is the minimum $f[\cdot][n-1]$ over all feasible times, or $-1$ if none exist.

We define $f[i][j]$ to represent the minimum cost to reach city $j$ from city $0$ after $i$ minutes. Initially, $f[0][0] = \textit{passingFees}[0]$, and the rest $f[0][j] = +\infty$.

Next, within the time range $[1, \textit{maxTime}]$, we traverse all edges. For each edge $(x, y, t)$, if $t \leq i$, then we:

- Can first spend $i - t$ minutes to reach city $y$ from city $0$, then spend $t$ minutes to reach city $x$ from city $y$, and add the passing fee to reach city $x$, i.e., $f[i][x] = \min(f[i][x], f[i - t][y] + \textit{passingFees}[x])$;
- Can also first spend $i - t$ minutes to reach city $x$ from city $0$, then spend $t$ minutes to reach city $y$ from city $x$, and add the passing fee to reach city $y$, i.e., $f[i][y] = \min(f[i][y], f[i - t][x] + \textit{passingFees}[y])$.

The final answer is $\min\{f[i][n - 1]\}$, where $i \in [0, \textit{maxTime}]$. If the answer is $+\infty$, return $-1$.

The time complexity is $O(\textit{maxTime}(m + n))$, and the space complexity is $O(\textit{maxTime} n)$, where $m$ and $n$ are the number of edges and cities, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 maxTime, edges, passingFees"]) --> A["初始化 DP 表 f[t][u]=+∞，起点 f[0][0]=passingFees[0]"]
    A --> B["外层按时间 t 从 1 枚举到 maxTime"]
    B --> C["遍历每条边 (u, v, time)"]
    C --> D{"time ≤ t?"}
    D -->|"是"| E["双向松弛 f[t][v] 与 f[t][u]，累加终点过路费"]
    D -->|"否"| F["跳过该边"]
    E --> G{"时间与边枚举完成?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["取 min(f[0..maxTime][n-1])，不可达则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1928 Minimum Cost to Reach Destination in Time.js](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/
 */

/**
 * @param {number} maxTime
 * @param {number[][]} edges
 * @param {number[]} passingFees
 * @return {number}
 */
function minCost(maxTime, edges, passingFees) {
    const [m, n] = [
        maxTime,
        passingFees.length
    ];
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n).fill(Infinity));
    f[0][0] = passingFees[0];
    for(let i = 1; i <= m; ++i){
        for (const [x, y, t] of edges){
            if (t <= i) {
                f[i][x] = Math.min(f[i][x], f[i - t][y] + passingFees[x]);
                f[i][y] = Math.min(f[i][y], f[i - t][x] + passingFees[y]);
            }
        }
    }
    let ans = Infinity;
    for(let i = 1; i <= m; ++i){
        ans = Math.min(ans, f[i][n - 1]);
    }
    return ans === Infinity ? -1 : ans;
}
```

### Go

> 源码：[1928 Minimum Cost to Reach Destination in Time.go](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/

func minCost(maxTime int, edges [][]int, passingFees []int) int {
	m, n := maxTime, len(passingFees)
	f := make([][]int, m+1)
	const inf int = 1 << 30
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = passingFees[0]
	for i := 1; i <= m; i++ {
		for _, e := range edges {
			x, y, t := e[0], e[1], e[2]
			if t <= i {
				f[i][x] = min(f[i][x], f[i-t][y]+passingFees[x])
				f[i][y] = min(f[i][y], f[i-t][x]+passingFees[y])
			}
		}
	}
	ans := inf
	for i := 1; i <= m; i++ {
		ans = min(ans, f[i][n-1])
	}
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1928 Minimum Cost to Reach Destination in Time.rs](./1928%20Minimum%20Cost%20to%20Reach%20Destination%20in%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    cost: u32,
    countdown: u16,
    node: u16,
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
        other.cost.cmp(&self.cost)
    }
}

impl Solution {
    pub fn min_cost(max_time: i32, edges: Vec<Vec<i32>>, passing_fees: Vec<i32>) -> i32 {
        let max_time = max_time as u16;
        let n = passing_fees.len();
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to, time] = <[_; 3]>::map(edge.try_into().ok().unwrap(), |x| x as u16);

            graph[usize::from(from)].push((to, time));
            graph[usize::from(to)].push((from, time));
        }

        let mut queue = BinaryHeap::new();
        let mut countdowns = vec![0; n].into_boxed_slice();

        let mut item = Item {
            cost: passing_fees[n - 1].cast_unsigned(),
            countdown: max_time,
            node: n as u16 - 1,
        };

        loop {
            let countdown = &mut countdowns[usize::from(item.node)];

            if *countdown < item.countdown {
                *countdown = item.countdown;

                for &(neighbor, time) in &graph[usize::from(item.node)] {
                    if let Some(candidate_countdown) = item.countdown.checked_sub(time) {
                        queue.push(Item {
                            cost: item.cost + passing_fees[usize::from(neighbor)].cast_unsigned(),
                            countdown: candidate_countdown,
                            node: neighbor,
                        });
                    }
                }
            }

            if let Some(next) = queue.pop() {
                if next.node == 0 {
                    return next.cost as _;
                }

                item = next;
            } else {
                return -1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1928](https://leetcode.cn/problems/minimum-cost-to-reach-destination-in-time/description/) · [LeetCode #1928](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/)。
