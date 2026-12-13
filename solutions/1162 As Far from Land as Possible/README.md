# [1162. 地图分析 (As Far from Land as Possible)](https://leetcode.cn/problems/as-far-from-land-as-possible/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/as-far-from-land-as-possible/description/) · [LeetCode 英文题面](https://leetcode.com/problems/as-far-from-land-as-possible/description/) | 源码：[JavaScript](./1162%20As%20Far%20from%20Land%20as%20Possible.js) · [Go](./1162%20As%20Far%20from%20Land%20as%20Possible.go) · [Rust](./1162%20As%20Far%20from%20Land%20as%20Possible.rs)

## 题目描述

<p>你现在手里有一份大小为<meta charset="UTF-8" />&nbsp;<code>n x n</code>&nbsp;的 网格 <code>grid</code>，上面的每个 单元格 都用&nbsp;<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;标记好了。其中&nbsp;<code>0</code>&nbsp;代表海洋，<code>1</code>&nbsp;代表陆地。</p>

<p>请你找出一个海洋单元格，这个海洋单元格到离它最近的陆地单元格的距离是最大的，并返回该距离。如果网格上只有陆地或者海洋，请返回&nbsp;<code>-1</code>。</p>

<p>我们这里说的距离是「曼哈顿距离」（&nbsp;Manhattan Distance）：<code>(x0, y0)</code> 和&nbsp;<code>(x1, y1)</code>&nbsp;这两个单元格之间的距离是&nbsp;<code>|x0 - x1| + |y0 - y1|</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1336_ex1.jpeg" /></strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0,1],[0,0,0],[1,0,1]]
<strong>输出：</strong>2
<strong>解释： </strong>
海洋单元格 (1, 1) 和所有陆地单元格之间的距离都达到最大，最大距离为 2。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/1336_ex2.jpeg" /></strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0,0],[0,0,0],[0,0,0]]
<strong>输出：</strong>4
<strong>解释： </strong>
海洋单元格 (2, 2) 和所有陆地单元格之间的距离都达到最大，最大距离为 4。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 100</code></li>
	<li><code>grid[i][j]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 所求是海洋格到最近陆地的距离的最大值。对每个海洋分别 BFS 会重复访问。把全部陆地同时入队做多源 BFS，每扩散一层距离加一，最后一层海洋被染上的步数即最远距。全是陆地或全是海洋时不存在答案，返回 $-1$。

我们可以将所有陆地单元格加入队列 $q$ 中，如果队列为空，或者队列中元素个数等于网格中的单元格个数，则说明网格中只有陆地或者海洋，返回 $-1$。

否则，我们从陆地单元格开始进行广度优先搜索。定义初始步数 $\textit{ans}=-1$。

在每一轮搜索中，我们将队列中的所有单元格向四个方向扩散，若单元格是海洋单元格，则将其标记为陆地单元格，并加入队列。在一轮扩散完成后，我们将步数加 $1$。重复这一过程，直到队列为空。

最后，我们返回步数 $\textit{ans}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是网格的边长。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> We want the maximum, over water cells, of the distance to the nearest land. A BFS from every water cell repeats visits. Multi-source BFS from all land cells grows one layer per step; the last water painted is that maximum. All-land or all-water grids have no answer, so return $-1$.

We can add all land cells to the queue $q$. If the queue is empty, or the number of elements in the queue equals the number of cells in the grid, it means that the grid contains only land or ocean, so return $-1$.

Otherwise, we start BFS from the land cells. Define the initial step count $\textit{ans}=-1$.

In each round of search, we spread all cells in the queue in four directions. If a cell is an ocean cell, we mark it as a land cell and add it to the queue. After a round of spreading, we increase the step count by $1$. Repeat this process until the queue is empty.

Finally, we return the step count $\textit{ans}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 海陆网格 grid"]) --> A["将所有陆地 (1) 坐标同时入队"]
    A --> B{"全为陆地或全为海洋?"}
    B -->|"是"| C(["直接返回 -1"])
    B -->|"否"| D["多源 BFS 逐层向外扩展未访问海洋 (0)"]
    D --> E["标记新访问海洋为 1 并步数 ans 加 1"]
    E --> F{"队列非空?"}
    F -->|"是"| D
    F -->|"否"| Z(["返回最远海洋距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1162 As Far from Land as Possible.js](./1162%20As%20Far%20from%20Land%20as%20Possible.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/as-far-from-land-as-possible/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxDistance(grid) {
    const n = grid.length;
    const q = [];
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] === 1) {
                q.push([
                    i,
                    j
                ]);
            }
        }
    }
    let ans = -1;
    if (q.length === 0 || q.length === n * n) {
        return ans;
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(q.length > 0){
        for(let m = q.length; m; --m){
            const [i, j] = q.shift();
            for(let k = 0; k < 4; ++k){
                const x = i + dirs[k];
                const y = j + dirs[k + 1];
                if (x >= 0 && x < n && y >= 0 && y < n && grid[x][y] === 0) {
                    grid[x][y] = 1;
                    q.push([
                        x,
                        y
                    ]);
                }
            }
        }
        ++ans;
    }
    return ans;
}
```

### Go

> 源码：[1162 As Far from Land as Possible.go](./1162%20As%20Far%20from%20Land%20as%20Possible.go)

```go
// @desc see:https://leetcode.com/problems/as-far-from-land-as-possible/description/

func maxDistance(grid [][]int) int {
	n := len(grid)
	q := [][2]int{}
	for i, row := range grid {
		for j, v := range row {
			if v == 1 {
				q = append(q, [2]int{i, j})
			}
		}
	}
	ans := -1
	if len(q) == 0 || len(q) == n*n {
		return ans
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		for i := len(q); i > 0; i-- {
			p := q[0]
			q = q[1:]
			for k := 0; k < 4; k++ {
				x, y := p[0]+dirs[k], p[1]+dirs[k+1]
				if x >= 0 && x < n && y >= 0 && y < n && grid[x][y] == 0 {
					grid[x][y] = 1
					q = append(q, [2]int{x, y})
				}
			}
		}
		ans++
	}
	return ans
}
```

### Rust

> 源码：[1162 As Far from Land as Possible.rs](./1162%20As%20Far%20from%20Land%20as%20Possible.rs)

```rust
// @desc see:https://leetcode.com/problems/as-far-from-land-as-possible/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_distance(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let n = grid.len();
        let mut queue = VecDeque::new();

        for (y, row) in grid.iter().enumerate() {
            for (x, &value) in row.iter().enumerate() {
                if value != 0 {
                    queue.push_back((y, x));
                }
            }
        }

        if queue.is_empty() || queue.len() == n * n {
            -1
        } else {
            let mut result = 0;

            loop {
                for _ in 0..queue.len() {
                    let (y, x) = queue.pop_front().unwrap();

                    for (next_y, next_x) in [(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)] {
                        if let Some(value @ 0) = grid.get_mut(next_y).and_then(|row| row.get_mut(next_x)) {
                            *value = 1;

                            queue.push_back((next_y, next_x));
                        }
                    }
                }

                if queue.is_empty() {
                    break;
                }

                result += 1;
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1162](https://leetcode.cn/problems/as-far-from-land-as-possible/description/) · [LeetCode #1162](https://leetcode.com/problems/as-far-from-land-as-possible/description/)。
