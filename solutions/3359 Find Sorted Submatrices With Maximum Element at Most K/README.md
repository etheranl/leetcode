# [3359. 查找最大元素不超过 K 的有序子矩阵 (Find Sorted Submatrices With Maximum Element at Most K) 🔒](https://leetcode.cn/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`矩阵`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/) | 源码：[JavaScript](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.js) · [Go](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.go) · [Rust](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.rs)

## 题目描述

<p>给定一个大小为&nbsp;<code>m x n</code>&nbsp;的二维矩阵&nbsp;<code>grid</code>。同时给定一个 <strong>非负整数</strong>&nbsp;<code>k</code>。</p>

<p>返回满足下列条件的&nbsp;<code>grid</code>&nbsp;的子矩阵数量：</p>

<ul>
	<li>子矩阵中最大的元素 <b>小于等于</b>&nbsp;<code>k</code>。</li>
	<li>子矩阵的每一行都以 <strong>非递增</strong> 顺序排序。</li>
</ul>

<p>矩阵的子矩阵&nbsp;<code>(x1, y1, x2, y2)</code>&nbsp;是通过选择所有满足&nbsp;<code>x1 &lt;= x &lt;= x2</code>&nbsp;且&nbsp;<code>y1 &lt;= y &lt;= y2</code>&nbsp;的&nbsp;<code>grid[x][y]</code> 元素组成的矩阵。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[4,3,2,1],[8,7,6,1]], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/mine.png" style="width: 360px; height: 200px;" /></strong></p>

<p>8 个子矩阵分别是：</p>

<ul>
	<li><code>[[1]]</code></li>
	<li><code>[[1]]</code></li>
	<li><code>[[2,1]]</code></li>
	<li><code>[[3,2,1]]</code></li>
	<li><code>[[1],[1]]</code></li>
	<li><code>[[2]]</code></li>
	<li><code>[[3]]</code></li>
	<li><code>[[3,2]]</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,1,1],[1,1,1],[1,1,1]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>36</span></p>

<p><strong>解释：</strong></p>

