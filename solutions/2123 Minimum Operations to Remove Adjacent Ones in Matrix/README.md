# [2123. 使矩阵中的 1 互不相邻的最小操作数 (Minimum Operations to Remove Adjacent Ones in Matrix) 🔒](https://leetcode.cn/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`数组`、`矩阵`、`Edmonds–Karp 算法`、`Dinic 算法`、`MPM 算法`、`Push-Relabel 算法`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/) | 源码：[JavaScript](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.js) · [Go](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.go) · [Rust](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始&nbsp;</strong>的矩阵 <code>grid</code>。每次操作，你可以把 <code>grid</code>&nbsp;中的 一个&nbsp;<code>1</code> 变成&nbsp;<code>0</code> 。</p>

<p>如果一个矩阵中，没有 <code>1</code> 与其它的 <code>1</code> <strong>四连通</strong>（也就是说所有 <code>1</code> 在上下左右四个方向上不能与其他 <code>1</code> 相邻），那么该矩阵就是 <strong>完全独立</strong> 的。</p>

<p>请返回让&nbsp;<code>grid</code> 成为 <strong>完全独立</strong> 的矩阵的 <em>最小操作数</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img src="./images/image-20211223181501-1.png" style="width: 644px; height: 250px;">
<pre><strong>输入:</strong> grid = [[1,1,0],[0,1,1],[1,1,1]]
<strong>输出:</strong> 3
<strong>解释:</strong> 可以进行三次操作（把 grid[0][1], grid[1][2] 和 grid[2][1] 变成 0）。
操作后的矩阵中的所有的 1 与其它 1 均不相邻，因此矩阵是完全独立的。
</pre>

<p><strong>示例 2:</strong></p>
<img src="./images/image-20211223181518-2.png" style="height: 250px; width: 255px;">
<pre><strong>输入:</strong> grid = [[0,0,0],[0,0,0],[0,0,0]]
<strong>输出:</strong> 0
<strong>解释:</strong> 矩阵中没有 1，此时矩阵也是完全独立的，因此无需操作，返回 0。
</pre>

<p><strong>示例 3:</strong></p>
<img src="./images/image-20211223181817-3.png" style="width: 165px; height: 167px;">
<pre><strong>输入:</strong> grid = [[0,1],[1,0]]
<strong>输出:</strong> 0
<strong>解释:</strong> 矩阵中的所有的 1 与其它 1 均不相邻，已经是完全独立的，因此无需操作，返回 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>grid[i][j]</code> 是&nbsp;<code>0</code>&nbsp;或者&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：匈牙利算法

> **思考**
>
> 每次操作去掉一个 $1$，目标是消灭所有相邻的 $1$ 对，即覆盖全部「相邻 $1$」边的最小点数。网格是二分图：按 $i+j$ 的奇偶分部，相邻格必分属两侧。
>
> 二分图最小点覆盖等于最大匹配。 $1$ 的个数与边数在网格规模下可用匈牙利算法求匹配。
>
> 将奇数格上的 $1$ 连向相邻的 $1$，对每个左侧点寻找增广路，匹配数即为最少操作次数。

我们注意到，如果矩阵中的两个 $1$ 相邻，那么它们一定属于不同的组。因此，我们可以把矩阵中所有的 $1$ 视为点，相邻的两个 $1$ 之间连一条边，构建二分图。

那么，问题可以转化为求二分图最小点覆盖，也即选出最少数目的点来覆盖所有的边。由于二分图的最小点覆盖数等于最大匹配数，因此我们可以使用匈牙利算法求出二分图的最大匹配数。

匈牙利算法的核心思想是，不断地从未匹配的点出发，寻找增广路径，直到没有增广路径为止，就得到了最大匹配。

时间复杂度 $O(mn)$。其中 $n$ 和 $m$ 分别是矩阵中 $1$ 的数目以及边的数目。

## Solution Explanation (English)

### Solution 1: Hungarian Algorithm

> **Thinking**
>
> Each operation removes one $1$, and we must eliminate every adjacent pair of $1$s — a minimum vertex cover of those edges. The grid is bipartite by the parity of $i+j$.
>
> On a bipartite graph the minimum cover equals the maximum matching, which the Hungarian algorithm can compute for this grid size.
>
> Connect each odd-cell $1$ to neighboring $1$s and search augmenting paths; the matching size is the minimum number of operations.

We observe that if two $1$s in the matrix are adjacent, they must belong to different groups. Therefore, we can treat all $1$s in the matrix as vertices, and connect an edge between two adjacent $1$s to construct a bipartite graph.

Then, the problem can be transformed into finding the minimum vertex cover of a bipartite graph, which means selecting the minimum number of vertices to cover all edges. Since the minimum vertex cover of a bipartite graph equals the maximum matching, we can use the Hungarian algorithm to find the maximum matching of the bipartite graph.

