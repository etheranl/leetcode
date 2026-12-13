# [4084. 有向网格中的最后访问单元格 (Last Visited Cell in a Directional Grid)](https://leetcode.cn/problems/last-visited-cell-in-a-directional-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/last-visited-cell-in-a-directional-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/description/) | 源码：[JavaScript](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.js) · [Go](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.go) · [Rust](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>grid</code>，其中每个单元格包含以下字符之一：</p>

<ul>
	<li><code>'L'</code>：向左移动一格。</li>
	<li><code>'R'</code>：向右移动一格。</li>
	<li><code>'U'</code>：向上移动一格。</li>
	<li><code>'D'</code>：向下移动一格。</li>
</ul>

<p>你从单元格 <code>(0, 0)</code> 出发，并将其视为已访问。每一步都按照当前单元格中的字符指示，移动到对应的单元格。</p>

<p>如果下一步移动会离开网格，或者进入一个已经访问过的单元格，则移动过程<strong>&nbsp;结束&nbsp;</strong>。在这两种情况下，该次移动都&nbsp;<strong>不会&nbsp;</strong>执行。</p>

<p>返回一个整数数组 <code>[r, c]</code>，表示&nbsp;<strong>最后一个访问的单元格</strong>&nbsp;的<strong>&nbsp;行下标和列下标</strong>&nbsp;。下标从 <strong>0</strong> 开始。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["R","D"],["U","L"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从单元格 <code>(0, 0)</code> 出发，其中的字符为 <code>'R'</code>，因此向右移动到 <code>(0, 1)</code>。</li>
	<li>在单元格 <code>(0, 1)</code> 中，字符为 <code>'D'</code>，因此向下移动到 <code>(1, 1)</code>。</li>
	<li>在单元格 <code>(1, 1)</code> 中，字符为 <code>'L'</code>，因此向左移动到 <code>(1, 0)</code>。</li>
	<li>在单元格 <code>(1, 0)</code> 中，字符为 <code>'U'</code>，表示应移动到 <code>(0, 0)</code>。但 <code>(0, 0)</code> 已经访问过，因此不会执行该次移动。</li>
	<li>因此，移动过程结束于最后访问的单元格 <code>(1, 0)</code>，答案为 <code>[1, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["R","R","R"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从单元格 <code>(0, 0)</code> 出发，其中的字符为 <code>'R'</code>，因此向右移动到 <code>(0, 1)</code>。</li>
	<li>在单元格 <code>(0, 1)</code> 中，字符为 <code>'R'</code>，因此向右移动到 <code>(0, 2)</code>。</li>
	<li>在单元格 <code>(0, 2)</code> 中，字符为 <code>'R'</code>，表示应移动到 <code>(0, 3)</code>。但 <code>(0, 3)</code> 位于网格之外，因此不会执行该次移动。</li>
	<li>因此，移动过程结束于最后访问的单元格 <code>(0, 2)</code>，答案为 <code>[0, 2]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>grid[i][j]</code> 为 <code>'L'</code>、<code>'R'</code>、<code>'U'</code> 或 <code>'D'</code> 之一。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 网格最多有 $10^5$ 个单元格。只顺着箭头走、不记下到过哪里，路径一旦成环就停不下来。
>
> 结束条件只有两种：下一步越出网格，或者下一步进入已经访问过的单元格。这两种情况下这一步都不执行，答案是上一个合法坐标。
>
> 每格最多进入一次。用二维布尔数组标记访问，从 $(0,0)$ 出发，按当前字符更新行列，不能继续时返回记录下来的坐标。

从 $(0,0)$ 开始模拟。用布尔数组 $\textit{vis}$ 标记已经访问的单元格。每一步先记下当前坐标 $(r,c)$，再根据 $\textit{grid}[r][c]$ 移动： $L$ 和 $R$ 改变列， $U$ 和 $D$ 改变行。若新坐标越界，或者对应单元格已经访问过，则不执行这次移动，直接返回记录下来的坐标。每个单元格至多访问一次。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The grid has at most $10^5$ cells. Following the arrows without remembering visited cells never stops once the path enters a cycle.
>
> Movement ends in only two cases: the next step would leave the grid, or it would enter a cell that was already visited. In both cases that step is not taken, and the answer is the previous valid coordinate.
>
> Each cell is entered at most once. Mark visits in a two-dimensional boolean array, start at $(0,0)$, update the row and column from the current character, and return the saved coordinate when the next step is illegal.

Simulate from $(0,0)$. Use a boolean array $\textit{vis}$ to mark cells that have already been visited. At each step, save the current coordinate $(r,c)$, then move according to $\textit{grid}[r][c]$: $L$ and $R$ change the column, while $U$ and $D$ change the row. If the new coordinate is outside the grid or its cell has already been visited, do not take that step and return the saved coordinate. Each cell is visited at most once.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方向网格 grid"]) --> A["初始化坐标 (0, 0) 与访问标记矩阵 vis"]
    A --> B["记录当前坐标 cur 并标记 vis[r][c] = true"]
    B --> C["按 grid[r][c] 方向计算下一步坐标 (nr, nc)"]
    C --> D{"(nr, nc) 在网格内且未访问?"}
    D -->|"是"| E["更新 (r, c) = (nr, nc)"]
    E --> B
    D -->|"否"| Z(["返回 cur"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4084 Last Visited Cell in a Directional Grid.js](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/description/
 */

/**
 * @param {character[][]} grid
 * @return {number[]}
 */
function lastVisitedCell(grid) {
    const m = grid.length, n = grid[0].length;
    let r = 0, c = 0;
    const vis = Array.from({
        length: m
    }, ()=>Array(n).fill(false));
    while(true){
        const cur = [
            r,
            c
        ];
        vis[r][c] = true;
        switch(grid[r][c]){
            case 'L':
                c--;
                break;
            case 'R':
                c++;
                break;
            case 'U':
                r--;
                break;
            case 'D':
                r++;
                break;
        }
        if (r >= 0 && r < m && c >= 0 && c < n && !vis[r][c]) {
            continue;
        }
        return cur;
    }
}
```

### Go

> 源码：[4084 Last Visited Cell in a Directional Grid.go](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/description/

func lastVisitedCell(grid [][]byte) []int {
	m, n := len(grid), len(grid[0])
	r, c := 0, 0
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}
	for {
		cur := []int{r, c}
		vis[r][c] = true
		switch grid[r][c] {
		case 'L':
			c--
		case 'R':
			c++
		case 'U':
			r--
		case 'D':
			r++
		}
		if r >= 0 && r < m && c >= 0 && c < n && !vis[r][c] {
			continue
		}
		return cur
	}
}
```

### Rust

> 源码：[4084 Last Visited Cell in a Directional Grid.rs](./4084%20Last%20Visited%20Cell%20in%20a%20Directional%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/description/

impl Solution {
    pub fn last_visited_cell(grid: Vec<Vec<char>>) -> Vec<i32> {
        let mut grid = grid;
        let mut current_row = 0_usize;
        let mut current_column = 0_usize;
        let mut cell = &mut grid[0][0];

        loop {
            let (next_row, next_column) = match cell {
                'D' => (current_row + 1, current_column),
                'L' => (current_row, current_column.wrapping_sub(1)),
                'R' => (current_row, current_column + 1),
                _ => (current_row.wrapping_sub(1), current_column),
            };

            *cell = '\0';

            if let Some(next_cell) = grid
                .get_mut(next_row)
                .and_then(|row| row.get_mut(next_column))
                .filter(|next_cell| **next_cell != '\0')
            {
                current_row = next_row;
                current_column = next_column;
                cell = next_cell;
            } else {
                break;
            }
        }

        vec![current_row as _, current_column as _]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4084](https://leetcode.cn/problems/last-visited-cell-in-a-directional-grid/description/) · [LeetCode #4084](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/description/)。
