# [407. 接雨水 II (Trapping Rain Water II)](https://leetcode.cn/problems/trapping-rain-water-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/trapping-rain-water-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/trapping-rain-water-ii/description/) | 源码：[JavaScript](./407%20Trapping%20Rain%20Water%20II.js) · [Go](./407%20Trapping%20Rain%20Water%20II.go) · [Rust](./407%20Trapping%20Rain%20Water%20II.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵，其中的值均为非负整数，代表二维高度图每个单元的高度，请计算图中形状最多能接多少体积的雨水。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/trap1-3d.jpg" /></p>

<pre>
<strong>输入:</strong> heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]
<strong>输出:</strong> 4
<strong>解释:</strong> 下雨后，雨水将会被上图蓝色的方块中。总的接雨水量为1+2+1=4。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<p><img alt="" src="./images/trap2-3d.jpg" /></p>

<pre>
<strong>输入:</strong> heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]
<strong>输出:</strong> 10
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == heightMap.length</code></li>
	<li><code>n == heightMap[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>0 &lt;= heightMap[i][j] &lt;= 2 * 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 一维接雨水可用左右最高柱，二维无法用两根指针。水从边界溢出，某格最终水位由「从边界进入的最低瓶颈」决定。
>
> 把边界高度放入小根堆并向内扩展：弹出当前最低围栏 $h$，邻格若更矮则积 $h-\textit{height}$，再以 $\max(h,\textit{height})$ 作为新围栏入堆。
>
> 小根堆保证先处理最矮瓶颈，水位单调不降，每个格子只入堆一次。

接雨水问题的变种，由于矩阵的边界上的高度是确定的，因此可以将矩阵的边界上的高度加入优先队列，然后从优先队列中取出最小的高度，然后将其四周的高度与其比较，如果四周的高度小于当前高度，则可以接雨水，接雨水的体积为当前高度减去四周的高度，然后将较大的高度加入优先队列，重复上述过程，直到优先队列为空。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> The 1-D two-pointer argument does not extend to a matrix. Water escapes over the boundary, so a cell's water level is the lowest bottleneck on a path from the border.
>
> Push every border height into a min-heap and grow inward. Pop the lowest wall $h$; a shorter neighbor traps $h-\textit{height}$ and re-enters with wall $\max(h,\textit{height})$.
>
> The heap always expands from the current lowest rim, so water levels never decrease and each cell is pushed once.

This is a variant of the trapping rain water problem. Since the heights on the matrix boundaries are fixed, we can add these boundary heights to a priority queue. Then, we repeatedly take out the minimum height from the priority queue and compare it with the heights of its four adjacent cells. If an adjacent cell's height is less than the current height, we can trap water there. The volume of trapped water is the difference between the current height and the adjacent height. We then add the larger height back to the priority queue and repeat this process until the priority queue is empty.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维高度矩阵 heightMap"]) --> A["将四周边界格子入小根堆并标记已访问"]
    A --> B{"小根堆是否非空?"}
    B -->|"否"| Z(["返回累计接水总量"])
    B -->|"是"| C["弹出当前最低围栏 (h, r, c)"]
    C --> D["遍历四邻格，跳过越界或已访问格"]
    D --> E["累加储水 max(0, h - nh) 并以 max(h, nh) 入堆"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[407 Trapping Rain Water II.js](./407%20Trapping%20Rain%20Water%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/trapping-rain-water-ii/description/
 */

/**
 * @param {number[][]} heightMap
 * @return {number}
 */
var trapRainWater = function (heightMap) {
  const m = heightMap.length, n = heightMap[0].length;
  if (m < 3 || n < 3) return 0;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  const heap = new Heap((a, b) => a[0] - b[0]);
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (r === 0 || c === 0 || r === m - 1 || c === n - 1) {
        heap.push([heightMap[r][c], r, c]);
        seen[r][c] = true;
      }
    }
  }
  let water = 0;
  while (heap.size) {
    const [h, r, c] = heap.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc]) continue;
      seen[nr][nc] = true;
      water += Math.max(0, h - heightMap[nr][nc]);
      heap.push([Math.max(h, heightMap[nr][nc]), nr, nc]);
    }
  }
  return water;
};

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
```

### Go

> 源码：[407 Trapping Rain Water II.go](./407%20Trapping%20Rain%20Water%20II.go)

```go
// @desc see:https://leetcode.com/problems/trapping-rain-water-ii/description/

