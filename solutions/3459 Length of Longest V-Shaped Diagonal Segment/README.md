# [3459. 最长 V 形对角线段的长度 (Length of Longest V-Shaped Diagonal Segment)](https://leetcode.cn/problems/length-of-longest-v-shaped-diagonal-segment/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-longest-v-shaped-diagonal-segment/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/) | 源码：[JavaScript](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.js) · [Go](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.go) · [Rust](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.rs)

## 题目描述

<p>给你一个大小为 <code>n x m</code> 的二维整数矩阵 <code>grid</code>，其中每个元素的值为 <code>0</code>、<code>1</code> 或 <code>2</code>。</p>

<p><strong>V 形对角线段</strong> 定义如下：</p>

<ul>
	<li>线段从&nbsp;<code>1</code> 开始。</li>
	<li>后续元素按照以下无限序列的模式排列：<code>2, 0, 2, 0, ...</code>。</li>
	<li>该线段：
	<ul>
		<li>起始于某个对角方向（左上到右下、右下到左上、右上到左下或左下到右上）。</li>
		<li>沿着相同的对角方向继续，保持&nbsp;<strong>序列模式&nbsp;</strong>。</li>
		<li>在保持&nbsp;<strong>序列模式&nbsp;</strong>的前提下，最多允许&nbsp;<strong>一次顺时针 90 度转向&nbsp;</strong>另一个对角方向。</li>
	</ul>
	</li>
</ul>

<p><img alt="" src="./images/1739609732-jHpPma-length_of_longest3.jpg" style="width: 481px; height: 202px;" /></p>

