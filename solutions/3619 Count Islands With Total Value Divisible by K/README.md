# [3619. 总价值可以被 K 整除的岛屿数目 (Count Islands With Total Value Divisible by K)](https://leetcode.cn/problems/count-islands-with-total-value-divisible-by-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-islands-with-total-value-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/description/) | 源码：[JavaScript](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.js) · [Go](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.go) · [Rust](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>grid</code> 和一个正整数 <code>k</code>。一个&nbsp;<strong>岛屿&nbsp;</strong>是由&nbsp;<strong>正&nbsp;</strong>整数（表示陆地）组成的，并且陆地间&nbsp;<strong>四周&nbsp;</strong>连通（水平或垂直）。</p>

<p>一个岛屿的总价值是该岛屿中所有单元格的值之和。</p>

<p>返回总价值可以被 <code>k</code> <strong>整除&nbsp;</strong>的岛屿数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/example1griddrawio-1.png" style="width: 200px; height: 200px;" />
<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[0,2,1,0,0],[0,5,0,0,5],[0,0,1,0,0],[0,1,4,7,0],[0,2,0,0,8]], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>网格中包含四个岛屿。蓝色高亮显示的岛屿的总价值可以被 5 整除，而红色高亮显示的岛屿则不能。</p>
</div>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/example2griddrawio.png" style="width: 200px; height: 150px;" />
<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[3,0,3,0], [0,3,0,3], [3,0,3,0]], k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>网格中包含六个岛屿，每个岛屿的总价值都可以被 3 整除。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt; = 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 岛屿是四连通的正值格子。需要的是每座岛的价值和能否被 $k$ 整除，而不是形状。深度优先搜索在访问时累加并清零，既求面积又避免重复访问。
>
> 遍历网格，对每个仍为正的格子启动 $\textit{dfs}$，若返回值模 $k$ 为 $0$ 则计数加一。方向数组 $(-1,0,1,0,-1)$ 生成四邻接。
>
> 每个格子进出一次，时间与网格规模成正比。

我们定义一个函数 $\textit{dfs}(i, j)$，它从位置 $(i, j)$ 开始进行 DFS 遍历，并且返回该岛屿的总价值。我们将当前位置的值加入总价值，然后将该位置标记为已访问（例如，将其值设为 0）。接着，我们递归地访问四个方向（上、下、左、右）的相邻位置，如果相邻位置的值大于 0，则继续进行 DFS，并将其值加入总价值。最后，我们返回总价值。

在主函数中，我们遍历整个网格，对于每个未访问的位置 $(i, j)$，如果其值大于 0，则调用 $\textit{dfs}(i, j)$ 来计算该岛屿的总价值。如果总价值可以被 $k$ 整除，则将答案加一。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> An island is a 4-connected component of positive cells. We need each island's value sum modulo $k$, not its shape. DFS accumulates the sum while zeroing visited cells, so a cell is never expanded twice.
>
> Scan the grid and start $\textit{dfs}$ from every still-positive cell; increment the answer when the returned sum is divisible by $k$. The packed offsets $(-1,0,1,0,-1)$ generate the four neighbors.
>
> Each cell is entered once, so the time matches the grid size.

We define a function $\textit{dfs}(i, j)$, which performs DFS traversal starting from position $(i, j)$ and returns the total value of that island. We add the current position's value to the total value, then mark that position as visited (for example, by setting its value to 0). Next, we recursively visit the adjacent positions in four directions (up, down, left, right). If an adjacent position has a value greater than 0, we continue the DFS and add its value to the total value. Finally, we return the total value.

In the main function, we traverse the entire grid. For each unvisited position $(i, j)$, if its value is greater than 0, we call $\textit{dfs}(i, j)$ to calculate the total value of that island. If the total value is divisible by $k$, we increment the answer by one.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与除数 k"]) --> A["初始化符合条件岛屿计数 ans = 0"]
    A --> B["双重循环扫描每个格子 (i, j)"]
    B --> C{"grid[i][j] 大于 0?"}
    C -->|"是"| D["启动 DFS 累加四连通价值并将访问格清零"]
    C -->|"否"| B
    D --> E{"岛屿总价值 % k == 0?"}
    E -->|"是"| F["ans 加一"]
    E -->|"否"| B
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3619 Count Islands With Total Value Divisible by K.js](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function countIslands(grid, k) {
    const m = grid.length, n = grid[0].length;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        let s = grid[i][j];
        grid[i][j] = 0;
        for(let d = 0; d < 4; d++){
            const x = i + dirs[d], y = j + dirs[d + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] > 0) {
                s += dfs(x, y);
            }
        }
        return s;
    };
    let ans = 0;
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if (grid[i][j] > 0 && dfs(i, j) % k === 0) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3619 Count Islands With Total Value Divisible by K.go](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/description/

func countIslands(grid [][]int, k int) (ans int) {
	m, n := len(grid), len(grid[0])
	dirs := []int{-1, 0, 1, 0, -1}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		s := grid[i][j]
		grid[i][j] = 0
		for d := 0; d < 4; d++ {
			x, y := i+dirs[d], j+dirs[d+1]
			if x >= 0 && x < m && y >= 0 && y < n && grid[x][y] > 0 {
				s += dfs(x, y)
			}
		}
		return s
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] > 0 && dfs(i, j)%k == 0 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3619 Count Islands With Total Value Divisible by K.rs](./3619%20Count%20Islands%20With%20Total%20Value%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/description/

use std::num::NonZero;

impl Solution {
    pub fn count_islands(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut grid = grid;
        let k = NonZero::<u64>::new(u64::from(k.cast_unsigned())).unwrap();
        let mut result = 0;
        let mut stack = Vec::new();
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);

        for y in 0..rows {
            for x in 0..columns {
                if let Some(state) = grid
                    .get_mut(y)
                    .and_then(|row| row.get_mut(x))
                    .filter(|state| **state != 0)
                {
                    let mut sum = u64::from(state.cast_unsigned());

                    *state = 0;

                    let mut node = (y, x);

                    loop {
                        for neighbor in [
                            (node.0.wrapping_sub(1), node.1),
                            (node.0, node.1.wrapping_sub(1)),
                            (node.0, node.1 + 1),
                            (node.0 + 1, node.1),
                        ] {
                            if let Some(state) = grid
                                .get_mut(neighbor.0)
                                .and_then(|row| row.get_mut(neighbor.1))
                                .filter(|state| **state != 0)
                            {
                                sum += u64::from(state.cast_unsigned());
                                *state = 0;
                                stack.push((neighbor.0 as u16, neighbor.1 as u16));
                            }
                        }

                        if let Some(neighbor) = stack.pop() {
                            node = (usize::from(neighbor.0), usize::from(neighbor.1));
                        } else {
                            break;
                        }
                    }

                    result += i32::from(sum % k == 0);
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3619](https://leetcode.cn/problems/count-islands-with-total-value-divisible-by-k/description/) · [LeetCode #3619](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/description/)。
