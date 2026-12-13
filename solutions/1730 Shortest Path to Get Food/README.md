# [1730. 获取食物的最短路径 (Shortest Path to Get Food) 🔒](https://leetcode.cn/problems/shortest-path-to-get-food/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-to-get-food/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-to-get-food/description/) | 源码：[JavaScript](./1730%20Shortest%20Path%20to%20Get%20Food.js) · [Go](./1730%20Shortest%20Path%20to%20Get%20Food.go) · [Rust](./1730%20Shortest%20Path%20to%20Get%20Food.rs)

## 题目描述

<p>你现在很饿，想要尽快找东西吃。你需要找到最短的路径到达一个食物所在的格子。</p>

<p>给定一个&nbsp;<code>m x n</code>&nbsp;的字符矩阵&nbsp;<code>grid</code>&nbsp;，包含下列不同类型的格子：</p>

<ul>
	<li><code>'*'</code>&nbsp;是你的位置。矩阵中<strong>有且只有一个&nbsp;</strong><code>'*'</code>&nbsp;格子。</li>
	<li><code>'#'</code> 是食物。矩阵中可能存在<strong>多个</strong>食物。</li>
	<li><code>'O'</code>&nbsp;是空地，你可以穿过这些格子。</li>
	<li><code>'X'</code>&nbsp;是障碍，你不可以穿过这些格子。</li>
</ul>

<p>返回你到任意食物的最短路径的长度。如果不存在你到任意食物的路径，返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>
<img alt="" src="./images/img1.jpg" style="width: 300px; height: 201px;" />
<pre>
<b>输入：</b> grid = [["X","X","X","X","X","X"],["X","*","O","O","O","X"],["X","O","O","#","O","X"],["X","X","X","X","X","X"]]
<b>输出：</b> 3
<b>解释： </b>要拿到食物，你需要走 3 步。</pre>

<p><strong>Example 2:</strong></p>
<img alt="" src="./images/img2.jpg" style="width: 300px; height: 241px;" />
<pre>
<b>输入：</b> grid = [["X","X","X","X","X"],["X","*","X","O","X"],["X","O","X","#","X"],["X","X","X","X","X"]]
<b>输出：</b> -1
<b>解释：</b> 你不可能拿到食物。
</pre>

<p><strong>示例&nbsp;3:</strong></p>
<img alt="" src="./images/img3.jpg" style="width: 300px; height: 188px;" />
<pre>
<strong>输入:</strong> grid = [["X","X","X","X","X","X","X","X"],["X","*","O","X","O","#","O","X"],["X","O","O","X","O","O","X","X"],["X","O","O","O","O","#","O","X"],["X","X","X","X","X","X","X","X"]]
<strong>输出:</strong> 6
<strong>解释:</strong> 这里有多个食物。拿到下边的食物仅需走 6 步。</pre>

<p><strong class="example">示例 4：</strong></p>

<pre>
<b>输入：</b>grid = [["X","X","X","X","X","X","X","X"],["X","*","O","X","O","#","O","X"],["X","O","O","X","O","O","X","X"],["X","O","O","O","O","#","O","X"],["O","O","O","O","O","O","O","O"]]
<b>输出：</b>5</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>grid[row][col]</code>&nbsp;是&nbsp;<code>'*'</code>、&nbsp;<code>'X'</code>、&nbsp;<code>'O'</code>&nbsp;或&nbsp;<code>'#'</code>&nbsp;。</li>
	<li><code>grid</code>&nbsp;中<strong>有且只有一个</strong>&nbsp;<code>'*'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 网格中从唯一的 $*$ 走到最近的 $\#$，障碍不可穿越。最短格路适合 BFS。
>
> 先定位 $*$ 入队，按层扩展四邻：遇到 $\#$ 返回当前层数，空地标为障碍以免重复入队。队列空则不可达。

根据题意，我们需要从 `*` 出发，找到最近的 `#`，返回最短路径长度。

首先，我们遍历整个二维数组，找到 `*` 的位置，将其作为 BFS 的起点，放入队列中。

然后，我们开始 BFS，遍历队列中的元素，每次遍历到一个元素，我们将其上下左右四个方向的元素加入队列中，直到遇到 `#`，返回当前层数。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为二维数组的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS (Breadth-First Search)

> **Thinking**
>
> From the unique $*$ we want the nearest $\#$, avoiding obstacles. Unweighted shortest paths are BFS.
>
> Enqueue $*$ and expand four-neighbours level by level: return the depth on $\#$, mark empty cells blocked after enqueue to avoid revisits. An empty queue means unreachable.

