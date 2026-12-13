# [3888. 使所有网格元素相等的最小操作次数 (Minimum Operations to Make All Grid Elements Equal) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-all-grid-elements-equal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-all-grid-elements-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/) | 源码：[JavaScript](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.js) · [Go](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.go) · [Rust](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.rs)

## 题目描述

<p>给定一个大小为&nbsp;<code>m × n</code>&nbsp;的 2 维整数数组&nbsp;<code>grid</code>，和一个整数&nbsp;<code>k</code>。</p>

<p>在一次操作中，你可以：</p>

<ul>
	<li>选择&nbsp;<code>grid</code>&nbsp;任意&nbsp;<code>k x k</code>&nbsp;的<strong>&nbsp;子矩阵</strong>，并且</li>
	<li>将该子矩阵中的所有元素加 1。</li>
</ul>

<p>返回使网格中所有元素相等所需的最少操作次数。如果不可能，请返回 -1。</p>
一个子矩阵 <code>(x1, y1, x2, y2)</code> 是由所有满足 <code>x1 &lt;= x &lt;= x2</code> 且&nbsp;<code>y1 &lt;= y &lt;= y2</code> 的矩阵元素 <code>matrix[x][y]</code> 组成的矩阵。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[3,3,5],[3,3,5]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p data-end="266" data-start="150">选择左边的 <code>2 x 2</code> 子矩阵（覆盖前两列）并应用该操作两次。</p>

<ul>
	<li>在 1 次操作后：<code>[[4, 4, 5], [4, 4, 5]]</code></li>
	<li>在 2 次操作后：<code>[[5, 5, 5], [5, 5, 5]]</code></li>
</ul>

<p>所有元素都变为 5。因此，所需的最小操作次数是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,2],[2,3]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>由于&nbsp;<code>k = 1</code>，每次操作将单个单元格 <code>grid[i][j]</code> 的值加1。要使所有元素相等，最终值必须为 3。</p>

<ul>
	<li>增加&nbsp;<code>grid[0][0] = 1</code>&nbsp;到 3，需要 2&nbsp;次操作。</li>
	<li>增加 <code>grid[0][1] = 2</code> 到 3，需要 1 次操作。</li>
	<li>增加 <code>grid[1][0] = 2</code> 到 3，需要 1 次操作。</li>
</ul>

<p>因此，所需的最小操作次数是&nbsp;<code>2 + 1 + 1 + 0 = 4</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 1000</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 1000</code></li>
	<li><code>-10<sup>5</sup> &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(m, n)</code></li>
</ul>

## 解题思路（中文）

### 方法一：二维差分 + 贪心

> **思考**
>
> 每次给一个 $k \times k$ 子矩阵全体 $+1$，求使网格全等的最少次数。操作只增不减，目标 $T$ 至少为当前最大值。
>
> 从左上扫到右下：位置 $(i,j)$ 之后更靠右下的操作覆盖不到它，故不足 $T$ 的部分必须在此刻以 $(i,j)$ 为左上角补齐。
>
> 二维差分在 $O(1)$ 记录 $k \times k$ 的未来增量，并以差分前缀和读取当前累计。越界或已超过 $T$ 则失败。
>
> 若 $T=\max$ 与 $T=\max+1$ 均不可行，则无法摊平。

由于操作只能增加元素的值，因此最终网格的所有元素必须等于某个目标值 $T$，且 $T \ge \max(\textit{grid})$。

从左上角 $(0, 0)$ 开始遍历网格。对于任意位置 $(i, j)$，如果它当前的数值小于 $T$，由于后续的操作（以更靠右或更靠下的位置为左上角的操作）都无法覆盖到 $(i, j)$，因此必须在当前位置执行 $T - \textit{current\_val}$ 次以 $(i, j)$ 为左上角的 $k \times k$ 增加操作。

如果每次执行操作都遍历 $k \times k$ 区域，复杂度将达到 $O(mnk^2)$。我们可以使用二维差分数组 $\textit{diff}$ 来记录操作。通过实时维护 $\textit{diff}$ 的二维前缀和，我们可以在 $O(1)$ 时间内获取当前位置的累计增量，并在 $O(1)$ 时间内更新一个 $k \times k$ 区域的未来影响。

通常情况下 $T = \max(\textit{grid})$ 即可。但在某些 $k \times k$ 覆盖重叠的情况下，较小的 $T$ 可能导致中间位置被动增加后超过 $T$。根据数学一致性，若 $T = \max(\textit{grid})$ 和 $T = \max(\textit{grid}) + 1$ 均不可行，则该网格无法通过 $k \times k$ 操作变平。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: 2D Difference Array + Greedy

> **Thinking**
>
> Each operation adds $1$ to a $k \times k$ submatrix. We want every cell equal, with as few operations as possible. Operations only increase, so the target $T$ is at least the current maximum.
>
> Scan from the top-left: later operations whose top-left is further right or down cannot cover $(i,j)$, so any deficit versus $T$ must be applied now at $(i,j)$.
>
> A 2-D difference array records a $k \times k$ increment in $O(1)$ and prefix sums recover the running add. Overflowing $T$ or leaving the grid fails.
>
> If both $T=\max$ and $T=\max+1$ fail, the grid cannot be flattened.

Since the operation can only increase the value of elements, all elements in the final grid must be equal to some target value $T$, and $T \ge \max(\textit{grid})$.

