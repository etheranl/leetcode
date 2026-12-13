# [3402. 使每一列严格递增的最少操作次数 (Minimum Operations to Make Columns Strictly Increasing)](https://leetcode.cn/problems/minimum-operations-to-make-columns-strictly-increasing/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-columns-strictly-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/) | 源码：[JavaScript](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.js) · [Go](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.go) · [Rust](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.rs)

## 题目描述

<p>给你一个由&nbsp;<b>非负&nbsp;</b>整数组成的 <code>m x n</code> 矩阵 <code>grid</code>。</p>

<p>在一次操作中，你可以将任意元素 <code>grid[i][j]</code> 的值增加 1。</p>

<p>返回使 <code>grid</code> 的所有列&nbsp;<strong>严格递增&nbsp;</strong>所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[3,2],[1,3],[3,4],[0,1]]</span></p>

<p><strong>输出:</strong> <span class="example-io">15</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>为了让第 <code>0</code>&nbsp;列严格递增，可以对 <code>grid[1][0]</code> 执行 3 次操作，对 <code>grid[2][0]</code> 执行 2 次操作，对 <code>grid[3][0]</code> 执行 6 次操作。</li>
	<li>为了让第 <code>1</code>&nbsp;列严格递增，可以对 <code>grid[3][1]</code> 执行 4 次操作。</li>
</ul>
<img alt="" src="./images/firstexample.png" style="width: 200px; height: 347px;" /></div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">grid = [[3,2,1],[2,1,0],[1,2,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>为了让第 <code>0</code>&nbsp;列严格递增，可以对 <code>grid[1][0]</code> 执行 2 次操作，对 <code>grid[2][0]</code> 执行 4 次操作。</li>
	<li>为了让第 <code>1</code>&nbsp;列严格递增，可以对 <code>grid[1][1]</code> 执行 2 次操作，对 <code>grid[2][1]</code> 执行 2 次操作。</li>
	<li>为了让第 <code>2</code>&nbsp;列严格递增，可以对 <code>grid[1][2]</code> 执行 2 次操作。</li>
</ul>
<img alt="" src="./images/secondexample.png" style="width: 300px; height: 257px;" /></div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>0 &lt;= grid[i][j] &lt; 2500</code></li>
</ul>

## 解题思路（中文）

### 方法一：逐列计算

> **思考**
>
> 操作只能把格子增大，列与列互不影响。若对一列枚举每个位置的最终取值，搜索空间过大，而列长与行数的乘积并不大，一遍扫描即可。
>
> 瓶颈在于「严格递增」会把后面格子的下界一层层抬高：当前位置一旦被迫抬升，后续位置的下界也随之增加。
>
> 因此自上而下维护前一格的最终值 $\textit{pre}$。若当前值已大于 $\textit{pre}$，则沿用；否则必须增至 $\textit{pre}+1$，并把差额计入答案。这样每列独立、贪心地确定了最少增量。

我们可以逐列遍历矩阵，对于每一列，我们可以计算出使其严格递增所需的最少操作次数。具体地，对于每一列，我们可以维护一个变量 $\textit{pre}$，表示当前列中前一个元素的值。然后，我们从上到下遍历当前列，对于当前元素 $\textit{cur}$，如果 $\textit{pre} < \textit{cur}$，则说明当前元素已经大于前一个元素，我们只需要更新 $\textit{pre} = \textit{cur}$；否则，我们需要将当前元素增加到 $\textit{pre} + 1$，并将增加的次数累加到答案中。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Column-wise Calculation

> **Thinking**
>
> We may only increase cells, and columns are independent. Searching over every feasible final value in a column is unnecessary: a single pass over the grid already fits the size.
>
> Strict increase raises the lower bound for later cells. Once a cell is forced up, every subsequent cell in that column inherits a higher floor.
>
> We therefore scan each column from top to bottom, keeping the previous final value $\textit{pre}$. If the current value already exceeds $\textit{pre}$, we keep it; otherwise we raise it to $\textit{pre}+1$ and add the gap to the answer. This assigns the minimum increment per column independently.

We can traverse the matrix column by column. For each column, we calculate the minimum number of operations required to make it strictly increasing. Specifically, for each column, we maintain a variable $\textit{pre}$ to represent the value of the previous element in the current column. Then, we traverse the current column from top to bottom. For the current element $\textit{cur}$, if $\textit{pre} < \textit{cur}$, it means the current element is already greater than the previous element, so we only need to update $\textit{pre} = \textit{cur}$. Otherwise, we need to increase the current element to $\textit{pre} + 1$ and add the number of increases to the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{grid}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["外层逐列遍历 j ∈ [0, n-1]"]
    A --> B["初始化上一行最终值 pre = -1"]
    B --> C["内层自上而下扫描 cur = grid[i][j]"]
    C --> D{"cur 大于 pre?"}
    D -->|"是"| E["无需修改，直接令 pre = cur"]
    D -->|"否"| F["pre 加 1 并把差额 pre - cur 计入答案"]
    E --> Z(["返回最少总操作次数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3402 Minimum Operations to Make Columns Strictly Increasing.js](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumOperations(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    let ans = 0;
    for(let j = 0; j < n; ++j){
        let pre = -1;
        for(let i = 0; i < m; ++i){
            const cur = grid[i][j];
            if (pre < cur) {
                pre = cur;
            } else {
                ++pre;
                ans += pre - cur;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3402 Minimum Operations to Make Columns Strictly Increasing.go](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/

func minimumOperations(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	for j := 0; j < n; j++ {
		pre := -1
		for i := 0; i < m; i++ {
			cur := grid[i][j]
			if pre < cur {
				pre = cur
			} else {
				pre++
				ans += pre - cur
			}
		}
	}
	return
}
```

### Rust

> 源码：[3402 Minimum Operations to Make Columns Strictly Increasing.rs](./3402%20Minimum%20Operations%20to%20Make%20Columns%20Strictly%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;

        for column in 0..grid.first().map_or(0, Vec::len) {
            let mut prev = i32::MIN;

            for row in &grid {
                let value = row[column];

                if value <= prev {
                    prev += 1;
                    result += prev - value;
                } else {
                    prev = value;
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
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3402](https://leetcode.cn/problems/minimum-operations-to-make-columns-strictly-increasing/description/) · [LeetCode #3402](https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/)。
