# [3905. 多源图像渲染 (Multi Source Flood Fill)](https://leetcode.cn/problems/multi-source-flood-fill/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/multi-source-flood-fill/description/) · [LeetCode 英文题面](https://leetcode.com/problems/multi-source-flood-fill/description/) | 源码：[JavaScript](./3905%20Multi%20Source%20Flood%20Fill.js) · [Go](./3905%20Multi%20Source%20Flood%20Fill.go) · [Rust](./3905%20Multi%20Source%20Flood%20Fill.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>m</code>，分别表示一个网格的行数和列数。</p>

<p>同时给你一个二维整数数组 <code>sources</code>，其中 <code>sources[i] = [r<sub>i</sub>, c<sub>i</sub>, color<sub>i</sub>]</code> 表示单元格 <code>(r<sub>i</sub>, c<sub>i</sub>)</code> 初始被涂上颜色 <code>color<sub>i</sub></code>。所有其他单元格初始均未着色，用 0 表示。</p>

<p>在每一单位时间中，所有当前已着色的单元格都会将其颜色向上下左右四个方向扩散到所有相邻的&nbsp;<strong>未着色&nbsp;</strong>单元格。所有扩散同时发生。</p>

<p>如果&nbsp;<strong>多个&nbsp;</strong>颜色在同一时间步到达同一个未着色单元格，该单元格将采用具有&nbsp;<strong>最大&nbsp;</strong>值的颜色。</p>

<p>这个过程持续进行，直到没有更多的单元格可以被着色。</p>

<p>返回一个二维整数数组，表示网格的最终状态，其中每个单元格包含其最终的颜色。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, m = 3, sources = [[0,0,1],[2,2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,1,2],[1,2,2],[2,2,2]]</span></p>

<p><strong>解释：</strong></p>

<p>每个时间步的网格如下：</p>

<p><img alt="" src="./images/g50new.png" style="width: 500px; height: 174px;" /></p>

