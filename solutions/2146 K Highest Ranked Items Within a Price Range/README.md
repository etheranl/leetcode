# [2146. 价格范围内最高排名的 K 样物品 (K Highest Ranked Items Within a Price Range)](https://leetcode.cn/problems/k-highest-ranked-items-within-a-price-range/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/k-highest-ranked-items-within-a-price-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/description/) | 源码：[JavaScript](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.js) · [Go](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.go) · [Rust](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>grid</code>&nbsp;，它的大小为&nbsp;<code>m x n</code>&nbsp;，表示一个商店中物品的分布图。数组中的整数含义为：</p>

<ul>
	<li><code>0</code>&nbsp;表示无法穿越的一堵墙。</li>
	<li><code>1</code>&nbsp;表示可以自由通过的一个空格子。</li>
	<li>所有其他正整数表示该格子内的一样物品的价格。你可以自由经过这些格子。</li>
</ul>

<p>从一个格子走到上下左右相邻格子花费&nbsp;<code>1</code>&nbsp;步。</p>

<p>同时给你一个整数数组&nbsp;<code>pricing</code> 和&nbsp;<code>start</code>&nbsp;，其中&nbsp;<code>pricing = [low, high]</code> 且&nbsp;<code>start = [row, col]</code>&nbsp;，表示你开始位置为&nbsp;<code>(row, col)</code>&nbsp;，同时你只对物品价格在<strong>&nbsp;闭区间</strong>&nbsp;<code>[low, high]</code>&nbsp;之内的物品感兴趣。同时给你一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你想知道给定范围 <strong>内</strong>&nbsp;且 <strong>排名最高</strong>&nbsp;的 <code>k</code>&nbsp;件物品的 <strong>位置</strong>&nbsp;。排名按照优先级从高到低的以下规则制定：</p>

<ol>
	<li>距离：定义为从&nbsp;<code>start</code>&nbsp;到一件物品的最短路径需要的步数（<strong>较近</strong>&nbsp;距离的排名更高）。</li>
	<li>价格：<strong>较低</strong>&nbsp;价格的物品有更高优先级，但只考虑在给定范围之内的价格。</li>
	<li>行坐标：<strong>较小</strong>&nbsp;行坐标的有更高优先级。</li>
	<li>列坐标：<strong>较小</strong>&nbsp;列坐标的有更高优先级。</li>
</ol>

<p>请你返回给定价格内排名最高的 <code>k</code>&nbsp;件物品的坐标，将它们按照排名排序后返回。如果给定价格内少于 <code>k</code>&nbsp;件物品，那么请将它们的坐标&nbsp;<strong>全部</strong>&nbsp;返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio.png" style="width: 200px; height: 151px;"></p>

<pre><b>输入：</b>grid = [[1,2,0,1],[1,3,0,1],[0,2,5,1]], pricing = [2,5], start = [0,0], k = 3
<b>输出：</b>[[0,1],[1,1],[2,1]]
<b>解释：</b>起点为 (0,0) 。
价格范围为 [2,5] ，我们可以选择的物品坐标为 (0,1)，(1,1)，(2,1) 和 (2,2) 。
这些物品的排名为：
- (0,1) 距离为 1
- (1,1) 距离为 2
- (2,1) 距离为 3
- (2,2) 距离为 4
所以，给定价格范围内排名最高的 3 件物品的坐标为 (0,1)，(1,1) 和 (2,1) 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2drawio1.png" style="width: 200px; height: 151px;"></p>

<pre><b>输入：</b>grid = [[1,2,0,1],[1,3,3,1],[0,2,5,1]], pricing = [2,3], start = [2,3], k = 2
<b>输出：</b>[[2,1],[1,2]]
<b>解释：</b>起点为 (2,3) 。
价格范围为 [2,3] ，我们可以选择的物品坐标为 (0,1)，(1,1)，(1,2) 和 (2,1) 。
这些物品的排名为： 
- (2,1) 距离为 2 ，价格为 2
- (1,2) 距离为 2 ，价格为 3
- (1,1) 距离为 3
- (0,1) 距离为 4
所以，给定价格范围内排名最高的 2 件物品的坐标为 (2,1) 和 (1,2) 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/example3.png" style="width: 149px; height: 150px;"></p>

