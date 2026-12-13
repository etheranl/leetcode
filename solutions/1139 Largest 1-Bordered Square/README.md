# [1139. 最大的以 1 为边界的正方形 (Largest 1-Bordered Square)](https://leetcode.cn/problems/largest-1-bordered-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-1-bordered-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-1-bordered-square/description/) | 源码：[JavaScript](./1139%20Largest%201-Bordered%20Square.js) · [Go](./1139%20Largest%201-Bordered%20Square.go) · [Rust](./1139%20Largest%201-Bordered%20Square.rs)

## 题目描述

<p>给你一个由若干 <code>0</code> 和 <code>1</code> 组成的二维网格&nbsp;<code>grid</code>，请你找出边界全部由 <code>1</code> 组成的最大 <strong>正方形</strong> 子网格，并返回该子网格中的元素数量。如果不存在，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>grid = [[1,1,1],[1,0,1],[1,1,1]]
<strong>输出：</strong>9
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>grid = [[1,1,0,0]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length &lt;= 100</code></li>
	<li><code>1 &lt;= grid[0].length &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 为&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 判断边长为 $k$ 的正方形四边是否全为 $1$，若每次再扫边则立方之上还要乘 $k$。从每个格子预处理向下、向右连续 $1$ 的长度后，四条边是否够长均可 $O(1)$ 判定。
>
> 从大到小枚举 $k$ 再枚举左上角，第一次成立即得最大面积，避免继续检查更小正方形。

我们可以使用前缀和的方法预处理出每个位置向下和向右的连续 $1$ 的个数，记为 `down[i][j]` 和 `right[i][j]`。

然后我们枚举正方形的边长 $k$，从最大的边长开始枚举，然后枚举正方形的左上角位置 $(i, j)$，如果满足条件，即可返回 $k^2$。

时间复杂度 $O(mn \min(m, n))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> Checking four sides of every $k\times k$ square by walking them multiplies the cubic enumeration by $k$. After storing, for each cell, the run of $1$s down and right, each side is an $O(1)$ length test.
>
> Enumerate $k$ from large to small and the top-left corner; the first success is the maximum area.

We can use the prefix sum method to preprocess the number of consecutive 1s down and to the right of each position, denoted as `down[i][j]` and `right[i][j]`.

Then we enumerate the side length $k$ of the square, starting from the largest side length. Then we enumerate the upper left corner position $(i, j)$ of the square. If it meets the condition, we can return $k^2$.

The time complexity is $O(mn \min(m, n))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0-1 矩阵 grid"]) --> A["预处理每格向左、向上连续 1 长度"]
    A --> B["从最大可能边长 k 倒序枚举至 1"]
    B --> C["枚举正方形右下角 (i, j)"]
    C --> D{"四条边连续 1 长度均 ≥ k?"}
    D -->|"是"| E(["立即返回正方形面积 k×k"])
    D -->|"否"| C
    C --> Z(["未找到返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1139 Largest 1-Bordered Square.js](./1139%20Largest%201-Bordered%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-1-bordered-square/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var largest1BorderedSquare = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const left = Array(rows).fill().map(() => Array(cols).fill(0));
  const top = Array(rows).fill().map(() => Array(cols).fill(0));
  let maxSide = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j]) {
        left[i][j] = j > 0 ? left[i][j - 1] + 1 : 1;
        top[i][j] = i > 0 ? top[i - 1][j] + 1 : 1;

        let side = Math.min(left[i][j], top[i][j]);
        while (side > maxSide) {
          if (left[i - side + 1][j] >= side && top[i][j - side + 1] >= side) {
            maxSide = side;
            break;
          }
          side--;
        }
      }
    }
  }

  return maxSide * maxSide;
};
```

### Go

> 源码：[1139 Largest 1-Bordered Square.go](./1139%20Largest%201-Bordered%20Square.go)

```go
// @desc see:https://leetcode.com/problems/largest-1-bordered-square/description/

func largest1BorderedSquare(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	down := make([][]int, m)
	right := make([][]int, m)
	for i := range down {
		down[i] = make([]int, n)
		right[i] = make([]int, n)
	}
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			if grid[i][j] == 1 {
				down[i][j], right[i][j] = 1, 1
				if i+1 < m {
					down[i][j] += down[i+1][j]
				}
				if j+1 < n {
					right[i][j] += right[i][j+1]
				}
			}
		}
	}
	for k := min(m, n); k > 0; k-- {
		for i := 0; i <= m-k; i++ {
			for j := 0; j <= n-k; j++ {
				if down[i][j] >= k && right[i][j] >= k && right[i+k-1][j] >= k && down[i][j+k-1] >= k {
					return k * k
				}
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[1139 Largest 1-Bordered Square.rs](./1139%20Largest%201-Bordered%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-1-bordered-square/description/

impl Solution {
    pub fn largest1_bordered_square(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut top_lengths = vec![0; columns];
        let mut max_length = 0;

        for y in 0..rows {
            let mut left_length = 0;

            for x in 0..columns {
                if grid[y][x] == 0 {
                    left_length = 0;
                    top_lengths[x] = 0;
                } else {
                    left_length += 1;
                    top_lengths[x] += 1;
                }

                grid[y][x] = left_length as _;

                for offset in (max_length..left_length.min(top_lengths[x])).rev() {
                    if top_lengths[x - offset] > offset && grid[y - offset][x] as usize > offset {
                        max_length = offset + 1;

                        break;
                    }
                }
            }
        }

        (max_length * max_length) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1139](https://leetcode.cn/problems/largest-1-bordered-square/description/) · [LeetCode #1139](https://leetcode.com/problems/largest-1-bordered-square/description/)。
