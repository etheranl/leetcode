# [3225. 网格图操作后的最大分数 (Maximum Score From Grid Operations)](https://leetcode.cn/problems/maximum-score-from-grid-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-from-grid-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-from-grid-operations/description/) | 源码：[JavaScript](./3225%20Maximum%20Score%20From%20Grid%20Operations.js) · [Go](./3225%20Maximum%20Score%20From%20Grid%20Operations.go) · [Rust](./3225%20Maximum%20Score%20From%20Grid%20Operations.rs)

## 题目描述

<p>给你一个大小为 <code>n x n</code>&nbsp;的二维矩阵&nbsp;<code>grid</code>&nbsp;，一开始所有格子都是白色的。一次操作中，你可以选择任意下标为&nbsp;<code>(i, j)</code>&nbsp;的格子，并将第&nbsp;<code>j</code>&nbsp;列中从最上面到第&nbsp;<code>i</code>&nbsp;行所有格子改成黑色。</p>

<p>如果格子 <code>(i, j)</code>&nbsp;为白色，且左边或者右边的格子至少一个格子为黑色，那么我们将 <code>grid[i][j]</code>&nbsp;加到最后网格图的总分中去。</p>

<p>请你返回执行任意次操作以后，最终网格图的 <strong>最大</strong>&nbsp;总分数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[0,0,0,0,0],[0,0,3,0,0],[0,1,0,0,0],[5,0,0,3,0],[0,0,0,0,2]]</span></p>

<p><span class="example-io"><b>输出：</b>11</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/one.png" style="width: 300px; height: 200px;" />
<p>第一次操作中，我们将第 1 列中，最上面的格子到第 3 行的格子染成黑色。第二次操作中，我们将第 4 列中，最上面的格子到最后一行的格子染成黑色。最后网格图总分为&nbsp;<code>grid[3][0] + grid[1][2] + grid[3][3]</code>&nbsp;等于 11 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[10,9,0,0,15],[7,1,0,8,0],[5,20,0,11,0],[0,0,0,1,2],[8,12,1,10,3]]</span></p>

<p><span class="example-io"><b>输出：</b>94</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/two-1.png" style="width: 300px; height: 200px;" />
<p>我们对第 1 ，2 ，3 列分别从上往下染黑色到第 1 ，4， 0 行。最后网格图总分为&nbsp;<code>grid[0][0] + grid[1][0] + grid[2][1] + grid[4][1] + grid[1][3] + grid[2][3] + grid[3][3] + grid[4][3] + grid[0][4]</code>&nbsp;等于 94 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;n == grid.length &lt;= 100</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和

> **思考**
>
> 每列自上而下连续染黑，白格仅当左右邻列有黑格时计分。 $n\le 100$，若枚举全部高度序列则 $(n+1)^n$ 不可行。第 $j$ 列贡献只依赖本列高度与左右高度，可用列间 DP。
>
> $f[h_1][h_2]$ 表示当前列高度 $h_1$、前一列高度 $h_2$ 的最大分。转移枚举下一列高度时， $\max(h_2,h_p)$ 使加成分段，用 $h_2$ 的前缀/后缀最大值把每列从 $O(n^3)$ 降到 $O(n^2)$。列前缀和预先算出白格区间和。

每列 $j$ 从上往下染黑的格子数为 $k[j] \in \{0, 1, \ldots, n\}$。白色格子 $(i, j)$ 当且仅当左侧或右侧相邻格子为黑色时计入分数，且同一格子只计一次。因此第 $j$ 列的贡献为：

$$
\max\bigl(0,\ s[j][\max(k[j-1], k[j+1])] - s[j][k[j]]\bigr)
$$

其中 $s[j][h]$ 表示第 $j$ 列前 $h$ 个格子的前缀和（约定边界列高度为 $0$）。

定义 $f[h_1][h_2]$ 表示当前处理到第 $j$ 列，且 $k[j] = h_1$、 $k[j-1] = h_2$ 时的最大分数。转移时枚举下一列高度 $hp = k[j+1]$：

$$
g[hp][h_1] = \max_{h_2}\bigl(f[h_1][h_2] + \max(0,\ s[j][\max(h_2, hp)] - s[j][h_1])\bigr)
$$

按 $h_2 \le hp$ 与 $h_2 > hp$ 分别维护前缀最大值与后缀最大值，将每列转移从 $O(n^3)$ 降到 $O(n^2)$。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为网格边长。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum

