# [3071. 在矩阵上写出字母 Y 所需的最少操作次数 (Minimum Operations to Write the Letter Y on a Grid)](https://leetcode.cn/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/) | 源码：[JavaScript](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.js) · [Go](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.go) · [Rust](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n x n</code> 的矩阵 <code>grid</code> ，其中 <code>n</code> 为奇数，且 <code>grid[r][c]</code> 的值为 <code>0</code> 、<code>1</code> 或 <code>2</code> 。</p>

<p>如果一个单元格属于以下三条线中的任一一条，我们就认为它是字母 <strong>Y</strong> 的一部分：</p>

<ul>
	<li>从左上角单元格开始到矩阵中心单元格结束的对角线。</li>
	<li>从右上角单元格开始到矩阵中心单元格结束的对角线。</li>
	<li>从中心单元格开始到矩阵底部边界结束的垂直线。</li>
</ul>

<p>当且仅当满足以下全部条件时，可以判定矩阵上写有字母 <strong>Y </strong>：</p>

<ul>
	<li>属于 Y 的所有单元格的值相等。</li>
	<li>不属于 Y 的所有单元格的值相等。</li>
	<li>属于 Y 的单元格的值与不属于Y的单元格的值不同。</li>
</ul>

<p>每次操作你可以将任意单元格的值改变为 <code>0</code> 、<code>1</code> 或 <code>2</code> 。返回在矩阵上写出字母 Y 所需的 <strong>最少 </strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/y2.png" style="width: 461px; height: 121px;" />
<pre>
<strong>输入：</strong>grid = [[1,2,2],[1,1,0],[0,1,0]]
<strong>输出：</strong>3
<strong>解释：</strong>将在矩阵上写出字母 Y 需要执行的操作用蓝色高亮显示。操作后，所有属于 Y 的单元格（加粗显示）的值都为 1 ，而不属于 Y 的单元格的值都为 0 。
可以证明，写出 Y 至少需要进行 3 次操作。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/y3.png" style="width: 701px; height: 201px;" />
<pre>
<strong>输入：</strong>grid = [[0,1,0,1,0],[2,1,0,1,2],[2,2,2,0,1],[2,2,2,2,2],[2,1,2,2,2]]
<strong>输出：</strong>12
<strong>解释：</strong>将在矩阵上写出字母 Y 需要执行的操作用蓝色高亮显示。操作后，所有属于 Y 的单元格（加粗显示）的值都为 0 ，而不属于 Y 的单元格的值都为 2 。
可以证明，写出 Y 至少需要进行 12 次操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 49</code></li>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 2</code></li>
	<li><code>n</code> 为奇数。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 把 Y 上的格子写成同一值 $a$，其余格子写成另一值 $b \ne a$，求最少改写。 $n \le 49$ 且为奇数，Y 的几何形状固定。
>
> 每种颜色在 Y 内、Y 外的计数确定后， $a,b$ 只有 $3 \times 2$ 种搭配，改写次数为总格数减去保留的两色计数。
>
> 一遍区分 Y 与非 Y 并计数，再枚举 $i \ne j$ 取最小 $n^2-\textit{cnt}_1[i]-\textit{cnt}_2[j]$。

我们用两个长度为 $3$ 的数组 `cnt1` 和 `cnt2` 分别记录属于 `Y` 的单元格和不属于 `Y` 的单元格的值的个数。然后我们枚举 `i` 和 `j`，分别表示属于 `Y` 的单元格和不属于 `Y` 的单元格的值，计算出最少操作次数。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的大小。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Cells on the Y must share a value $a$ and the rest share $b \ne a$. $n \le 49$ is odd, so the Y’s shape is fixed.
>
> Once we know each color’s count on and off the Y, there are only $3 \times 2$ pairs $(a,b)$, and the edits are $n^2$ minus the two kept counts.
>
> One pass splits Y versus non-Y; we then minimize $n^2-\textit{cnt}_1[i]-\textit{cnt}_2[j]$ over $i \ne j$.

