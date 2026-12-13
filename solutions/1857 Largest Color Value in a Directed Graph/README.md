# [1857. 有向图中最大颜色值 (Largest Color Value in a Directed Graph)](https://leetcode.cn/problems/largest-color-value-in-a-directed-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`记忆化`、`哈希表`、`字符串`、`动态规划`、`计数`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-color-value-in-a-directed-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/description/) | 源码：[JavaScript](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.js) · [Go](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.go) · [Rust](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.rs)

## 题目描述

<p>给你一个&nbsp;<strong>有向图</strong>&nbsp;，它含有&nbsp;<code>n</code>&nbsp;个节点和 <code>m</code>&nbsp;条边。节点编号从&nbsp;<code>0</code> 到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>给你一个字符串&nbsp;<code>colors</code> ，其中&nbsp;<code>colors[i]</code>&nbsp;是小写英文字母，表示图中第 <code>i</code>&nbsp;个节点的 <b>颜色</b>&nbsp;（下标从 <strong>0</strong>&nbsp;开始）。同时给你一个二维数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[j] = [a<sub>j</sub>, b<sub>j</sub>]</code>&nbsp;表示从节点&nbsp;<code>a<sub>j</sub></code>&nbsp;到节点&nbsp;<code>b<sub>j</sub></code><sub>&nbsp;</sub>有一条&nbsp;<strong>有向边</strong>&nbsp;。</p>

<p>图中一条有效 <strong>路径</strong>&nbsp;是一个点序列&nbsp;<code>x<sub>1</sub> -&gt; x<sub>2</sub> -&gt; x<sub>3</sub> -&gt; ... -&gt; x<sub>k</sub></code>&nbsp;，对于所有&nbsp;<code>1 &lt;= i &lt; k</code>&nbsp;，从&nbsp;<code>x<sub>i</sub></code> 到&nbsp;<code>x<sub>i+1</sub></code>&nbsp;在图中有一条有向边。路径的 <strong>颜色值</strong>&nbsp;是路径中 <strong>出现次数最多</strong> 颜色的节点数目。</p>

<p>请你返回给定图中有效路径里面的&nbsp;<strong>最大颜色值</strong><strong>&nbsp;。</strong>如果图中含有环，请返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/leet1.png" style="width: 400px; height: 182px;" /></p>

<pre>
<b>输入：</b>colors = "abaca", edges = [[0,1],[0,2],[2,3],[3,4]]
<b>输出：</b>3
<b>解释：</b>路径 0 -&gt; 2 -&gt; 3 -&gt; 4 含有 3 个颜色为 "a" 的节点（上图中的红色节点）。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/leet2.png" style="width: 85px; height: 85px;" /></p>

<pre>
<b>输入：</b>colors = "a", edges = [[0,0]]
<b>输出：</b>-1
<b>解释：</b>从 0 到 0 有一个环。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == colors.length</code></li>
	<li><code>m == edges.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>colors</code>&nbsp;只含有小写英文字母。</li>
	<li><code>0 &lt;= a<sub>j</sub>, b<sub>j</sub>&nbsp;&lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序 + 动态规划

> **思考**
>
> 有向图路径上某种颜色出现次数的最大值，若存在环则无解。路径条数指数级， $n,m\le 10^5$，不能枚举路径。
>
> 拓扑序保证每个点在其前驱之后处理。 $dp[i][c]$ 表示到达 $i$ 时颜色 $c$ 的最大次数，沿出边把 $26$ 维取 $\max$ 并加上终点自身颜色。若出队点数不足 $n$ 则有环。

求出每个点的入度，进行拓扑排序。

定义一个二维数组 $dp$，其中 $dp[i][j]$ 表示从起点到 $i$ 点，颜色为 $j$ 的节点数目。

从 $i$ 点出发，遍历所有出边 $i \to j$，更新 $dp[j][k] = \max(dp[j][k], dp[i][k] + (c = k))$，其中 $c$ 是 $j$ 点的颜色。

答案为数组 $dp$ 中的最大值。

如果图中有环，则无法遍历完所有点，返回 $-1$。

时间复杂度 $O((n + m)|\Sigma|)$，空间复杂度 $O(m + n|\Sigma|)$。其中 $|\Sigma|$ 是字母表大小，这里为 $26$，而且 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: Topological Sort + Dynamic Programming

> **Thinking**
>
> We need the maximum count of any single color on a directed path, or $-1$ if a cycle exists. There are exponentially many paths and $n,m\le 10^5$.
>
> A topological order processes a node after all predecessors. $dp[i][c]$ is the best count of color $c$ on a path ending at $i$; we take a coordinate-wise maximum over in-edges and add the node's own color. If fewer than $n$ nodes leave the queue, the graph has a cycle.

Calculate the in-degree of each node and perform a topological sort.

Define a 2D array $dp$, where $dp[i][j]$ represents the number of nodes with color $j$ on the path from the start node to node $i$.

From node $i$, traverse all outgoing edges $i \to j$, and update $dp[j][k] = \max(dp[j][k], dp[i][k] + (c = k))$, where $c$ is the color of node $j$.

The answer is the maximum value in the $dp$ array.

If there is a cycle in the graph, it is impossible to visit all nodes, so return $-1$.

