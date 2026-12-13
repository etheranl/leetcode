# [3643. 垂直翻转子矩阵 (Flip Square Submatrix Vertically)](https://leetcode.cn/problems/flip-square-submatrix-vertically/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-square-submatrix-vertically/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-square-submatrix-vertically/description/) | 源码：[JavaScript](./3643%20Flip%20Square%20Submatrix%20Vertically.js) · [Go](./3643%20Flip%20Square%20Submatrix%20Vertically.go) · [Rust](./3643%20Flip%20Square%20Submatrix%20Vertically.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的整数矩阵 <code>grid</code>，以及三个整数 <code>x</code>、<code>y</code> 和 <code>k</code>。</p>

<p>整数 <code>x</code> 和 <code>y</code> 表示一个&nbsp;<strong>正方形子矩阵&nbsp;</strong>的左上角下标，整数 <code>k</code> 表示该正方形子矩阵的边长。</p>

<p>你的任务是垂直翻转子矩阵的行顺序。</p>

<p>返回更新后的矩阵。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/gridexmdrawio.png" style="width: 300px; height: 116px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = </span>[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]<span class="example-io">, x = 1, y = 0, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,2,3,4],[13,14,15,8],[9,10,11,12],[5,6,7,16]]</span></p>

<p><strong>解释：</strong></p>

<p>上图展示了矩阵在变换前后的样子。</p>
</div>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/gridexm2drawio.png" style="width: 350px; height: 68px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[3,4,2,3],[2,3,4,2]], x = 0, y = 2, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[[3,4,4,2],[2,3,2,3]]</span></p>

<p><strong>解释：</strong></p>

<p>上图展示了矩阵在变换前后的样子。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 100</code></li>
	<li><code>0 &lt;= x &lt; m</code></li>
	<li><code>0 &lt;= y &lt; n</code></li>
	<li><code>1 &lt;= k &lt;= min(m - x, n - y)</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只需把以 $(x,y)$ 为左上角、边长 $k$ 的正方形沿水平中线对换行。 $k\le 50$，原地交换即可。
>
> 对 $i\in [x,x+\lfloor k/2\rfloor)$，与对称行 $x+k-1-(i-x)$ 交换 $[y,y+k)$ 上的元素。
>
> 列方向不移动，故内层只扫正方形的列区间。

我们从第 $x$ 行开始，一共翻转 $\lfloor \frac{k}{2} \rfloor$ 行。

对于每一行 $i$，我们需要将其与对应的行 $i_2$ 进行交换，其中 $i_2 = x + k - 1 - (i - x)$。

在交换时，我们需要遍历 $j \in [y, y + k)$，将 $\textit{grid}[i][j]$ 和 $\textit{grid}[i_2][j]$ 进行交换。

最后，返回更新后的矩阵。

时间复杂度 $O(k^2)$，空间复杂度 $O(1)$。其中 $k$ 是子矩阵的边长。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Flip the $k\times k$ square whose top-left is $(x,y)$ across its horizontal midline. $k\le 50$ allows in-place swaps.
>
> For $i\in [x,x+\lfloor k/2\rfloor)$, swap the segment $[y,y+k)$ with row $x+k-1-(i-x)$.
>
> Columns do not move, so the inner loop stays inside the square.

We start from row $x$ and flip a total of $\lfloor \frac{k}{2} \rfloor$ rows.

For each row $i$, we need to swap it with the corresponding row $i_2$, where $i_2 = x + k - 1 - (i - x)$.

During the swap, we need to traverse $j \in [y, y + k)$ and swap $\textit{grid}[i][j]$ with $\textit{grid}[i_2][j]$.

Finally, return the updated matrix.

The time complexity is $O(k^2)$, and the space complexity is $O(1)$, where $k$ is the side length of the submatrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 grid, x, y, k"]) --> A["枚举上半行 i ∈ [x, x + floor(k/2))"]
    A --> B["计算对称行 i2 = x + k - 1 - (i - x)"]
    B --> C["遍历列 j ∈ [y, y + k)"]
    C --> D["原地交换 grid[i][j] 与 grid[i2][j]"]
    D --> E{"子矩阵上半行遍历完毕?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回翻转后的 grid"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3643 Flip Square Submatrix Vertically.js](./3643%20Flip%20Square%20Submatrix%20Vertically.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-square-submatrix-vertically/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @param {number} k
 * @return {number[][]}
 */
function reverseSubmatrix(grid, x, y, k) {
    for(let i = x; i < x + Math.floor(k / 2); i++){
        const i2 = x + k - 1 - (i - x);
        for(let j = y; j < y + k; j++){
            [grid[i][j], grid[i2][j]] = [
                grid[i2][j],
                grid[i][j]
            ];
        }
    }
    return grid;
}
```

### Go

> 源码：[3643 Flip Square Submatrix Vertically.go](./3643%20Flip%20Square%20Submatrix%20Vertically.go)

```go
// @desc see:https://leetcode.com/problems/flip-square-submatrix-vertically/description/

func reverseSubmatrix(grid [][]int, x int, y int, k int) [][]int {
	for i := x; i < x+k/2; i++ {
		i2 := x + k - 1 - (i - x)
		for j := y; j < y+k; j++ {
			grid[i][j], grid[i2][j] = grid[i2][j], grid[i][j]
		}
	}
	return grid
}
```

### Rust

> 源码：[3643 Flip Square Submatrix Vertically.rs](./3643%20Flip%20Square%20Submatrix%20Vertically.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-square-submatrix-vertically/description/

impl Solution {
    pub fn reverse_submatrix(mut grid: Vec<Vec<i32>>, x: i32, y: i32, k: i32) -> Vec<Vec<i32>> {
        let x = x as usize;
        let y = y as usize;
        let k = k as usize;

        for i in x..(x + k / 2) {
            let i2 = x + k - 1 - (i - x);
            for j in y..(y + k) {
                let t = grid[i][j];
                grid[i][j] = grid[i2][j];
                grid[i2][j] = t;
            }
        }

        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3643](https://leetcode.cn/problems/flip-square-submatrix-vertically/description/) · [LeetCode #3643](https://leetcode.com/problems/flip-square-submatrix-vertically/description/)。
