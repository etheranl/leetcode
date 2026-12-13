# [1895. 最大的幻方 (Largest Magic Square)](https://leetcode.cn/problems/largest-magic-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-magic-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-magic-square/description/) | 源码：[JavaScript](./1895%20Largest%20Magic%20Square.js) · [Go](./1895%20Largest%20Magic%20Square.go) · [Rust](./1895%20Largest%20Magic%20Square.rs)

## 题目描述

<p>一个 <code>k x k</code> 的<strong> 幻方</strong> 指的是一个 <code>k x k</code> 填满整数的方格阵，且每一行、每一列以及两条对角线的和 <strong>全部</strong><strong>相等</strong> 。幻方中的整数 <strong>不需要互不相同</strong> 。显然，每个 <code>1 x 1</code> 的方格都是一个幻方。</p>

<p>给你一个 <code>m x n</code> 的整数矩阵 <code>grid</code> ，请你返回矩阵中 <strong>最大幻方</strong> 的 <strong>尺寸</strong> （即边长 <code>k</code>）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/magicsquare-grid.jpg" style="width: 413px; height: 335px;">
<pre><b>输入：</b>grid = [[7,1,4,5,6],[2,5,1,6,4],[1,5,4,3,2],[1,2,7,3,4]]
<b>输出：</b>3
<b>解释：</b>最大幻方尺寸为 3 。
每一行，每一列以及两条对角线的和都等于 12 。
- 每一行的和：5+1+6 = 5+4+3 = 2+7+3 = 12
- 每一列的和：5+5+2 = 1+4+7 = 6+3+3 = 12
- 对角线的和：5+4+3 = 6+4+2 = 12
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/magicsquare2-grid.jpg" style="width: 333px; height: 255px;">
<pre><b>输入：</b>grid = [[5,1,3,1],[9,3,3,1],[1,3,3,8]]
<b>输出：</b>2
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 幻方要求每行、每列、两条对角线和相等。矩阵不超过 $50\times 50$，可从大到小枚举边长，但每次暴力求和偏慢。
>
> 预处理行、列前缀和，检验一个子方阵时行和列和 $O(k)$ 取出，对角线再各走一遍。从 $k=\min(m,n)$ 向下找，找到即返回。

我们定义 $\textit{rowsum}[i][j]$ 表示矩阵第 $i$ 行前 $j$ 列的元素和，定义 $\textit{colsum}[i][j]$ 表示矩阵第 $j$ 列前 $i$ 行的元素和。则对于任意子矩阵 $(x_1, y_1)$ 到 $(x_2, y_2)$，其第 $i$ 行的和可以表示为 $\textit{rowsum}[i+1][y_2+1] - \textit{rowsum}[i+1][y_1]$，其第 $j$ 列的和可以表示为 $\textit{colsum}[x_2+1][j+1] - \textit{colsum}[x_1][j+1]$。

我们枚举所有可能的子矩阵，并检查其是否为幻方。对于每个子矩阵，我们计算其每一行、每一列以及两条对角线的和，判断它们是否相等即可。

时间复杂度 $O(mn \min(m, n)^2)$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> A magic square has equal row, column, and diagonal sums. The grid is at most $50\times 50$, so we may try side lengths from large to small, but summing a square from scratch is wasteful.
>
> Row and column prefix sums give each line in $O(k)$; the two diagonals are walked once. Searching $k$ downward returns the first magic square.

We define $\textit{rowsum}[i][j]$ as the sum of elements in the $i$-th row up to the $j$-th column of the matrix, and $\textit{colsum}[i][j]$ as the sum of elements in the $j$-th column up to the $i$-th row. Thus, for any submatrix from $(x_1, y_1)$ to $(x_2, y_2)$, the sum of its $i$-th row can be expressed as $\textit{rowsum}[i+1][y_2+1] - \textit{rowsum}[i+1][y_1]$, and the sum of its $j$-th column can be expressed as $\textit{colsum}[x_2+1][j+1] - \textit{colsum}[x_1][j+1]$.

We enumerate all possible submatrices and check if they are magic squares. For each submatrix, we calculate the sum of each row, each column, and both diagonals to determine if they are all equal.

