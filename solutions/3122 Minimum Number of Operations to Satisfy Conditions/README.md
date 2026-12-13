# [3122. 使矩阵满足条件的最少操作次数 (Minimum Number of Operations to Satisfy Conditions)](https://leetcode.cn/problems/minimum-number-of-operations-to-satisfy-conditions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-satisfy-conditions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/) | 源码：[JavaScript](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.js) · [Go](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.go) · [Rust](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code>&nbsp;的二维矩形&nbsp;<code>grid</code>&nbsp;。每次 <strong>操作</strong>&nbsp;中，你可以将 <strong>任一</strong> 格子的值修改为 <strong>任意</strong>&nbsp;非负整数。完成所有操作后，你需要确保每个格子&nbsp;<code>grid[i][j]</code>&nbsp;的值满足：</p>

<ul>
	<li>如果下面相邻格子存在的话，它们的值相等，也就是&nbsp;<code>grid[i][j] == grid[i + 1][j]</code>（如果存在）。</li>
	<li>如果右边相邻格子存在的话，它们的值不相等，也就是&nbsp;<code>grid[i][j] != grid[i][j + 1]</code>（如果存在）。</li>
</ul>

<p>请你返回需要的 <strong>最少</strong>&nbsp;操作数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,0,2],[1,0,2]]</span></p>

<p><b>输出：</b>0</p>

<p><b>解释：</b></p>

<p><strong><img alt="" src="./images/examplechanged.png" style="width: 254px; height: 186px;padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>

<p>矩阵中所有格子已经满足要求。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,1,1],[0,0,0]]</span></p>

<p><b>输出：</b>3</p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/example21.png" style="width: 254px; height: 186px;padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>

<p>将矩阵变成&nbsp;<code>[[1,0,1],[1,0,1]]</code>&nbsp;，它满足所有要求，需要 3 次操作：</p>

<ul>
	<li>将&nbsp;<code>grid[1][0]</code>&nbsp;变为 1 。</li>
	<li>将&nbsp;<code>grid[0][1]</code> 变为 0 。</li>
	<li>将&nbsp;<code>grid[1][2]</code>&nbsp;变为 1 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1],[2],[3]]</span></p>

<p><b>输出：</b>2</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/changed.png" style="width: 86px; height: 277px;padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p>这个矩阵只有一列，我们可以通过 2 次操作将所有格子里的值变为 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 1000</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每列须改为同一数字，且相邻列数字不同。若对每列枚举数字再递归后续列，状态数为 $10^n$。
>
> 列间只有「上一列选了哪个数字」会影响转移，格子取值仅 $0$ 到 $9$。先统计本列各数字出现次数，改成 $j$ 的代价为 $m-\textit{cnt}[j]$。
>
> 定义 $f[i][j]$ 为前 $i$ 列且第 $i$ 列取 $j$ 的最小代价，由 $k\neq j$ 的 $f[i-1][k]$ 转移。最后取 $f[n-1]$ 的最小值。

我们注意到，矩阵中格子的值只有 $10$ 种可能，题目需要我们求出每一列数字相同，且相邻列数字不同的最小操作次数。那么我们只需要考虑将数字修改为 $0$ 到 $9$ 的情况即可。

我们定义状态 $f[i][j]$ 表示前 $[0,..i]$ 列数字，且第 $i$ 列数字为 $j$ 的最小操作次数。那么我们可以得到状态转移方程：

$$
f[i][j] = \min_{k \neq j} f[i-1][k] + m - \textit{cnt}[j]
$$

其中 $\textit{cnt}[j]$ 表示第 $i$ 列数字为 $j$ 的个数。

最后我们只需要求出 $f[n-1][j]$ 的最小值即可。

时间复杂度 $O(n(m + C^2))$，空间复杂度 $O(n \times C)$。其中 $m$ 和 $n$ 分别表示矩阵的行数和列数；而 $C$ 表示数字的种类数，这里 $C = 10$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each column must become a single digit and adjacent columns must differ. Recursing over a digit per column yields $10^n$ states.
>
> Only the previous column's digit matters, and values lie in $0..9$. After counting the current column, changing it to $j$ costs $m-\textit{cnt}[j]$.
>
> Let $f[i][j]$ be the minimum cost for the first $i$ columns with column $i$ equal to $j$, taking $\min_{k\neq j} f[i-1][k]$ plus that cost. The answer is $\min f[n-1]$.

