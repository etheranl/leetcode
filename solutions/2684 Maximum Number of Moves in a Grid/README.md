# [2684. 矩阵中移动的最大次数 (Maximum Number of Moves in a Grid)](https://leetcode.cn/problems/maximum-number-of-moves-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-moves-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/description/) | 源码：[JavaScript](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.js) · [Go](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.go) · [Rust](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>m x n</code> 的矩阵 <code>grid</code> ，矩阵由若干 <strong>正</strong> 整数组成。</p>

<p>你可以从矩阵第一列中的 <strong>任一</strong> 单元格出发，按以下方式遍历&nbsp;<code>grid</code> ：</p>

<ul>
	<li>从单元格 <code>(row, col)</code> 可以移动到&nbsp;<code>(row - 1, col + 1)</code>、<code>(row, col + 1)</code> 和 <code>(row + 1, col + 1)</code> 三个单元格中任一满足值 <strong>严格</strong> 大于当前单元格的单元格。</li>
</ul>

<p>返回你在矩阵中能够 <strong>移动</strong> 的 <strong>最大</strong> 次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/yetgriddrawio-10.png" style="width: 201px; height: 201px;">
<pre><strong>输入：</strong>grid = [[2,4,3,5],[5,4,9,3],[3,4,2,11],[10,9,13,15]]
<strong>输出：</strong>3
<strong>解释：</strong>可以从单元格 (0, 0) 开始并且按下面的路径移动：
- (0, 0) -&gt; (0, 1).
- (0, 1) -&gt; (1, 2).
- (1, 2) -&gt; (2, 3).
可以证明这是能够移动的最大次数。</pre>

<p><strong>示例 2：</strong></p>

<pre><img alt="" src="./images/yetgrid4drawio.png">
<strong>输入：</strong>grid = [[3,2,4],[2,1,9],[1,1,7]]
<strong>输出：</strong>0
<strong>解释：</strong>从第一列的任一单元格开始都无法移动。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 1000</code></li>
	<li><code>4 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 只能向右上、右、右下走到严格更大的格子。从每行起点分别 DFS 会重复访问。列推进具有 BFS 结构：第 $j$ 列能到达的行集合，决定第 $j+1$ 列的候选。
>
> 用集合保存当前列可达行，无后继则返回已走列数；走到最后一列则答案为 $n-1$。

我们定义一个队列 $q$，初始时将第一列的所有行坐标加入队列中。

接下来，我们从第一列开始，逐列进行遍历。对于每一列，我们将队列中的所有行坐标依次取出，然后对于每一个行坐标 $i$，我们得到其下一列的所有可能行坐标 $k$，并且满足 $\textit{grid}[i][j] < \textit{grid}[k][j + 1]$，将这些行坐标加入到一个新的集合 $t$ 中。如果 $t$ 为空，说明我们无法继续移动，返回当前列数。否则，我们将 $t$ 赋值给 $q$，继续下一列的遍历。

最后，如果我们遍历完了所有列，说明我们可以移动到最后一列，返回 $n - 1$。

时间复杂度 $O(mn)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Moves go to a strictly larger cell on the next column, slightly up, level, or down. Separate DFS from every start would revisit cells. Column-wise BFS is enough: the reachable rows in column $j$ generate candidates in column $j+1$.
>
> A set stores those rows; an empty next set returns the columns already walked, and reaching the last column yields $n-1$.

We define a queue $q$, and initially add all the row coordinates of the first column to the queue.

Next, we start from the first column and traverse column by column. For each column, we take out all the row coordinates in the queue one by one. For each row coordinate $i$, we get all possible row coordinates $k$ of the next column, and satisfy $\textit{grid}[i][j] < \textit{grid}[k][j + 1]$, and add these row coordinates to a new set $t$. If $t$ is empty, it means that we cannot continue to move, so we return the current column number. Otherwise, we assign $t$ to $q$ and continue to traverse the next column.

Finally, if we have traversed all the columns, it means that we can move to the last column, so we return $n - 1$.

The time complexity is $O(mn)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 grid"]) --> A["集合 q 初始化为第 0 列所有行坐标"]
    A --> B["按列 j = 0..n-2 向右推进"]
    B --> C["构造下一列可达集合 t: 检视右上、右、右下更大格"]
    C --> D{"新集合 t 为空?"}
    D -->|"是"| Z1(["提前返回当前已走步数 j"])
    D -->|"否"| E["令 q = t 并继续下一列"]
    E --> Z2(["走完全部列后返回 n - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2684 Maximum Number of Moves in a Grid.js](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxMoves(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let q = new Set(Array.from({
        length: m
    }, (_, i)=>i));
    for(let j = 0; j < n - 1; ++j){
        const t = new Set();
        for (const i of q){
            for(let k = i - 1; k <= i + 1; ++k){
                if (k >= 0 && k < m && grid[i][j] < grid[k][j + 1]) {
                    t.add(k);
                }
            }
        }
        if (t.size === 0) {
            return j;
        }
        q = t;
    }
    return n - 1;
}
```

### Go

> 源码：[2684 Maximum Number of Moves in a Grid.go](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/description/

func maxMoves(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	q := map[int]bool{}
	for i := range grid {
		q[i] = true
	}
	for j := 0; j < n-1; j++ {
		t := map[int]bool{}
		for i := range q {
			for k := i - 1; k <= i+1; k++ {
				if k >= 0 && k < m && grid[i][j] < grid[k][j+1] {
					t[k] = true
				}
			}
		}
		if len(t) == 0 {
			return j
		}
		q = t
	}
	return n - 1
}
```

### Rust

> 源码：[2684 Maximum Number of Moves in a Grid.rs](./2684%20Maximum%20Number%20of%20Moves%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/description/

use std::mem;

impl Solution {
    pub fn max_moves(grid: Vec<Vec<i32>>) -> i32 {
        let grid = grid
            .into_iter()
            .map(|row| row.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>())
            .collect::<Vec<_>>();

        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut cache = vec![0_i16; rows].into_boxed_slice();
        let mut result = 0;

        for column in 1..columns {
            let mut max_length = 0;
            let mut prev = 0;

            for (i, row) in grid.iter().enumerate() {
                let value = row[column];

                let mut max_moves = if grid
                    .get(i.wrapping_sub(1))
                    .is_some_and(|top_row| top_row[column - 1] < value)
                {
                    prev + 1
                } else {
                    i16::MIN
                };

                if row[column - 1] < value {
                    max_moves = max_moves.max(cache[i] + 1);
                }

                if grid.get(i + 1).is_some_and(|bottom_row| bottom_row[column - 1] < value) {
                    max_moves = max_moves.max(cache[i + 1] + 1);
                }

                let target = &mut cache[i];

                prev = mem::replace(target, max_moves);
                max_length = max_length.max(*target);
            }

            if max_length <= 0 {
                break;
            }

            result = result.max(max_length.cast_unsigned());
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2684](https://leetcode.cn/problems/maximum-number-of-moves-in-a-grid/description/) · [LeetCode #2684](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/description/)。