<pre><b>输入：</b>grid = [[1,1,1],[0,0,1],[2,3,4]], pricing = [2,3], start = [0,0], k = 3
<b>输出：</b>[[2,1],[2,0]]
<b>解释：</b>起点为 (0,0) 。
价格范围为 [2,3] ，我们可以选择的物品坐标为 (2,0) 和 (2,1) 。
这些物品的排名为：
- (2,1) 距离为 5
- (2,0) 距离为 6
所以，给定价格范围内排名最高的 2 件物品的坐标为 (2,1) 和 (2,0) 。
注意，k = 3 但给定价格范围内只有 2 件物品。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>pricing.length == 2</code></li>
	<li><code>2 &lt;= low &lt;= high &lt;= 10<sup>5</sup></code></li>
	<li><code>start.length == 2</code></li>
	<li><code>0 &lt;= row &lt;= m - 1</code></li>
	<li><code>0 &lt;= col &lt;= n - 1</code></li>
	<li><code>grid[row][col] &gt; 0</code></li>
	<li><code>1 &lt;= k &lt;= m * n</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 排序

> **思考**
>
> 排名先比距离，再比价格、行、列。网格可达 $10^4$ 量级，对每个格子单独求最短路过重。从起点 BFS 的层次即曼哈顿障碍距离，且首次访问即为最短。
>
> 搜索中收集价格落在 $[\textit{low},\textit{high}]$ 的格子及其距离，最后按四元组排序取前 $k$。
>
> 把访问过的格子置 $0$ 以免入队两次。

我们可以从 $(\textit{row}, \textit{col})$ 出发，使用广度优先搜索找到所有价格在 $[\textit{low}, \textit{high}]$ 范围内的物品，将这些物品的距离、价格、行坐标和列坐标存入数组 $pq$ 中。

最后对 $pq$ 按照距离、价格、行坐标和列坐标的顺序排序，取前 $k$ 个物品的坐标返回。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS + Sorting

> **Thinking**
>
> Rank is distance, then price, then row, then column. All-pairs shortest paths are too heavy. BFS from the start yields obstacle-aware distance, and the first visit is shortest.
>
> Collect cells whose price lies in $[\textit{low},\textit{high}]$ together with their distance, sort the quadruples, and take the first $k$.
>
> Mark visited cells as $0$ so they are not enqueued twice.

We can start from $(\textit{row}, \textit{col})$ and use breadth-first search to find all items with prices in the range $[\textit{low}, \textit{high}]$. Store the distance, price, row coordinate, and column coordinate of these items in the array $pq$.

Finally, sort $pq$ by distance, price, row coordinate, and column coordinate, and return the coordinates of the first $k$ items.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the 2D array $\textit{grid}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 grid、价格 [low, high]、起点 start 与 k"]) --> A["起点入队并标记访问, 按层 BFS 扩散并记录距离 dist"]
    A --> B["遇非墙格子若价格落在 [low, high] 则收入列表"]
    B --> C["记录四元组 (dist, price, row, col), 格子置 0 防重访"]
    C --> D["BFS 结束后按四元组升序排序候选物品"]
    D --> Z(["取前 k 项的 [row, col] 坐标返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2146 K Highest Ranked Items Within a Price Range.js](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/description/
 */

/**
 * @param {number[][]} grid
 * @param {number[]} pricing
 * @param {number[]} start
 * @param {number} k
 * @return {number[][]}
 */
function highestRankedKItems(grid, pricing, start, k) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const [row, col] = start;
    const [low, high] = pricing;
    let q = [
        [
            row,
            col
        ]
    ];
    const pq = [];
    if (low <= grid[row][col] && grid[row][col] <= high) {
        pq.push([
            0,
            grid[row][col],
            row,
            col
        ]);
    }
    grid[row][col] = 0;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    for(let step = 1; q.length > 0; ++step){
        const nq = [];
        for (const [x, y] of q){
            for(let j = 0; j < 4; j++){
                const nx = x + dirs[j];
                const ny = y + dirs[j + 1];
                if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] > 0) {
                    if (low <= grid[nx][ny] && grid[nx][ny] <= high) {
                        pq.push([
                            step,
                            grid[nx][ny],
                            nx,
                            ny
                        ]);
                    }
                    grid[nx][ny] = 0;
                    nq.push([
                        nx,
                        ny
                    ]);
                }
            }
        }
        q = nq;
    }
    pq.sort((a, b)=>{
        if (a[0] !== b[0]) return a[0] - b[0];
        if (a[1] !== b[1]) return a[1] - b[1];
        if (a[2] !== b[2]) return a[2] - b[2];
        return a[3] - b[3];
    });
    const ans = [];
    for(let i = 0; i < Math.min(k, pq.length); i++){
        ans.push([
            pq[i][2],
            pq[i][3]
        ]);
    }
    return ans;
}
```

### Go

> 源码：[2146 K Highest Ranked Items Within a Price Range.go](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.go)

```go
// @desc see:https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/description/

