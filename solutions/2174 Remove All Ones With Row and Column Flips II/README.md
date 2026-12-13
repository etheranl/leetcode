# [2174. 通过翻转行或列来去除所有的 1 II (Remove All Ones With Row and Column Flips II) 🔒](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/) | 源码：[JavaScript](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.js) · [Go](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.go) · [Rust](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.rs)

## 题目描述

<p>给定&nbsp;<strong>下标从 0 开始&nbsp;</strong>的 <code>m x n</code> <strong>二进制&nbsp;</strong>矩阵 <code>grid</code>。</p>

<p>在一次操作中，可以选择满足以下条件的任意 <code>i</code> 和 <code>j</code>:</p>

<ul>
	<li><code>0 &lt;= i &lt; m</code></li>
	<li><code>0 &lt;= j &lt; n</code></li>
	<li><code>grid[i][j] == 1</code></li>
</ul>

<p>并将第 <code>i</code> 行和第 <code>j</code> 列中的&nbsp;<strong>所有&nbsp;</strong>单元格的值更改为零。</p>

<p>返回<em>从&nbsp;</em><code>grid</code><em> 中删除所有 <code>1</code> 所需的最小操作数。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220213162716-1.png" style="width: 709px; height: 200px;" />
<pre>
<strong>输入:</strong> grid = [[1,1,1],[1,1,1],[0,1,0]]
<strong>输出:</strong> 2
<strong>解释:</strong>
在第一个操作中，将第 1 行和第 1 列的所有单元格值更改为 0。
在第二个操作中，将第 0 行和第 0 列的所有单元格值更改为 0。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img src="./images/image-20220213162737-2.png" style="width: 734px; height: 200px;" />
<pre>
<strong>输入:</strong> grid = [[0,1,0],[1,0,1],[0,1,0]]
<strong>输出:</strong> 2
<strong>解释:</strong>
在第一个操作中，将第 1 行和第 0 列的所有单元格值更改为 0。
在第二个操作中，将第 2 行和第 1 列的所有单元格值更改为 0。
注意，我们不能使用行 1 和列 1 执行操作，因为 grid[1][1]!= 1。
</pre>

<p><strong class="example">示例 3:</strong></p>
<img src="./images/image-20220213162752-3.png" style="width: 156px; height: 150px;" />
<pre>
<strong>输入:</strong> grid = [[0,0],[0,0]]
<strong>输出:</strong> 0
<strong>解释:</strong>
没有 1 可以移除，所以返回0。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 15</code></li>
	<li><code>1 &lt;= m * n &lt;= 15</code></li>
	<li><code>grid[i][j]</code> 为&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + BFS

> **思考**
>
> 一次操作选定一个 $1$，把它所在行与列上的 $1$ 全部清除，求最少次数。网格至多 $8\times 8$，状态可压成整数。不同操作顺序对应同一集合时结果相同，宜按层搜索最短序列。
>
> 把矩阵压成比特 $\textit{state}$，每次枚举仍为 $1$ 的格子，清除其行列对应比特得到新状态。BFS 的层数即操作次数。
>
> 起点为初始掩码，终点为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An operation picks a $1$ and clears its whole row and column. The grid is at most $8\times 8$, so configurations fit in an integer. Order among a set of moves does not matter; BFS finds the shortest sequence.
>
> Pack the matrix into $\textit{state}$. From a $1$ cell, clear every bit on its row and column. Distance in this graph is the number of operations.
>
> Start from the initial mask and stop at $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["将矩阵压缩为初始状态掩码并入队 BFS"]
    A --> B{"队列非空且未到全 0?"}
    B -->|"否"| Z(["返回当前步数"])
    B -->|"是"| C["弹出队头状态，枚举仍为 1 的格子 (r, c)"]
    C --> D["清除第 r 行与第 c 列的全部 1 得新状态"]
    D --> E{"新状态未访问?"}
    E -->|"是"| F["标记已访问并入队，步数加 1"]
    F --> B
    E -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2174 Remove All Ones With Row and Column Flips II.js](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var removeOnes = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const map = new Map();

  return solve(grid);

  function solve(currentGrid) {
    const key = currentGrid.map(row => row.join('')).join('|');
    if (map.has(key)) return map.get(key);

    if (hasNoOnes(currentGrid)) return 0;

    let minOps = Infinity;

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (currentGrid[i][j] === 1) {
          const newGrid = performOperation(currentGrid, i, j);
          minOps = Math.min(minOps, 1 + solve(newGrid));
        }
      }
    }

    map.set(key, minOps);
    return minOps;
  }

  function hasNoOnes(grid) {
    return grid.every(row => row.every(cell => cell === 0));
  }

  function performOperation(grid, targetRow, targetCol) {
    const newGrid = grid.map(row => [...row]);

    for (let j = 0; j < cols; j++) {
      newGrid[targetRow][j] = 0;
    }

    for (let i = 0; i < rows; i++) {
      newGrid[i][targetCol] = 0;
    }

    return newGrid;
  }
};
```

### Go

> 源码：[2174 Remove All Ones With Row and Column Flips II.go](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.go)

```go
// @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/

func removeOnes(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	state := 0
	for i, row := range grid {
		for j, v := range row {
			if v == 1 {
				state |= 1 << (i*n + j)
			}
		}
	}
	q := []int{state}
	vis := map[int]bool{state: true}
	ans := 0
	for len(q) > 0 {
		for k := len(q); k > 0; k-- {
			state = q[0]
			if state == 0 {
				return ans
			}
			q = q[1:]
			for i, row := range grid {
				for j, v := range row {
					if v == 0 {
						continue
					}
					nxt := state
					for r := 0; r < m; r++ {
						nxt &= ^(1 << (r*n + j))
					}
					for c := 0; c < n; c++ {
						nxt &= ^(1 << (i*n + c))
					}
					if !vis[nxt] {
						vis[nxt] = true
						q = append(q, nxt)
					}
				}
			}
		}
		ans++
	}
	return -1
}
```

### Rust

> 源码：[2174 Remove All Ones With Row and Column Flips II.rs](./2174%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn remove_ones(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut state = 0usize;
        for (i, row) in grid.iter().enumerate() {
            for (j, &v) in row.iter().enumerate() {
                if v == 1 {
                    state |= 1 << (i * n + j);
                }
            }
        }
        let mut q = VecDeque::new();
        let mut vis = HashSet::new();
        q.push_back(state);
        vis.insert(state);
        let mut ans = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let cur = q.pop_front().unwrap();
                if cur == 0 {
                    return ans;
                }
                for i in 0..m {
                    for j in 0..n {
                        if (cur >> (i * n + j)) & 1 == 0 {
                            continue;
                        }
                        let mut nxt = cur;
                        for r in 0..m {
                            nxt &= !(1 << (r * n + j));
                        }
                        for c in 0..n {
                            nxt &= !(1 << (i * n + c));
                        }
                        if vis.insert(nxt) {
                            q.push_back(nxt);
                        }
                    }
                }
            }
            ans += 1;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2174](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips-ii/description/) · [LeetCode #2174](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/)。
