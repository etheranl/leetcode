# [2039. 网络空闲的时刻 (The Time When the Network Becomes Idle)](https://leetcode.cn/problems/the-time-when-the-network-becomes-idle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/the-time-when-the-network-becomes-idle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/) | 源码：[JavaScript](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.js) · [Go](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.go) · [Rust](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.rs)

## 题目描述

<p>给你一个有 <code>n</code>&nbsp;个服务器的计算机网络，服务器编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示服务器&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code><sub>&nbsp;</sub>之间有一条信息线路，在&nbsp;<strong>一秒</strong>&nbsp;内它们之间可以传输&nbsp;<strong>任意</strong>&nbsp;数目的信息。再给你一个长度为 <code>n</code>&nbsp;且下标从&nbsp;<strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>patience</code>&nbsp;。</p>

<p>题目保证所有服务器都是 <b>相通</b>&nbsp;的，也就是说一个信息从任意服务器出发，都可以通过这些信息线路直接或间接地到达任何其他服务器。</p>

<p>编号为 <code>0</code>&nbsp;的服务器是 <strong>主</strong>&nbsp;服务器，其他服务器为 <strong>数据</strong>&nbsp;服务器。每个数据服务器都要向主服务器发送信息，并等待回复。信息在服务器之间按 <strong>最优</strong>&nbsp;线路传输，也就是说每个信息都会以 <strong>最少时间</strong>&nbsp;到达主服务器。主服务器会处理 <strong>所有</strong>&nbsp;新到达的信息并 <strong>立即</strong>&nbsp;按照每条信息来时的路线 <strong>反方向</strong> 发送回复信息。</p>

<p>在 <code>0</code>&nbsp;秒的开始，所有数据服务器都会发送各自需要处理的信息。从第 <code>1</code>&nbsp;秒开始，<strong>每</strong>&nbsp;一秒最 <strong>开始</strong>&nbsp;时，每个数据服务器都会检查它是否收到了主服务器的回复信息（包括新发出信息的回复信息）：</p>

<ul>
	<li>如果还没收到任何回复信息，那么该服务器会周期性&nbsp;<strong>重发</strong>&nbsp;信息。数据服务器&nbsp;<code>i</code>&nbsp;每&nbsp;<code>patience[i]</code>&nbsp;秒都会重发一条信息，也就是说，数据服务器&nbsp;<code>i</code>&nbsp;在上一次发送信息给主服务器后的 <code>patience[i]</code>&nbsp;秒 <strong>后</strong>&nbsp;会重发一条信息给主服务器。</li>
	<li>否则，该数据服务器&nbsp;<strong>不会重发</strong>&nbsp;信息。</li>
</ul>

<p>当没有任何信息在线路上传输或者到达某服务器时，该计算机网络变为 <strong>空闲</strong>&nbsp;状态。</p>

<p>请返回计算机网络变为 <strong>空闲</strong>&nbsp;状态的&nbsp;<strong>最早秒数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example 1" src="./images/quiet-place-example1.png" style="width: 750px; height: 384px;"></p>

<pre><b>输入：</b>edges = [[0,1],[1,2]], patience = [0,2,1]
<b>输出：</b>8
<strong>解释：</strong>
0 秒最开始时，
- 数据服务器 1 给主服务器发出信息（用 1A 表示）。
- 数据服务器 2 给主服务器发出信息（用 2A 表示）。

1 秒时，
- 信息 1A 到达主服务器，主服务器立刻处理信息 1A 并发出 1A 的回复信息。
- 数据服务器 1 还没收到任何回复。距离上次发出信息过去了 1 秒（1 &lt; patience[1] = 2），所以不会重发信息。
- 数据服务器 2 还没收到任何回复。距离上次发出信息过去了 1 秒（1 == patience[2] = 1），所以它重发一条信息（用 2B 表示）。

2 秒时，
- 回复信息 1A 到达服务器 1 ，服务器 1 不会再重发信息。
- 信息 2A 到达主服务器，主服务器立刻处理信息 2A 并发出 2A 的回复信息。
- 服务器 2 重发一条信息（用 2C 表示）。
...
4 秒时，
- 回复信息 2A 到达服务器 2 ，服务器 2 不会再重发信息。
...
7 秒时，回复信息 2D 到达服务器 2 。

从第 8 秒开始，不再有任何信息在服务器之间传输，也不再有信息到达服务器。
所以第 8 秒是网络变空闲的最早时刻。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="example 2" src="./images/network_a_quiet_place_2.png" style="width: 100px; height: 85px;"></p>