<p>返回最长的&nbsp;<strong>V 形对角线段&nbsp;</strong>的&nbsp;<strong>长度&nbsp;</strong>。如果不存在有效的线段，则返回 0。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[2,2,1,2,2],[2,0,2,2,0],[2,0,1,1,0],[1,0,2,2,2],[2,0,0,2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609768-rhePxN-matrix_1-2.jpg" style="width: 201px; height: 192px;" /></p>

<p>最长的 V 形对角线段长度为 5，路径如下：<code>(0,2) → (1,3) → (2,4)</code>，在 <code>(2,4)</code> 处进行&nbsp;<strong>顺时针 90 度转向&nbsp;</strong>，继续路径为 <code>(3,3) → (4,2)</code>。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[2,2,2,2,2],[2,0,2,2,0],[2,0,1,1,0],[1,0,2,2,2],[2,0,0,2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609774-nYJElV-matrix_2.jpg" style="width: 201px; height: 201px;" /></p>

<p>最长的 V 形对角线段长度为 4，路径如下：<code>(2,3) → (3,2)</code>，在 <code>(3,2)</code> 处进行&nbsp;<strong>顺时针 90 度转向&nbsp;</strong>，继续路径为 <code>(2,1) → (1,0)</code>。</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2,2,2,2],[2,2,2,2,0],[2,0,0,0,0],[0,0,2,2,2],[2,0,0,2,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609780-tlkdUW-matrix_3.jpg" style="width: 201px; height: 201px;" /></p>

<p>最长的 V 形对角线段长度为 5，路径如下：<code>(0,0) → (1,1) → (2,2) → (3,3) → (4,4)</code>。</p>
</div>

<p><strong>示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>最长的 V 形对角线段长度为 1，路径如下：<code>(0,0)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>m == grid[i].length</code></li>
	<li><code>1 &lt;= n, m &lt;= 500</code></li>
	<li><code>grid[i][j]</code> 的值为 <code>0</code>、<code>1</code> 或 <code>2</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> V 形对角线从 $1$ 出发，沿对角走 $2,0,2,0,\ldots$，至多顺时针转一次。网格 $500\times 500$，搜索所有折线会重复经过同一状态。
>
> 状态由「上一格、方向、是否还能转」决定，记忆化后每个格子四个方向两种折次，总量线性。
>
> $\textit{dfs}(i,j,k,\textit{cnt})$ 尝试沿 $k$ 继续，或在 $\textit{cnt}>0$ 时转到 $(k+1)\bmod 4$。从每个 $1$ 出发四向搜索，加一得到含起点的长度。

我们设计一个函数 $\textit{dfs}(i, j, k, \textit{cnt})$，表示上一个位置为 $(i, j)$，当前方向为 $k$，剩余可转向次数为 $\textit{cnt}$ 时，返回最长的 V 形对角线段长度。

函数 $\textit{dfs}$ 的执行逻辑如下：

我们首先基于上一个位置以及当前的方向，计算当前得到当前位置 $(x, y)$，然后计算当前目标值 $\textit{target}$。如果 $x$ 或 $y$ 不在矩阵范围内，或者 $\textit{grid}[x][y] \neq \textit{target}$，返回 $0$。

否则，我们有两种选择：

1. 继续沿着当前方向前进。
2. 在当前位置进行顺时针 90 度转向，然后继续前进。

我们可以通过改变方向来实现顺时针 90 度转向。具体来说，如果当前方向为 $k$，则顺时针 90 度转向后的新方向为 $(k + 1) \bmod 4$。最后，我们选择这两种选择中的最大值作为当前状态的结果。

在主函数中，我们遍历整个矩阵，对于每个值为 1 的位置，尝试四个方向的搜索，并更新答案。

遍历结束后，返回答案即可。

为了避免重复计算，我们使用记忆化搜索来缓存中间结果。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> A V-shaped diagonal starts at $1$, follows $2,0,2,0,\ldots$, and may turn clockwise at most once. A $500\times 500$ grid would revisit the same state if every polyline were searched from scratch.
>
> A state is the previous cell, the direction, and whether a turn remains. Memoization yields a linear number of states.
>
> $\textit{dfs}(i,j,k,\textit{cnt})$ continues in direction $k$, or turns to $(k+1)\bmod 4$ when $\textit{cnt}>0$. We start from every $1$ in four directions and add one for the start cell.

We design a function $\textit{dfs}(i, j, k, \textit{cnt})$ that returns the length of the longest V-shaped diagonal segment, where $(i, j)$ is the previous position, $k$ is the current direction, and $\textit{cnt}$ is the remaining number of allowed turns.

The logic of the $\textit{dfs}$ function is as follows:

First, based on the previous position and the current direction, we calculate the current position $(x, y)$ and determine the target value $\textit{target}$. If $x$ or $y$ is out of bounds, or if $\textit{grid}[x][y] \neq \textit{target}$, we return $0$.

Otherwise, we have two choices:

Continue moving in the current direction.
Make a 90-degree clockwise turn at the current position and then continue moving.
To implement the turn, if the current direction is $k$, the new direction after a 90-degree clockwise turn is $(k + 1) \bmod 4$. We take the maximum result from these two choices as the result for the current state.

In the main function, we iterate over the entire matrix. For each position with value 1, we try searching in all four directions and update the answer.

After the traversal, we return the answer.

To avoid repeated calculations, we use memoization to cache intermediate results.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["遍历网格寻找值为 1 的起点并四向搜"]
    A --> B["记忆化 dfs(i, j, dir, turn) 匹配交替值 2 与 0"]
    B --> C{"下步越界或值不匹配?"}
    C -->|"是"| D["返回步数 0"]
    C -->|"否"| E["沿 dir 继续，若 turn 大于 0 则尝试顺时针转 90 度"]
    E --> F["缓存状态最大值并更新全局最长 V 形长度"]
    F --> Z(["返回最大长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3459 Length of Longest V-Shaped Diagonal Segment.js](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var lenOfVDiagonal = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [1, 1, -1, -1, 1];
    const memo = new Int16Array(m * n * 8).fill(-1);

    const dfs = (i, j, k, cnt) => {
        const key = (((i * n + j) * 4 + k) * 2) + cnt;
        if (memo[key] !== -1) return memo[key];
        const x = i + dirs[k];
        const y = j + dirs[k + 1];
        const target = grid[i][j] === 1 ? 2 : 2 - grid[i][j];
        if (x < 0 || x >= m || y < 0 || y >= n || grid[x][y] !== target) {
            memo[key] = 0;
            return 0;
        }
        let res = dfs(x, y, k, cnt);
        if (cnt > 0) {
            const turned = dfs(x, y, (k + 1) & 3, 0);
            if (turned > res) res = turned;
        }
        memo[key] = 1 + res;
        return 1 + res;
    };

    let ans = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                for (let k = 0; k < 4; k++) {
                    const cand = dfs(i, j, k, 1) + 1;
                    if (cand > ans) ans = cand;
                }
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[3459 Length of Longest V-Shaped Diagonal Segment.go](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.go)

```go
// @desc see:https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/

func lenOfVDiagonal(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dirs := []int{1, 1, -1, -1, 1}
	f := make([][][4][2]int, m)
	for i := range f {
		f[i] = make([][4][2]int, n)
	}

	var dfs func(i, j, k, cnt int) int
	dfs = func(i, j, k, cnt int) int {
		if f[i][j][k][cnt] != 0 {
			return f[i][j][k][cnt]
		}

		x := i + dirs[k]
		y := j + dirs[k+1]

		var target int
		if grid[i][j] == 1 {
			target = 2
		} else {
			target = 2 - grid[i][j]
		}

		if x < 0 || x >= m || y < 0 || y >= n || grid[x][y] != target {
			f[i][j][k][cnt] = 0
			return 0
		}

		res := dfs(x, y, k, cnt)
		if cnt > 0 {
			res = max(res, dfs(x, y, (k+1)%4, 0))
		}
		f[i][j][k][cnt] = res + 1
		return res + 1
	}

	ans := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 {
				for k := 0; k < 4; k++ {
					ans = max(ans, dfs(i, j, k, 1)+1)
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3459 Length of Longest V-Shaped Diagonal Segment.rs](./3459%20Length%20of%20Longest%20V-Shaped%20Diagonal%20Segment.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/

impl Solution {
    pub fn len_of_v_diagonal(grid: Vec<Vec<i32>>) -> i32 {
        let (m, n) = (grid.len(), grid[0].len());
        let mut f = vec![vec![[[-1i32; 2]; 4]; n]; m];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            cnt: usize,
            grid: &[Vec<i32>],
            f: &mut [Vec<[[i32; 2]; 4]>],
        ) -> i32 {
            const DIRS: [isize; 5] = [1, 1, -1, -1, 1];
            if f[i][j][k][cnt] != -1 {
                return f[i][j][k][cnt];
            }
            let x = i as isize + DIRS[k];
            let y = j as isize + DIRS[k + 1];
            let target = if grid[i][j] == 1 { 2 } else { 2 - grid[i][j] };
            let (m, n) = (grid.len() as isize, grid[0].len() as isize);
            if x < 0 || x >= m || y < 0 || y >= n || grid[x as usize][y as usize] != target {
                f[i][j][k][cnt] = 0;
                return 0;
            }
            let (xu, yu) = (x as usize, y as usize);
            let mut res = dfs(xu, yu, k, cnt, grid, f);
            if cnt > 0 {
                res = res.max(dfs(xu, yu, (k + 1) % 4, 0, grid, f));
            }
            f[i][j][k][cnt] = res + 1;
            res + 1
        }

        let mut ans = 0i32;
        for i in 0..m {
            for j in 0..n {
                if grid[i][j] == 1 {
                    for k in 0..4 {
                        ans = ans.max(dfs(i, j, k, 1, &grid, &mut f) + 1);
                    }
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
- 题目来源：[力扣中文 #3459](https://leetcode.cn/problems/length-of-longest-v-shaped-diagonal-segment/description/) · [LeetCode #3459](https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/)。