<p>矩阵中有 36 个子矩阵。所有子矩阵的最大元素都等于 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>
​​​​​​

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计每列自上而下不增、且元素不超过 $k$ 的子矩阵个数。 $m,n \le 10^3$，需对每个右下角在近线性内计数。
>
> 先丢掉大于 $k$ 的格子，再对每列维护「向上连续不增」的高度。行方向上这些高度构成直方图。
>
> 用单调栈按高度计算以当前列为右边界的合法矩形数，对所有位置求和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We count submatrices that are nonincreasing down each column and whose entries are at most $k$. With $m,n \le 10^3$ each bottom-right corner must be handled in nearly linear time.
>
> Discard cells larger than $k$, then store in each column the upward nonincreasing height. Across a row those heights form a histogram.
>
> A monotonic stack counts rectangles whose right border is the current column; summing over all cells is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid 与上限 k"]) --> A["初始化各列单调递减段栈 groups 与对应矩形和 sums"]
    A --> B["逐行遍历每个格子 val = grid[r][c]"]
    B --> C{"val 大于 k?"}
    C -->|"是"| D["重置该列连续段高度，弹出当前行单调栈"]
    C -->|"否"| E["更新当前列向上非递增连续高度，并与右侧单调栈合并"]
    D --> B
    E --> F["利用单调栈维护的合法矩形面积累加贡献至 result"]
    F --> B
    B --> Z(["遍历完所有行后返回总数 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3359 Find Sorted Submatrices With Maximum Element at Most K.js](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countSubmatrices = function(grid, k) {
  const rows = grid.length;
  const cols = grid[0].length;
  const groups = new Array(cols).fill().map(() => []);
  const sums = new Array(cols).fill(0);
  let result = 0;

  for (let row = 0; row < rows; row++) {
    const rowLengths = new Array(cols).fill(0);

    for (let col = 0; col < cols; col++) {
      if (grid[row][col] <= k) {
        rowLengths[col] = (col > 0 && grid[row][col - 1] >= grid[row][col])
          ? rowLengths[col - 1] + 1
          : 1;
        let lengthCount = 1;
        const stack = groups[col];

        while (stack.length > 0 && stack[stack.length - 1][0] > rowLengths[col]) {
          const [stackLength, stackCount] = stack.pop();
          lengthCount += stackCount;
          sums[col] -= stackLength * stackCount;
        }

        if (stack.length === 0 || stack[stack.length - 1][0] !== rowLengths[col]) {
          stack.push([rowLengths[col], 0]);
        }

        stack[stack.length - 1][1] += lengthCount;
        sums[col] += rowLengths[col] * lengthCount;
        result += sums[col];
      } else {
        groups[col].length = 0;
        sums[col] = 0;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[3359 Find Sorted Submatrices With Maximum Element at Most K.go](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.go)

```go
// @desc see:https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/

func countSubmatrices(grid [][]int, k int) int64 {
	rows := len(grid)
	cols := len(grid[0])

	type stackItem struct {
		length int64
		count  int64
	}

	groups := make([][]stackItem, cols)
	sums := make([]int64, cols)
	var result int64
	rowLengths := make([]int64, cols)

	for row := 0; row < rows; row++ {
		for col := 0; col < cols; col++ {
			if grid[row][col] <= k {
				if col > 0 && grid[row][col-1] >= grid[row][col] {
					rowLengths[col] = rowLengths[col-1] + 1
				} else {
					rowLengths[col] = 1
				}
				var lengthCount int64 = 1
				stack := groups[col]
				for len(stack) > 0 && stack[len(stack)-1].length > rowLengths[col] {
					top := stack[len(stack)-1]
					stack = stack[:len(stack)-1]
					lengthCount += top.count
					sums[col] -= top.length * top.count
				}
				if len(stack) == 0 || stack[len(stack)-1].length != rowLengths[col] {
					stack = append(stack, stackItem{rowLengths[col], 0})
				}
				stack[len(stack)-1].count += lengthCount
				groups[col] = stack
				sums[col] += rowLengths[col] * lengthCount
				result += sums[col]
			} else {
				groups[col] = groups[col][:0]
				sums[col] = 0
			}
		}
	}
	return result
}
```

### Rust

> 源码：[3359 Find Sorted Submatrices With Maximum Element at Most K.rs](./3359%20Find%20Sorted%20Submatrices%20With%20Maximum%20Element%20at%20Most%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/

impl Solution {
    pub fn count_submatrices(grid: Vec<Vec<i32>>, k: i32) -> i64 {
        let rows = grid.len();
        let cols = grid[0].len();
        let mut groups: Vec<Vec<(i64, i64)>> = vec![Vec::new(); cols];
        let mut sums = vec![0i64; cols];
        let mut result = 0i64;

        for row in 0..rows {
            let mut row_lengths = vec![0i64; cols];
            for col in 0..cols {
                if grid[row][col] <= k {
                    row_lengths[col] = if col > 0 && grid[row][col - 1] >= grid[row][col] {
                        row_lengths[col - 1] + 1
                    } else {
                        1
                    };
                    let mut length_count = 1i64;
                    let stack = &mut groups[col];
                    while let Some(&(stack_len, stack_cnt)) = stack.last() {
                        if stack_len > row_lengths[col] {
                            stack.pop();
                            length_count += stack_cnt;
                            sums[col] -= stack_len * stack_cnt;
                        } else {
                            break;
                        }
                    }
                    if stack.last().map_or(true, |&(l, _)| l != row_lengths[col]) {
                        stack.push((row_lengths[col], 0));
                    }
                    stack.last_mut().unwrap().1 += length_count;
                    sums[col] += row_lengths[col] * length_count;
                    result += sums[col];
                } else {
                    groups[col].clear();
                    sums[col] = 0;
                }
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
- 题目来源：[力扣中文 #3359](https://leetcode.cn/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/) · [LeetCode #3359](https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/)。
