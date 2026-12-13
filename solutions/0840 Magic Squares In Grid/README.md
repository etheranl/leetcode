# [840. 矩阵中的幻方 (Magic Squares In Grid)](https://leetcode.cn/problems/magic-squares-in-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/magic-squares-in-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/magic-squares-in-grid/description/) | 源码：[JavaScript](./840%20Magic%20Squares%20In%20Grid.js) · [Go](./840%20Magic%20Squares%20In%20Grid.go) · [Rust](./840%20Magic%20Squares%20In%20Grid.rs)

## 题目描述

<p><code>3 x 3</code> 的幻方是一个填充有&nbsp;<strong>从 <code>1</code> 到 <code>9</code>&nbsp;</strong> 的不同数字的 <code>3 x 3</code> 矩阵，其中每行，每列以及两条对角线上的各数之和都相等。</p>

<p>给定一个由整数组成的<code>row x col</code>&nbsp;的 <code>grid</code>，其中有多少个&nbsp;<code>3 × 3</code> 的 “幻方” 子矩阵？</p>

<p>注意：虽然幻方只能包含 1 到 9 的数字，但&nbsp;<code>grid</code> 可以包含最多15的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/magic_main.jpg" /></p>

<pre>
<strong>输入: </strong>grid = [[4,3,8,4],[9,5,1,9],[2,7,6,2]
<strong>输出: </strong>1
<strong>解释: </strong>
下面的子矩阵是一个 3 x 3 的幻方：
<img src="./images/magic_valid.jpg" />
而这一个不是：
<img src="./images/magic_invalid.jpg" />
总的来说，在本示例所给定的矩阵中只有一个 3 x 3 的幻方子矩阵。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[8]]
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>row == grid.length</code></li>
	<li><code>col == grid[i].length</code></li>
	<li><code>1 &lt;= row, col &lt;= 10</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 幻方是 $1\ldots 9$ 各出现一次且三行三列两对角线和相等。网格至多 $10\times 10$，枚举每个 $3\times 3$ 左上角即可。
>
> 对窗口统计集合、行列和与对角线和，有重复、越界或不等于对角线和则否。累加合法窗口个数。

我们直接枚举每个 $3 \times 3$ 子矩阵的左上角坐标 $(i, j)$，然后判断该子矩阵是否满足“幻方矩阵”，若是，答案加一。枚举结束后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A magic square uses $1\ldots 9$ once each and equal line sums. The grid is at most $10\times 10$, so every $3\times 3$ window can be checked.
>
> Collect the set and the row, column, and diagonal sums. Duplicates, out-of-range values, or unequal sums reject the window. Count the valid ones.

We directly enumerate the top-left coordinates $(i, j)$ of each $3 \times 3$ submatrix, then check whether the submatrix satisfies the "magic square" property. If so, we increment the answer by one. After the enumeration, we return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字矩阵 grid"]) --> A["枚举所有 3×3 子矩阵左上角 (i, j)"]
    A --> B["检查 9 格是否均在 1..9 且互不重复"]
    B --> C{"满足 1..9 互异?"}
    C -->|"否"| D["非幻方，跳过"]
    C -->|"是"| E{"三行三列与两条对角线和均相等?"}
    E -->|"是"| F["幻方计数 ans + 1"]
    E -->|"否"| D
    D --> G{"子矩阵枚举完成?"}
    F --> G
    G -->|"否"| A
    G -->|"是"| Z(["返回幻方个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[840 Magic Squares In Grid.js](./840%20Magic%20Squares%20In%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/magic-squares-in-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function numMagicSquaresInside(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const check = (i, j) => {
        if (i + 3 > m || j + 3 > n) {
            return 0;
        }
        const cnt = Array(16).fill(0);
        const row = Array(3).fill(0);
        const col = Array(3).fill(0);
        let [a, b] = [0, 0];
        for (let x = i; x < i + 3; ++x) {
            for (let y = j; y < j + 3; ++y) {
                const v = grid[x][y];
                if (v < 1 || v > 9 || ++cnt[v] > 1) {
                    return 0;
                }
                row[x - i] += v;
                col[y - j] += v;
                if (x - i === y - j) {
                    a += v;
                }
                if (x - i === 2 - (y - j)) {
                    b += v;
                }
            }
        }
        if (a !== b) {
            return 0;
        }
        for (let k = 0; k < 3; ++k) {
            if (row[k] !== a || col[k] !== a) {
                return 0;
            }
        }
        return 1;
    };
    let ans = 0;
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            ans += check(i, j);
        }
    }
    return ans;
}
```

### Go

> 源码：[840 Magic Squares In Grid.go](./840%20Magic%20Squares%20In%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/magic-squares-in-grid/description/

func numMagicSquaresInside(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	check := func(i, j int) int {
		if i+3 > m || j+3 > n {
			return 0
		}
		cnt := [16]int{}
		row := [3]int{}
		col := [3]int{}
		a, b := 0, 0
		for x := i; x < i+3; x++ {
			for y := j; y < j+3; y++ {
				v := grid[x][y]
				if v < 1 || v > 9 || cnt[v] > 0 {
					return 0
				}
				cnt[v]++
				row[x-i] += v
				col[y-j] += v
				if x-i == y-j {
					a += v
				}
				if x-i == 2-(y-j) {
					b += v
				}
			}
		}
		if a != b {
			return 0
		}
		for k := 0; k < 3; k++ {
			if row[k] != a || col[k] != a {
				return 0
			}
		}
		return 1
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			ans += check(i, j)
		}
	}
	return
}
```

### Rust

> 源码：[840 Magic Squares In Grid.rs](./840%20Magic%20Squares%20In%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/magic-squares-in-grid/description/

impl Solution {
    pub fn num_magic_squares_inside(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut ans: i32 = 0;

        let check = |i: usize, j: usize, grid: &Vec<Vec<i32>>| -> i32 {
            if i + 3 > m || j + 3 > n {
                return 0;
            }

            let mut cnt = vec![0; 16];
            let mut row = vec![0; 3];
            let mut col = vec![0; 3];
            let mut a = 0;
            let mut b = 0;

            for x in i..i + 3 {
                for y in j..j + 3 {
                    let v = grid[x][y] as usize;
                    if v < 1 || v > 9 {
                        return 0;
                    }
                    cnt[v] += 1;
                    if cnt[v] > 1 {
                        return 0;
                    }

                    let vv = grid[x][y];
                    row[x - i] += vv;
                    col[y - j] += vv;

                    if x - i == y - j {
                        a += vv;
                    }
                    if x - i + y - j == 2 {
                        b += vv;
                    }
                }
            }

            if a != b {
                return 0;
            }

            for k in 0..3 {
                if row[k] != a || col[k] != a {
                    return 0;
                }
            }

            1
        };

        for i in 0..m {
            for j in 0..n {
                ans += check(i, j, &grid);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #840](https://leetcode.cn/problems/magic-squares-in-grid/description/) · [LeetCode #840](https://leetcode.com/problems/magic-squares-in-grid/description/)。
