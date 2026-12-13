# [3603. 交替方向的最小路径代价 II (Minimum Cost Path with Alternating Directions II)](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/) | 源码：[JavaScript](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.js) · [Go](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.go) · [Rust](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.rs)

## 题目描述

<p>给你两个整数 <code>m</code> 和 <code>n</code>，分别表示网格的行数和列数。</p>

<p>进入单元格 <code>(i, j)</code> 的成本定义为 <code>(i + 1) * (j + 1)</code>。</p>

<p>另外给你一个二维整数数组 <code>waitCost</code>，其中 <code>waitCost[i][j]</code> 定义了在该单元格&nbsp;<strong>等待&nbsp;</strong>的成本。</p>

<p>路径始终从第 1 步进入单元格 <code>(0, 0)</code>&nbsp;并支付入场花费开始。</p>

<p>每一步，你都遵循交替模式：</p>

<ul>
	<li>在&nbsp;<strong>奇数秒&nbsp;</strong>，你必须向&nbsp;<strong>右&nbsp;</strong>或向&nbsp;<strong>下&nbsp;</strong>移动到&nbsp;<strong>相邻&nbsp;</strong>的单元格，并支付其进入成本。</li>
	<li>在&nbsp;<strong>偶数秒&nbsp;</strong>，你必须原地&nbsp;<strong>等待</strong><strong>恰好</strong>&nbsp;1 秒并在 1 秒期间支付 <code>waitCost[i][j]</code>。</li>
</ul>

<p>返回到达 <code>(m - 1, n - 1)</code> 所需的&nbsp;<strong>最小&nbsp;</strong>总成本。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">m = 1, n = 2, waitCost = [[1,2]]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最佳路径为：</p>

<ul>
	<li>从第 1 秒开始在单元格 <code>(0, 0)</code>，进入成本为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>第 1 秒</strong>：向右移动到单元格 <code>(0, 1)</code>，进入成本为 <code>(0 + 1) * (1 + 1) = 2</code>。</li>
</ul>

<p>因此，总成本为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">m = 2, n = 2, waitCost = [[3,5],[2,4]]</span></p>

<p><strong>输出：</strong><span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>最佳路径为：</p>

<ul>
	<li>从第 1 秒开始在单元格 <code>(0, 0)</code>，进入成本为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>第 1 秒</strong>：向下移动到单元格 <code>(1, 0)</code>，进入成本为 <code>(1 + 1) * (0 + 1) = 2</code>。</li>
	<li><strong>第 2 秒</strong>：在单元格 <code>(1, 0)</code> 等待，支付 <code>waitCost[1][0] = 2</code>。</li>
	<li><strong>第 3 秒</strong>：向右移动到单元格 <code>(1, 1)</code>，进入成本为 <code>(1 + 1) * (1 + 1) = 4</code>。</li>
</ul>

<p>因此，总成本为 <code>1 + 2 + 2 + 4 = 9</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">m = 2, n = 3, waitCost = [[6,1,4],[3,2,5]]</span></p>

<p><strong>输出：</strong><span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<p>最佳路径为：</p>

<ul>
	<li>从第 1 秒开始在单元格 <code>(0, 0)</code>，进入成本为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>第 1 秒</strong>：向右移动到单元格 <code>(0, 1)</code>，进入成本为 <code>(0 + 1) * (1 + 1) = 2</code>。</li>
	<li><strong>第 2 秒</strong>：在单元格 <code>(0, 1)</code> 等待，支付 <code>waitCost[0][1] = 1</code>。</li>
	<li><strong>第 3 秒</strong>：向下移动到单元格 <code>(1, 1)</code>，进入成本为 <code>(1 + 1) * (1 + 1) = 4</code>。</li>
	<li><strong>第 4 秒</strong>：在单元格 <code>(1, 1)</code> 等待，支付 <code>waitCost[1][1] = 2</code>。</li>
	<li><strong>第 5 秒</strong>：向右移动到单元格 <code>(1, 2)</code>，进入成本为 <code>(1 + 1) * (2 + 1) = 6</code>。</li>
</ul>