The time complexity is $O((n + m)|\Sigma|)$, and the space complexity is $O(m + n|\Sigma|)$, where $|\Sigma|$ is the size of the alphabet (26 in this case), and $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["建图与入度表, 初始化 dp[n][26]"]) --> A["入度为 0 的节点入队并设自身颜色计数 1"]
    A --> B["弹出节点 u, 访问计数 cnt++, 更新 ans"]
    B --> C["遍历出边 u → v, 沿 26 种颜色取 max 转移到 dp[v]"]
    C --> D["indeg[v] 减 1 为 0 时入队"]
    D --> A
    A -->|"队列为空"| E{"cnt 小于 n (存在环)?"}
    E -->|"是"| F(["返回 -1"])
    E -->|"否"| Z(["返回全局最大颜色值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1857 Largest Color Value in a Directed Graph.js](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-color-value-in-a-directed-graph/description/
 */

/**
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
function largestPathValue(colors, edges) {
    const n = colors.length;
    const indeg = Array(n).fill(0);
    const g = new Map();
    for (const [a, b] of edges){
        if (!g.has(a)) g.set(a, []);
        g.get(a).push(b);
        indeg[b]++;
    }
    const q = [];
    const dp = Array.from({
        length: n
    }, ()=>Array(26).fill(0));
    for(let i = 0; i < n; i++){
        if (indeg[i] === 0) {
            q.push(i);
            const c = colors.charCodeAt(i) - 97;
            dp[i][c]++;
        }
    }
    let cnt = 0;
    let ans = 1;
    while(q.length){
        const i = q.pop();
        cnt++;
        if (g.has(i)) {
            for (const j of g.get(i)){
                indeg[j]--;
                if (indeg[j] === 0) q.push(j);
                const c = colors.charCodeAt(j) - 97;
                for(let k = 0; k < 26; k++){
                    dp[j][k] = Math.max(dp[j][k], dp[i][k] + (c === k ? 1 : 0));
                    ans = Math.max(ans, dp[j][k]);
                }
            }
        }
    }
    return cnt < n ? -1 : ans;
}
```

### Go

> 源码：[1857 Largest Color Value in a Directed Graph.go](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/largest-color-value-in-a-directed-graph/description/

func largestPathValue(colors string, edges [][]int) int {
	n := len(colors)
	g := make([][]int, n)
	indeg := make([]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		indeg[b]++
	}
	q := []int{}
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, 26)
	}
	for i, v := range indeg {
		if v == 0 {
			q = append(q, i)
			c := colors[i] - 'a'
			dp[i][c]++
		}
	}
	cnt := 0
	ans := 1
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		cnt++
		for _, j := range g[i] {
			indeg[j]--
			if indeg[j] == 0 {
				q = append(q, j)
			}
			c := int(colors[j] - 'a')
			for k := 0; k < 26; k++ {
				t := 0
				if c == k {
					t = 1
				}
				dp[j][k] = max(dp[j][k], dp[i][k]+t)
				ans = max(ans, dp[j][k])
			}
		}
	}
	if cnt == n {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[1857 Largest Color Value in a Directed Graph.rs](./1857%20Largest%20Color%20Value%20in%20a%20Directed%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-color-value-in-a-directed-graph/description/

use std::iter;

enum State {
    NotVisited,
    Visiting,
    Visited([u32; 26]),
}

struct Context<'a> {
    graph: &'a [(usize, Vec<u32>)],
    states: &'a mut [State],
}

impl Solution {
    fn unwrap_visited(state: &State) -> &[u32; 26] {
        if let State::Visited(result) = state {
            result
        } else {
            unreachable!()
        }
    }

    fn dfs(context: &mut Context, node: usize) -> bool {
        let (color, children) = &context.graph[node];
        let color = *color;
        let mut max_counts = [0; 26];

        for &child in children {
            let child = child as usize;

            let child_counts = match &mut context.states[child] {
                state @ State::NotVisited => {
                    *state = State::Visiting;

                    if Self::dfs(context, child) {
                        return true;
                    }

                    Self::unwrap_visited(&context.states[child])
                }
                State::Visiting => return true,
                State::Visited(counts) => counts,
            };

            for (count, &max_count) in max_counts.iter_mut().zip(child_counts) {
                *count = (*count).max(max_count);
            }
        }

        max_counts[color] += 1;

        context.states[node] = State::Visited(max_counts);

        false
    }

    pub fn largest_path_value(colors: String, edges: Vec<Vec<i32>>) -> i32 {
        let n = colors.len();

        let mut graph = colors
            .into_bytes()
            .into_iter()
            .map(|color| (usize::from(color - b'a'), Vec::new()))
            .collect::<Box<_>>();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();

            graph[from.cast_unsigned() as usize].1.push(to.cast_unsigned());
        }

        let mut states = iter::repeat_with(|| State::NotVisited).take(n).collect::<Box<_>>();

        let mut context = Context {
            graph: &graph,
            states: &mut states,
        };

        let mut result = 0;

        for node in 0..n {
            if Self::dfs(&mut context, node) {
                return -1;
            }

            for &count in Self::unwrap_visited(&context.states[node]) {
                result = result.max(count);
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
- 题目来源：[力扣中文 #1857](https://leetcode.cn/problems/largest-color-value-in-a-directed-graph/description/) · [LeetCode #1857](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/description/)。
