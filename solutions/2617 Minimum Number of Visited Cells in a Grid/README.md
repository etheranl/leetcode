# [2617. 网格图中最少访问的格子数 (Minimum Number of Visited Cells in a Grid)](https://leetcode.cn/problems/minimum-number-of-visited-cells-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`广度优先搜索`、`并查集`、`数组`、`动态规划`、`矩阵`、`单调栈`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-visited-cells-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/) | 源码：[JavaScript](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.js) · [Go](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.go) · [Rust](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的&nbsp;<code>m x n</code>&nbsp;整数矩阵&nbsp;<code>grid</code>&nbsp;。你一开始的位置在&nbsp;<strong>左上角</strong>&nbsp;格子&nbsp;<code>(0, 0)</code>&nbsp;。</p>

<p>当你在格子&nbsp;<code>(i, j)</code>&nbsp;的时候，你可以移动到以下格子之一：</p>

<ul>
	<li>满足 <code>j &lt; k &lt;= grid[i][j] + j</code>&nbsp;的格子&nbsp;<code>(i, k)</code>&nbsp;（向右移动），或者</li>
	<li>满足 <code>i &lt; k &lt;= grid[i][j] + i</code>&nbsp;的格子&nbsp;<code>(k, j)</code>&nbsp;（向下移动）。</li>
</ul>

<p>请你返回到达 <strong>右下角</strong>&nbsp;格子&nbsp;<code>(m - 1, n - 1)</code>&nbsp;需要经过的最少移动格子数，如果无法到达右下角格子，请你返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 271px; height: 171px;"></p>

<pre><b>输入：</b>grid = [[3,4,2,1],[4,2,3,1],[2,1,0,0],[2,4,0,0]]
<b>输出：</b>4
<b>解释：</b>上图展示了到达右下角格子经过的 4 个格子。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.png" style="width: 271px; height: 171px;"></p>

<pre><b>输入：</b>grid = [[3,4,2,1],[4,2,1,1],[2,1,1,0],[3,4,1,0]]
<b>输出：</b>3
<strong>解释：</strong>上图展示了到达右下角格子经过的 3 个格子。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ex3.png" style="width: 181px; height: 81px;"></p>

<pre><b>输入：</b>grid = [[2,1,0],[1,0,0]]
<b>输出：</b>-1
<b>解释：</b>无法到达右下角格子。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt; m * n</code></li>
	<li><code>grid[m - 1][n - 1] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列

> **思考**
>
> 从 $(0,0)$ 每次可向右或向下跳不超过格子上标注的步数，求到达右下的最少访问格数。朴素 BFS 对每个格子枚举全部可达点， $m,n \le 10^5$ 且格子总数达 $10^5$，会重复松弛大量过期跳。
>
> 到达 $(i,j)$ 只需「同行左侧仍能跳到 $j$」或「同列上方仍能跳到 $i$」中距离最小者。对每行、每列用小根堆按距离排序，并弹出已经跳不到当前列（行）的堆顶。
>
> 按行列顺序填 $\textit{dist}$，能更新则把该格压入对应行堆与列堆。

我们记网格的行数为 $m$，列数为 $n$，定义 $\textit{dist}[i][j]$ 表示从坐标 $(0, 0)$ 移动到坐标 $(i, j)$ 的最短距离，初始时 $\textit{dist}[0][0] = 1$，其它 $\textit{dist}[i][j]=-1$。