We use two arrays of length 3, `cnt1` and `cnt2`, to record the counts of cell values that belong to `Y` and do not belong to `Y`, respectively. Then we enumerate `i` and `j`, which represent the values of cells that belong to `Y` and do not belong to `Y`, respectively, to calculate the minimum number of operations.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the size of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n x n 矩阵 grid"]) --> A["初始化 Y 内频次 cnt1[0..2] 与 Y 外频次 cnt2[0..2]"]
    A --> B["遍历每个格子 (i, j), 按几何坐标判定是否属于 Y"]
    B --> C["分别累加 grid[i][j] 到 cnt1 或 cnt2"]
    C --> D["枚举颜色对 (a, b), 满足 a ≠ b"]
    D --> E["计算改写数 n*n - cnt1[a] - cnt2[b] 并取最小"]
    E --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3071 Minimum Operations to Write the Letter Y on a Grid.js](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumOperationsToWriteY(grid) {
    const n = grid.length;
    const cnt1 = Array(3).fill(0);
    const cnt2 = Array(3).fill(0);
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            const a = i === j && i <= n >> 1;
            const b = i + j === n - 1 && i <= n >> 1;
            const c = j === n >> 1 && i >= n >> 1;
            if (a || b || c) {
                ++cnt1[grid[i][j]];
            } else {
                ++cnt2[grid[i][j]];
            }
        }
    }
    let ans = n * n;
    for(let i = 0; i < 3; ++i){
        for(let j = 0; j < 3; ++j){
            if (i !== j) {
                ans = Math.min(ans, n * n - cnt1[i] - cnt2[j]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3071 Minimum Operations to Write the Letter Y on a Grid.go](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/

func minimumOperationsToWriteY(grid [][]int) int {
	n := len(grid)
	cnt1 := [3]int{}
	cnt2 := [3]int{}
	for i, row := range grid {
		for j, x := range row {
			a := i == j && i <= n/2
			b := i+j == n-1 && i <= n/2
			c := j == n/2 && i >= n/2
			if a || b || c {
				cnt1[x]++
			} else {
				cnt2[x]++
			}
		}
	}
	ans := n * n
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			if i != j {
				ans = min(ans, n*n-cnt1[i]-cnt2[j])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3071 Minimum Operations to Write the Letter Y on a Grid.rs](./3071%20Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/

impl Solution {
    pub fn minimum_operations_to_write_y(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let mut counts = [0_u32; 2];

        for row in &grid {
            for &value in row {
                if let Some(count) = counts.get_mut(value.cast_unsigned() as usize) {
                    *count += 1;
                }
            }
        }

        let mut y_counts = [0_u32; 2];
        let (top, bottom) = grid.split_at(n / 2);

        for (y, row) in top.iter().enumerate() {
            for x in [y, n - 1 - y] {
                if let Some(count) = y_counts.get_mut(row[x].cast_unsigned() as usize) {
                    *count += 1;
                }
            }
        }

        for row in bottom {
            if let Some(count) = y_counts.get_mut(row[n / 2].cast_unsigned() as usize) {
                *count += 1;
            }
        }

        let n_u32 = n as u32;
        let n_squared = n_u32.pow(2);
        let [count_0, count_1] = counts;
        let count_2 = n_squared - count_0 - count_1;
        let [y_count_0, y_count_1] = y_counts;
        let y_count_2 = n_u32 + n_u32 / 2 - y_count_0 - y_count_1;
        let x_count_0 = count_0 - y_count_0;
        let x_count_1 = count_1 - y_count_1;
        let x_count_2 = count_2 - y_count_2;

        (n_squared
            - (x_count_0 + y_count_1.max(y_count_2))
                .max(x_count_1 + y_count_0.max(y_count_2))
                .max(x_count_2 + y_count_0.max(y_count_1)))
        .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3071](https://leetcode.cn/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/) · [LeetCode #3071](https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/description/)。
