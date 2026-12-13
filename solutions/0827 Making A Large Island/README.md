# [827. 最大人工岛 (Making A Large Island)](https://leetcode.cn/problems/making-a-large-island/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/making-a-large-island/description/) · [LeetCode 英文题面](https://leetcode.com/problems/making-a-large-island/description/) | 源码：[JavaScript](./827%20Making%20A%20Large%20Island.js) · [Go](./827%20Making%20A%20Large%20Island.go) · [Rust](./827%20Making%20A%20Large%20Island.rs)

## 题目描述

<p>给你一个大小为 <code>n x n</code> 二进制矩阵 <code>grid</code> 。<strong>最多</strong> 只能将一格&nbsp;<code>0</code> 变成&nbsp;<code>1</code> 。</p>

<p>返回执行此操作后，<code>grid</code> 中最大的岛屿面积是多少？</p>

<p><strong>岛屿</strong> 由一组上、下、左、右四个方向相连的&nbsp;<code>1</code> 形成。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入: </strong>grid = [[1, 0], [0, 1]]
<strong>输出:</strong> 3
<strong>解释:</strong> 将一格0变成1，最终连通两个小岛得到面积为 3 的岛屿。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入: </strong>grid =<strong> </strong>[[1, 1], [1, 0]]
<strong>输出:</strong> 4
<strong>解释:</strong> 将一格0变成1，岛屿的面积扩大为 4。</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入: </strong>grid = [[1, 1], [1, 1]]
<strong>输出:</strong> 4
<strong>解释:</strong> 没有0可以让我们变成1，面积依然为 4。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 最多把一个 $0$ 改成 $1$，求最大连通块。 $n\le 500$，对每个 $0$ 做一次洪水填充会重复访问同一岛屿。
>
> 先 DFS 给每座岛编号并记下面积。再枚举每个 $0$，把其四邻不同岛的面积相加再加一。若全是 $1$，答案即最大岛面积。

我们可以给每个连通块一个唯一的标识，用数组 $p$ 记录每个位置所属的连通块，即 $p[i][j]$ 表示 $(i, j)$ 所属的连通块编号。用数组 $\textit{cnt}$ 记录每个连通块的大小，即 $\textit{cnt}[\textit{root}]$ 表示连通块 $\textit{root}$ 的大小。

首先，我们遍历整个矩阵，对于每个 $\textit{grid}[i][j] = 1$ 且 $p[i][j] = 0$ 的位置，我们对其进行深度优先搜索，将其所属的连通块标记为 $\textit{root}$，并统计连通块的大小。

接着，我们遍历整个矩阵，对于每个 $\textit{grid}[i][j] = 0$ 的位置，我们找到其上、下、左、右四个位置所属的连通块，将这些连通块的大小相加，再加上当前位置的 $1$，即可得到将当前位置变为 $1$ 后的最大岛屿面积。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为矩阵的边长。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> We may flip at most one $0$ and want the largest island. $n\le 500$, so flooding from every $0$ would revisit the same islands.
>
> DFS first labels each island and records its area. Then each $0$ sums the distinct neighboring islands plus one. If the grid is all ones, the answer is the largest existing island.

We can assign a unique identifier to each connected component, using an array $p$ to record the connected component each position belongs to, i.e., $p[i][j]$ represents the connected component number of $(i, j)$. Use an array $\textit{cnt}$ to record the size of each connected component, i.e., $\textit{cnt}[\textit{root}]$ represents the size of the connected component $\textit{root}$.

First, we traverse the entire matrix. For each position $\textit{grid}[i][j] = 1$ and $p[i][j] = 0$, we perform a depth-first search on it, mark its connected component as $\textit{root}$, and count the size of the connected component.

