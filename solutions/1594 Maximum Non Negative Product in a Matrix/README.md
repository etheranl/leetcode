# [1594. 矩阵的最大非负积 (Maximum Non Negative Product in a Matrix)](https://leetcode.cn/problems/maximum-non-negative-product-in-a-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-non-negative-product-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/description/) | 源码：[JavaScript](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.js) · [Go](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.go) · [Rust](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的矩阵 <code>grid</code> 。最初，你位于左上角 <code>(0, 0)</code> ，每一步，你可以在矩阵中 <strong>向右</strong> 或 <strong>向下</strong> 移动。</p>

<p>在从左上角 <code>(0, 0)</code> 开始到右下角 <code>(m - 1, n - 1)</code> 结束的所有路径中，找出具有 <strong>最大非负积</strong> 的路径。路径的积是沿路径访问的单元格中所有整数的乘积。</p>

<p>返回 <strong>最大非负积 </strong>对<strong><em> </em><code>10<sup>9</sup>&nbsp;+ 7</code></strong> <strong>取余</strong> 的结果。如果最大积为 <strong>负数</strong> ，则返回<em> </em><code>-1</code> 。</p>

<p><strong>注意，</strong>取余是在得到最大积之后执行的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/product1.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>grid = [[-1,-2,-3],[-2,-3,-3],[-3,-3,-2]]
<strong>输出：</strong>-1
<strong>解释：</strong>从 (0, 0) 到 (2, 2) 的路径中无法得到非负积，所以返回 -1 。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/product2.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>grid = [[1,-2,1],[1,-2,1],[3,-4,1]]
<strong>输出：</strong>8
<strong>解释：</strong>最大非负积对应的路径如图所示 (1 * 1 * -2 * -4 * 1 = 8)
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/product3.jpg" style="width: 164px; height: 165px;" />
<pre>
<strong>输入：</strong>grid = [[1,3],[0,-4]]
<strong>输出：</strong>0
<strong>解释：</strong>最大非负积对应的路径如图所示 (1 * 0 * -4 = 0)
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 15</code></li>
	<li><code>-4 &lt;= grid[i][j] &lt;= 4</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只能向右或向下，求路径乘积的最大非负值。网格含负数，最大乘积可能来自「最小（最负）乘积再乘一个负数」。只记最大值会漏掉这条通道。
>
> 对每个格子同时记录到达该格的最小积与最大积，由上方、左方的两个极值与当前值相乘更新。终点最大积若为负则返回 $-1$，否则取模。

我们定义一个三维数组 $f$，其中 $f[i][j][0]$ 和 $f[i][j][1]$ 分别表示从左上角 $(0, 0)$ 出发到达位置 $(i, j)$ 的路径中积的最小值和最大值。对于每个位置 $(i, j)$，我们可以从上方 $(i - 1, j)$ 或左方 $(i, j - 1)$ 转移过来，因此我们需要考虑这两条路径的积的最小值和最大值与当前单元格的值相乘后的结果。

最后，我们需要返回 $f[m - 1][n - 1][1]$ 对 $10^9 + 7$ 取余的结果，如果 $f[m - 1][n - 1][1]$ 小于 $0$，则返回 $-1$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Paths may only go right or down; we want the largest nonnegative product. Negatives mean the best product can come from the most negative product times another negative. Keeping only a maximum misses that path.
>
> Store both the min and max product reaching each cell, updating from the two extrema above and to the left. If the final maximum is negative return $-1$; otherwise reduce modulo $10^9+7$.

We define a 3D array $f$, where $f[i][j][0]$ and $f[i][j][1]$ represent the minimum and maximum product of all paths from the top-left corner $(0, 0)$ to position $(i, j)$, respectively. For each position $(i, j)$, we can transition from above $(i - 1, j)$ or from the left $(i, j - 1)$, so we need to consider the results of multiplying the minimum and maximum products of these two paths by the value of the current cell.

