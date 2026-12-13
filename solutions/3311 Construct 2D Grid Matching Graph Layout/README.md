# [3311. 构造符合图结构的二维矩阵 (Construct 2D Grid Matching Graph Layout)](https://leetcode.cn/problems/construct-2d-grid-matching-graph-layout/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-2d-grid-matching-graph-layout/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/) | 源码：[JavaScript](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.js) · [Go](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.go) · [Rust](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，它表示一棵 <code>n</code>&nbsp;个节点的 <strong>无向</strong>&nbsp;图，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>请你构造一个二维矩阵，满足以下条件：</p>

<ul>
	<li>矩阵中每个格子 <strong>一一对应</strong> 图中&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;的所有节点。</li>
	<li>矩阵中两个格子相邻（<strong>横</strong>&nbsp;的或者 <strong>竖</strong>&nbsp;的）<strong>当且仅当</strong> 它们对应的节点在&nbsp;<code>edges</code>&nbsp;中有边连接。</li>
</ul>

<p>题目保证&nbsp;<code>edges</code>&nbsp;可以构造一个满足上述条件的二维矩阵。</p>

<p>请你返回一个符合上述要求的二维整数数组，如果存在多种答案，返回任意一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, edges = [[0,1],[0,2],[1,3],[2,3]]</span></p>

<p><span class="example-io"><b>输出：</b>[[3,1],[2,0]]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-from-2024-08-11-14-07-59.png" style="width: 133px; height: 92px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5, edges = [[0,1],[1,3],[2,3],[2,4]]</span></p>

<p><strong>输出：</strong><span class="example-io">[[4,2,3,1,0]]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-from-2024-08-11-14-06-02.png" style="width: 325px; height: 50px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 9, edges = [[0,1],[0,4],[0,5],[1,7],[2,3],[2,4],[2,5],[3,6],[4,6],[4,7],[6,8],[7,8]]</span></p>

