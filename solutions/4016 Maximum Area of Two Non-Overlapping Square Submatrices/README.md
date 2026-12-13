# [4016. 两个不重叠子正方形的最大面积 (Maximum Area of Two Non-Overlapping Square Submatrices)](https://leetcode.cn/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/) | 源码：[JavaScript](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.js) · [Go](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.go) · [Rust](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.rs)

## 题目描述

<p>给你一个大小为 <code>m × n</code> 的二维整数矩阵 <code>mat</code>，其中：</p>

<ul>
	<li><code>mat[r][c] == 1</code> 表示位于行 <code>r</code> 和列 <code>c</code> 的单元格是可用的。</li>
	<li><code>mat[r][c] == 0</code> 表示它不可用。</li>
</ul>

<p>你的任务是找到满足以下条件的&nbsp;<strong>两个子矩阵&nbsp;</strong>：</p>

<ul>
	<li>这两个子矩阵都必须是边长为 <code>k</code> 的正方形。</li>
	<li>这两个子矩阵不能共享任何单元格。</li>
	<li>每个子矩阵只能覆盖 <code>mat[r][c] == 1</code> 的单元格。</li>
</ul>

<p>返回单个正方形的最大可能面积。如果无法选择两个这样的正方形，则返回 0。</p>

<p>一个&nbsp;<strong>子矩阵</strong> <code>(x1, y1, x2, y2)</code> 包括所有满足 <code>x1 &lt;= x &lt;= x2</code> 且 <code>y1 &lt;= y &lt;= y2</code> 的单元格 <code>mat[x][y]</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/image.png" style="width: 291px; height: 140px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mat = [[1,1,1,0],[1,1,1,1],[0,0,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最大且相等的无重叠正方形的边长为 <code>k = 2</code>，面积为 4。</p>

<ul>
	<li>第一个正方形从左上角 <code>(0, 0)</code> 开始，覆盖单元格 <code>(0, 0)</code>、<code>(0, 1)</code>、<code>(1, 0)</code> 和 <code>(1, 1)</code>。</li>
	<li>第二个正方形从左上角 <code>(1, 2)</code> 开始，覆盖单元格 <code>(1, 2)</code>、<code>(1, 3)</code>、<code>(2, 2)</code> 和 <code>(2, 3)</code>。</li>
</ul>

<p>因此，答案是 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img src="./images/screenshot-2026-06-13-at-83728pm.png" style="width: 155px; height: 130px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mat = [[0,1],[1,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>最大且相等的无重叠正方形的边长为 <code>k = 1</code>，面积为 1。</p>

<ul>
	<li>第一个正方形从左上角 <code>(0, 1)</code> 开始，覆盖单元格 <code>(0, 1)</code>。</li>
	<li>第二个正方形从左上角 <code>(1, 0)</code> 开始，覆盖单元格 <code>(1, 0)</code>。</li>
</ul>

<p>因此，答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img src="./images/screenshot-2026-06-13-at-83751pm.png" style="width: 152px; height: 125px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mat = [[0,0],[0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>只有一个可用的单元格，因此无法选择两个无重叠的正方形。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>mat.length == m</code></li>
	<li><code>mat[i].length == n</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>mat[i][j]</code> 是 0 或 1。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 枚举分割线

> **思考**
>
> 两个不重叠的轴对齐正方形，其行区间或列区间必然不相交，因此一定可以被一条水平线或一条垂直线分开。若枚举分割线后再在半边里暴力寻找最大全 $1$ 正方形，总时间过高。
>
> 以格点为角的最大正方形边长可用标准 DP 递推，再对每一行做前缀、后缀最大值，即可在 $O(mn)$ 内处理所有水平分割；两侧边长取较小值后平方，即该分割下的面积。
>
> 垂直分割把矩阵转置后复用同一过程，答案取二者较大值。

两个不重叠的轴对齐矩形，一定可以被一条水平线或一条垂直线分开（它们的行区间或列区间必然不相交）。因此我们只需要分别考虑“一个正方形完全在某条水平分割线之上、另一个在其下”以及“一个完全在某条垂直分割线之左、另一个在其右”的情况，后者可以通过将矩阵转置后复用前者的逻辑来处理。

对于水平分割的情况，我们设计函数 $\textit{calc}(\textit{mat})$：

- 从下到上做动态规划，令 $f[i][j]$ 表示以 $(i, j)$ 为左上角的全 $1$ 正方形的最大边长。若 $\textit{mat}[i][j] = 1$，则 $f[i][j] = \min(f[i+1][j], f[i][j+1], f[i+1][j+1]) + 1$。用 $g[i]$ 记录第 $i$ 行的最大边长，再计算后缀最大值 $\textit{suf}[i] = \max(\textit{suf}[i+1], g[i])$，表示行区间 $[i, m)$ 内全 $1$ 正方形的最大边长。
- 从上到下做动态规划，令 $f[i][j]$ 表示以 $(i-1, j-1)$ 为右下角的全 $1$ 正方形的最大边长。若 $\textit{mat}[i-1][j-1] = 1$，则 $f[i][j] = \min(f[i-1][j], f[i][j-1], f[i-1][j-1]) + 1$。同样用 $g[i]$ 计算前缀最大值 $\textit{pre}[i] = \max(\textit{pre}[i-1], g[i])$，表示行区间 $[0, i)$ 内全 $1$ 正方形的最大边长。
- 枚举每一对相邻行之间的分割线 $i \in [1, m)$，分割线上方全 $1$ 正方形的最大边长为 $\textit{pre}[i]$，下方为 $\textit{suf}[i]$。由于两个正方形的边长必须相等，可行边长为 $t = \min(\textit{pre}[i], \textit{suf}[i])$，用 $t^2$ 更新答案。

最后返回 $\max(\textit{calc}(\textit{mat}), \textit{calc}(\textit{mat}^\top))$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Enumerating Dividing Lines

> **Thinking**
>
> Two non-overlapping axis-aligned squares have disjoint row ranges or disjoint column ranges, so a horizontal or vertical cut always separates them. Enumerating the cut and then brute-forcing the largest all-ones square in each half is too slow.
>
> The largest square cornered at a cell is the standard DP, and prefix/suffix maxima over rows evaluate every horizontal cut in $O(mn)$. The area for a cut is the square of the smaller of the two side lengths.
>
> Vertical cuts reuse the same routine after a transpose; the answer is the larger of the two orientations.

Two non-overlapping axis-aligned rectangles can always be separated by a horizontal line or a vertical line (their row intervals or column intervals must be disjoint). Therefore, we only need to consider the case where one square lies entirely above some horizontal dividing line and the other below it, and the case where one lies entirely to the left of some vertical dividing line and the other to its right. The latter can be handled by transposing the matrix and reusing the logic of the former.

For the horizontal case, we design a function $\textit{calc}(\textit{mat})$:

- Bottom-up dynamic programming: let $f[i][j]$ be the maximum side length of an all-$1$ square with top-left corner at $(i, j)$. If $\textit{mat}[i][j] = 1$, then $f[i][j] = \min(f[i+1][j], f[i][j+1], f[i+1][j+1]) + 1$. We use $g[i]$ to record the maximum side length in row $i$, then compute the suffix maximum $\textit{suf}[i] = \max(\textit{suf}[i+1], g[i])$, which represents the maximum side length of an all-$1$ square within rows $[i, m)$.
- Top-down dynamic programming: let $f[i][j]$ be the maximum side length of an all-$1$ square with bottom-right corner at $(i-1, j-1)$. If $\textit{mat}[i-1][j-1] = 1$, then $f[i][j] = \min(f[i-1][j], f[i][j-1], f[i-1][j-1]) + 1$. Similarly, we compute the prefix maximum $\textit{pre}[i] = \max(\textit{pre}[i-1], g[i])$, which represents the maximum side length of an all-$1$ square within rows $[0, i)$.
- Enumerate the dividing line $i \in [1, m)$ between every pair of adjacent rows. The maximum side length of an all-$1$ square above the line is $\textit{pre}[i]$, and below it is $\textit{suf}[i]$. Since the two squares must have equal side lengths, the feasible side length is $t = \min(\textit{pre}[i], \textit{suf}[i])$, and we update the answer with $t^2$.

Finally, return $\max(\textit{calc}(\textit{mat}), \textit{calc}(\textit{mat}^\top))$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维 01 矩阵 mat"]) --> A["定义 calc 求水平分割最大面积和"]
    A --> B["DP 计算各格最大全 1 正方形边长 f[i][j]"]
    B --> C["预处理前 i 行与后 i 行最大边长 pre, suf"]
    C --> D["枚举水平分割线计算两侧平方和最大值"]
    D --> E["将 mat 转置并复用 calc 求垂直分割最优解"]
    E --> Z(["取水平与垂直分割的最大面积返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4016 Maximum Area of Two Non-Overlapping Square Submatrices.js](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function maxArea(mat) {
    return Math.max(calc(mat), calc(transpose(mat)));
}
function calc(mat) {
    const m = mat.length;
    const n = mat[0].length;
    let f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    let g = Array(m + 1).fill(0);
    let suf = Array(m + 1).fill(0);
    for(let i = m - 1; i > 0; i--){
        for(let j = n - 1; j >= 0; j--){
            if (mat[i][j]) {
                f[i][j] = Math.min(f[i + 1][j], f[i][j + 1], f[i + 1][j + 1]) + 1;
                g[i] = Math.max(g[i], f[i][j]);
            }
        }
        suf[i] = Math.max(suf[i + 1], g[i]);
    }
    f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    g = Array(m + 1).fill(0);
    const pre = Array(m + 1).fill(0);
    for(let i = 1; i <= m; i++){
        for(let j = 1; j <= n; j++){
            if (mat[i - 1][j - 1]) {
                f[i][j] = Math.min(f[i - 1][j], f[i][j - 1], f[i - 1][j - 1]) + 1;
                g[i] = Math.max(g[i], f[i][j]);
            }
        }
        pre[i] = Math.max(pre[i - 1], g[i]);
    }
    let ans = 0;
    for(let i = 1; i < m; i++){
        const t = Math.min(pre[i], suf[i]);
        ans = Math.max(ans, t * t);
    }
    return ans;
}
function transpose(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const ans = Array.from({
        length: n
    }, ()=>Array(m).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            ans[j][i] = mat[i][j];
        }
    }
    return ans;
}
```

### Go

> 源码：[4016 Maximum Area of Two Non-Overlapping Square Submatrices.go](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.go)

```go
// @desc see:https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/

func maxArea(mat [][]int) int {
	return max(calc(mat), calc(transpose(mat)))
}

func calc(mat [][]int) int {
	m, n := len(mat), len(mat[0])

	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	g := make([]int, m+1)
	suf := make([]int, m+1)

	for i := m - 1; i > 0; i-- {
		for j := n - 1; j >= 0; j-- {
			if mat[i][j] != 0 {
				f[i][j] = min(
					f[i+1][j],
					f[i][j+1],
					f[i+1][j+1],
				) + 1
				if f[i][j] > g[i] {
					g[i] = f[i][j]
				}
			}
		}
		suf[i] = max(suf[i+1], g[i])
	}

	f = make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	g = make([]int, m+1)
	pre := make([]int, m+1)

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if mat[i-1][j-1] != 0 {
				f[i][j] = min(
					f[i-1][j],
					f[i][j-1],
					f[i-1][j-1],
				) + 1
				if f[i][j] > g[i] {
					g[i] = f[i][j]
				}
			}
		}
		pre[i] = max(pre[i-1], g[i])
	}

	ans := 0
	for i := 1; i < m; i++ {
		t := min(pre[i], suf[i])
		if t*t > ans {
			ans = t * t
		}
	}
	return ans
}