Finally, we need to return $f[m - 1][n - 1][1]$ modulo $10^9 + 7$. If $f[m - 1][n - 1][1]$ is less than $0$, return $-1$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["初始化起点 (0,0) 的最小积与最大积均为 grid[0][0]"]
    A --> B["按行优先遍历格子 (i, j)"]
    B --> C["取上方与左方状态的最小积、最大积乘当前值 grid[i][j]"]
    C --> D["分别取四者极小与极大更新 f[i][j][0] 与 f[i][j][1]"]
    D -->|"下一格"| B
    B -->|"遍历完成"| E{"终点最大积 f[m-1][n-1][1] 小于 0?"}
    E -->|"是"| F(["返回 -1"])
    E -->|"否"| Z(["返回最大积模 10^9+7"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1594 Maximum Non Negative Product in a Matrix.js](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxProductPath(grid) {
    const m = grid.length, n = grid[0].length;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>[
                0,
                0
            ]));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x = grid[i][j];
            if (i === 0 && j === 0) {
                f[i][j] = [
                    x,
                    x
                ];
                continue;
            }
            let mn = Infinity, mx = -Infinity;
            if (i > 0) {
                const [a, b] = f[i - 1][j];
                mn = Math.min(mn, a * x, b * x);
                mx = Math.max(mx, a * x, b * x);
            }
            if (j > 0) {
                const [a, b] = f[i][j - 1];
                mn = Math.min(mn, a * x, b * x);
                mx = Math.max(mx, a * x, b * x);
            }
            f[i][j] = [
                mn,
                mx
            ];
        }
    }
    const ans = f[m - 1][n - 1][1];
    const mod = 1e9 + 7;
    return ans < 0 ? -1 : ans % mod;
}
```

### Go

> 源码：[1594 Maximum Non Negative Product in a Matrix.go](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/description/

func maxProductPath(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	f := make([][][2]int64, m)
	for i := range f {
		f[i] = make([][2]int64, n)
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			x := int64(grid[i][j])
			if i == 0 && j == 0 {
				f[i][j] = [2]int64{x, x}
				continue
			}

			mn, mx := int64(1<<63-1), int64(-1<<63)

			if i > 0 {
				a, b := f[i-1][j][0], f[i-1][j][1]
				mn = min(mn, min(a*x, b*x))
				mx = max(mx, max(a*x, b*x))
			}

			if j > 0 {
				a, b := f[i][j-1][0], f[i][j-1][1]
				mn = min(mn, min(a*x, b*x))
				mx = max(mx, max(a*x, b*x))
			}

			f[i][j] = [2]int64{mn, mx}
		}
	}

	ans := f[m-1][n-1][1]
	mod := int64(1e9 + 7)
	if ans < 0 {
		return -1
	}
	return int(ans % mod)
}
```

### Rust

> 源码：[1594 Maximum Non Negative Product in a Matrix.rs](./1594%20Maximum%20Non%20Negative%20Product%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/description/

impl Solution {
    pub fn max_product_path(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut f = vec![vec![[0i64; 2]; n]; m];

        for i in 0..m {
            for j in 0..n {
                let x = grid[i][j] as i64;

                if i == 0 && j == 0 {
                    f[i][j] = [x, x];
                    continue;
                }

                let mut mn = i64::MAX;
                let mut mx = i64::MIN;

                if i > 0 {
                    let [a, b] = f[i - 1][j];
                    mn = mn.min(a * x).min(b * x);
                    mx = mx.max(a * x).max(b * x);
                }

                if j > 0 {
                    let [a, b] = f[i][j - 1];
                    mn = mn.min(a * x).min(b * x);
                    mx = mx.max(a * x).max(b * x);
                }

                f[i][j] = [mn, mx];
            }
        }

        let ans = f[m - 1][n - 1][1];
        let mod_val = 1_000_000_007i64;
        if ans < 0 {
            -1
        } else {
            (ans % mod_val) as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1594](https://leetcode.cn/problems/maximum-non-negative-product-in-a-matrix/description/) · [LeetCode #1594](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/description/)。
