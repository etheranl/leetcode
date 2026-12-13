# [2065. 最大化一张图中的路径价值 (Maximum Path Quality of a Graph)](https://leetcode.cn/problems/maximum-path-quality-of-a-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-path-quality-of-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/) | 源码：[JavaScript](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.js) · [Go](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.go) · [Rust](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.rs)

## 题目描述

<p>给你一张 <strong>无向</strong>&nbsp;图，图中有 <code>n</code>&nbsp;个节点，节点编号从 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;（<strong>都包括</strong>）。同时给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>values</code>&nbsp;，其中&nbsp;<code>values[i]</code>&nbsp;是第 <code>i</code>&nbsp;个节点的 <strong>价值</strong>&nbsp;。同时给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[j] = [u<sub>j</sub>, v<sub>j</sub>, time<sub>j</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>j</sub></code> 和&nbsp;<code>v<sub>j</sub></code>&nbsp;之间有一条需要&nbsp;<code>time<sub>j</sub></code>&nbsp;秒才能通过的无向边。最后，给你一个整数&nbsp;<code>maxTime</code>&nbsp;。</p>

<p><strong>合法路径</strong>&nbsp;指的是图中任意一条从节点&nbsp;<code>0</code>&nbsp;开始，最终回到节点 <code>0</code>&nbsp;，且花费的总时间 <strong>不超过</strong>&nbsp;<code>maxTime</code> 秒的一条路径。你可以访问一个节点任意次。一条合法路径的 <b>价值</b>&nbsp;定义为路径中 <strong>不同节点</strong>&nbsp;的价值 <strong>之和</strong>&nbsp;（每个节点的价值 <strong>至多</strong>&nbsp;算入价值总和中一次）。</p>

<p>请你返回一条合法路径的 <strong>最大</strong>&nbsp;价值。</p>

<p><strong>注意：</strong>每个节点 <strong>至多</strong>&nbsp;有 <strong>四条</strong>&nbsp;边与之相连。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1drawio.png" style="width: 269px; height: 170px;" /></p>

<pre>
<b>输入：</b>values = [0,32,10,43], edges = [[0,1,10],[1,2,15],[0,3,10]], maxTime = 49
<b>输出：</b>75
<strong>解释：</strong>
一条可能的路径为：0 -&gt; 1 -&gt; 0 -&gt; 3 -&gt; 0 。总花费时间为 10 + 10 + 10 + 10 = 40 &lt;= 49 。
访问过的节点为 0 ，1 和 3 ，最大路径价值为 0 + 32 + 43 = 75 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2drawio.png" style="width: 269px; height: 170px;" /></p>

<pre>
<b>输入：</b>values = [5,10,15,20], edges = [[0,1,10],[1,2,10],[0,3,10]], maxTime = 30
<b>输出：</b>25
<strong>解释：</strong>
一条可能的路径为：0 -&gt; 3 -&gt; 0 。总花费时间为 10 + 10 = 20 &lt;= 30 。
访问过的节点为 0 和 3 ，最大路径价值为 5 + 20 = 25 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ex31drawio.png" style="width: 236px; height: 170px;" /></p>

<pre>
<b>输入：</b>values = [1,2,3,4], edges = [[0,1,10],[1,2,11],[2,3,12],[1,3,13]], maxTime = 50
<b>输出：</b>7
<strong>解释：</strong>
一条可能的路径为：0 -&gt; 1 -&gt; 3 -&gt; 1 -&gt; 0 。总花费时间为 10 + 13 + 13 + 10 = 46 &lt;= 50 。
访问过的节点为 0 ，1 和 3 ，最大路径价值为 1 + 2 + 4 = 7 。</pre>

<p><strong>示例 4：</strong></p>

<p><strong><img alt="" src="./images/ex4drawio.png" style="width: 270px; height: 71px;" /></strong></p>

<pre>
<b>输入：</b>values = [0,1,2], edges = [[1,2,10]], maxTime = 10
<b>输出：</b>0
<b>解释：</b>
唯一一条路径为 0 。总花费时间为 0 。
唯一访问过的节点为 0 ，最大路径价值为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == values.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= values[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 2000</code></li>
	<li><code>edges[j].length == 3 </code></li>
	<li><code>0 &lt;= u<sub>j </sub>&lt; v<sub>j</sub> &lt;= n - 1</code></li>
	<li><code>10 &lt;= time<sub>j</sub>, maxTime &lt;= 100</code></li>
	<li><code>[u<sub>j</sub>, v<sub>j</sub>]</code>&nbsp;所有节点对 <strong>互不相同</strong>&nbsp;。</li>
	<li>每个节点 <strong>至多有四条&nbsp;</strong>边。</li>
	<li>图可能不连通。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> $\textit{maxTime} \le 100$ 且边权 $\ge 10$，从 $0$ 出发的路径至多约 $10$ 条边；度数 $\le 4$，搜索树有限。价值只在结点首次访问时计入，允许重复走边。
>
> DFS 记录当前点、已用时间与累计价值，回到 $0$ 时更新答案。 $\textit{vis}$ 在进入新点时置位、回溯时清除，重复访问不再加分。

我们观察题目的数据范围，可以发现从 $0$ 开始的每条合法路径的边数不超过 $\frac{\textit{maxTime}}{\min(\textit{time}_j)} = \frac{100}{10} = 10$ 条，并且每个节点至多有四条边，所以我们可以直接使用朴素的 DFS 暴力搜索所有合法路径。

我们先将图的边存储在邻接表表 $g$ 中，然后我们设计一个函数 $\textit{dfs}(u, \textit{cost}, \textit{value})$，其中 $u$ 表示当前节点编号，而 $\textit{cost}$ 和 $\textit{value}$ 分别表示当前路径的花费时间和价值。另外，使用一个长度为 $n$ 的数组 $\textit{vis}$ 记录每个节点是否被访问过。初始时，我们将节点 $0$ 标记为已访问。

函数 $\textit{dfs}(u, \textit{cost}, \textit{value})$ 的逻辑如下：

- 如果当前节点编号 $u$ 等于 $0$，表示我们已经回到了起点，那么我们更新答案为 $\max(\textit{ans}, \textit{value})$；
- 遍历当前节点 $u$ 的所有邻居节点 $v$，如果当前路径的花费时间加上边 $(u, v)$ 的时间 $t$ 不超过 $\textit{maxTime}$，那么我们可以选择继续访问节点 $v$；
    - 如果节点 $v$ 已经被访问过，那么我们直接递归调用 $\textit{dfs}(v, \textit{cost} + t, \textit{value})$；
    - 如果节点 $v$ 没有被访问过，我们标记节点 $v$ 为已访问，然后递归调用 $\textit{dfs}(v, \textit{cost} + t, \textit{value} + \textit{values}[v])$，最后恢复节点 $v$ 的访问状态。

在主函数中，我们调用 $\textit{dfs}(0, 0, \textit{values}[0])$，并返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n + m + 4^{\frac{\textit{maxTime}}{\min(\textit{time}_j)}})$，空间复杂度 $O(n + m + \frac{\textit{maxTime}}{\min(\textit{time}_j)})$。其中 $n$ 和 $m$ 分别表示节点数和边数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> $\textit{maxTime} \le 100$ and edge times $\ge 10$, so a walk from $0$ has at most about $10$ edges; degree $\le 4$ keeps the tree small. Value is collected on the first visit; edges may be reused.
>
> DFS tracks node, time, and value, updating the answer whenever it returns to $0$. $\textit{vis}$ is set on first entry and cleared on backtrack so revisits add nothing.

We observe the data range of the problem and find that the number of edges in each valid path starting from $0$ does not exceed $\frac{\textit{maxTime}}{\min(\textit{time}_j)} = \frac{100}{10} = 10$, and each node has at most four edges. Therefore, we can directly use naive DFS to brute-force search all valid paths.

First, we store the edges of the graph in the adjacency list $g$. Then, we design a function $\textit{dfs}(u, \textit{cost}, \textit{value})$, where $u$ represents the current node number, and $\textit{cost}$ and $\textit{value}$ respectively represent the cost time and value of the current path. Additionally, we use an array $\textit{vis}$ of length $n$ to record whether each node has been visited. Initially, we mark node $0$ as visited.

The logic of the function $\textit{dfs}(u, \textit{cost}, \textit{value})$ is as follows:

- If the current node number $u$ equals $0$, it means we have returned to the starting point, so we update the answer to $\max(\textit{ans}, \textit{value})$;
- For each neighbor node $v$ of the current node $u$, if the current path's cost time plus the time $t$ of the edge $(u, v)$ does not exceed $\textit{maxTime}$, then we can choose to continue visiting node $v$;
    - If node $v$ has already been visited, we directly recursively call $\textit{dfs}(v, \textit{cost} + t, \textit{value})$;
    - If node $v$ has not been visited, we mark node $v$ as visited, then recursively call $\textit{dfs}(v, \textit{cost} + t, \textit{value} + \textit{values}[v])$, and finally restore the visit status of node $v$.

In the main function, we call $\textit{dfs}(0, 0, \textit{values}[0])$ and return the answer $\textit{ans}$.

The time complexity is $O(n + m + 4^{\frac{\textit{maxTime}}{\min(\textit{time}_j)}})$, and the space complexity is $O(n + m + \frac{\textit{maxTime}}{\min(\textit{time}_j)})$, where $n$ and $m$ respectively represent the number of nodes and edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点价值 values, 边 edges 与 maxTime"]) --> A["建无向带权邻接表 g, 初始化 ans 与 vis[0]"]
    A --> B["DFS 遍历当前点 u, 已用时间 cost 与价值 val"]
    B --> C{"当前点 u == 0?"}
    C -->|"是"| D["用 val 更新最大价值 ans"]
    C -->|"否"| E["枚举相邻节点 v 与边权 t"]
    D --> E
    E --> F{"cost + t ≤ maxTime?"}
    F -->|"是"| G["若 v 未访问则加 values[v] 后递归, 回溯恢复状态"]
    F -->|"否"| E
    G --> B
    B -->|"搜索完毕"| Z(["返回最大路径价值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2065 Maximum Path Quality of a Graph.js](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/
 */

/**
 * @param {number[]} values
 * @param {number[][]} edges
 * @param {number} maxTime
 * @return {number}
 */
function maximalPathQuality(values, edges, maxTime) {
    const n = values.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, t] of edges){
        g[u].push([
            v,
            t
        ]);
        g[v].push([
            u,
            t
        ]);
    }
    const vis = Array(n).fill(false);
    vis[0] = true;
    let ans = 0;
    const dfs = (u, cost, value)=>{
        if (u === 0) {
            ans = Math.max(ans, value);
        }
        for (const [v, t] of g[u]){
            if (cost + t <= maxTime) {
                if (vis[v]) {
                    dfs(v, cost + t, value);
                } else {
                    vis[v] = true;
                    dfs(v, cost + t, value + values[v]);
                    vis[v] = false;
                }
            }
        }
    };
    dfs(0, 0, values[0]);
    return ans;
}
```

### Go

> 源码：[2065 Maximum Path Quality of a Graph.go](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/

func maximalPathQuality(values []int, edges [][]int, maxTime int) (ans int) {
	n := len(values)
	g := make([][][2]int, n)
	for _, e := range edges {
		u, v, t := e[0], e[1], e[2]
		g[u] = append(g[u], [2]int{v, t})
		g[v] = append(g[v], [2]int{u, t})
	}
	vis := make([]bool, n)
	vis[0] = true
	var dfs func(u, cost, value int)
	dfs = func(u, cost, value int) {
		if u == 0 {
			ans = max(ans, value)
		}
		for _, e := range g[u] {
			v, t := e[0], e[1]
			if cost+t <= maxTime {
				if vis[v] {
					dfs(v, cost+t, value)
				} else {
					vis[v] = true
					dfs(v, cost+t, value+values[v])
					vis[v] = false
				}
			}
		}
	}
	dfs(0, 0, values[0])
	return
}
```

### Rust

> 源码：[2065 Maximum Path Quality of a Graph.rs](./2065%20Maximum%20Path%20Quality%20of%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Node {
    value: u32,
    children: [u16; 4],
    children_distances: [u8; 4],
    children_length: u8,
    distance: u8,
}

struct Item {
    distance: u8,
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
        other.distance.cmp(&self.distance)
    }
}

struct ContextMut {
    used_nodes: Vec<u16>,
    result: u32,
}

impl Solution {
    fn dfs(nodes: &[Node], context_mut: &mut ContextMut, node: &Node, budget_time: u8, quality: u32) {
        for (&child, &edge_time) in node
            .children
            .iter()
            .zip(&node.children_distances)
            .take(usize::from(node.children_length))
        {
            let child_node = &nodes[usize::from(child)];

            if budget_time >= edge_time + child_node.distance {
                if child == 0 {
                    context_mut.result = context_mut.result.max(quality);
                }

                let (need_to_pop, child_quality) = if context_mut.used_nodes.contains(&child) {
                    (false, quality)
                } else {
                    context_mut.used_nodes.push(child);

                    (true, quality + child_node.value)
                };

                Self::dfs(nodes, context_mut, child_node, budget_time - edge_time, child_quality);

                if need_to_pop {
                    context_mut.used_nodes.pop();
                }
            }
        }
    }

    pub fn maximal_path_quality(values: Vec<i32>, edges: Vec<Vec<i32>>, max_time: i32) -> i32 {
        let max_time = max_time as u8;

        let mut nodes = values
            .into_iter()
            .map(|value| Node {
                value: value.cast_unsigned(),
                children: [0; 4],
                children_distances: [0; 4],
                children_length: 0,
                distance: max_time,
            })
            .collect::<Vec<_>>();

        for edge in edges {
            let [from, to, time] = <[_; 3]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

            for (from, to) in [(from, to), (to, from)] {
                let from_node = &mut nodes[from as usize];

                from_node.children[usize::from(from_node.children_length)] = to as _;
                from_node.children_distances[usize::from(from_node.children_length)] = time as _;
                from_node.children_length += 1;
            }
        }

        nodes[0].distance = 0;

        let mut queue = BinaryHeap::new();
        let mut item = Item { distance: 0, node: 0 };
        let mut children_buffer;
        let mut children_distance_buffer;

        'outer: loop {
            let node = &nodes[usize::from(item.node)];

            children_buffer = node.children;
            children_distance_buffer = node.children_distances;

            for (&child, &time) in children_buffer
                .iter()
                .zip(&children_distance_buffer)
                .take(usize::from(node.children_length))
            {
                let candidate = item.distance + time;

                if candidate < max_time {
                    let child_node = &mut nodes[usize::from(child)];

                    if candidate < child_node.distance {
                        child_node.distance = candidate;

                        queue.push(Item {
                            distance: candidate,
                            node: child,
                        });
                    }
                }
            }

            loop {
                if let Some(next) = queue.pop() {
                    if next.distance == nodes[usize::from(next.node)].distance {
                        item = next;

                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        let node = nodes.first().unwrap();

        let mut context_mut = ContextMut {
            used_nodes: vec![0],
            result: node.value,
        };

        Self::dfs(&nodes, &mut context_mut, node, max_time, node.value);

        context_mut.result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2065](https://leetcode.cn/problems/maximum-path-quality-of-a-graph/description/) · [LeetCode #2065](https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/)。