The core idea of the Hungarian algorithm is to continuously search for augmenting paths starting from unmatched vertices until no augmenting path exists, which yields the maximum matching.

The time complexity is $O(mn)$, where $n$ and $m$ are the number of $1$s in the matrix and the number of edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 矩阵 grid"]) --> A["按 (i + j) 奇偶将格子为 1 的点划分二分图两部"]
    A --> B["奇数部中每个 1 向四邻 1 连边建邻接表 g"]
    B --> C["初始化 match, 枚举奇数部顶点 DFS 寻找增广路"]
    C --> D{"找到增广路?"}
    D -->|"是"| E["更新 match 配对并使最大匹配数 ans++"]
    D -->|"否"| F["继续下一奇数部顶点"]
    E --> F
    F --> Z(["最小点覆盖等于最大匹配, 返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2123 Minimum Operations to Remove Adjacent Ones in Matrix.js](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/
 */

function minimumOperations(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const match = Array(m * n).fill(-1);
    const vis = new Set();
    const g = new Map();
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if ((i + j) % 2 && grid[i][j]) {
                const x = i * n + j;
                g.set(x, []);
                if (i < m - 1 && grid[i + 1][j]) {
                    g.get(x).push(x + n);
                }
                if (i && grid[i - 1][j]) {
                    g.get(x).push(x - n);
                }
                if (j < n - 1 && grid[i][j + 1]) {
                    g.get(x).push(x + 1);
                }
                if (j && grid[i][j - 1]) {
                    g.get(x).push(x - 1);
                }
            }
        }
    }
    const find = (i)=>{
        for (const j of g.get(i)){
            if (!vis.has(j)) {
                vis.add(j);
                if (match[j] === -1 || find(match[j])) {
                    match[j] = i;
                    return 1;
                }
            }
        }
        return 0;
    };
    let ans = 0;
    for (const i of g.keys()){
        ans += find(i);
        vis.clear();
    }
    return ans;
}
```

### Go

> 源码：[2123 Minimum Operations to Remove Adjacent Ones in Matrix.go](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/

func minimumOperations(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	vis := map[int]bool{}
	match := make([]int, m*n)
	for i := range match {
		match[i] = -1
	}
	g := map[int][]int{}
	for i, row := range grid {
		for j, v := range row {
			if (i+j)&1 == 1 && v == 1 {
				x := i*n + j
				if i < m-1 && grid[i+1][j] == 1 {
					g[x] = append(g[x], x+n)
				}
				if i > 0 && grid[i-1][j] == 1 {
					g[x] = append(g[x], x-n)
				}
				if j < n-1 && grid[i][j+1] == 1 {
					g[x] = append(g[x], x+1)
				}
				if j > 0 && grid[i][j-1] == 1 {
					g[x] = append(g[x], x-1)
				}
			}
		}
	}
	var find func(int) int
	find = func(i int) int {
		for _, j := range g[i] {
			if !vis[j] {
				vis[j] = true
				if match[j] == -1 || find(match[j]) == 1 {
					match[j] = i
					return 1
				}
			}
		}
		return 0
	}
	for i := range g {
		ans += find(i)
		vis = map[int]bool{}
	}
	return
}
```

### Rust

> 源码：[2123 Minimum Operations to Remove Adjacent Ones in Matrix.rs](./2123%20Minimum%20Operations%20to%20Remove%20Adjacent%20Ones%20in%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let total = m * n;
        let mut match_arr = vec![usize::MAX; total];
        let mut g = vec![Vec::new(); total];
        let mut odd_nodes = Vec::new();
        for i in 0..m {
            for j in 0..n {
                if (i + j) & 1 == 1 && grid[i][j] == 1 {
                    let x = i * n + j;
                    odd_nodes.push(x);
                    if i + 1 < m && grid[i + 1][j] == 1 {
                        g[x].push(x + n);
                    }
                    if i > 0 && grid[i - 1][j] == 1 {
                        g[x].push(x - n);
                    }
                    if j + 1 < n && grid[i][j + 1] == 1 {
                        g[x].push(x + 1);
                    }
                    if j > 0 && grid[i][j - 1] == 1 {
                        g[x].push(x - 1);
                    }
                }
            }
        }

        fn find(
            i: usize,
            stamp: usize,
            g: &[Vec<usize>],
            vis: &mut [usize],
            match_arr: &mut [usize],
        ) -> bool {
            for &j in &g[i] {
                if vis[j] != stamp {
                    vis[j] = stamp;
                    if match_arr[j] == usize::MAX || find(match_arr[j], stamp, g, vis, match_arr) {
                        match_arr[j] = i;
                        return true;
                    }
                }
            }
            false
        }

        let mut vis = vec![0usize; total];
        let mut ans = 0;
        for (idx, &i) in odd_nodes.iter().enumerate() {
            if find(i, idx + 1, &g, &mut vis, &mut match_arr) {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2123](https://leetcode.cn/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/) · [LeetCode #2123](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/)。