func transpose(mat [][]int) [][]int {
	m, n := len(mat), len(mat[0])
	ans := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, m)
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			ans[j][i] = mat[i][j]
		}
	}
	return ans
}
```

### Rust

> 源码：[4016 Maximum Area of Two Non-Overlapping Square Submatrices.rs](./4016%20Maximum%20Area%20of%20Two%20Non-Overlapping%20Square%20Submatrices.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/

impl Solution {
    fn calc(mat: &[Vec<i32>]) -> i32 {
        let (m, n) = (mat.len(), mat[0].len());
        let mut f = vec![vec![0i32; n + 1]; m + 1];
        let mut g = vec![0i32; m + 1];
        let mut suf = vec![0i32; m + 1];

        for i in (1..m).rev() {
            for j in (0..n).rev() {
                if mat[i][j] != 0 {
                    f[i][j] = f[i + 1][j].min(f[i][j + 1]).min(f[i + 1][j + 1]) + 1;
                    g[i] = g[i].max(f[i][j]);
                }
            }
            suf[i] = suf[i + 1].max(g[i]);
        }

        let mut f = vec![vec![0i32; n + 1]; m + 1];
        let mut g = vec![0i32; m + 1];
        let mut pre = vec![0i32; m + 1];

        for i in 1..=m {
            for j in 1..=n {
                if mat[i - 1][j - 1] != 0 {
                    f[i][j] = f[i - 1][j].min(f[i][j - 1]).min(f[i - 1][j - 1]) + 1;
                    g[i] = g[i].max(f[i][j]);
                }
            }
            pre[i] = pre[i - 1].max(g[i]);
        }

        let mut ans = 0;
        for i in 1..m {
            let t = pre[i].min(suf[i]);
            ans = ans.max(t * t);
        }
        ans
    }

    fn transpose(mat: &[Vec<i32>]) -> Vec<Vec<i32>> {
        let (m, n) = (mat.len(), mat[0].len());
        let mut ans = vec![vec![0; m]; n];
        for i in 0..m {
            for j in 0..n {
                ans[j][i] = mat[i][j];
            }
        }
        ans
    }

    pub fn max_area(mat: Vec<Vec<i32>>) -> i32 {
        Self::calc(&mat).max(Self::calc(&Self::transpose(&mat)))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4016](https://leetcode.cn/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/) · [LeetCode #4016](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/)。