> **Thinking**
>
> Each column is painted black from the top for some height; a white cell scores only if a neighbor column is black there. $n\le 100$, so enumerating height tuples is $(n+1)^n$. Column $j$'s score depends only on its height and its two neighbors, which suggests a column DP.
>
> $f[h_1][h_2]$ is the best score with current height $h_1$ and previous height $h_2$. When enumerating the next height, $\max(h_2,h_p)$ makes the addend piecewise, so prefix/suffix maxima over $h_2$ drop a column from $O(n^3)$ to $O(n^2)$. Column prefix sums precompute white-range totals.

For each column $j$, let $k[j] \in \{0, 1, \ldots, n\}$ be the number of cells colored black from the top. A white cell $(i, j)$ scores if and only if at least one horizontally adjacent cell is black, and it is counted only once. The contribution of column $j$ is therefore:

$$
\max\bigl(0,\ s[j][\max(k[j-1], k[j+1])] - s[j][k[j]]\bigr)
$$

where $s[j][h]$ is the prefix sum of the first $h$ cells in column $j$ (boundary column heights are treated as $0$).

Let $f[h_1][h_2]$ be the maximum score after processing column $j$ with $k[j] = h_1$ and $k[j-1] = h_2$. When choosing the next height $hp = k[j+1]$:

$$
g[hp][h_1] = \max_{h_2}\bigl(f[h_1][h_2] + \max(0,\ s[j][\max(h_2, hp)] - s[j][h_1])\bigr)
$$

