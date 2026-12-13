# [4046. 至多 K 次转向的最小路径代价 (Minimum Cost Path With At Most K Turns)](https://leetcode.cn/problems/minimum-cost-path-with-at-most-k-turns/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`堆`、`图`、`数组`、`矩阵`、`最短路`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-at-most-k-turns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/) | 源码：[JavaScript](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.js) · [Go](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.go) · [Rust](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维整数数组 <code>grid</code>，其中 <code>grid[i][j]</code> 表示访问单元格 <code>(i, j)</code> 的代价，另给你一个整数 <code>k</code>。</p>

<p>你从&nbsp;<strong>左上角&nbsp;</strong>单元格 <code>(0, 0)</code> 出发，目标是到达&nbsp;<strong>右下角&nbsp;</strong>单元格 <code>(m - 1, n - 1)</code>。</p>

<p>在每个单元格中，你可以向四个方向之一移动一步：<strong>上</strong>、<strong>下</strong>、<strong>左&nbsp;</strong>或&nbsp;<strong>右</strong>。</p>

<p>路径的代价是所访问的所有单元格的值之和，<strong>包括&nbsp;</strong>起始单元格和目标单元格。如果一个单元格被多次访问，其值每次被访问时都会计入。</p>

<p>返回在&nbsp;<strong>至多&nbsp;</strong>进行 <code>k</code> 次转向的情况下，到达 <code>(m - 1, n - 1)</code> 的&nbsp;<strong>最小&nbsp;</strong>可能路径代价。如果不存在这样的路径，返回 <code>-1</code>。</p>

<p>当两次连续移动之间的方向发生改变时，就发生了一次&nbsp;<strong>转向&nbsp;</strong>。例如，先向右移动再向下移动算作一次转向，而连续向右移动则不算转向。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[2,7,3],[1,4,5]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一条最优路径为 <code>(0, 0) → (1, 0) → (1, 1) → (1, 2)</code>。移动方向依次为：下、右、右。</li>
	<li>方向从向下变为向右一次，因此该路径恰好使用了 <code>k = 1</code> 次转向。</li>
	<li>总路径代价为 <code>2 + 1 + 4 + 5 = 12</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[4,1,9],[3,2,5],[4,8,6]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一条最优路径为 <code>(0, 0) → (1, 0) → (1, 1) → (1, 2) → (2, 2)</code>。移动方向依次为：下、右、右、下。</li>
	<li>方向从向下变为向右、从向右变为向下各一次，因此该路径恰好使用了 <code>k = 2</code> 次转向。</li>
	<li>总路径代价为 <code>4 + 3 + 2 + 5 + 6 = 20</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,9],[3,4]], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用 <code>k = 0</code> 次转向无法到达 <code>(1, 1)</code>。因此，答案是 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 75</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 75</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1000</code></li>
	<li><code>0 &lt;= k &lt; min(m, n)</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 网格不超过 $75\times 75$，转向次数 $k<\min(m,n)$。若忽略转向限制做最短路，得到的路径可能转弯过多；若按路径搜索，又会重复访问格子。