func highestRankedKItems(grid [][]int, pricing []int, start []int, k int) (ans [][]int) {
	m, n := len(grid), len(grid[0])
	row, col := start[0], start[1]
	low, high := pricing[0], pricing[1]
	q := [][2]int{{row, col}}
	pq := [][]int{}
	if low <= grid[row][col] && grid[row][col] <= high {
		pq = append(pq, []int{0, grid[row][col], row, col})
	}
	grid[row][col] = 0
	dirs := [5]int{-1, 0, 1, 0, -1}
	for step := 1; len(q) > 0; step++ {
		for sz := len(q); sz > 0; sz-- {
			x, y := q[0][0], q[0][1]
			q = q[1:]
			for j := 0; j < 4; j++ {
				nx, ny := x+dirs[j], y+dirs[j+1]
				if nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] > 0 {
					if low <= grid[nx][ny] && grid[nx][ny] <= high {
						pq = append(pq, []int{step, grid[nx][ny], nx, ny})
					}
					grid[nx][ny] = 0
					q = append(q, [2]int{nx, ny})
				}
			}
		}
	}
	sort.Slice(pq, func(i, j int) bool {
		a, b := pq[i], pq[j]
		if a[0] != b[0] {
			return a[0] < b[0]
		}
		if a[1] != b[1] {
			return a[1] < b[1]
		}
		if a[2] != b[2] {
			return a[2] < b[2]
		}
		return a[3] < b[3]
	})
	for i := 0; i < len(pq) && i < k; i++ {
		ans = append(ans, pq[i][2:])
	}
	return
}
```

### Rust

> 源码：[2146 K Highest Ranked Items Within a Price Range.rs](./2146%20K%20Highest%20Ranked%20Items%20Within%20a%20Price%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn highest_ranked_k_items(grid: Vec<Vec<i32>>, pricing: Vec<i32>, start: Vec<i32>, k: i32) -> Vec<Vec<i32>> {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let [low, high] = pricing.try_into().ok().unwrap();
        let [start_row, start_col] = start.try_into().ok().unwrap();
        let price_range = low.cast_unsigned()..=high.cast_unsigned();
        let k = k.cast_unsigned() as usize;
        let node = (start_row.cast_unsigned(), start_col.cast_unsigned());
        let mut distance = 1;
        let mut queue = VecDeque::from([node]);
        let mut candidates = Vec::<(u32, u32, u32, u32)>::with_capacity(columns * rows);
        let start_price = mem::take(&mut grid[node.0 as usize][node.1 as usize]).cast_unsigned();

        if price_range.contains(&start_price) {
            candidates.push((0, start_price, node.0, node.1));
        }

        loop {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                for next in [
                    (node.0.wrapping_sub(1), node.1),
                    (node.0, node.1.wrapping_sub(1)),
                    (node.0, node.1 + 1),
                    (node.0 + 1, node.1),
                ] {
                    if let Some(cell) = grid
                        .get_mut(next.0 as usize)
                        .and_then(|row| row.get_mut(next.1 as usize))
                        && *cell != 0
                    {
                        let price = mem::take(cell).cast_unsigned();

                        if price_range.contains(&price) {
                            candidates.push((distance, price, next.0, next.1));
                        }

                        queue.push_back(next);
                    }
                }
            }

            if queue.is_empty() {
                break;
            }

            distance += 1;
        }

        if k < candidates.len() {
            candidates.select_nth_unstable(k);
            candidates.truncate(k);
        }

        candidates.sort_unstable();

        candidates
            .into_iter()
            .map(|(_, _, row, column)| vec![row as _, column as _])
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2146](https://leetcode.cn/problems/k-highest-ranked-items-within-a-price-range/description/) · [LeetCode #2146](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/description/)。