Split the transition into $h_2 \le hp$ and $h_2 > hp$, and maintain prefix / suffix maxima so that each column costs $O(n^2)$ instead of $O(n^3)$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the grid size.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 grid"]) --> A["预处理每列元素的前缀和 s[j]"]
    A --> B["状态 f[h1][h2] 存当前列高 h1 与前列高 h2 最大分"]
    B --> C["逐列遍历并枚举相邻两列黑格高度"]
    C --> D["利用列前缀与后缀最大值 O(1) 转移更新 f"]
    D --> E{"所有列处理完成?"}
    E -->|"否"| C
    E -->|"是"| Z(["取末列所有状态最大值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3225 Maximum Score From Grid Operations.js](./3225%20Maximum%20Score%20From%20Grid%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-grid-operations/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumScore = function(grid) {
  const n = grid.length;
  const s = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      s[j][i + 1] = s[j][i] + grid[i][j];
    }
  }

  const NEG_INF = -Infinity;
  let f = Array.from({ length: n + 1 }, () => new Float64Array(n + 1).fill(NEG_INF));
  for (let h = 0; h <= n; h++) {
    f[h][0] = 0;
  }

  const pre = new Float64Array(n + 2);
  const suf = new Float64Array(n + 2);

  for (let j = 0; j < n - 1; j++) {
    const g = Array.from({ length: n + 1 }, () => new Float64Array(n + 1).fill(NEG_INF));
    const colSum = s[j];
    for (let h1 = 0; h1 <= n; h1++) {
      const fh1 = f[h1];
      pre[0] = fh1[0];
      for (let h2 = 1; h2 <= n; h2++) {
        pre[h2] = pre[h2 - 1] > fh1[h2] ? pre[h2 - 1] : fh1[h2];
      }
      suf[n + 1] = NEG_INF;
      for (let h2 = n; h2 >= 0; h2--) {
        let v = NEG_INF;
        if (fh1[h2] !== NEG_INF) {
          const diff = colSum[h2] - colSum[h1];
          v = fh1[h2] + (diff > 0 ? diff : 0);
        }
        suf[h2] = suf[h2 + 1] > v ? suf[h2 + 1] : v;
      }
      for (let hp = 0; hp <= n; hp++) {
        const diff = colSum[hp] - colSum[h1];
        const add = diff > 0 ? diff : 0;
        const v1 = pre[hp] === NEG_INF ? NEG_INF : pre[hp] + add;
        g[hp][h1] = v1 > suf[hp + 1] ? v1 : suf[hp + 1];
      }
    }
    f = g;
  }

  let ans = 0;
  const lastCol = s[n - 1];
  for (let h1 = 0; h1 <= n; h1++) {
    for (let h2 = 0; h2 <= n; h2++) {
      if (f[h1][h2] !== NEG_INF) {
        const diff = lastCol[h2] - lastCol[h1];
        const cand = f[h1][h2] + (diff > 0 ? diff : 0);
        if (cand > ans) ans = cand;
      }
    }
  }
  return ans;
};
```

### Go

> 源码：[3225 Maximum Score From Grid Operations.go](./3225%20Maximum%20Score%20From%20Grid%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-from-grid-operations/description/

func maximumScore(grid [][]int) int64 {
	n := len(grid)
	const inf = math.MinInt64 / 2
	s := make([][]int64, n)
	for j := 0; j < n; j++ {
		s[j] = make([]int64, n+1)
		for i := 0; i < n; i++ {
			s[j][i+1] = s[j][i] + int64(grid[i][j])
		}
	}
	f := make([][]int64, n+1)
	for i := range f {
		f[i] = make([]int64, n+1)
		for k := range f[i] {
			f[i][k] = inf
		}
	}
	for h := 0; h <= n; h++ {
		f[h][0] = 0
	}
	for j := 0; j < n-1; j++ {
		g := make([][]int64, n+1)
		for i := range g {
			g[i] = make([]int64, n+1)
			for k := range g[i] {
				g[i][k] = inf
			}
		}
		for h1 := 0; h1 <= n; h1++ {
			pre := make([]int64, n+2)
			pre[0] = f[h1][0]
			for h2 := 1; h2 <= n; h2++ {
				pre[h2] = max(pre[h2-1], f[h1][h2])
			}
			suf := make([]int64, n+2)
			for i := range suf {
				suf[i] = inf
			}
			for h2 := n; h2 >= 0; h2-- {
				v := int64(inf)
				if f[h1][h2] != inf {
					v = f[h1][h2] + max(int64(0), s[j][h2]-s[j][h1])
				}
				suf[h2] = max(suf[h2+1], v)
			}
			for hp := 0; hp <= n; hp++ {
				add := max(int64(0), s[j][hp]-s[j][h1])
				v1 := int64(inf)
				if pre[hp] != inf {
					v1 = pre[hp] + add
				}
				g[hp][h1] = max(v1, suf[hp+1])
			}
		}
		f = g
	}
	var ans int64
	for h1 := 0; h1 <= n; h1++ {
		for h2 := 0; h2 <= n; h2++ {
			if f[h1][h2] != inf {
				ans = max(ans, f[h1][h2]+max(int64(0), s[n-1][h2]-s[n-1][h1]))
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3225 Maximum Score From Grid Operations.rs](./3225%20Maximum%20Score%20From%20Grid%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-from-grid-operations/description/

impl Solution {
    pub fn maximum_score(grid: Vec<Vec<i32>>) -> i64 {
        let n = grid.len();
        const INF: i64 = i64::MIN / 2;
        let mut s = vec![vec![0i64; n + 1]; n];
        for j in 0..n {
            for i in 0..n {
                s[j][i + 1] = s[j][i] + grid[i][j] as i64;
            }
        }
        let mut f = vec![vec![INF; n + 1]; n + 1];
        for h in 0..=n {
            f[h][0] = 0;
        }
        for j in 0..n - 1 {
            let mut g = vec![vec![INF; n + 1]; n + 1];
            for h1 in 0..=n {
                let mut pre = vec![INF; n + 2];
                pre[0] = f[h1][0];
                for h2 in 1..=n {
                    pre[h2] = pre[h2 - 1].max(f[h1][h2]);
                }
                let mut suf = vec![INF; n + 2];
                for h2 in (0..=n).rev() {
                    let v = if f[h1][h2] != INF {
                        f[h1][h2] + (s[j][h2] - s[j][h1]).max(0)
                    } else {
                        INF
                    };
                    suf[h2] = suf[h2 + 1].max(v);
                }
                for hp in 0..=n {
                    let add = (s[j][hp] - s[j][h1]).max(0);
                    let v1 = if pre[hp] != INF { pre[hp] + add } else { INF };
                    g[hp][h1] = v1.max(suf[hp + 1]);
                }
            }
            f = g;
        }
        let mut ans = 0i64;
        for h1 in 0..=n {
            for h2 in 0..=n {
                if f[h1][h2] != INF {
                    ans = ans.max(f[h1][h2] + (s[n - 1][h2] - s[n - 1][h1]).max(0));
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
- 题目来源：[力扣中文 #3225](https://leetcode.cn/problems/maximum-score-from-grid-operations/description/) · [LeetCode #3225](https://leetcode.com/problems/maximum-score-from-grid-operations/description/)。