Then, we traverse the entire matrix again. For each position $\textit{grid}[i][j] = 0$, we find the connected components of the four positions above, below, left, and right of it, add up the sizes of these connected components, and add $1$ for the current position, to get the maximum island area after changing the current position to $1$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the sides of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 矩阵 grid"]) --> A["DFS 标记每座岛编号 root 并统计面积 cnt[root]"]
    A --> B["用现有最大岛面积初始化 ans"]
    B --> C["枚举网格中每个为 0 的格子 (i, j)"]
    C --> D["收集四邻已编号且去重后的相邻岛集合"]
    D --> E["计算 1 + 相邻各岛面积和，更新 ans"]
    E --> F{"全部 0 格子检查完成?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最大人工岛面积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[827 Making A Large Island.js](./827%20Making%20A%20Large%20Island.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/making-a-large-island/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function largestIsland(grid) {
    const n = grid.length;
    const p = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    const cnt = Array(n * n + 1).fill(0);
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    let root = 0;
    let ans = 0;
    const dfs = (i, j)=>{
        p[i][j] = root;
        cnt[root]++;
        for(let k = 0; k < 4; ++k){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < n && y >= 0 && y < n && grid[x][y] === 1 && p[x][y] === 0) {
                dfs(x, y);
            }
        }
        return cnt[root];
    };
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] === 1 && p[i][j] === 0) {
                root++;
                ans = Math.max(ans, dfs(i, j));
            }
        }
    }
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] === 0) {
                const s = new Set();
                for(let k = 0; k < 4; ++k){
                    const x = i + dirs[k];
                    const y = j + dirs[k + 1];
                    if (x >= 0 && x < n && y >= 0 && y < n) {
                        s.add(p[x][y]);
                    }
                }
                let t = 1;
                for (const x of s){
                    t += cnt[x];
                }
                ans = Math.max(ans, t);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[827 Making A Large Island.go](./827%20Making%20A%20Large%20Island.go)

```go
// @desc see:https://leetcode.com/problems/making-a-large-island/description/

func largestIsland(grid [][]int) int {
	n := len(grid)
	p := make([][]int, n)
	for i := range p {
		p[i] = make([]int, n)
	}
	cnt := make([]int, n*n+1)
	dirs := []int{-1, 0, 1, 0, -1}
	root := 0
	ans := 0

	var dfs func(int, int) int
	dfs = func(i, j int) int {
		p[i][j] = root
		cnt[root]++
		for k := 0; k < 4; k++ {
			x := i + dirs[k]
			y := j + dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n && grid[x][y] == 1 && p[x][y] == 0 {
				dfs(x, y)
			}
		}
		return cnt[root]
	}

	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 && p[i][j] == 0 {
				root++
				ans = max(ans, dfs(i, j))
			}
		}
	}

	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 0 {
				s := make(map[int]struct{})
				for k := 0; k < 4; k++ {
					x := i + dirs[k]
					y := j + dirs[k+1]
					if x >= 0 && x < n && y >= 0 && y < n {
						s[p[x][y]] = struct{}{}
					}
				}
				t := 1
				for x := range s {
					t += cnt[x]
				}
				ans = max(ans, t)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[827 Making A Large Island.rs](./827%20Making%20A%20Large%20Island.rs)

```rust
// @desc see:https://leetcode.com/problems/making-a-large-island/description/

use std::collections::HashSet;

impl Solution {
    pub fn largest_island(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let mut p = vec![vec![0; n]; n];
        let mut cnt = vec![0; n * n + 1];
        let dirs = [-1, 0, 1, 0, -1];
        let mut root = 0;
        let mut ans = 0;

        fn dfs(
            grid: &Vec<Vec<i32>>,
            p: &mut Vec<Vec<i32>>,
            cnt: &mut Vec<i32>,
            root: i32,
            i: usize,
            j: usize,
            dirs: &[i32; 5],
        ) -> i32 {
            p[i][j] = root;
            cnt[root as usize] += 1;
            for k in 0..4 {
                let x = (i as i32) + dirs[k];
                let y = (j as i32) + dirs[k + 1];
                if x >= 0
                    && (x as usize) < grid.len()
                    && y >= 0
                    && (y as usize) < grid.len()
                    && grid[x as usize][y as usize] == 1
                    && p[x as usize][y as usize] == 0
                {
                    dfs(grid, p, cnt, root, x as usize, y as usize, dirs);
                }
            }
            cnt[root as usize]
        }

        for i in 0..n {
            for j in 0..n {
                if grid[i][j] == 1 && p[i][j] == 0 {
                    root += 1;
                    ans = ans.max(dfs(&grid, &mut p, &mut cnt, root, i, j, &dirs));
                }
            }
        }

        for i in 0..n {
            for j in 0..n {
                if grid[i][j] == 0 {
                    let mut s = HashSet::new();
                    for k in 0..4 {
                        let x = (i as i32) + dirs[k];
                        let y = (j as i32) + dirs[k + 1];
                        if x >= 0 && (x as usize) < n && y >= 0 && (y as usize) < n {
                            s.insert(p[x as usize][y as usize]);
                        }
                    }
                    let mut t = 1;
                    for &x in &s {
                        t += cnt[x as usize];
                    }
                    ans = ans.max(t);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #827](https://leetcode.cn/problems/making-a-large-island/description/) · [LeetCode #827](https://leetcode.com/problems/making-a-large-island/description/)。
