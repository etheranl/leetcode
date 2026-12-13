# [3446. 按对角线进行矩阵排序 (Sort Matrix by Diagonals)](https://leetcode.cn/problems/sort-matrix-by-diagonals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-matrix-by-diagonals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-matrix-by-diagonals/description/) | 源码：[JavaScript](./3446%20Sort%20Matrix%20by%20Diagonals.js) · [Go](./3446%20Sort%20Matrix%20by%20Diagonals.go) · [Rust](./3446%20Sort%20Matrix%20by%20Diagonals.rs)

## 题目描述

<p>给你一个大小为&nbsp;<code>n x n</code> 的整数方阵 <code>grid</code>。返回一个经过如下调整的矩阵：</p>

<ul>
	<li><strong>左下角三角形</strong>（包括中间对角线）的对角线按&nbsp;<strong>非递增顺序&nbsp;</strong>排序。</li>
	<li><strong>右上角三角形&nbsp;</strong>的对角线按&nbsp;<strong>非递减顺序&nbsp;</strong>排序。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,7,3],[9,8,2],[4,5,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[8,2,3],[9,6,7],[4,5,1]]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/4052example1drawio.png" style="width: 461px; height: 181px;" /></p>

<p>标有黑色箭头的对角线（左下角三角形）应按非递增顺序排序：</p>

<ul>
	<li><code>[1, 8, 6]</code> 变为 <code>[8, 6, 1]</code>。</li>
	<li><code>[9, 5]</code> 和 <code>[4]</code> 保持不变。</li>
</ul>

<p>标有蓝色箭头的对角线（右上角三角形）应按非递减顺序排序：</p>

<ul>
	<li><code>[7, 2]</code> 变为 <code>[2, 7]</code>。</li>
	<li><code>[3]</code> 保持不变。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[2,1],[1,0]]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/4052example2adrawio.png" style="width: 383px; height: 141px;" /></p>

<p>标有黑色箭头的对角线必须按非递增顺序排序，因此 <code>[0, 2]</code> 变为 <code>[2, 0]</code>。其他对角线已经符合要求。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1]]</span></p>

<p><strong>解释：</strong></p>

<p>只有一个元素的对角线已经符合要求，因此无需修改。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>grid.length == grid[i].length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10</code></li>
	<li><code>-10<sup>5</sup> &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 排序

> **思考**
>
> $n\le 10$，每条对角线独立排序。左下（含主对角）要非增，右上要非减。
>
> 把对角元素收集、排序再写回即可，无需更复杂的数据结构。
>
> 对左下从主对角以下逐条取出，排序后从大到小写回；右上对称处理。主对角已在第一重循环覆盖。

我们可以按照题目描述的要求，模拟对角线的排序过程。

我们首先对左下角三角形的对角线进行排序，然后对右上角三角形的对角线进行排序。最后返回排序后的矩阵即可。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n)$。其中 $n$ 是矩阵的大小。

## Solution Explanation (English)

### Solution 1: Simulation + Sorting

> **Thinking**
>
> $n\le 10$ and each diagonal is independent. The lower triangle including the main diagonal is non-increasing; the upper triangle is non-decreasing.
>
> Collect, sort, and write back; no heavier structure is required.
>
> We extract each lower diagonal, sort, and pop largest-first; the upper diagonals are symmetric. The main diagonal is covered by the first loop.

We can simulate the diagonal sorting process as described in the problem.

First, we sort the diagonals of the lower-left triangle, including the main diagonal, in non-increasing order. Then, we sort the diagonals of the upper-right triangle in non-decreasing order. Finally, we return the sorted matrix.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n)$, where $n$ is the size of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 grid"]) --> A["收集左下三角含主对角线的每条对角线"]
    A --> B["降序排序并写回左下各条对角线"]
    B --> C["收集右上三角的每条对角线，升序排序并写回"]
    C --> Z(["返回排序后的矩阵 grid"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3446 Sort Matrix by Diagonals.js](./3446%20Sort%20Matrix%20by%20Diagonals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-matrix-by-diagonals/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var sortMatrix = function (grid) {
    const n = grid.length;
    for (let k = n - 2; k >= 0; --k) {
        let i = k,
            j = 0;
        const t = [];
        while (i < n && j < n) {
            t.push(grid[i++][j++]);
        }
        t.sort((a, b) => a - b);
        for (const x of t) {
            grid[--i][--j] = x;
        }
    }
    for (let k = n - 2; k > 0; --k) {
        let i = k,
            j = n - 1;
        const t = [];
        while (i >= 0 && j >= 0) {
            t.push(grid[i--][j--]);
        }
        t.sort((a, b) => a - b);
        for (const x of t) {
            grid[++i][++j] = x;
        }
    }
    return grid;
};
```

### Go

> 源码：[3446 Sort Matrix by Diagonals.go](./3446%20Sort%20Matrix%20by%20Diagonals.go)

```go
// @desc see:https://leetcode.com/problems/sort-matrix-by-diagonals/description/

func sortMatrix(grid [][]int) [][]int {
	n := len(grid)
	for k := n - 2; k >= 0; k-- {
		i, j := k, 0
		t := []int{}
		for ; i < n && j < n; i, j = i+1, j+1 {
			t = append(t, grid[i][j])
		}
		sort.Ints(t)
		for _, x := range t {
			i, j = i-1, j-1
			grid[i][j] = x
		}
	}
	for k := n - 2; k > 0; k-- {
		i, j := k, n-1
		t := []int{}
		for ; i >= 0 && j >= 0; i, j = i-1, j-1 {
			t = append(t, grid[i][j])
		}
		sort.Ints(t)
		for _, x := range t {
			i, j = i+1, j+1
			grid[i][j] = x
		}
	}
	return grid
}
```

### Rust

> 源码：[3446 Sort Matrix by Diagonals.rs](./3446%20Sort%20Matrix%20by%20Diagonals.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-matrix-by-diagonals/description/

impl Solution {
    pub fn sort_matrix(mut grid: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = grid.len();
        if n <= 1 {
            return grid;
        }
        for k in (0..=n - 2).rev() {
            let mut i = k;
            let mut j = 0;
            let mut t = Vec::new();
            while i < n && j < n {
                t.push(grid[i][j]);
                i += 1;
                j += 1;
            }
            t.sort();
            let mut i = k;
            let mut j = 0;
            while i < n && j < n {
                grid[i][j] = t.pop().unwrap();
                i += 1;
                j += 1;
            }
        }
        for k in (1..=n - 2).rev() {
            let mut i = k;
            let mut j = n - 1;
            let mut t = Vec::new();
            loop {
                t.push(grid[i][j]);
                if i == 0 {
                    break;
                }
                i -= 1;
                j -= 1;
            }
            t.sort();
            let mut i = k;
            let mut j = n - 1;
            loop {
                grid[i][j] = t.pop().unwrap();
                if i == 0 {
                    break;
                }
                i -= 1;
                j -= 1;
            }
        }
        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3446](https://leetcode.cn/problems/sort-matrix-by-diagonals/description/) · [LeetCode #3446](https://leetcode.com/problems/sort-matrix-by-diagonals/description/)。