func trapRainWater(heightMap [][]int) (ans int) {
	m, n := len(heightMap), len(heightMap[0])
	pq := hp{}
	vis := make([][]bool, m)
	for i, row := range heightMap {
		vis[i] = make([]bool, n)
		for j, v := range row {
			if i == 0 || i == m-1 || j == 0 || j == n-1 {
				heap.Push(&pq, tuple{v, i, j})
				vis[i][j] = true
			}
		}
	}
	dirs := []int{-1, 0, 1, 0, -1}
	for len(pq) > 0 {
		p := heap.Pop(&pq).(tuple)
		for k := 0; k < 4; k++ {
			x, y := p.i+dirs[k], p.j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] {
				ans += max(0, p.v-heightMap[x][y])
				vis[x][y] = true
				heap.Push(&pq, tuple{max(p.v, heightMap[x][y]), x, y})
			}
		}
	}
	return
}

type tuple struct{ v, i, j int }
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].v < h[j].v }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[407 Trapping Rain Water II.rs](./407%20Trapping%20Rain%20Water%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/trapping-rain-water-ii/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct QueueItem {
    max_height: i32,
    row: usize,
    column: usize,
}

impl PartialEq for QueueItem {
    fn eq(&self, other: &Self) -> bool {
        self.max_height.eq(&other.max_height)
    }
}

impl Eq for QueueItem {}

impl PartialOrd for QueueItem {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for QueueItem {
    fn cmp(&self, other: &Self) -> Ordering {
        other.max_height.cmp(&self.max_height)
    }
}

impl Solution {
    pub fn trap_rain_water(height_map: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;
        let rows = height_map.len();
        let columns = height_map.first().map_or(0, Vec::len);

        if rows > 2 && columns > 2 {
            let mut queue = Vec::with_capacity((columns - 2) * (rows - 2));

            queue.extend(
                (1..)
                    .zip(&height_map[0][1..columns - 1])
                    .map(|(column, &max_height)| QueueItem {
                        max_height,
                        row: 0,
                        column,
                    }),
            );

            for (i, xs) in height_map.iter().enumerate().take(rows - 1).skip(1) {
                queue.push(QueueItem {
                    max_height: xs[0],
                    row: i,
                    column: 0,
                });

                queue.push(QueueItem {
                    max_height: xs[columns - 1],
                    row: i,
                    column: columns - 1,
                });
            }

            queue.extend(
                (1..)
                    .zip(&height_map[rows - 1][1..columns - 1])
                    .map(|(column, &max_height)| QueueItem {
                        max_height,
                        row: rows - 1,
                        column,
                    }),
            );

            let mut queue = BinaryHeap::from(queue);
            let mut visited = vec![false; columns * rows];

            visited[..columns].fill(true);

            visited[columns..columns * (rows - 1)]
                .iter_mut()
                .step_by(columns)
                .for_each(|x| *x = true);

            visited[columns * 2 - 1..columns * (rows - 1)]
                .iter_mut()
                .step_by(columns)
                .for_each(|x| *x = true);

            visited[columns * (rows - 1)..].fill(true);

            while let Some(QueueItem {
                max_height,
                row,
                column,
            }) = queue.pop()
            {
                for (next_row, next_column) in [
                    (row.wrapping_sub(1), column),
                    (row, column.wrapping_sub(1)),
                    (row, column + 1),
                    (row + 1, column),
                ] {
                    if let Some(&next_height) = height_map.get(next_row).and_then(|x| x.get(next_column))
                        && let state @ false = &mut visited[columns * next_row + next_column]
                    {
                        *state = true;

                        if next_height < max_height {
                            result += max_height - next_height;

                            queue.push(QueueItem {
                                max_height,
                                row: next_row,
                                column: next_column,
                            });
                        } else {
                            queue.push(QueueItem {
                                max_height: next_height,
                                row: next_row,
                                column: next_column,
                            });
                        }
                    }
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
- 题目来源：[力扣中文 #407](https://leetcode.cn/problems/trapping-rain-water-ii/description/) · [LeetCode #407](https://leetcode.com/problems/trapping-rain-water-ii/description/)。