<p>在时间步 2，单元格 <code>(0, 2)</code>，<code>(1, 1)</code> 和 <code>(2, 0)</code> 同时被两种颜色到达，因此它们被分配颜色 2，因为它是其中的最大值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, m = 3, sources = [[0,1,3],[1,1,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[3,3,3],[5,5,5],[5,5,5]]</span></p>

<p><strong>解释：</strong></p>

<p>每个时间步的网格如下：</p>

<p><img alt="" src="./images/g51new.png" style="width: 500px; height: 177px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, m = 2, sources = [[1,1,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[5,5],[5,5]]</span></p>

<p><strong>解释：</strong></p>

<p>每个时间步的网格如下：</p>

<p><img alt="" src="./images/g52new.png" style="width: 500px; height: 150px;" />​​​​​​​</p>

<p>由于只有一个源，所有单元格都被分配相同的颜色。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n * m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= sources.length &lt;= n * m</code></li>
	<li><code>sources[i] = [r<sub>i</sub>, c<sub>i</sub>, color<sub>i</sub>]</code></li>
	<li><code>0 &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>0 &lt;= c<sub>i</sub> &lt;= m - 1</code></li>
	<li><code>1 &lt;= color<sub>i</sub> &lt;= 10<sup>6</sup>​​​​​​​</code></li>
	<li><code>sources</code> 中的所有 <code>(r<sub>i</sub>, c<sub>i</sub>​​​​​​​)</code> 互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一： 多源 BFS

> **思考**
>
> 格子规模 $n\cdot m\le 10^5$，逐源独立 BFS 会在重叠区域重复染色。同一时刻多个颜色到达同一格时须取较大颜色，因此各源必须按时间同步扩散。
>
> 多源 BFS 把所有源同时入队，每一时间步用哈希表 $\textit{vis}$ 汇聚本步新触及的格子，并对同一格保留最大颜色，再统一写入答案并进入下一轮。
>
> 已着色格子不再扩展，保证每个格子至多被确定一次，总时间为网格规模的线性。

我们可以使用多源 BFS 来模拟这个过程。

定义一个队列 $q$ 来存储当前正在扩散的单元格。初始时，将所有源单元格加入队列，并将它们的颜色设置在答案数组 $\textit{ans}$ 中。

在每一次迭代中，我们使用一个哈希表 $\textit{vis}$ 来记录在当前时间步中被访问过的单元格及其对应的颜色的最大值。对于队列中的每个单元格，我们尝试向上下左右四个方向扩散。如果相邻的单元格未被着色，我们将其加入 $\textit{vis}$ 中，并更新颜色为当前单元格颜色与 $\textit{vis}$ 中已有颜色的最大值。

在处理完当前队列中的所有单元格后，我们清空队列，并将 $\textit{vis}$ 中的单元格加入队列，同时更新答案数组 $\textit{ans}$ 中对应位置的颜色。

我们重复这个过程，直到队列为空，即没有更多的单元格可以被着色。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Multi-source BFS

> **Thinking**
>
> The grid has size $n\cdot m\le 10^5$, so a separate BFS from each source would recolor overlapping cells many times. When several colors arrive in the same step we must keep the larger one, which forces the sources to expand in lockstep.
>
> Multi-source BFS enqueues every source at once. Each time step collects newly reached cells in a map $\textit{vis}$, retains the maximum color per cell, then writes those colors and continues.
>
> Already colored cells are never expanded again, so each cell is finalized at most once and the total time is linear in the grid size.

We can use multi-source BFS to simulate this process.

Define a queue $q$ to store the cells that are currently spreading their color. Initially, add all source cells to the queue and set their colors in the answer array $\textit{ans}$.

In each iteration, we use a hash table $\textit{vis}$ to record the cells visited at the current time step and the maximum color value for each cell. For each cell in the queue, we try to spread its color to the four adjacent directions (up, down, left, right). If a neighboring cell is uncolored, we add it to $\textit{vis}$ and update its color to be the maximum of the current cell's color and any existing color in $\textit{vis}$.

After processing all cells in the current queue, we clear the queue and add the cells from $\textit{vis}$ to the queue, updating their colors in the answer array $\textit{ans}$ accordingly.

We repeat this process until the queue is empty, meaning no more cells can be colored.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格尺寸 n, m 与源点列表 sources"]) --> A["将初始源点染色写入 ans 并全部入队 q"]
    A --> B{"队列 q 非空?"}
    B -->|"是"| C["向四邻扩展未染色格，用哈希表 vis 聚合本步同格最大颜色"]
    C --> D["统一将 vis 中网格写入 ans 并生成下一波队列 nq"]
    D --> B
    B -->|"否"| Z(["返回最终着色矩阵 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3905 Multi Source Flood Fill.js](./3905%20Multi%20Source%20Flood%20Fill.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/multi-source-flood-fill/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} sources
 * @return {number[][]}
 */
function colorGrid(n, m, sources) {
    const ans = Array.from({
        length: n
    }, ()=>Array(m).fill(0));
    let q = [
        ...sources.map((s)=>[
                ...s
            ])
    ];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    for (const [r, c, color] of q){
        ans[r][c] = color;
    }
    while(q.length > 0){
        const vis = new Map();
        for (const [r, c, color] of q){
            for(let i = 0; i < 4; i++){
                const x = r + dirs[i], y = c + dirs[i + 1];
                if (x >= 0 && x < n && y >= 0 && y < m && ans[x][y] === 0) {
                    const key = `${x},${y}`;
                    vis.set(key, Math.max(vis.get(key) || 0, color));
                }
            }
        }
        q = [];
        for (const [key, color] of vis.entries()){
            const [x, y] = key.split(',').map(Number);
            ans[x][y] = color;
            q.push([
                x,
                y,
                color
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3905 Multi Source Flood Fill.go](./3905%20Multi%20Source%20Flood%20Fill.go)

```go
// @desc see:https://leetcode.com/problems/multi-source-flood-fill/description/

func colorGrid(n int, m int, sources [][]int) [][]int {
	ans := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, m)
	}
	q := make([][]int, len(sources))
	copy(q, sources)
	dirs := []int{-1, 0, 1, 0, -1}
	for _, s := range q {
		ans[s[0]][s[1]] = s[2]
	}
	for len(q) > 0 {
		vis := make(map[[2]int]int)
		for _, curr := range q {
			r, c, color := curr[0], curr[1], curr[2]
			for i := 0; i < 4; i++ {
				x, y := r+dirs[i], c+dirs[i+1]
				if x >= 0 && x < n && y >= 0 && y < m && ans[x][y] == 0 {
					if color > vis[[2]int{x, y}] {
						vis[[2]int{x, y}] = color
					}
				}
			}
		}
		q = nil
		for pos, color := range vis {
			ans[pos[0]][pos[1]] = color
			q = append(q, []int{pos[0], pos[1], color})
		}
	}
	return ans
}
```

### Rust

> 源码：[3905 Multi Source Flood Fill.rs](./3905%20Multi%20Source%20Flood%20Fill.rs)

```rust
// @desc see:https://leetcode.com/problems/multi-source-flood-fill/description/

use std::collections::VecDeque;

impl Solution {
    pub fn color_grid(n: i32, m: i32, sources: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        const VISITING: i32 = i32::MIN;
        const MASK: i32 = i32::MAX;

        let n = n.cast_unsigned() as usize;
        let m = m.cast_unsigned() as usize;
        let mut result = vec![vec![0_i32; m]; n];

        let mut queue = sources
            .into_iter()
            .map(|source| {
                let [row, column, color] = <[_; 3]>::map(source.try_into().ok().unwrap(), i32::cast_unsigned);

                result[row as usize][column as usize] = color.cast_signed();

                (row, column)
            })
            .collect::<VecDeque<_>>();

        while !queue.is_empty() {
            for _ in 0..queue.len() {
                let (row, column) = queue.pop_front().unwrap();
                let row = row as usize;
                let column = column as usize;
                let color = result[row][column];

                for (next_row, next_column) in [
                    (row.wrapping_sub(1), column),
                    (row, column.wrapping_sub(1)),
                    (row, column + 1),
                    (row + 1, column),
                ] {
                    if let Some(state) = result.get_mut(next_row).and_then(|row| row.get_mut(next_column)) {
                        *state = if *state == 0 {
                            queue.push_back((next_row as _, next_column as _));

                            color | VISITING
                        } else if *state & VISITING == 0 {
                            continue;
                        } else {
                            u32::max((*state & MASK).cast_unsigned(), color.cast_unsigned()).cast_signed() | VISITING
                        };
                    }
                }
            }

            for &(row, column) in &queue {
                result[row as usize][column as usize] &= MASK;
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
- 题目来源：[力扣中文 #3905](https://leetcode.cn/problems/multi-source-flood-fill/description/) · [LeetCode #3905](https://leetcode.com/problems/multi-source-flood-fill/description/)。
