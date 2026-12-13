# [4052. 行列循环移位 (Cyclically Shift Rows and Columns)](https://leetcode.cn/problems/cyclically-shift-rows-and-columns/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/cyclically-shift-rows-and-columns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cyclically-shift-rows-and-columns/description/) | 源码：[JavaScript](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.js) · [Go](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.go) · [Rust](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.rs)

## 题目描述

<p>给你一个整数 <code>n</code>、一个大小为 <code>n x n</code> 的二维整数数组 <code>grid</code>，以及两个长度均为 <code>n</code> 的整数数组 <code>rowShift</code> 和 <code>colShift</code>，其中：</p>

<ul>
	<li><code>rowShift[i]</code> 表示将 <code>grid</code> 的第 <code>i</code>&nbsp;行向左<strong>&nbsp;循环移位</strong>&nbsp;的位数。</li>
	<li><code>colShift[j]</code> 表示将 <code>grid</code> 的第 <code>j</code>&nbsp;列向上&nbsp;<strong>循环移位&nbsp;</strong>的位数。</li>
</ul>

<p>首先按照 <code>rowShift</code> 对每一行进行循环移位，然后按照 <code>colShift</code> 对每一列进行循环移位。</p>

<p>返回完成所有移位操作后的网格。</p>

<p>将第 <code>i</code>&nbsp;行向左<strong>&nbsp;循环移位</strong> <code>k</code> 位时，只移动该行。原本位于第 <code>j</code> 列的元素会移动到第 <code>(j - k + n) % n</code> 列，其余各行保持不变。</p>

<p>将第 <code>j</code>&nbsp;列向上<strong>&nbsp;循环移位</strong> <code>k</code> 位时，只移动该列。原本位于第 <code>i</code> 行的元素会移动到第 <code>(i - k + n) % n</code> 行，其余各列保持不变。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, <code>grid</code> = [[1,2],[3,4]], rowShift = [1,0], colShift = [0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[2,4],[3,1]]</span></p>

<p><strong>解释：</strong></p>

<p><code>grid</code> 的变化过程如下：</p>

<p><img alt="" src="./images/4743-1.png" style="width: 760px; height: 92px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, <code>grid</code> = [[1,2,3],[4,5,6],[7,8,9]], rowShift = [1,2,0], colShift = [2,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[7,8,5],[2,3,9],[6,4,1]]</span></p>

<p><strong>解释：</strong></p>

<p><code>grid</code> 的变化过程如下：</p>

<p><img alt="" src="./images/4743-2.png" style="width: 750px; height: 349px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == grid.length == grid[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 100</code></li>
	<li><code>rowShift.length == colShift.length == n</code></li>
	<li><code>0 &lt;= rowShift[i], colShift[i] &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n \le 10$，按题意做两遍移位即可通过，不必先把映射压成一次下标计算。
>
> 必须先整行左移，再按**新的列下标**做上移。列循环用的是行移位之后的列，不能拿原来的 $j$ 去套 $\textit{colShift}$。
>
> 因此先用中间网格记下每一行的左移结果，再写到答案网格。

题目要求先按 $\textit{rowShift}$ 对每一行做循环左移，再按 $\textit{colShift}$ 对每一列做循环上移。

创建中间矩阵 $t$。原网格中的 $\textit{grid}[i][j]$ 向左循环 $\textit{rowShift}[i]$ 位后，落到

$$
t[i][(j - \textit{rowShift}[i] + n) \bmod n]
$$

再创建答案矩阵 $\textit{ans}$。 $t[i][j]$ 向上循环 $\textit{colShift}[j]$ 位后，落到

$$
\textit{ans}[(i - \textit{colShift}[j] + n) \bmod n][j]
$$

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是网格的边长。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n \le 10$, so applying the two shifts exactly as stated is enough. There is no need to fold the mapping into a single index formula first.
>
> Rows must move left before columns move up, and the upward shift uses the **new** column index. $\textit{colShift}$ cannot be applied with the original $j$.
>
> We therefore keep an intermediate grid for the row shifts, then write the column shifts into the answer.