<p>因此，总成本为 <code>1 + 2 + 1 + 4 + 2 + 6 = 16</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>waitCost.length == m</code></li>
	<li><code>waitCost[0].length == n</code></li>
	<li><code>0 &lt;= waitCost[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 网格仅能向右或向下，且奇数秒必须移动、偶数秒必须原地等待，因此一条从 $(0,0)$ 到 $(m-1,n-1)$ 的路径由移动序列唯一确定，等待穿插在相邻两次移动之间。
>
> $m\cdot n\le 10^5$，枚举路径不可行，但格子数允许线性动态规划。到达 $(i,j)$ 恰好经过 $i+j$ 次移动；除起点外，每次移动前都在上一格等待（终点到达后不再等待）。
>
> 记入格代价 $(i+1)(j+1)$。从上方或左方转移时累加入格费，并在非终点格子加上 $\textit{waitCost}[i][j]$。起点单独计入入场费。最优子结构成立，因为到达同一格的等待次数与奇偶性已由坐标固定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Moves are only right or down, and odd seconds must move while even seconds must wait, so a path from $(0,0)$ to $(m-1,n-1)$ is determined by its move sequence, with waits inserted between consecutive moves.
>
> Enumerating paths is impossible, yet $m\cdot n\le 10^5$ allows linear DP. Reaching $(i,j)$ takes exactly $i+j$ moves. Every cell except the start waits before the next move; the destination does not wait after arrival.
>
> The entry cost is $(i+1)(j+1)$. Transfer from above or the left, add the entry fee, and add $\textit{waitCost}[i][j]$ on non-destination cells. The start pays only its entry cost. Coordinates fix the wait parity, so optimal substructure holds.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与等待代价 waitCost"]) --> A["初始化一维滚动数组 dp 为无穷大"]
    A --> B["二重循环遍历格子 (i, j)"]
    B --> C["取上方 dp[j] 与左方 dp[j-1] 最小值并加 (i+1)*(j+1)"]
    C --> D{"当前格是否为起点或终点?"}
    D -->|"否"| E["累加 waitCost[i][j] 更新 dp[j]"]
    D -->|"是"| F["直接保存路径代价到 dp[j]"]
    E --> Z(["遍历结束返回 dp[n-1]"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3603 Minimum Cost Path with Alternating Directions II.js](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} waitCost
 * @return {number}
 */
var minCost = function(m, n, waitCost) {
  const dp = new Array(n).fill(Infinity);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let prev = i === 0 && j === 0 ? 0 : Infinity;
      if (i > 0 && dp[j] < prev) prev = dp[j];
      if (j > 0 && dp[j - 1] < prev) prev = dp[j - 1];
      const wait = (i === 0 && j === 0) || (i === m - 1 && j === n - 1) ? 0 : waitCost[i][j];
      dp[j] = prev + wait + (i + 1) * (j + 1);
    }
  }
  return dp[n - 1];
};
```

### Go

> 源码：[3603 Minimum Cost Path with Alternating Directions II.go](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/

import "math"

func minCost(m int, n int, waitCost [][]int) int64 {
	const inf = int64(math.MaxInt64 / 2)
	dp := make([]int64, n)
	for j := range dp {
		dp[j] = inf
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			prev := inf
			if i == 0 && j == 0 {
				prev = 0
			}
			if i > 0 && dp[j] < prev {
				prev = dp[j]
			}
			if j > 0 && dp[j-1] < prev {
				prev = dp[j-1]
			}
			var wait int64
			if !(i == 0 && j == 0) && !(i == m-1 && j == n-1) {
				wait = int64(waitCost[i][j])
			}
			dp[j] = prev + wait + int64(i+1)*int64(j+1)
		}
	}
	return dp[n-1]
}
```

### Rust

> 源码：[3603 Minimum Cost Path with Alternating Directions II.rs](./3603%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/

impl Solution {
    pub fn min_cost(m: i32, n: i32, wait_cost: Vec<Vec<i32>>) -> i64 {
        let m = m as usize;
        let n = n as usize;
        let mut dp = vec![i64::MAX; n];
        for i in 0..m {
            for j in 0..n {
                let mut prev = if i == 0 && j == 0 { 0 } else { i64::MAX };
                if i > 0 {
                    prev = prev.min(dp[j]);
                }
                if j > 0 {
                    prev = prev.min(dp[j - 1]);
                }
                let wait = if (i == 0 && j == 0) || (i == m - 1 && j == n - 1) {
                    0
                } else {
                    wait_cost[i][j] as i64
                };
                dp[j] = prev + wait + ((i + 1) * (j + 1)) as i64;
            }
        }
        dp[n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3603](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-ii/description/) · [LeetCode #3603](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/)。
