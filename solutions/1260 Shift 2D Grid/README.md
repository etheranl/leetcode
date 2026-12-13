# [1260. 二维网格迁移 (Shift 2D Grid)](https://leetcode.cn/problems/shift-2d-grid/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/shift-2d-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shift-2d-grid/description/) | 源码：[JavaScript](./1260%20Shift%202D%20Grid.js) · [Go](./1260%20Shift%202D%20Grid.go) · [Rust](./1260%20Shift%202D%20Grid.rs)

## 题目描述

<p>给你一个 <code>m</code> 行 <code>n</code>&nbsp;列的二维网格&nbsp;<code>grid</code>&nbsp;和一个整数&nbsp;<code>k</code>。你需要将&nbsp;<code>grid</code>&nbsp;迁移&nbsp;<code>k</code>&nbsp;次。</p>

<p>每次「迁移」操作将会引发下述活动：</p>

<ul>
	<li>位于 <code>grid[i][j]</code>（<code>j &lt; n - 1</code>）的元素将会移动到&nbsp;<code>grid[i][j + 1]</code>。</li>
	<li>位于&nbsp;<code>grid[i][n&nbsp;- 1]</code> 的元素将会移动到&nbsp;<code>grid[i + 1][0]</code>。</li>
	<li>位于 <code>grid[m&nbsp;- 1][n - 1]</code>&nbsp;的元素将会移动到&nbsp;<code>grid[0][0]</code>。</li>
</ul>

<p>请你返回&nbsp;<code>k</code> 次迁移操作后最终得到的 <strong>二维网格</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1-1.png" style="height: 158px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,2,3],[4,5,6],[7,8,9]], k = 1
<strong>输出：</strong>[[9,1,2],[3,4,5],[6,7,8]]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2-1.png" style="height: 166px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>grid = [[3,8,1,9],[19,7,2,5],[4,6,11,10],[12,0,21,13]], k = 4
<strong>输出：</strong>[[12,0,21,13],[3,8,1,9],[19,7,2,5],[4,6,11,10]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,2,3],[4,5,6],[7,8,9]], k = 9
<strong>输出：</strong>[[1,2,3],[4,5,6],[7,8,9]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m ==&nbsp;grid.length</code></li>
	<li><code>n ==&nbsp;grid[i].length</code></li>
	<li><code>1 &lt;= m &lt;= 50</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>-1000 &lt;= grid[i][j] &lt;= 1000</code></li>
	<li><code>0 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：二维数组展开

> **思考**
>
> 每次把末格挪到开头并把其余右移一格，等价于把二维数组按行展平后整体右旋 $k$ 位。 $m,n \le 50$，可直接计算每个元素的终态下标，而不必真的旋转 $k$ 次。
>
> 展平坐标为 $i\cdot n+j$，加上 $k$ 再对 $mn$ 取模，还原行、列写入新矩阵。一次遍历完成映射。

根据题目描述，如果我们将二维数组展开成一维数组，那么每次迁移操作就是将数组中的元素向右移动一个位置，最后一个元素移动到数组的首位。

因此，我们可以将二维数组展开成一维数组，然后计算每个元素在最后的位置 $\textit{idx} = (x, y)$，更新答案数组 `ans[x][y] = grid[i][j]` 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{grid}$ 的行数和列数。需要遍历二维数组 $\textit{grid}$ 一次，计算每个元素在最后的位置。

## Solution Explanation (English)

### Solution 1: Flattening the 2D Array

> **Thinking**
>
> Each move takes the last cell to the front and shifts the rest, i.e. a right rotation of the row-major flattening by $k$. $m,n \le 50$, so we compute each element's final index instead of rotating $k$ times.
>
> The flat index $i\cdot n+j$ plus $k$ modulo $mn$ converts back to a row and column in a new matrix. One pass finishes the map.

According to the problem description, if we flatten the 2D array into a 1D array, then each shift operation is to move the elements in the array one position to the right, with the last element moving to the first position of the array.

Therefore, we can flatten the 2D array into a 1D array, then calculate the final position $\textit{idx} = (x, y)$ of each element, and update the answer array `ans[x][y] = grid[i][j]`.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the $\textit{grid}$ array, respectively. We need to traverse the $\textit{grid}$ array once to calculate the final position of each element.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m*n 矩阵 grid 与迁移次数 k"]) --> A["初始化同尺寸结果矩阵 ans"]
    A --> B["遍历每个原位置 (i, j) 展平为一维下标 i*n+j"]
    B --> C["计算迁移后一维位置 idx = (i*n + j + k) % (m*n)"]
    C --> D["还原新坐标 (idx / n 整除, idx % n) 并写入 ans"]
    D --> Z(["遍历完成返回迁移后网格 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1260 Shift 2D Grid.js](./1260%20Shift%202D%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shift-2d-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
function shiftGrid(grid, k) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const ans = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            const idx = (i * n + j + k) % (m * n);
            const [x, y] = [
                Math.floor(idx / n),
                idx % n
            ];
            ans[x][y] = grid[i][j];
        }
    }
    return ans;
}
```

### Go

> 源码：[1260 Shift 2D Grid.go](./1260%20Shift%202D%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/shift-2d-grid/description/

func shiftGrid(grid [][]int, k int) [][]int {
	m, n := len(grid), len(grid[0])
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			idx := (i*n + j + k) % (m * n)
			x, y := idx/n, idx%n
			ans[x][y] = grid[i][j]
		}
	}
	return ans
}
```

### Rust

> 源码：[1260 Shift 2D Grid.rs](./1260%20Shift%202D%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/shift-2d-grid/description/

use std::mem;
use std::num::NonZeroUsize;

impl Solution {
    fn gcd(mut x: usize, mut y: usize) -> usize {
        while y != 0 {
            let next_y = x % y;

            x = y;
            y = next_y;
        }

        x
    }

    pub fn shift_grid(grid: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let mut grid = grid;
        let rows = grid.len();
        let columns = NonZeroUsize::new(grid.first().map_or(0, Vec::len)).unwrap();
        let length = columns.get() * rows;
        let k = (k as usize) % length;

        for i in 0..Self::gcd(length, k) {
            let mut next = i;
            let mut value = grid[i / columns][i % columns];

            loop {
                next += k;
                next = next.checked_sub(length).unwrap_or(next);

                if next == i {
                    break;
                }

                mem::swap(&mut value, &mut grid[next / columns][next % columns]);
            }

            grid[i / columns][i % columns] = value;
        }

        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1260](https://leetcode.cn/problems/shift-2d-grid/description/) · [LeetCode #1260](https://leetcode.com/problems/shift-2d-grid/description/)。
