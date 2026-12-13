# [2373. 矩阵中的局部最大值 (Largest Local Values in a Matrix)](https://leetcode.cn/problems/largest-local-values-in-a-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-local-values-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-local-values-in-a-matrix/description/) | 源码：[JavaScript](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.js) · [Go](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.go) · [Rust](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个大小为 <code>n x n</code> 的整数矩阵 <code>grid</code> 。</p>

<p>生成一个大小为&nbsp;<code>(n - 2) x (n - 2)</code> 的整数矩阵&nbsp; <code>maxLocal</code> ，并满足：</p>

<ul>
	<li><code>maxLocal[i][j]</code> 等于 <code>grid</code> 中以 <code>i + 1</code> 行和 <code>j + 1</code> 列为中心的 <code>3 x 3</code> 矩阵中的 <strong>最大值</strong> 。</li>
</ul>

<p>换句话说，我们希望找出 <code>grid</code> 中每个&nbsp;<code>3 x 3</code> 矩阵中的最大值。</p>

<p>返回生成的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 371px; height: 210px;" /></p>

<pre>
<strong>输入：</strong>grid = [[9,9,8,1],[5,6,2,6],[8,2,6,4],[6,2,2,2]]
<strong>输出：</strong>[[9,9],[8,6]]
<strong>解释：</strong>原矩阵和生成的矩阵如上图所示。
注意，生成的矩阵中，每个值都对应 grid 中一个相接的 3 x 3 矩阵的最大值。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2new2.png" style="width: 436px; height: 240px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1,1,1],[1,1,1,1,1],[1,1,2,1,1],[1,1,1,1,1],[1,1,1,1,1]]
<strong>输出：</strong>[[2,2,2],[2,2,2],[2,2,2]]
<strong>解释：</strong>注意，2 包含在 grid 中每个 3 x 3 的矩阵中。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>3 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每个位置填入以其为左上的 $3 \times 3$ 的最大值。 $n \le 100$，直接枚举窗口即可。
>
> 对每个 $(i,j)$ 扫描九格取最大，写入 $(n-2)\times(n-2)$ 的答案矩阵。

我们可以枚举每个 $3 \times 3$ 的矩阵，求出每个 $3 \times 3$ 的矩阵中的最大值，然后将这些最大值放入答案矩阵中。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each output cell is the max of the $3 \times 3$ whose upper-left is that position. $n \le 100$, so we enumerate windows.
>
> For every $(i,j)$ scan nine cells and write the max into an $(n-2)\times(n-2)$ matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 grid"]) --> A["创建 (n-2)×(n-2) 结果矩阵 res"]
    A --> B["遍历每个 3×3 窗口左上角 (i, j)"]
    B --> C["扫描窗口内 9 个格子求局部最大值 max"]
    C --> D["将 max 写入 res[i][j]"]
    D -->|"仍有窗口"| B
    D -->|"扫描完成"| Z(["返回结果矩阵 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2373 Largest Local Values in a Matrix.js](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
function largestLocal(grid) {
    const n = grid.length;
    const res = Array.from({
        length: n - 2
    }, ()=>new Array(n - 2).fill(0));
    for(let i = 0; i < n - 2; i++){
        for(let j = 0; j < n - 2; j++){
            let max = 0;
            for(let k = i; k < i + 3; k++){
                for(let z = j; z < j + 3; z++){
                    max = Math.max(max, grid[k][z]);
                }
            }
            res[i][j] = max;
        }
    }
    return res;
}
```

### Go

> 源码：[2373 Largest Local Values in a Matrix.go](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix/description/

func largestLocal(grid [][]int) [][]int {
	n := len(grid)
	ans := make([][]int, n-2)
	for i := range ans {
		ans[i] = make([]int, n-2)
		for j := 0; j < n-2; j++ {
			for x := i; x <= i+2; x++ {
				for y := j; y <= j+2; y++ {
					ans[i][j] = max(ans[i][j], grid[x][y])
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2373 Largest Local Values in a Matrix.rs](./2373%20Largest%20Local%20Values%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix/description/

impl Solution {
    fn conv_1d<'a>(mut iter: impl Iterator<Item = &'a mut i32>) {
        let mut prev_1 = iter.next().unwrap();
        let mut prev_2 = iter.next().unwrap();

        for value in iter {
            *prev_1 = (*prev_1).max(*prev_2).max(*value);
            prev_1 = prev_2;
            prev_2 = value;
        }
    }

    pub fn largest_local(grid: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut grid = grid;
        let result_rows = grid.len() - 2;
        let result_columns = grid.first().map_or(0, Vec::len) - 2;

        for row in &mut grid {
            Self::conv_1d(row.iter_mut());

            row.truncate(result_columns);
        }

        for column in 0..result_columns {
            Self::conv_1d(grid.iter_mut().map(|row| &mut row[column]));
        }

        grid.truncate(result_rows);

        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2373](https://leetcode.cn/problems/largest-local-values-in-a-matrix/description/) · [LeetCode #2373](https://leetcode.com/problems/largest-local-values-in-a-matrix/description/)。