<pre><b>输入：</b>edges = [[0,1],[0,2],[1,2]], patience = [0,10,10]
<b>输出：</b>3
<b>解释：</b>数据服务器 1 和 2 第 2 秒初收到回复信息。
从第 3 秒开始，网络变空闲。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == patience.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>patience[0] == 0</code></li>
	<li>对于&nbsp;<code>1 &lt;= i &lt; n</code> ，满足&nbsp;<code>1 &lt;= patience[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= min(10<sup>5</sup>, n * (n - 1) / 2)</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>不会有重边。</li>
	<li>每个服务器都直接或间接与别的服务器相连。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 边权均为 $1$，到主服务器的时延由最短路决定。 $n \le 10^5$，从 $0$ 做 BFS 得到距离 $d$，往返为 $2d$。服务器按 $\textit{patience}$ 重发，最后一封在收到回复前发出。
>
> 最后发出时刻为 $(2d-1)//\textit{patience} \times \textit{patience}$，加上回程与 $1$ 秒处理。对所有结点取最大。
>
> 图无向且连通，一次 BFS 足够。

我们先根据二维数组 $\textit{edges}$ 构建无向图 $g$，其中 $g[u]$ 表示节点 $u$ 的所有邻居节点。

然后，我们可以使用广度优先搜索的方式，找出每个节点 $i$ 距离主服务器的最短距离 $d_i$，那么节点 $i$ 发出信息后，最早能收到回复的时间为 $2 \times d_i$。由于每个数据服务器 $i$ 每隔 $\textit{patience}[i]$ 会重发一条信息，因此，每个数据服务器最后一次发出信息的时间为 $(2 \times d_i - 1) / \textit{patience}[i] \times \textit{patience}[i]$，那么最后收到回复的时间为 $(2 \times d_i - 1) / \textit{patience}[i] \times \textit{patience}[i] + 2 \times d_i$，再加上 $1$ 秒的处理时间，即为该数据服务器变为空闲的最早时间。我们找出最晚的这个时间，即为计算机网络变为空闲的最早时间。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Edges have unit weight, so latency is the shortest-path distance. BFS from $0$ yields $d$; a round trip is $2d$. Servers resend every $\textit{patience}$ until the reply arrives.
>
> The last send is $(2d-1)//\textit{patience} \times \textit{patience}$, plus the return and one processing second. Take the maximum over nodes.
>
> The graph is undirected and connected, so one BFS suffices.

First, we construct an undirected graph $g$ based on the 2D array $\textit{edges}$, where $g[u]$ represents all neighboring nodes of node $u$.

Then, we can use breadth-first search (BFS) to find the shortest distance $d_i$ from each node $i$ to the main server. The earliest time that node $i$ can receive a reply after sending a message is $2 \times d_i$. Since each data server $i$ resends a message every $\textit{patience}[i]$ seconds, the last time that each data server sends a message is $(2 \times d_i - 1) / \textit{patience}[i] \times \textit{patience}[i]$. Therefore, the latest time that the network becomes idle is $(2 \times d_i - 1) / \textit{patience}[i] \times \textit{patience}[i] + 2 \times d_i$, plus 1 second for processing time. We find the latest of these times, which is the earliest time that the computer network becomes idle.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边 edges 与耐心 patience"]) --> A["构建无向邻接表 g"]
    A --> B["从主节点 0 执行 BFS 求各点最短距离 d"]
    B --> C["对节点 i 计算最后重发时刻 ((2d - 1) 整除 p) * p"]
    C --> D["加上往返耗时 2d 与处理 1 秒更新最大空闲时刻"]
    D --> Z(["返回网络变为空闲的最早时刻"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2039 The Time When the Network Becomes Idle.js](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} patience
 * @return {number}
 */
function networkBecomesIdle(edges, patience) {
    const n = patience.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const vis = Array.from({
        length: n
    }, ()=>false);
    vis[0] = true;
    let q = [
        0
    ];
    let ans = 0;
    for(let d = 1; q.length > 0; ++d){
        const t = d * 2;
        const nq = [];
        for (const u of q){
            for (const v of g[u]){
                if (!vis[v]) {
                    vis[v] = true;
                    nq.push(v);
                    ans = Math.max(ans, ((t - 1) / patience[v] | 0) * patience[v] + t + 1);
                }
            }
        }
        q = nq;
    }
    return ans;
}
```

### Go

> 源码：[2039 The Time When the Network Becomes Idle.go](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.go)

```go
// @desc see:https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/

func networkBecomesIdle(edges [][]int, patience []int) (ans int) {
	n := len(patience)
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	q := []int{0}
	vis := make([]bool, n)
	vis[0] = true
	for d := 1; len(q) > 0; d++ {
		t := d * 2
		for i := len(q); i > 0; i-- {
			u := q[0]
			q = q[1:]
			for _, v := range g[u] {
				if !vis[v] {
					vis[v] = true
					q = append(q, v)
					ans = max(ans, (t-1)/patience[v]*patience[v]+t+1)
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2039 The Time When the Network Becomes Idle.rs](./2039%20The%20Time%20When%20the%20Network%20Becomes%20Idle.rs)

```rust
// @desc see:https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/

use std::collections::VecDeque;
use std::mem;
use std::num::NonZeroU32;

impl Solution {
    pub fn network_becomes_idle(edges: Vec<Vec<i32>>, patience: Vec<i32>) -> i32 {
        let mut graph = vec![Vec::new(); patience.len()].into_boxed_slice();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from.cast_unsigned();
            let to = to.cast_unsigned();

            graph[from as usize].push(to);
            graph[to as usize].push(from);
        }

        let mut states = patience;
        let mut queue = VecDeque::from([0_u32]);
        let mut double_distance = 0_u32;
        let mut distance_minus_1 = u32::MAX;
        let mut result = 0_u32;

        loop {
            double_distance += 4;
            distance_minus_1 = distance_minus_1.wrapping_add(2);

            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                for &neighbor in &graph[node as usize] {
                    if let Some(patience) = NonZeroU32::new(mem::take(&mut states[neighbor as usize]).cast_unsigned()) {
                        result = result.max(double_distance - distance_minus_1 % patience);

                        queue.push_back(neighbor);
                    }
                }
            }

            if queue.is_empty() {
                break;
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2039](https://leetcode.cn/problems/the-time-when-the-network-becomes-idle/description/) · [LeetCode #2039](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/)。