>
> 状态需要带上位置、来向以及已经使用的转向次数。边权为格子代价且非负，可用 Dijkstra，或按代价递推的 DP。
>
> 到达终点时在转向次数 $0\ldots k$ 上取最小代价；若这些状态均不可达，返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The grid is at most $75\times 75$ and $k<\min(m,n)$. A shortest path that ignores the turn limit may turn too often; a raw path search would revisit cells.
>
> The state must include position, incoming direction, and the number of turns already used. Cell costs are nonnegative, so Dijkstra or a cost DP applies.
>
> The answer is the minimum cost among turn counts $0\ldots k$ at the destination, or $-1$ if none of those states is reachable.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入代价矩阵 grid 与转向限额 k"]) --> A["初始化一维 DP 表, 起点为 grid[0][0], 其余 INF"]
    A --> B["循环转向次数 t 从 0 到 k"]
    B --> C["沿行与列方向直线扫描松弛不转向可达的格代价"]
    C --> D["将新状态 ndp 复制回 dp 作为下一轮转向起点"]
    D --> E{"是否完成 k 轮转向?"}
    E -->|"否"| B
    E -->|"是"| Z(["若终点代价有效则返回, 否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4046 Minimum Cost Path With At Most K Turns.js](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const INF = 1e9;
    let dp = new Int32Array(m * n);
    let ndp = new Int32Array(m * n);
    dp.fill(INF);
    dp[0] = grid[0][0];

    for (let t = 0; t <= k; t++) {
        ndp.set(dp);
        for (let i = 0; i < m; i++) {
            const row = grid[i];
            const off = i * n;
            let mn = INF;
            for (let j = 0; j < n; j++) {
                if (mn !== INF) mn += row[j];
                if (dp[off + j] < mn) mn = dp[off + j];
                if (mn < ndp[off + j]) ndp[off + j] = mn;
            }
            mn = INF;
            for (let j = n - 1; j >= 0; j--) {
                if (mn !== INF) mn += row[j];
                if (dp[off + j] < mn) mn = dp[off + j];
                if (mn < ndp[off + j]) ndp[off + j] = mn;
            }
        }
        for (let j = 0; j < n; j++) {
            let mn = INF;
            for (let i = 0; i < m; i++) {
                const idx = i * n + j;
                if (mn !== INF) mn += grid[i][j];
                if (dp[idx] < mn) mn = dp[idx];
                if (mn < ndp[idx]) ndp[idx] = mn;
            }
            mn = INF;
            for (let i = m - 1; i >= 0; i--) {
                const idx = i * n + j;
                if (mn !== INF) mn += grid[i][j];
                if (dp[idx] < mn) mn = dp[idx];
                if (mn < ndp[idx]) ndp[idx] = mn;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    const ans = dp[m * n - 1];
    return ans === INF ? -1 : ans;
};
```

### Go

> 源码：[4046 Minimum Cost Path With At Most K Turns.go](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/

func minCost(grid [][]int, k int) int {
	m, n := len(grid), len(grid[0])
	const inf = 1_000_000_000
	dp := make([]int, m*n)
	ndp := make([]int, m*n)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = grid[0][0]

	for t := 0; t <= k; t++ {
		copy(ndp, dp)
		for i := 0; i < m; i++ {
			row := grid[i]
			off := i * n
			mn := inf
			for j := 0; j < n; j++ {
				if mn != inf {
					mn += row[j]
				}
				if dp[off+j] < mn {
					mn = dp[off+j]
				}
				if mn < ndp[off+j] {
					ndp[off+j] = mn
				}
			}
			mn = inf
			for j := n - 1; j >= 0; j-- {
				if mn != inf {
					mn += row[j]
				}
				if dp[off+j] < mn {
					mn = dp[off+j]
				}
				if mn < ndp[off+j] {
					ndp[off+j] = mn
				}
			}
		}
		for j := 0; j < n; j++ {
			mn := inf
			for i := 0; i < m; i++ {
				idx := i*n + j
				if mn != inf {
					mn += grid[i][j]
				}
				if dp[idx] < mn {
					mn = dp[idx]
				}
				if mn < ndp[idx] {
					ndp[idx] = mn
				}
			}
			mn = inf
			for i := m - 1; i >= 0; i-- {
				idx := i*n + j
				if mn != inf {
					mn += grid[i][j]
				}
				if dp[idx] < mn {
					mn = dp[idx]
				}
				if mn < ndp[idx] {
					ndp[idx] = mn
				}
			}
		}
		dp, ndp = ndp, dp
	}
	ans := dp[m*n-1]
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[4046 Minimum Cost Path With At Most K Turns.rs](./4046%20Minimum%20Cost%20Path%20With%20At%20Most%20K%20Turns.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        const INF: i32 = 1_000_000_000;
        let mut dp = vec![INF; m * n];
        let mut ndp = vec![INF; m * n];
        dp[0] = grid[0][0];

        for _ in 0..=k {
            ndp.copy_from_slice(&dp);
            for i in 0..m {
                let row = &grid[i];
                let off = i * n;
                let mut mn = INF;
                for j in 0..n {
                    if mn != INF {
                        mn += row[j];
                    }
                    if dp[off + j] < mn {
                        mn = dp[off + j];
                    }
                    if mn < ndp[off + j] {
                        ndp[off + j] = mn;
                    }
                }
                mn = INF;
                for j in (0..n).rev() {
                    if mn != INF {
                        mn += row[j];
                    }
                    if dp[off + j] < mn {
                        mn = dp[off + j];
                    }
                    if mn < ndp[off + j] {
                        ndp[off + j] = mn;
                    }
                }
            }

            for j in 0..n {
                let mut mn = INF;
                for i in 0..m {
                    let idx = i * n + j;
                    if mn != INF {
                        mn += grid[i][j];
                    }
                    if dp[idx] < mn {
                        mn = dp[idx];
                    }
                    if mn < ndp[idx] {
                        ndp[idx] = mn;
                    }
                }
                mn = INF;
                for i in (0..m).rev() {
                    let idx = i * n + j;
                    if mn != INF {
                        mn += grid[i][j];
                    }
                    if dp[idx] < mn {
                        mn = dp[idx];
                    }
                    if mn < ndp[idx] {
                        ndp[idx] = mn;
                    }
                }
            }

            std::mem::swap(&mut dp, &mut ndp);
        }

        let ans = dp[m * n - 1];
        if ans == INF { -1 } else { ans }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4046](https://leetcode.cn/problems/minimum-cost-path-with-at-most-k-turns/description/) · [LeetCode #4046](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/)。