According to the problem, we need to start from `*`, find the nearest `#`, and return the shortest path length.

First, we traverse the entire two-dimensional array to find the position of `*`, which will be the starting point for BFS, and put it into the queue.

Then, we start BFS, traversing the elements in the queue. Each time we traverse an element, we add the elements in the four directions (up, down, left, and right) of it into the queue, until we encounter `#`, and return the current layer number.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the two-dimensional array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["寻找起点星号位置入队，初始化步数步层为 0"]
    A --> B{"队列是否为空?"}
    B -->|"是"| C(["无法到达食物，返回 -1"])
    B -->|"否"| D["按层出队并扩展上下左右四邻"]
    D --> E{"邻居是食物井号?"}
    E -->|"是"| F(["返回当前步数"])
    E -->|"否"| G["若是空地则标记为已访问障碍并入队"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1730 Shortest Path to Get Food.js](./1730%20Shortest%20Path%20to%20Get%20Food.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-to-get-food/description/
 */

/**
 * @param {character[][]} grid
 * @return {number}
 */
var getFood = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [-1, 0, 1, 0, -1];
    const q = [];
    for (let i = 0, x = 1; i < m && x == 1; ++i) {
        for (let j = 0; j < n; ++j) {
            if (grid[i][j] == '*') {
                q.push([i, j]);
                x = 0;
                break;
            }
        }
    }
    let ans = 0;
    while (q.length) {
        ++ans;
        for (let t = q.length; t > 0; --t) {
            const [i, j] = q.shift();
            for (let k = 0; k < 4; ++k) {
                const x = i + dirs[k];
                const y = j + dirs[k + 1];
                if (x >= 0 && x < m && y >= 0 && y < n) {
                    if (grid[x][y] == '#') {
                        return ans;
                    }
                    if (grid[x][y] == 'O') {
                        grid[x][y] = 'X';
                        q.push([x, y]);
                    }
                }
            }
        }
    }
    return -1;
};
```

### Go

> 源码：[1730 Shortest Path to Get Food.go](./1730%20Shortest%20Path%20to%20Get%20Food.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-to-get-food/description/

func getFood(grid [][]byte) (ans int) {
	m, n := len(grid), len(grid[0])
	dirs := []int{-1, 0, 1, 0, -1}
	type pair struct{ i, j int }
	q := []pair{}
	for i, x := 0, 1; i < m && x == 1; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == '*' {
				q = append(q, pair{i, j})
				x = 0
				break
			}
		}
	}
	for len(q) > 0 {
		ans++
		for t := len(q); t > 0; t-- {
			p := q[0]
			q = q[1:]
			for k := 0; k < 4; k++ {
				x, y := p.i+dirs[k], p.j+dirs[k+1]
				if x >= 0 && x < m && y >= 0 && y < n {
					if grid[x][y] == '#' {
						return ans
					}
					if grid[x][y] == 'O' {
						grid[x][y] = 'X'
						q = append(q, pair{x, y})
					}
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1730 Shortest Path to Get Food.rs](./1730%20Shortest%20Path%20to%20Get%20Food.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-to-get-food/description/

use std::collections::VecDeque;

impl Solution {
    pub fn get_food(grid: Vec<Vec<char>>) -> i32 {
        let n = grid.len();
        let m = grid[0].len();
        let mut queue: VecDeque<(usize, usize, i32)> = VecDeque::new();
        let mut visited: Vec<Vec<bool>> = vec![vec![false; m]; n];
        'outer: for i in 0..n {
            for j in 0..m {
                if grid[i][j] == '*' {
                    queue.push_back((i, j, 0));
                    visited[i][j] = true;
                    break 'outer;
                }
            }
        }
        while let Some((i, j, d)) = queue.pop_front() {
            for (di, dj) in &[(1, 0), (-1, 0), (0, 1), (0, -1)] {
                if grid[i][j] == '#' {
                    return d;
                }
                let i = i as i32 + di;
                let j = j as i32 + dj;
                if 0 <= i && i < n as i32 && 0 <= j && j < m as i32 {
                    let i = i as usize;
                    let j = j as usize;
                    if !visited[i][j] && grid[i][j] != 'X' {
                        queue.push_back((i, j, d + 1));
                        visited[i][j] = true;
                    }
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1730](https://leetcode.cn/problems/shortest-path-to-get-food/description/) · [LeetCode #1730](https://leetcode.com/problems/shortest-path-to-get-food/description/)。
