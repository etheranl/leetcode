# [2685. 统计完全连通分量的数量 (Count the Number of Complete Components)](https://leetcode.cn/problems/count-the-number-of-complete-components/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-complete-components/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-complete-components/description/) | 源码：[JavaScript](./2685%20Count%20the%20Number%20of%20Complete%20Components.js) · [Go](./2685%20Count%20the%20Number%20of%20Complete%20Components.go) · [Rust](./2685%20Count%20the%20Number%20of%20Complete%20Components.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 。现有一个包含 <code>n</code> 个顶点的 <strong>无向</strong> 图，顶点按从 <code>0</code> 到 <code>n - 1</code> 编号。给你一个二维整数数组 <code>edges</code> 其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示顶点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条 <strong>无向</strong> 边。</p>

<p>返回图中 <strong>完全连通分量</strong> 的数量。</p>

<p>如果在子图中任意两个顶点之间都存在路径，并且子图中没有任何一个顶点与子图外部的顶点共享边，则称其为 <strong>连通分量</strong> 。</p>

<p>如果连通分量中每对节点之间都存在一条边，则称其为 <strong>完全连通分量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/screenshot-from-2023-04-11-23-31-23.png" style="width: 671px; height: 270px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 6, edges = [[0,1],[0,2],[1,2],[3,4]]
<strong>输出：</strong>3
<strong>解释：</strong>如上图所示，可以看到此图所有分量都是完全连通分量。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/screenshot-from-2023-04-11-23-32-00.png" style="width: 671px; height: 270px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 6, edges = [[0,1],[0,2],[1,2],[3,4],[3,5]]
<strong>输出：</strong>1
<strong>解释：</strong>包含节点 0、1 和 2 的分量是完全连通分量，因为每对节点之间都存在一条边。
包含节点 3 、4 和 5 的分量不是完全连通分量，因为节点 4 和 5 之间不存在边。
因此，在图中完全连接分量的数量是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>0 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>不存在重复的边</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 完全连通分量要求块内任意两点都有边。枚举块后再两两检查边， $n \le 50$ 尚可，但一遍 DFS 已能同时得到点数与边数。
>
> 无向图中边被两端各计一次，故完全图满足 $x(x-1)=y$。对每个未访问点 DFS 累加 $(x,y)$ 并检验该等式。

我们先根据题目给定的边建立一个邻接表 $g$，其中 $g[i]$ 表示顶点 $i$ 的邻接点集合。

然后我们从 $0$ 开始遍历所有顶点，如果当前顶点没有被访问过，我们就从当前顶点开始进行深度优先搜索，统计当前连通分量的顶点数 $x$ 和边数 $y$。如果 $\frac{x(x-1)}{2} = y$，那么当前连通分量就是完全连通分量，我们将答案加一。

最后我们返回答案即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是顶点数和边数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A complete component has every pair joined. Checking all pairs after listing a component works for $n \le 50$, but one DFS already yields the vertex and edge counts.
>
> Each undirected edge is counted twice, so a clique satisfies $x(x-1)=y$. DFS from every unseen vertex accumulates $(x,y)$ and tests that identity.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顶点数 n 与边集 edges"]) --> A["建立无向图邻接表 g 与访问集合 visited"]
    A --> B["枚举未访问顶点启动 DFS"]
    B --> C["累加连通分量点数 x 与出边总数 y"]
    C --> D{"满足完全图条件 x·(x - 1) == y?"}
    D -->|"是"| E["完全连通分量计数加一"]
    D -->|"否"| F["跳过并检查下一未访问顶点"]
    E --> Z(["遍历结束返回总计数"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2685 Count the Number of Complete Components.js](./2685%20Count%20the%20Number%20of%20Complete%20Components.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-complete-components/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countCompleteComponents = function(n, edges) {
  const adjacencyList = Array.from({ length: n }, () => new Set());
  edges.forEach(([a, b]) => {
    adjacencyList[a].add(b);
    adjacencyList[b].add(a);
  });

  const visited = new Set();
  let result = 0;

  function exploreComponent(vertex) {
    const component = new Set([vertex]);
    const queue = [vertex];
    visited.add(vertex);

    while (queue.length) {
      const current = queue.shift();
      adjacencyList[current].forEach(neighbor => {
        if (!visited.has(neighbor)) {
          component.add(neighbor);
          queue.push(neighbor);
          visited.add(neighbor);
        }
      });
    }
    return component;
  }

  function isComplete(component) {
    const size = component.size;
    return [...component].every(vertex =>
      adjacencyList[vertex].size === size - 1
        && [...adjacencyList[vertex]].every(neighbor => component.has(neighbor))
    );
  }

  for (let vertex = 0; vertex < n; vertex++) {
    if (!visited.has(vertex)) {
      const component = exploreComponent(vertex);
      if (isComplete(component)) result++;
    }
  }

  return result;
};
```

### Go

> 源码：[2685 Count the Number of Complete Components.go](./2685%20Count%20the%20Number%20of%20Complete%20Components.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-complete-components/description/

func countCompleteComponents(n int, edges [][]int) (ans int) {
	g := make([][]int, n)
	vis := make([]bool, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	var dfs func(int) (int, int)
	dfs = func(i int) (int, int) {
		vis[i] = true
		x, y := 1, len(g[i])
		for _, j := range g[i] {
			if !vis[j] {
				a, b := dfs(j)
				x += a
				y += b
			}
		}
		return x, y
	}
	for i := range vis {
		if !vis[i] {
			a, b := dfs(i)
			if a*(a-1) == b {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2685 Count the Number of Complete Components.rs](./2685%20Count%20the%20Number%20of%20Complete%20Components.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-complete-components/description/

use std::iter;

impl Solution {
    pub fn count_complete_components(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to] = <[_; 2]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

            graph[from as usize].push(to);
            graph[to as usize].push(from);
        }

        let mut seen = vec![false; n].into_boxed_slice();
        let mut stack = Vec::new();
        let mut result = 0;
        let mut group = Vec::new();

        for i in 0..n {
            if let seen_node @ false = &mut seen[i] {
                *seen_node = true;

                let mut node = i;

                loop {
                    for &neighbor in &graph[node] {
                        if let seen_neighbor @ false = &mut seen[neighbor as usize] {
                            *seen_neighbor = true;

                            group.push(neighbor);
                            stack.push(neighbor);
                        }
                    }

                    if let Some(next) = stack.pop() {
                        node = next as _;
                    } else {
                        break;
                    }
                }

                let expected_neighbors = group.len();

                result += i32::from(
                    iter::once(i)
                        .chain(group.iter().copied().map(|node| node as usize))
                        .all(|node| graph[node].len() == expected_neighbors),
                );

                group.clear();
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2685](https://leetcode.cn/problems/count-the-number-of-complete-components/description/) · [LeetCode #2685](https://leetcode.com/problems/count-the-number-of-complete-components/description/)。
