# [1443. 收集树上所有苹果的最少时间 (Minimum Time to Collect All Apples in a Tree)](https://leetcode.cn/problems/minimum-time-to-collect-all-apples-in-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-collect-all-apples-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/) | 源码：[JavaScript](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.js) · [Go](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.go) · [Rust](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.rs)

## 题目描述

<p>给你一棵有&nbsp;<code>n</code>&nbsp;个节点的无向树，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n-1</code>&nbsp;，它们中有一些节点有苹果。通过树上的一条边，需要花费 1 秒钟。你从&nbsp;<strong>节点 0&nbsp;</strong>出发，请你返回最少需要多少秒，可以收集到所有苹果，并回到节点 0 。</p>

<p>无向树的边由&nbsp;<code>edges</code>&nbsp;给出，其中&nbsp;<code>edges[i] = [from<sub>i</sub>, to<sub>i</sub>]</code>&nbsp;，表示有一条边连接&nbsp;<code>from</code>&nbsp;和&nbsp;<code>to<sub>i</sub></code> 。除此以外，还有一个布尔数组&nbsp;<code>hasApple</code> ，其中&nbsp;<code>hasApple[i] = true</code>&nbsp;代表节点&nbsp;<code>i</code>&nbsp;有一个苹果，否则，节点&nbsp;<code>i</code>&nbsp;没有苹果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong><img alt="" src="./images/min_time_collect_apple_1.png" style="height: 212px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,true,false,true,true,false]
<strong>输出：</strong>8 
<strong>解释：</strong>上图展示了给定的树，其中红色节点表示有苹果。一个能收集到所有苹果的最优方案由绿色箭头表示。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong><img alt="" src="./images/min_time_collect_apple_2.png" style="height: 212px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,true,false,false,true,false]
<strong>输出：</strong>6
<strong>解释：</strong>上图展示了给定的树，其中红色节点表示有苹果。一个能收集到所有苹果的最优方案由绿色箭头表示。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,false,false,false,false,false]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>&nbsp;&lt; b<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
	<li><code>hasApple.length == n</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 必须从 $0$ 出发收集全部苹果并返回，每条边走两次（去和回）。 $n\le 10^5$，只能一遍 DFS。
>
> 子树内若既无苹果、子孙也不需继续走，则不必进入。对孩子递归得到的边权（进入该孩子记 $2$）求和，仅当本节点有苹果或子树代价非零时，才把进入边的代价加上返回。根的进入代价为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We start at $0$, collect every apple, and return, so each used edge is traversed twice. $n\le 10^5$ allows one DFS.
>
> A subtree with no apple and no further work can be skipped. Sum the children's costs (entering a child costs $2$), and add the incoming edge only if this node has an apple or a child contributed a positive cost. The root's incoming cost is $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与苹果标记 hasApple"]) --> A["构建无向邻接表 g，从根 0 启动 DFS"]
    A --> B["递归计算当前节点各子树的收集耗时之和 t"]
    B --> C{"t 大于 0 或当前节点 hasApple 为真?"}
    C -->|"是（需访问该分支）"| D["若非根节点，向上返回耗时 t + 2（往返边权）"]
    C -->|"否（空子树）"| E["剪枝无需进入，向上返回 0"]
    D --> Z(["根节点返回的 t 即最少收集时间"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1443 Minimum Time to Collect All Apples in a Tree.js](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {boolean[]} hasApple
 * @return {number}
 */
function minTime(n, edges, hasApple) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const cost = Array(n).fill(0);
    const stk = [
        [
            0,
            -1,
            0
        ]
    ];
    while(stk.length){
        const [u, fa, state] = stk.pop();
        if (state === 0) {
            stk.push([
                u,
                fa,
                1
            ]);
            for (const v of g[u]){
                if (v !== fa) {
                    stk.push([
                        v,
                        u,
                        0
                    ]);
                }
            }
        } else {
            let next = 0;
            for (const v of g[u]){
                if (v !== fa) {
                    next += cost[v];
                }
            }
            if (hasApple[u] || next > 0) {
                cost[u] = next + (u === 0 ? 0 : 2);
            }
        }
    }
    return cost[0];
}
```

### Go

> 源码：[1443 Minimum Time to Collect All Apples in a Tree.go](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/

func minTime(n int, edges [][]int, hasApple []bool) int {
	vis := make([]bool, n)
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	var dfs func(int, int) int
	dfs = func(u, cost int) int {
		if vis[u] {
			return 0
		}
		vis[u] = true
		nxt := 0
		for _, v := range g[u] {
			nxt += dfs(v, 2)
		}
		if !hasApple[u] && nxt == 0 {
			return 0
		}
		return cost + nxt
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[1443 Minimum Time to Collect All Apples in a Tree.rs](./1443%20Minimum%20Time%20to%20Collect%20All%20Apples%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/

impl Solution {
    fn dfs(graph: &[(Vec<usize>, bool)], parent: usize, node: usize) -> i32 {
        let (neighbors, has_apple) = &graph[node];
        let has_apple = *has_apple;
        let mut total_cost = 0;

        for &neighbor in neighbors {
            if neighbor != parent {
                total_cost += Self::dfs(graph, node, neighbor);
            }
        }

        if !has_apple && total_cost == 0 {
            0
        } else {
            total_cost + 2
        }
    }

    pub fn min_time(n: i32, edges: Vec<Vec<i32>>, has_apple: Vec<bool>) -> i32 {
        let _ = n;

        let mut graph = has_apple
            .into_iter()
            .map(|has_apple| (Vec::new(), has_apple))
            .collect::<Vec<_>>();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from as usize;
            let to = to as usize;

            graph[from].0.push(to);
            graph[to].0.push(from);
        }

        let graph = graph.as_slice();
        let mut result = 0;

        for &neighbor in &graph[0].0 {
            result += Self::dfs(graph, 0, neighbor);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1443](https://leetcode.cn/problems/minimum-time-to-collect-all-apples-in-a-tree/description/) · [LeetCode #1443](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/)。