Start traversing the grid from the top-left corner $(0, 0)$. For any position $(i, j)$, if its current value is less than $T$, since subsequent operations (with a more rightward or downward position as the top-left corner) cannot cover $(i, j)$, it is necessary to perform $T - \textit{current\_val}$ operations at the current position, each using $(i, j)$ as the top-left corner of a $k \times k$ increment operation.

If each operation traverses the $k \times k$ region, the complexity will reach $O(mnk^2)$. We can use a 2D difference array $\textit{diff}$ to record the operations. By maintaining the 2D prefix sum of $\textit{diff}$ in real time, we can obtain the cumulative increment at the current position in $O(1)$ time, and update the future impact of a $k \times k$ region in $O(1)$ time.

In most cases, $T = \max(\textit{grid})$ is sufficient. However, in some cases where $k \times k$ regions overlap, a smaller $T$ may cause the middle positions to be passively increased beyond $T$. According to mathematical consistency, if both $T = \max(\textit{grid})$ and $T = \max(\textit{grid}) + 1$ are not feasible, then it is impossible to flatten the grid using $k \times k$ operations.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与子矩阵边长 k"]) --> A["求网格最大值 maxVal，定义贪心检验函数 check(T)"]
    A --> B["用二维差分数组 diff 从左上到右下扫描位置 (i, j)"]
    B --> C{"当前值超 T 或需补齐且 k×k 越界?"}
    C -->|"是"| D["目标 T 不可行，返回失败"]
    C -->|"否"| E["在 (i, j) 施加差分增量 need = T - cur 并累计次数"]
    E --> B
    B -->|"检验 T = maxVal 与 maxVal + 1"| Z(["返回可行目标的最小总操作次数，均不可行返 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3888 Minimum Operations to Make All Grid Elements Equal.js](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/
 */

function minOperations(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    let maxVal = grid[0][0];
    for (const row of grid){
        for (const val of row){
            maxVal = Math.max(maxVal, val);
        }
    }
    const check = (target)=>{
        const diff = Array.from({
            length: m + 2
        }, ()=>Array(n + 2).fill(0));
        let totalOps = 0;
        for(let i = 1; i <= m; i++){
            for(let j = 1; j <= n; j++){
                diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];
                const curVal = grid[i - 1][j - 1] + diff[i][j];
                if (curVal > target) return -1;
                if (curVal < target) {
                    if (i + k - 1 > m || j + k - 1 > n) return -1;
                    const needed = target - curVal;
                    totalOps += needed;
                    diff[i][j] += needed;
                    diff[i + k][j] -= needed;
                    diff[i][j + k] -= needed;
                    diff[i + k][j + k] += needed;
                }
            }
        }
        return totalOps;
    };
    for(let t = maxVal; t <= maxVal + 1; t++){
        const res = check(t);
        if (res !== -1) return res;
    }
    return -1;
}
```

### Go

> 源码：[3888 Minimum Operations to Make All Grid Elements Equal.go](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/

func minOperations(grid [][]int, k int) int64 {
	m, n := len(grid), len(grid[0])
	maxVal := grid[0][0]
	for _, row := range grid {
		maxVal = max(maxVal, slices.Max(row))
	}

	check := func(target int) int64 {
		diff := make([][]int64, m+2)
		for i := range diff {
			diff[i] = make([]int64, n+2)
		}
		var totalOps int64

		for i := 1; i <= m; i++ {
			for j := 1; j <= n; j++ {
				diff[i][j] += diff[i-1][j] + diff[i][j-1] - diff[i-1][j-1]
				curVal := int64(grid[i-1][j-1]) + diff[i][j]

				if curVal > int64(target) {
					return -1
				}

				if curVal < int64(target) {
					if i+k-1 > m || j+k-1 > n {
						return -1
					}
					needed := int64(target) - curVal
					totalOps += needed
					diff[i][j] += needed
					diff[i+k][j] -= needed
					diff[i][j+k] -= needed
					diff[i+k][j+k] += needed
				}
			}
		}
		return totalOps
	}

	for t := maxVal; t <= maxVal+1; t++ {
		if res := check(t); res != -1 {
			return res
		}
	}

	return -1
}
```

### Rust

> 源码：[3888 Minimum Operations to Make All Grid Elements Equal.rs](./3888%20Minimum%20Operations%20to%20Make%20All%20Grid%20Elements%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/

impl Solution {
    pub fn min_operations(grid: Vec<Vec<i32>>, k: i32) -> i64 {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;
        let max_val = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap() as i64;

        let check = |target: i64| -> Option<i64> {
            let mut diff = vec![vec![0i64; n + 2]; m + 2];
            let mut total_ops = 0i64;
            for i in 1..=m {
                for j in 1..=n {
                    diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];
                    let cur_val = grid[i - 1][j - 1] as i64 + diff[i][j];
                    if cur_val > target {
                        return None;
                    }
                    if cur_val < target {
                        if i + k - 1 > m || j + k - 1 > n {
                            return None;
                        }
                        let needed = target - cur_val;
                        total_ops += needed;
                        diff[i][j] += needed;
                        diff[i + k][j] -= needed;
                        diff[i][j + k] -= needed;
                        diff[i + k][j + k] += needed;
                    }
                }
            }
            Some(total_ops)
        };

        for t in max_val..=max_val + 1 {
            if let Some(res) = check(t) {
                return res;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3888](https://leetcode.cn/problems/minimum-operations-to-make-all-grid-elements-equal/description/) · [LeetCode #3888](https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/)。