We notice that the values in the cells of the matrix only have 10 possibilities. The problem requires us to find the minimum number of operations for each column to have the same number, and the numbers in adjacent columns are different. Therefore, we only need to consider the case of modifying the number to 0 to 9.

We define the state $f[i][j]$ to represent the minimum number of operations for the numbers in the first $[0,..i]$ columns, and the number in the $i$-th column is $j$. Then we can get the state transition equation:

$$
f[i][j] = \min_{k \neq j} (f[i-1][k] + m - \textit{cnt}[j])
$$

Where $\textit{cnt}[j]$ represents the number of cells in the $i$-th column that are $j$.

Finally, we only need to find the minimum value of $f[n-1][j]$.

The time complexity is $O(n(m + C^2))$, and the space complexity is $O(n \times C)$, where $m$ and $n$ represent the number of rows and columns in the matrix respectively; and $C$ represents the number of types of numbers, here $C = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m x n 矩阵 grid"]) --> A["统计每列数字 0 到 9 出现次数 cnt"]
    A --> B["DP 状态 f[i][j]: 第 i 列全改为 j 的最小代价"]
    B --> C["枚举第 i 列目标数字 j"]
    C --> D["从上一列 k ≠ j 取最小 f[i-1][k]"]
    D --> E["转移 f[i][j] = 最小前驱 + (m - cnt[j])"]
    E --> Z(["返回最后一列 f[n-1] 的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3122 Minimum Number of Operations to Satisfy Conditions.js](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumOperations(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: 10
        }, ()=>Infinity));
    for(let i = 0; i < n; ++i){
        const cnt = Array(10).fill(0);
        for(let j = 0; j < m; ++j){
            cnt[grid[j][i]]++;
        }
        if (i === 0) {
            for(let j = 0; j < 10; ++j){
                f[i][j] = m - cnt[j];
            }
        } else {
            for(let j = 0; j < 10; ++j){
                for(let k = 0; k < 10; ++k){
                    if (j !== k) {
                        f[i][j] = Math.min(f[i][j], f[i - 1][k] + m - cnt[j]);
                    }
                }
            }
        }
    }
    return Math.min(...f[n - 1]);
}
```

### Go

> 源码：[3122 Minimum Number of Operations to Satisfy Conditions.go](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/

func minimumOperations(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, 10)
		for j := range f[i] {
			f[i][j] = 1 << 29
		}
	}
	for i := 0; i < n; i++ {
		cnt := [10]int{}
		for j := 0; j < m; j++ {
			cnt[grid[j][i]]++
		}
		if i == 0 {
			for j := 0; j < 10; j++ {
				f[i][j] = m - cnt[j]
			}
		} else {
			for j := 0; j < 10; j++ {
				for k := 0; k < 10; k++ {
					if j != k {
						f[i][j] = min(f[i][j], f[i-1][k]+m-cnt[j])
					}
				}
			}
		}
	}
	return slices.Min(f[n-1])
}
```

### Rust

> 源码：[3122 Minimum Number of Operations to Satisfy Conditions.rs](./3122%20Minimum%20Number%20of%20Operations%20to%20Satisfy%20Conditions.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut f = [0i32; 10];

        for i in 0..n {
            let mut cnt = [0i32; 10];
            for row in &grid {
                cnt[row[i] as usize] += 1;
            }
            let mut nf = [1 << 29; 10];
            if i == 0 {
                for j in 0..10 {
                    nf[j] = m as i32 - cnt[j];
                }
            } else {
                for j in 0..10 {
                    let cost = m as i32 - cnt[j];
                    for k in 0..10 {
                        if j != k {
                            nf[j] = nf[j].min(f[k] + cost);
                        }
                    }
                }
            }
            f = nf;
        }
        *f.iter().min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3122](https://leetcode.cn/problems/minimum-number-of-operations-to-satisfy-conditions/description/) · [LeetCode #3122](https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/)。