对于每个格子 $(i, j)$，它可以从上边或者左边的格子移动过来。如果是从上边的格子 $(i', j)$ 移动过来，其中 $0 \leq i' \lt i$，那么 $(i', j)$ 需要满足 $\textit{grid}[i'][j] + i' \geq i$，我们要从这些格子中选择一个距离最近的格子。

因此，我们可以对每一列 $j$ 维护一个优先队列（小根堆），优先队列中每个元素是一个二元组 $(\textit{dist}[i][j], i)$，表示从坐标 $(0, 0)$ 移动到坐标 $(i, j)$ 的最短距离为 $\textit{dist}[i][j]$。当我们考虑坐标 $(i, j)$ 时，我们只需要从优先队列中取出队头元素 $(\textit{dist}[i'][j], i')$，如果 $\textit{grid}[i'][j] + i' \geq i$，那么就可以从坐标 $(i', j)$ 移动到坐标 $(i, j)$，此时我们就可以更新 $\textit{dist}[i][j]$ 的值，即 $\textit{dist}[i][j] = \textit{dist}[i'][j] + 1$，并将 $(\textit{dist}[i][j], i)$ 加入到优先队列中。

同理，我们可以对每一行 $i$ 维护一个优先队列，然后进行与上述类似的操作。

最终，我们可以得到从坐标 $(0, 0)$ 移动到坐标 $(m - 1, n - 1)$ 的最短距离 $\textit{dist}[m - 1][n - 1]$，即为答案。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Priority Queue

> **Thinking**
>
> From $(0,0)$ we jump right or down by at most the written distance, minimizing visited cells. Naive BFS enumerates every reachable cell and, with up to $10^5$ cells, relaxes many obsolete jumps.
>
> $(i,j)$ only needs the closest predecessor in its row that can still reach column $j$, or in its column that can still reach row $i$. A min-heap per row and per column, ordered by distance, pops heads that can no longer reach the current index.
>
> Fill $\textit{dist}$ in row-major order and, when a cell is reachable, push it into its row heap and column heap.

Let's denote the number of rows of the grid as $m$ and the number of columns as $n$. Define $\textit{dist}[i][j]$ to be the shortest distance from the coordinate $(0, 0)$ to the coordinate $(i, j)$. Initially, $\textit{dist}[0][0]=1$ and $\textit{dist}[i][j]=-1$ for all other $i$ and $j$.

For each grid $(i, j)$, it can come from the grid above or the grid on the left. If it comes from the grid above $(i', j)$, where $0 \leq i' \lt i$, then $(i', j)$ must satisfy $\textit{grid}[i'][j] + i' \geq i$. We need to select from these grids the one that is closest.

Therefore, we maintain a priority queue (min-heap) for each column $j$. Each element of the priority queue is a pair $(\textit{dist}[i][j], i)$, which represents that the shortest distance from the coordinate $(0, 0)$ to the coordinate $(i, j)$ is $\textit{dist}[i][j]$. When we consider the coordinate $(i, j)$, we only need to take out the head element $(\textit{dist}[i'][j], i')$ of the priority queue. If $\textit{grid}[i'][j] + i' \geq i$, we can move from the coordinate $(i', j)$ to the coordinate $(i, j)$. At this time, we can update the value of $\textit{dist}[i][j]$, that is, $\textit{dist}[i][j] = \textit{dist}[i'][j] + 1$, and add $(\textit{dist}[i][j], i)$ to the priority queue.

Similarly, we can maintain a priority queue for each row $i$ and perform a similar operation.

Finally, we can obtain the shortest distance from the coordinate $(0, 0)$ to the coordinate $(m - 1, n - 1)$, that is, $\textit{dist}[m - 1][n - 1]$, which is the answer.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["为每行与每列分别初始化小根堆 rowH, colH"]
    A --> B["按行序遍历格 (i, j), 设起点 dist[0][0] = 1"]
    B --> C["弹出 rowH[i] 与 colH[j] 堆顶无法到达 (i, j) 的过期项"]
    C --> D["取两堆顶最小距离加 1 更新 dist[i][j]"]
    D --> E{"dist[i][j] 有限?"}
    E -->|"是"| F["将 (dist, j+grid[i][j]) 与 (dist, i+grid[i][j]) 分别入行、列堆"]
    E -->|"否"| G{"到达终点 (m-1, n-1)?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回终点距离或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2617 Minimum Number of Visited Cells in a Grid.js](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumVisitedCells = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const cmp = (a, b) => a[0] - b[0];
  const colHeaps = Array.from({ length: n }, () => new Heap(cmp));

  for (let i = 0; i < m; i++) {
    const rowHeap = new Heap(cmp);
    const row = grid[i];
    for (let j = 0; j < n; j++) {
      let d = i === 0 && j === 0 ? 1 : Infinity;
      while (rowHeap.size && rowHeap.peek()[1] < j) rowHeap.pop();
      if (rowHeap.size && rowHeap.peek()[0] + 1 < d) {
        d = rowHeap.peek()[0] + 1;
      }
      const colHeap = colHeaps[j];
      while (colHeap.size && colHeap.peek()[1] < i) colHeap.pop();
      if (colHeap.size && colHeap.peek()[0] + 1 < d) {
        d = colHeap.peek()[0] + 1;
      }
      if (i === m - 1 && j === n - 1) {
        return d === Infinity ? -1 : d;
      }
      if (d < Infinity && row[j] > 0) {
        rowHeap.push([d, row[j] + j]);
        colHeap.push([d, row[j] + i]);
      }
    }
  }
  return -1;
};
```

### Go

> 源码：[2617 Minimum Number of Visited Cells in a Grid.go](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/

func minimumVisitedCells(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dist := make([][]int, m)
	row := make([]hp, m)
	col := make([]hp, n)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			dist[i][j] = -1
		}
	}
	dist[0][0] = 1
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			for len(row[i]) > 0 && grid[i][row[i][0].second]+row[i][0].second < j {
				heap.Pop(&row[i])
			}
			if len(row[i]) > 0 && (dist[i][j] == -1 || row[i][0].first+1 < dist[i][j]) {
				dist[i][j] = row[i][0].first + 1
			}
			for len(col[j]) > 0 && grid[col[j][0].second][j]+col[j][0].second < i {
				heap.Pop(&col[j])
			}
			if len(col[j]) > 0 && (dist[i][j] == -1 || col[j][0].first+1 < dist[i][j]) {
				dist[i][j] = col[j][0].first + 1
			}
			if dist[i][j] != -1 {
				heap.Push(&row[i], pair{dist[i][j], j})
				heap.Push(&col[j], pair{dist[i][j], i})
			}
		}
	}
	return dist[m-1][n-1]
}

type pair struct {
	first  int
	second int
}

type hp []pair

func (a hp) Len() int      { return len(a) }
func (a hp) Swap(i, j int) { a[i], a[j] = a[j], a[i] }
func (a hp) Less(i, j int) bool {
	return a[i].first < a[j].first || (a[i].first == a[j].first && a[i].second < a[j].second)
}
func (a *hp) Push(x any) { *a = append(*a, x.(pair)) }
func (a *hp) Pop() any   { l := len(*a); t := (*a)[l-1]; *a = (*a)[:l-1]; return t }
```

### Rust

> 源码：[2617 Minimum Number of Visited Cells in a Grid.rs](./2617%20Minimum%20Number%20of%20Visited%20Cells%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/

impl Solution {
    pub fn minimum_visited_cells(grid: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2617](https://leetcode.cn/problems/minimum-number-of-visited-cells-in-a-grid/description/) · [LeetCode #2617](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/)。