The time complexity is $O(mn \min(m, n)^2)$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["预处理每行前缀和 rowsum 与每列前缀和 colsum"]
    A --> B["边长 k 从 min(m, n) 倒序枚举至 2"]
    B --> C["枚举 k×k 子矩阵左上角，O(k) 验证各行各列与两对角线和"]
    C --> D{"全部和相等?"}
    D -->|"是"| Z(["返回当前最大边长 k"])
    D -->|"否"| E{"是否枚举完 k ≥ 2?"}
    E -->|"否"| B
    E -->|"是"| F(["保底返回 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1895 Largest Magic Square.js](./1895%20Largest%20Magic%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-magic-square/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function largestMagicSquare(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const rowsum = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    const colsum = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            rowsum[i][j] = rowsum[i][j - 1] + grid[i - 1][j - 1];
            colsum[i][j] = colsum[i - 1][j] + grid[i - 1][j - 1];
        }
    }
    const check = (x1, y1, x2, y2)=>{
        const val = rowsum[x1 + 1][y2 + 1] - rowsum[x1 + 1][y1];
        for(let i = x1 + 1; i <= x2; ++i){
            if (rowsum[i + 1][y2 + 1] - rowsum[i + 1][y1] !== val) {
                return false;
            }
        }
        for(let j = y1; j <= y2; ++j){
            if (colsum[x2 + 1][j + 1] - colsum[x1][j + 1] !== val) {
                return false;
            }
        }
        let s = 0;
        for(let i = x1, j = y1; i <= x2; ++i, ++j){
            s += grid[i][j];
        }
        if (s !== val) {
            return false;
        }
        s = 0;
        for(let i = x1, j = y2; i <= x2; ++i, --j){
            s += grid[i][j];
        }
        if (s !== val) {
            return false;
        }
        return true;
    };
    for(let k = Math.min(m, n); k > 1; --k){
        for(let i = 0; i + k - 1 < m; ++i){
            for(let j = 0; j + k - 1 < n; ++j){
                const i2 = i + k - 1, j2 = j + k - 1;
                if (check(i, j, i2, j2)) {
                    return k;
                }
            }
        }
    }
    return 1;
}
```

### Go

> 源码：[1895 Largest Magic Square.go](./1895%20Largest%20Magic%20Square.go)

```go
// @desc see:https://leetcode.com/problems/largest-magic-square/description/

func largestMagicSquare(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	rowsum := make([][]int, m+1)
	colsum := make([][]int, m+1)
	for i := 0; i <= m; i++ {
		rowsum[i] = make([]int, n+1)
		colsum[i] = make([]int, n+1)
	}
	for i := 1; i < m+1; i++ {
		for j := 1; j < n+1; j++ {
			rowsum[i][j] = rowsum[i][j-1] + grid[i-1][j-1]
			colsum[i][j] = colsum[i-1][j] + grid[i-1][j-1]
		}
	}
	for k := min(m, n); k > 1; k-- {
		for i := 0; i+k-1 < m; i++ {
			for j := 0; j+k-1 < n; j++ {
				i2, j2 := i+k-1, j+k-1
				if check(grid, rowsum, colsum, i, j, i2, j2) {
					return k
				}
			}
		}
	}
	return 1
}

func check(grid, rowsum, colsum [][]int, x1, y1, x2, y2 int) bool {
	val := rowsum[x1+1][y2+1] - rowsum[x1+1][y1]
	for i := x1 + 1; i < x2+1; i++ {
		if rowsum[i+1][y2+1]-rowsum[i+1][y1] != val {
			return false
		}
	}
	for j := y1; j < y2+1; j++ {
		if colsum[x2+1][j+1]-colsum[x1][j+1] != val {
			return false
		}
	}
	s := 0
	for i, j := x1, y1; i <= x2; i, j = i+1, j+1 {
		s += grid[i][j]
	}
	if s != val {
		return false
	}
	s = 0
	for i, j := x1, y2; i <= x2; i, j = i+1, j-1 {
		s += grid[i][j]
	}
	if s != val {
		return false
	}
	return true
}
```

### Rust

> 源码：[1895 Largest Magic Square.rs](./1895%20Largest%20Magic%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-magic-square/description/

impl Solution {
    pub fn largest_magic_square(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut sums = vec![(0, 0, 0, 0); columns * rows].into_boxed_slice();
        let mut index = 0;

        for (y, row) in grid.iter().enumerate() {
            for (x, &value) in row.iter().enumerate() {
                sums[columns * y + x] = (
                    if x == 0 { value } else { value + sums[index - 1].0 },
                    if y == 0 { value } else { value + sums[index - columns].1 },
                    if x == 0 || y == 0 {
                        value
                    } else {
                        value + sums[index - (columns + 1)].2
                    },
                    if x == columns - 1 || y == 0 {
                        value
                    } else {
                        value + sums[index - (columns - 1)].3
                    },
                );

                index += 1;
            }
        }

        for size in (2..=rows.min(columns)).rev() {
            let mut index_start = 0;

            for y in 0..=rows - size {
                for x in 0..=columns - size {
                    let index = index_start + x;
                    let expected = sums[index + size - 1].0 - if x == 0 { 0 } else { sums[index - 1].0 };

                    if (index + columns..index + columns * size)
                        .step_by(columns)
                        .all(|i| sums[i + size - 1].0 - if x == 0 { 0 } else { sums[i - 1].0 } == expected)
                        && (index..index + size).all(|i| {
                            sums[i + columns * (size - 1)].1
                                - sums.get(i.wrapping_sub(columns)).map_or(0, |sums| sums.1)
                                == expected
                        })
                        && sums[index + (columns + 1) * (size - 1)].2
                            - if x == 0 || y == 0 {
                                0
                            } else {
                                sums[index - (columns + 1)].2
                            }
                            == expected
                        && sums[index + columns * (size - 1)].3
                            - if x == columns - size || y == 0 {
                                0
                            } else {
                                sums[index - columns + size].3
                            }
                            == expected
                    {
                        return size as _;
                    }
                }

                index_start += columns;
            }
        }

        1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1895](https://leetcode.cn/problems/largest-magic-square/description/) · [LeetCode #1895](https://leetcode.com/problems/largest-magic-square/description/)。
