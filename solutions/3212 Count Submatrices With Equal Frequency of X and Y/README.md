# [3212. 统计 X 和 Y 频数相等的子矩阵数量 (Count Submatrices With Equal Frequency of X and Y)](https://leetcode.cn/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/) | 源码：[JavaScript](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.js) · [Go](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.go) · [Rust](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.rs)

## 题目描述

<p>给你一个二维字符矩阵 <code>grid</code>，其中 <code>grid[i][j]</code> 可能是 <code>'X'</code>、<code>'Y'</code> 或 <code>'.'</code>，返回满足以下条件的<span data-keyword="submatrix">子矩阵</span>数量：</p>

<ul>
	<li>包含 <code>grid[0][0]</code></li>
	<li><code>'X'</code> 和 <code>'Y'</code> 的频数相等。</li>
	<li>至少包含一个 <code>'X'</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["X","Y","."],["Y",".","."]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/examplems.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 175px; height: 350px;" /></strong></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["X","X"],["X","Y"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在满足 <code>'X'</code> 和 <code>'Y'</code> 频数相等的子矩阵。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[".","."],[".","."]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在满足至少包含一个 <code>'X'</code> 的子矩阵。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length, grid[i].length &lt;= 1000</code></li>
	<li><code>grid[i][j]</code> 可能是 <code>'X'</code>、<code>'Y'</code> 或 <code>'.'</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀和

> **思考**
>
> 题目要求的子矩阵必须包含左上角 $(0,0)$，故候选只有 $O(mn)$ 个，而 $m,n\le 10^3$。若每次重新扫描子矩阵则总时间立方，无法接受。
>
> 二维前缀和可在 $O(1)$ 内得到 $[0,0]$ 到 $(i,j)$ 中 `X` 与 `Y` 的个数。扫到每个格点时用容斥更新前缀，若 `X` 个数为正且与 `Y` 相等则计入。一遍 $O(mn)$ 即可。

根据题目描述，我们只需要统计每个位置 $(i, j)$ 的前缀和 $s[i][j][0]$ 和 $s[i][j][1]$，分别表示从 $(0, 0)$ 到 $(i, j)$ 的子矩阵中字符 `X` 和 `Y` 的数量，如果 $s[i][j][0] > 0$ 且 $s[i][j][0] = s[i][j][1]$，则说明满足题目条件，答案加一。

遍历完所有位置后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别表示矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: 2D Prefix Sum

> **Thinking**
>
> Every counted submatrix must include the top-left cell $(0,0)$, so there are only $O(mn)$ candidates, with $m,n\le 10^3$. Rescanning each submatrix would be cubic and too slow.
>
> A 2D prefix sum answers the `X`/`Y` counts of $[0,0]$– $(i,j)$ in $O(1)$. At each cell, update by inclusion–exclusion and count when the `X` count is positive and equals the `Y` count. One $O(mn)$ pass suffices.

According to the problem description, we only need to calculate the prefix sums $s[i][j][0]$ and $s[i][j][1]$ for each position $(i, j)$, which represent the number of characters `X` and `Y` in the submatrix from $(0, 0)$ to $(i, j)$, respectively. If $s[i][j][0] > 0$ and $s[i][j][0] = s[i][j][1]$, it means the condition is met, and we increment the answer by one.

After traversing all positions, return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ represent the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维字符网格 grid"]) --> A["建二维前缀和 s 统计 X 与 Y 出现次数"]
    A --> B["双层遍历坐标 (i, j)"]
    B --> C["容斥更新左上角至 (i, j) 的 X 和 Y 计数"]
    C --> D{"X 计数等于 Y 计数且 X 大于 0?"}
    D -->|"是"| E["合法子矩阵数 ans += 1"]
    D -->|"否"| B
    E --> B
    B --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3212 Count Submatrices With Equal Frequency of X and Y.js](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/
 */

/**
 * @param {character[][]} grid
 * @return {number}
 */
function numberOfSubmatrices(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const s = Array.from({
        length: m + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>[
                0,
                0
            ]));
    let ans = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            s[i][j][0] = s[i - 1][j][0] + s[i][j - 1][0] - s[i - 1][j - 1][0] + (grid[i - 1][j - 1] === 'X' ? 1 : 0);
            s[i][j][1] = s[i - 1][j][1] + s[i][j - 1][1] - s[i - 1][j - 1][1] + (grid[i - 1][j - 1] === 'Y' ? 1 : 0);
            if (s[i][j][0] > 0 && s[i][j][0] === s[i][j][1]) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3212 Count Submatrices With Equal Frequency of X and Y.go](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.go)

```go
// @desc see:https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/

func numberOfSubmatrices(grid [][]byte) (ans int) {
	m, n := len(grid), len(grid[0])
	s := make([][][]int, m+1)
	for i := range s {
		s[i] = make([][]int, n+1)
		for j := range s[i] {
			s[i][j] = make([]int, 2)
		}
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			s[i][j][0] = s[i-1][j][0] + s[i][j-1][0] - s[i-1][j-1][0]
			if grid[i-1][j-1] == 'X' {
				s[i][j][0]++
			}
			s[i][j][1] = s[i-1][j][1] + s[i][j-1][1] - s[i-1][j-1][1]
			if grid[i-1][j-1] == 'Y' {
				s[i][j][1]++
			}
			if s[i][j][0] > 0 && s[i][j][0] == s[i][j][1] {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3212 Count Submatrices With Equal Frequency of X and Y.rs](./3212%20Count%20Submatrices%20With%20Equal%20Frequency%20of%20X%20and%20Y.rs)

```rust
// @desc see:https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/

impl Solution {
    pub fn number_of_submatrices(grid: Vec<Vec<char>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut s = vec![vec![vec![0i32; 2]; n + 1]; m + 1];
        let mut ans = 0;

        for i in 1..=m {
            for j in 1..=n {
                s[i][j][0] = s[i - 1][j][0] + s[i][j - 1][0] - s[i - 1][j - 1][0]
                    + if grid[i - 1][j - 1] == 'X' { 1 } else { 0 };

                s[i][j][1] = s[i - 1][j][1] + s[i][j - 1][1] - s[i - 1][j - 1][1]
                    + if grid[i - 1][j - 1] == 'Y' { 1 } else { 0 };

                if s[i][j][0] > 0 && s[i][j][0] == s[i][j][1] {
                    ans += 1;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3212](https://leetcode.cn/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/) · [LeetCode #3212](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/description/)。