The problem asks us to cyclically shift each row left according to $\textit{rowShift}$, then cyclically shift each column up according to $\textit{colShift}$.

Create an intermediate matrix $t$. After a left cyclic shift of $\textit{rowShift}[i]$, the entry $\textit{grid}[i][j]$ lands at

$$
t[i][(j - \textit{rowShift}[i] + n) \bmod n]
$$

Then create the answer matrix $\textit{ans}$. After an upward cyclic shift of $\textit{colShift}[j]$, $t[i][j]$ lands at

$$
\textit{ans}[(i - \textit{colShift}[j] + n) \bmod n][j]
$$

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid, rowShift 与 colShift"]) --> A["创建与 grid 同大小的中间矩阵 t"]
    A --> B["按 rowShift 对每一行元素循环左移存入 t"]
    B --> C["再按 colShift 对 t 的每列元素循环上移"]
    C --> D["将列移位结果写入新矩阵 ans"]
    D --> Z(["返回完成两次循环移位的矩阵"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4052 Cyclically Shift Rows and Columns.js](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cyclically-shift-rows-and-columns/description/
 */

/**
 * @param {number} n
 * @param {number[][]} grid
 * @param {number[]} rowShift
 * @param {number[]} colShift
 * @return {number[][]}
 */
function cyclicShift(n, grid, rowShift, colShift) {
    const t = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < n; i++){
        for(let j = 0; j < n; j++){
            t[i][(j - rowShift[i] + n) % n] = grid[i][j];
        }
    }
    const ans = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let j = 0; j < n; j++){
        for(let i = 0; i < n; i++){
            ans[(i - colShift[j] + n) % n][j] = t[i][j];
        }
    }
    return ans;
}
```

### Go

> 源码：[4052 Cyclically Shift Rows and Columns.go](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.go)

```go
// @desc see:https://leetcode.com/problems/cyclically-shift-rows-and-columns/description/

func cyclicShift(n int, grid [][]int, rowShift []int, colShift []int) [][]int {
	t := make([][]int, n)
	for i := range t {
		t[i] = make([]int, n)
	}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			t[i][(j-rowShift[i]+n)%n] = grid[i][j]
		}
	}
	ans := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for j := 0; j < n; j++ {
		for i := 0; i < n; i++ {
			ans[(i-colShift[j]+n)%n][j] = t[i][j]
		}
	}
	return ans
}
```

### Rust

> 源码：[4052 Cyclically Shift Rows and Columns.rs](./4052%20Cyclically%20Shift%20Rows%20and%20Columns.rs)

```rust
// @desc see:https://leetcode.com/problems/cyclically-shift-rows-and-columns/description/

impl Solution {
    fn gcd(mut x: usize, mut y: usize) -> usize {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    pub fn cyclic_shift(n: i32, grid: Vec<Vec<i32>>, row_shift: Vec<i32>, col_shift: Vec<i32>) -> Vec<Vec<i32>> {
        let n = n.cast_unsigned() as usize;
        let mut grid = grid;

        grid.iter_mut()
            .zip(row_shift)
            .for_each(|(row, shift)| row.rotate_left(shift.cast_unsigned() as _));

        for (column, shift) in col_shift.into_iter().enumerate() {
            let shift = shift.cast_unsigned() as usize;

            for start_row in 0..Self::gcd(shift, n) {
                let mut row = start_row;
                let saved = grid[start_row][column];

                loop {
                    let mut next_row = row + shift;

                    if next_row >= n {
                        next_row -= n;
                    }

                    if next_row == start_row {
                        break;
                    }

                    grid[row][column] = grid[next_row][column];
                    row = next_row;
                }

                grid[row][column] = saved;
            }
        }

        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4052](https://leetcode.cn/problems/cyclically-shift-rows-and-columns/description/) · [LeetCode #4052](https://leetcode.com/problems/cyclically-shift-rows-and-columns/description/)。
