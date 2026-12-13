# [861. 翻转矩阵后的得分 (Score After Flipping Matrix)](https://leetcode.cn/problems/score-after-flipping-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/score-after-flipping-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/score-after-flipping-matrix/description/) | 源码：[JavaScript](./861%20Score%20After%20Flipping%20Matrix.js) · [Go](./861%20Score%20After%20Flipping%20Matrix.go) · [Rust](./861%20Score%20After%20Flipping%20Matrix.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二元矩阵 <code>grid</code> ，矩阵中每个元素的值为 <code>0</code> 或 <code>1</code> 。</p>

<p>一次 <strong>移动</strong> 是指选择任一行或列，并转换该行或列中的每一个值：将所有 <code>0</code> 都更改为 <code>1</code>，将所有 <code>1</code> 都更改为 <code>0</code>。</p>

<p>在做出任意次数的移动后，将该矩阵的每一行都按照二进制数来解释，矩阵的 <strong>得分</strong> 就是这些数字的总和。</p>

<p>在执行任意次 <strong>移动</strong> 后（含 0 次），返回可能的最高分数。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/lc-toogle1.jpg" style="width: 500px; height: 299px;" />
<pre>
<strong>输入：</strong>grid = [[0,0,1,1],[1,0,1,0],[1,1,0,0]]
<strong>输出：</strong>39
<strong>解释：</strong>0b1111 + 0b1001 + 0b1111 = 15 + 9 + 15 = 39
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 20</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 行列翻转任意次，最大化按二进制解读的矩阵得分。 $m,n\le 20$，穷举行翻转可行但无必要：最高位必须尽量为 $1$，否则该行贡献减半。
>
> 先翻转使每行首列为 $1$。此后每列只比较 $1$ 的个数与 $0$ 的个数，取较多的一侧乘上该列权值。列翻转互不影响。

我们注意到，对于任意一个翻转方案，翻转的次序不影响最后的结果。因此我们可以先考虑所有的行翻转，再考虑所有的列翻转。

每一行的数字要尽可能大，因此，我们遍历每一行，若行首元素为 $0$，则将该行进行翻转。

接下来，对于每一列 $j$，我们统计该列中 $0$ 和 $1$ 的数量，令 $\textit{cnt}$ 为其中的最大值，则该列的贡献为 $\textit{cnt} \times 2^{n - j - 1}$。对所有列的贡献进行累加，即可得到答案。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$, $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may flip any rows or columns to maximize the binary score. $m,n\le 20$ allow enumerating row flips, but the MSB of every row should be $1$, otherwise that row is halved.
>
> Flip rows so the first column is all ones. Each later column contributes $\max(\textit{ones},\textit{zeros})$ times its place value. Column flips do not interact.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 二进制矩阵 grid"]) --> A["遍历每行，若首列为 0 则整行按位取反"]
    A --> B["逐列 j 从 0 到 n - 1 统计该列 1 的个数 cnt"]
    B --> C["取翻转后较多 1 的数量 k = max(cnt, m - cnt)"]
    C --> D["按列权重累加得分 ans += k × 2^(n - 1 - j)"]
    D --> E{"是否遍历完所有列?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大矩阵得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[861 Score After Flipping Matrix.js](./861%20Score%20After%20Flipping%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/score-after-flipping-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function matrixScore(grid) {
    const m = grid.length;
    const n = grid[0].length;
    for(let i = 0; i < m; ++i){
        if (grid[i][0] == 0) {
            for(let j = 0; j < n; ++j){
                grid[i][j] ^= 1;
            }
        }
    }
    let ans = 0;
    for(let j = 0; j < n; ++j){
        let cnt = 0;
        for(let i = 0; i < m; ++i){
            cnt += grid[i][j];
        }
        ans += Math.max(cnt, m - cnt) * (1 << n - j - 1);
    }
    return ans;
}
```

### Go

> 源码：[861 Score After Flipping Matrix.go](./861%20Score%20After%20Flipping%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/score-after-flipping-matrix/description/

func matrixScore(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	for i := 0; i < m; i++ {
		if grid[i][0] == 0 {
			for j := 0; j < n; j++ {
				grid[i][j] ^= 1
			}
		}
	}
	ans := 0
	for j := 0; j < n; j++ {
		cnt := 0
		for i := 0; i < m; i++ {
			cnt += grid[i][j]
		}
		if cnt < m-cnt {
			cnt = m - cnt
		}
		ans += cnt * (1 << (n - j - 1))
	}
	return ans
}
```

### Rust

> 源码：[861 Score After Flipping Matrix.rs](./861%20Score%20After%20Flipping%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/score-after-flipping-matrix/description/

impl Solution {
    pub fn matrix_score(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut result = 0;
        let mut base = 1;

        for column in (0..columns).rev() {
            let same = grid.iter().filter(|row| row[column] == row[0]).count();

            result += base * same.max(rows - same);

            base *= 2;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #861](https://leetcode.cn/problems/score-after-flipping-matrix/description/) · [LeetCode #861](https://leetcode.com/problems/score-after-flipping-matrix/description/)。
