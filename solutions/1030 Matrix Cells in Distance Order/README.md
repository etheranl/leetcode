# [1030. 距离顺序排列矩阵单元格 (Matrix Cells in Distance Order)](https://leetcode.cn/problems/matrix-cells-in-distance-order/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/matrix-cells-in-distance-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/matrix-cells-in-distance-order/description/) | 源码：[JavaScript](./1030%20Matrix%20Cells%20in%20Distance%20Order.js) · [Go](./1030%20Matrix%20Cells%20in%20Distance%20Order.go) · [Rust](./1030%20Matrix%20Cells%20in%20Distance%20Order.rs)

## 题目描述

<p>给定四个整数 <code>rows</code>&nbsp;,&nbsp; &nbsp;<code>cols</code> ,&nbsp; <code>rCenter</code> 和 <code>cCenter</code> 。有一个&nbsp;<code>rows x cols</code>&nbsp;的矩阵，你在单元格上的坐标是&nbsp;<code>(rCenter, cCenter)</code> 。</p>

<p>返回矩阵中的所有单元格的坐标，并按与<em>&nbsp;</em><code>(rCenter, cCenter)</code><em>&nbsp;</em>的 <strong>距离</strong> 从最小到最大的顺序排。你可以按 <strong>任何</strong> 满足此条件的顺序返回答案。</p>

<p>单元格<code>(r1, c1)</code> 和 <code>(r2, c2)</code> 之间的距离为<code>|r1 - r2| + |c1 - c2|</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rows = 1, cols = 2, rCenter = 0, cCenter = 0
<strong>输出：</strong>[[0,0],[0,1]]
<strong>解释</strong>：从 (r0, c0) 到其他单元格的距离为：[0,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rows = 2, cols = 2, rCenter = 0, cCenter = 1
<strong>输出：</strong>[[0,1],[0,0],[1,1],[1,0]]
<strong>解释</strong>：从 (r0, c0) 到其他单元格的距离为：[0,1,1,2]
[[0,1],[1,1],[0,0],[1,0]] 也会被视作正确答案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rows = 2, cols = 3, rCenter = 1, cCenter = 2
<strong>输出：</strong>[[1,2],[0,2],[1,1],[0,1],[1,0],[0,0]]
<strong>解释</strong>：从 (r0, c0) 到其他单元格的距离为：[0,1,1,2,2,3]
其他满足题目要求的答案也会被视为正确，例如 [[1,2],[1,1],[0,2],[1,0],[0,1],[0,0]]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rows, cols &lt;= 100</code></li>
	<li><code>0 &lt;= rCenter &lt; rows</code></li>
	<li><code>0 &lt;= cCenter &lt; cols</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 按曼哈顿距离对 $\textit{rows}\times \textit{cols}$ 个格子排序即可， $r,c\le 100$ 时 $O(rc \log(rc))$ 可过。距离为 $d$ 的格子恰好组成以中心为原点的菱形，按层扩展不必比较距离。
>
> 从 $(\textit{rCenter},\textit{cCenter})$ 做广度优先，每一层的格子距离比上一层恰好多 $1$，出队顺序就是题目要求的顺序。
>
> 用队列与访问标记避免重复入队，扫完所有格子即得答案。

我们定义一个队列 $q$，初始时将坐标点 $(\textit{rCenter}, \textit{cCenter})$ 入队，用一个二维布尔数组 $\textit{vis}$ 记录已经访问过的点，初始时 $\textit{vis}[\textit{rCenter}][\textit{cCenter}]$ 为 $\textit{true}$。

接下来，我们不断地从队列中取出一个点，将其加入答案数组，然后将其上下左右四个相邻点加入队列，注意要判断这些点是否已经访问过，如果没有访问过，就将其标记为已访问，并将其加入队列。一直重复这个过程，直到队列为空，此时答案数组中的点就是按照距离从小到大的顺序排列的。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sorting all $\textit{rows}\times \textit{cols}$ cells by Manhattan distance works for $r,c\le 100$. Cells at distance $d$ form a diamond, so a layer-by-layer walk already yields the order.
>
> BFS from $(\textit{rCenter},\textit{cCenter})$ visits distance $d+1$ only after distance $d$, which is the required order.
>
> A queue and a visited grid prevent duplicates; the dequeue sequence is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行列数与中心 (rCenter, cCenter)"]) --> A["中心点入队并标记已访问 vis"]
    A --> B{"BFS 队列非空?"}
    B -->|"否"| Z(["返回按序收集的坐标列表"])
    B -->|"是"| C["队头出队并加入结果数组"]
    C --> D["遍历四邻坐标, 若合法且未访问则标记并入队"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1030 Matrix Cells in Distance Order.js](./1030%20Matrix%20Cells%20in%20Distance%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/matrix-cells-in-distance-order/description/
 */

/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rCenter
 * @param {number} cCenter
 * @return {number[][]}
 */
var allCellsDistOrder = function(rows, cols, rCenter, cCenter) {
  const result = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      result.push([row, col]);
    }
  }
  return result.sort((a, b) => {
    return Math.abs(a[0] - rCenter) + Math.abs(a[1] - cCenter)
      - Math.abs(b[0] - rCenter) - Math.abs(b[1] - cCenter);
  });
};
```

### Go

> 源码：[1030 Matrix Cells in Distance Order.go](./1030%20Matrix%20Cells%20in%20Distance%20Order.go)

```go
// @desc see:https://leetcode.com/problems/matrix-cells-in-distance-order/description/

func allCellsDistOrder(rows int, cols int, rCenter int, cCenter int) (ans [][]int) {
	q := [][]int{{rCenter, cCenter}}
	vis := make([][]bool, rows)
	for i := range vis {
		vis[i] = make([]bool, cols)
	}
	vis[rCenter][cCenter] = true
	dirs := [5]int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		for n := len(q); n > 0; n-- {
			p := q[0]
			q = q[1:]
			ans = append(ans, p)
			for k := 0; k < 4; k++ {
				x, y := p[0]+dirs[k], p[1]+dirs[k+1]
				if x >= 0 && x < rows && y >= 0 && y < cols && !vis[x][y] {
					vis[x][y] = true
					q = append(q, []int{x, y})
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[1030 Matrix Cells in Distance Order.rs](./1030%20Matrix%20Cells%20in%20Distance%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/matrix-cells-in-distance-order/description/

use std::collections::VecDeque;

impl Solution {
    pub fn all_cells_dist_order(rows: i32, cols: i32, r_center: i32, c_center: i32) -> Vec<Vec<i32>> {
        let rows = rows.cast_unsigned();
        let cols = cols.cast_unsigned();
        let r_center = r_center.cast_unsigned();
        let c_center = c_center.cast_unsigned();
        let mut result = Vec::with_capacity(cols as usize * rows as usize);
        let mut queue = VecDeque::new();
        let mut node = (r_center, c_center);

        loop {
            let (r, c) = node;

            result.push(vec![r as _, c as _]);

            if r <= r_center {
                if c <= c_center && r != 0 {
                    queue.push_back((r - 1, c));
                }

                if c >= c_center && c + 1 != cols {
                    queue.push_back((r, c + 1));
                }
            }

            if r >= r_center {
                if c <= c_center && c != 0 {
                    queue.push_back((r, c - 1));
                }

                if c >= c_center && r + 1 != rows {
                    queue.push_back((r + 1, c));
                }
            }

            if let Some(next_node) = queue.pop_front() {
                node = next_node;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1030](https://leetcode.cn/problems/matrix-cells-in-distance-order/description/) · [LeetCode #1030](https://leetcode.com/problems/matrix-cells-in-distance-order/description/)。