<p><span class="example-io"><b>输出：</b>[[8,6,3],[7,4,2],[1,0,5]]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-from-2024-08-11-14-06-38.png" style="width: 198px; height: 133px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>图中的边互不相同。</li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;可以形成一个符合上述条件的二维矩阵。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 输入保证是网格图。 $n \le 5 \times 10^4$，不能回溯填格。度数刻画位置： $1$ 度为单行端点， $2$ 度为角落或单行内部， $3$ 度为边界， $4$ 度为内部。
>
> 先按度数构造第一行：存在 $1$ 度则整图是一行；否则从 $2$ 度角落沿「度数小于 $4$」的边走出第一行。
>
> 此后每一行由上一行各点尚未访问的邻居唯一确定，逐行铺满即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The graph is promised to be a grid. With $n \le 5 \times 10^4$ we cannot backtrack. Degree identifies the role of a vertex: $1$ is an endpoint of a single row, $2$ is a corner or an interior of a $1 \times n$ grid, $3$ is a border, and $4$ is interior.
>
> The first row is recovered from degrees: a degree-$1$ vertex means the whole grid is one row; otherwise we walk from a degree-$2$ corner along vertices of degree less than $4$.
>
> Each later row is the unique unused neighbor of the previous row, so we fill the grid row by row.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与边列表 edges"]) --> A["建邻接表并记录各度数对应的代表节点"]
    A --> B{"存在度数为 1 的端点?"}
    B -->|"是"| C["第一行仅包含该 1 度节点"]
    B -->|"否"| D["从度 2 角落沿度数小于 4 的邻居走出第一行"]
    C --> E["标记首行节点已访问"]
    D --> E
    E --> F["逐行遍历上一行节点，取其未访问邻居构成下一行"]
    F --> Z(["填满全部节点后返回二维矩阵"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3311 Construct 2D Grid Matching Graph Layout.js](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
function constructGridLayout(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const deg = Array(5).fill(-1);
    for(let x = 0; x < n; x++){
        deg[g[x].length] = x;
    }
    let row = [];
    if (deg[1] !== -1) {
        row.push(deg[1]);
    } else if (deg[4] === -1) {
        let x = deg[2];
        for (const y of g[x]){
            if (g[y].length === 2) {
                row.push(x, y);
                break;
            }
        }
    } else {
        let x = deg[2];
        row.push(x);
        let pre = x;
        x = g[x][0];
        while(g[x].length > 2){
            row.push(x);
            for (const y of g[x]){
                if (y !== pre && g[y].length < 4) {
                    pre = x;
                    x = y;
                    break;
                }
            }
        }
        row.push(x);
    }
    const ans = [
        row
    ];
    const vis = Array(n).fill(false);
    const rowSize = row.length;
    for(let i = 0; i < Math.floor(n / rowSize) - 1; i++){
        for (const x of row){
            vis[x] = true;
        }
        const nxt = [];
        for (const x of row){
            for (const y of g[x]){
                if (!vis[y]) {
                    nxt.push(y);
                    break;
                }
            }
        }
        ans.push(nxt);
        row = nxt;
    }
    return ans;
}
```

### Go

> 源码：[3311 Construct 2D Grid Matching Graph Layout.go](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.go)

```go
// @desc see:https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/

func constructGridLayout(n int, edges [][]int) [][]int {
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}

	deg := make([]int, 5)
	for i := range deg {
		deg[i] = -1
	}

	for x := 0; x < n; x++ {
		deg[len(g[x])] = x
	}

	var row []int
	if deg[1] != -1 {
		row = append(row, deg[1])
	} else if deg[4] == -1 {
		x := deg[2]
		for _, y := range g[x] {
			if len(g[y]) == 2 {
				row = append(row, x, y)
				break
			}
		}
	} else {
		x := deg[2]
		row = append(row, x)
		pre := x
		x = g[x][0]
		for len(g[x]) > 2 {
			row = append(row, x)
			for _, y := range g[x] {
				if y != pre && len(g[y]) < 4 {
					pre = x
					x = y
					break
				}
			}
		}
		row = append(row, x)
	}

	ans := [][]int{row}
	vis := make([]bool, n)
	rowSize := len(row)
	for i := 0; i < n/rowSize-1; i++ {
		for _, x := range row {
			vis[x] = true
		}
		nxt := []int{}
		for _, x := range row {
			for _, y := range g[x] {
				if !vis[y] {
					nxt = append(nxt, y)
					break
				}
			}
		}
		ans = append(ans, nxt)
		row = nxt
	}

	return ans
}
```

### Rust

> 源码：[3311 Construct 2D Grid Matching Graph Layout.rs](./3311%20Construct%202D%20Grid%20Matching%20Graph%20Layout.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/

impl Solution {
    pub fn construct_grid_layout(n: i32, edges: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let mut deg = [None; 5];
        for (x, adj) in g.iter().enumerate() {
            deg[adj.len()] = Some(x);
        }

        let mut row = Vec::new();
        if let Some(x) = deg[1] {
            row.push(x);
        } else if deg[4].is_none() {
            let x = deg[2].unwrap();
            for &y in &g[x] {
                if g[y].len() == 2 {
                    row.push(x);
                    row.push(y);
                    break;
                }
            }
        } else {
            let mut x = deg[2].unwrap();
            row.push(x);
            let mut pre = x;
            x = g[x][0];
            while g[x].len() > 2 {
                row.push(x);
                for &y in &g[x] {
                    if y != pre && g[y].len() < 4 {
                        pre = x;
                        x = y;
                        break;
                    }
                }
            }
            row.push(x);
        }

        let row_size = row.len();
        let mut ans = Vec::with_capacity(n / row_size);
        ans.push(row.iter().map(|&x| x as i32).collect());
        let mut vis = vec![false; n];

        for _ in 0..(n / row_size - 1) {
            for &x in &row {
                vis[x] = true;
            }
            let mut nxt = Vec::with_capacity(row_size);
            for &x in &row {
                for &y in &g[x] {
                    if !vis[y] {
                        nxt.push(y);
                        break;
                    }
                }
            }
            ans.push(nxt.iter().map(|&x| x as i32).collect());
            row = nxt;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3311](https://leetcode.cn/problems/construct-2d-grid-matching-graph-layout/description/) · [LeetCode #3311](https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/)。
