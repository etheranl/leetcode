# [1761. 一个图中连通三元组的最小度数 (Minimum Degree of a Connected Trio in a Graph)](https://leetcode.cn/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/) | 源码：[JavaScript](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.js) · [Go](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.go) · [Rust](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.rs)

## 题目描述

<p>给你一个无向图，整数 <code>n</code> 表示图中节点的数目，<code>edges</code> 数组表示图中的边，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> ，表示 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code><sub> </sub>之间有一条无向边。</p>

<p>一个 <strong>连通三元组</strong> 指的是 <strong>三个</strong> 节点组成的集合且这三个点之间 <strong>两两</strong> 有边。</p>

<p><strong>连通三元组的度数</strong> 是所有满足此条件的边的数目：一个顶点在这个三元组内，而另一个顶点不在这个三元组内。</p>

<p>请你返回所有连通三元组中度数的 <strong>最小值</strong> ，如果图中没有连通三元组，那么返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/trios1.png" style="width: 388px; height: 164px;" />
<pre>
<b>输入：</b>n = 6, edges = [[1,2],[1,3],[3,2],[4,1],[5,2],[3,6]]
<b>输出：</b>3
<b>解释：</b>只有一个三元组 [1,2,3] 。构成度数的边在上图中已被加粗。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/trios2.png" style="width: 388px; height: 164px;" />
<pre>
<b>输入：</b>n = 7, edges = [[1,3],[4,1],[4,3],[2,5],[5,6],[6,7],[7,5],[2,6]]
<b>输出：</b>0
<b>解释：</b>有 3 个三元组：
1) [1,4,3]，度数为 0 。
2) [2,5,6]，度数为 2 。
3) [5,6,7]，度数为 2 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 400</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 <= edges.length <= n * (n-1) / 2</code></li>
	<li><code>1 <= u<sub>i</sub>, v<sub>i</sub> <= n</code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li>图中没有重复的边。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 连通三元组的度为三结点度数之和减 $6$。图规模允许 $O(n^3)$ 枚举三角形。
>
> 邻接矩阵判边、 $\textit{deg}$ 存度数。枚举 $i<j<k$ 且三边都在时更新 $\textit{deg}[i]+\textit{deg}[j]+\textit{deg}[k]-6$。无三角形则返回 $-1$。

我们先将所有边存入邻接矩阵 $g$ 中，再将每个节点的度数存入数组 $\textit{deg}$ 中。初始化答案 $\textit{ans}=+\infty$。

然后枚举所有的三元组 $(i, j, k)$，其中 $i \lt j \lt k$，如果 $g[i][j] = g[j][k] = g[i][k] = 1$，则说明这三个节点构成了一个连通三元组，此时更新答案为 $\textit{ans} = \min(\textit{ans}, \textit{deg}[i] + \textit{deg}[j] + \textit{deg}[k] - 6)$。

枚举完所有的三元组后，如果答案仍然为 $+\infty$，说明图中不存在连通三元组，返回 $-1$，否则返回答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> The degree of a trio is the sum of the three vertex degrees minus $6$. The graph is small enough to enumerate triangles in $O(n^3)$.
>
> An adjacency matrix tests edges and $\textit{deg}$ stores degrees. For $i<j<k$ with all three edges, update $\textit{deg}[i]+\textit{deg}[j]+\textit{deg}[k]-6$. Return $-1$ if none exist.

We first store all edges in the adjacency matrix $g$, and then store the degree of each node in the array $\textit{deg}$. Initialize the answer $\textit{ans} = +\infty$.

Then enumerate all triplets $(i, j, k)$, where $i \lt j \lt k$. If $g[i][j] = g[j][k] = g[i][k] = 1$, it means these three nodes form a connected trio. In this case, update the answer to $\textit{ans} = \min(\textit{ans}, \textit{deg}[i] + \textit{deg}[j] + \textit{deg}[k] - 6)$.

After enumerating all triplets, if the answer is still $+\infty$, it means there is no connected trio in the graph, return $-1$. Otherwise, return the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与边集 edges"]) --> A["构建邻接矩阵 g 与度数数组 deg"]
    A --> B["三重循环枚举 i 小于 j 小于 k"]
    B --> C{"(i,j)、(j,k)、(i,k) 三边均存在?"}
    C -->|"是"| D["计算 deg[i]+deg[j]+deg[k]-6 并更新最小值"]
    C -->|"否"| E["跳过非连通三元组"]
    D --> Z(["无三元组返回 -1，否则返回最小度数"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1761 Minimum Degree of a Connected Trio in a Graph.js](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function minTrioDegree(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(false));
    const deg = Array(n).fill(0);
    for (let [u, v] of edges){
        u--;
        v--;
        g[u][v] = g[v][u] = true;
        ++deg[u];
        ++deg[v];
    }
    let ans = Infinity;
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            if (g[i][j]) {
                for(let k = j + 1; k < n; ++k){
                    if (g[i][k] && g[j][k]) {
                        ans = Math.min(ans, deg[i] + deg[j] + deg[k] - 6);
                    }
                }
            }
        }
    }
    return ans === Infinity ? -1 : ans;
}
```

### Go

> 源码：[1761 Minimum Degree of a Connected Trio in a Graph.go](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/

func minTrioDegree(n int, edges [][]int) int {
	g := make([][]bool, n)
	deg := make([]int, n)
	for i := range g {
		g[i] = make([]bool, n)
	}
	for _, e := range edges {
		u, v := e[0]-1, e[1]-1
		g[u][v], g[v][u] = true, true
		deg[u]++
		deg[v]++
	}
	ans := 1 << 30
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			if g[i][j] {
				for k := j + 1; k < n; k++ {
					if g[i][k] && g[j][k] {
						ans = min(ans, deg[i]+deg[j]+deg[k]-6)
					}
				}
			}
		}
	}
	if ans == 1<<30 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1761 Minimum Degree of a Connected Trio in a Graph.rs](./1761%20Minimum%20Degree%20of%20a%20Connected%20Trio%20in%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/

impl Solution {
    pub fn min_trio_degree(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();
        let mut matrix = vec![false; n * n].into_boxed_slice();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from as u16 - 1;
            let to = to as u16 - 1;

            graph[usize::from(from)].push(to);
            graph[usize::from(to)].push(from);
            matrix[n * usize::from(from) + usize::from(to)] = true;
            matrix[n * usize::from(to) + usize::from(from)] = true;
        }

        let mut result = usize::MAX / 2;

        for (x, x_neighbors) in (0..).zip(&*graph) {
            if x_neighbors.len() < result + 2 {
                for &y in x_neighbors {
                    let y_neighbors = &graph[usize::from(y)];

                    if x_neighbors.len() + y_neighbors.len() < result + 4 {
                        for &z in y_neighbors {
                            if matrix[n * x + usize::from(z)] {
                                result =
                                    result.min(x_neighbors.len() + y_neighbors.len() + graph[usize::from(z)].len() - 6);
                            }
                        }
                    }
                }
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
- 题目来源：[力扣中文 #1761](https://leetcode.cn/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/) · [LeetCode #1761](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/description/)。
