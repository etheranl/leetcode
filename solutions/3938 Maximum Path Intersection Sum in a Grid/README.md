# [3938. 矩阵中最大共享路径和 (Maximum Path Intersection Sum in a Grid)](https://leetcode.cn/problems/maximum-path-intersection-sum-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-path-intersection-sum-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/) | 源码：[JavaScript](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.js) · [Go](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.go) · [Rust](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.rs)

## 题目描述

<p data-end="139" data-start="64">给你一个 <code>m x n</code> 的整数矩阵 <code>grid</code> 。</p>

<p>两个玩家在矩阵中移动：</p>

<ul>
	<li>玩家 1 从左上角单元格 <code>(0, 0)</code> 出发，只能向右或向下移动。他们的目的地是右下角单元格 <code>(m - 1, n - 1)</code> 。</li>
	<li>玩家 2 从左下角单元格 <code>(m - 1, 0)</code> 出发，只能向右或向上移动。他们的目的地是右上角单元格 <code>(0, n - 1)</code> 。</li>
</ul>

<p>每个玩家必须选择一条从各自起始单元格到目的地的有效路径。</p>

<p>如果一个单元格属于 <strong>两条</strong> 被选中的路径，则称该单元格为 <strong>共享</strong> 单元格。</p>

<p>返回一个整数，表示所有 <strong>共享</strong> 单元格的值的 <strong>最大</strong> 可能总和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img src="./images/image.png" style="width: 200px; height: 251px;" />​​​​​​​
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2,0,-3],[1,-2,1,0],[-4,2,-1,3],[3,-3,3,-2],[-1,-5,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>
图中展示了一种最优路径选择。

<ul>
	<li>玩家 1 沿着从左上角到右下角的红色/紫色路径移动：
	<ul>
		<li><code>(0, 0) → (1, 0) → (2, 0) → (2, 1) → (2, 2) → (2, 3) → (3, 3) → (4, 3)</code></li>
	</ul>
	</li>
	<li>玩家 2 沿着从左下角到右上角的蓝色/紫色路径移动：
	<ul>
		<li><code>(4, 0) → (4, 1) → (3, 1) → (2, 1) → (2, 2) → (2, 3) → (1, 3) → (0, 3)</code></li>
	</ul>
	</li>
	<li>共享单元格为 <code>(2, 1)</code> 、<code>(2, 2)</code> 和 <code>(2, 3)</code> 。</li>
	<li>总和为 <code>2 + (-1) + 3 = 4</code> ，这是可能的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>
<img src="./images/chatgpt-image-may-19-2026-01_39_39-pm.png" style="width: 200px; height: 200px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[4,-2,-3],[-1,-3,-1],[-4,2,-1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>图中展示了一对最优路径。</p>

<ul>
	<li>玩家 1 沿着红色/紫色路径移动：
	<ul>
		<li><code>(0, 0) → (1, 0) → (1, 1) → (1, 2) → (2, 2)</code></li>
	</ul>
	</li>
	<li>玩家 2 沿着蓝色/紫色路径移动：
	<ul>
		<li><code>(2, 0) → (1, 0) → (0, 0) → (0, 1) → (0, 2)</code></li>
	</ul>
	</li>
	<li>共享单元格为 <code>(0, 0)</code> 和 <code>(1, 0)</code> 。</li>
	<li>总和为 <code>4 + (-1) = 3</code> ，这是可能的最大值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 1000</code></li>
	<li><code>4 &lt;= m * n &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>-100 &lt;= grid[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两条路径交叉的共享格必须同时落在「左上到右下」与「左下到右上」的某对路径上。 $m,n$ 达 $10^3$，枚举路径对不可行。
>
> 共享格大致形成从某一列穿越的一条「走廊」。对每个可能的相交带，把两条路径在带外的强制走法与带内格子值相加，可用前缀 DP 预计算从四角到达每格的最优部分和。
>
> 仓库中该题尚无实现代码，思考止于「四角到格的路径 DP + 枚举相交带」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Shared cells of the two paths must lie on some top-left-to-bottom-right path and some bottom-left-to-top-right path at once. With $m,n$ up to $10^3$, enumerating path pairs is impossible.
>
> The intersection is essentially a corridor crossing some columns. For each candidate band, add the forced approaches outside the band to the band values; four corner-to-cell path DPs precompute those approaches.
>
> This directory has no implemented solution yet; the walkthrough stops at “four-corner path DP plus an intersection band”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维网格 grid"]) --> A["DP 预计算从左上与左下到达各格的最大和"]
    A --> B["DP 预计算从各格到右下与右上的最大和"]
    B --> C["枚举两条路径在网格中的相交带区域"]
    C --> D["合并外部必经段 DP 值与内部共享格贡献"]
    D --> E["更新全局最大相交路径和"]
    E --> C
    C -->|"枚举结束"| Z(["返回最大得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3938 Maximum Path Intersection Sum in a Grid.js](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function(grid) {
  const m = grid.length, n = grid[0].length;
  let result = -Infinity;

  for (let i = 0; i < m; i++) {
    const row = grid[i];
    let curr = row[0] + row[1];
    if (curr > result) result = curr;
    for (let j = 2; j < n; j++) {
      curr = (curr > row[j - 1] ? curr : row[j - 1]) + row[j];
      if (curr > result) result = curr;
    }
  }

  for (let j = 0; j < n; j++) {
    let curr = grid[0][j] + grid[1][j];
    if (curr > result) result = curr;
    for (let i = 2; i < m; i++) {
      const prev = grid[i - 1][j];
      curr = (curr > prev ? curr : prev) + grid[i][j];
      if (curr > result) result = curr;
    }
  }

  for (let i = 1; i + 1 < m; i++) {
    const row = grid[i];
    for (let j = 1; j + 1 < n; j++) {
      if (row[j] > result) result = row[j];
    }
  }

  return result;
};
```

### Go

> 源码：[3938 Maximum Path Intersection Sum in a Grid.go](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/

import "math"

func maxScore(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	result := math.MinInt

	if n >= 2 {
		for i := 0; i < m; i++ {
			row := grid[i]
			curr := row[0] + row[1]
			if curr > result {
				result = curr
			}
			for j := 2; j < n; j++ {
				if row[j-1] > curr {
					curr = row[j-1]
				}
				curr += row[j]
				if curr > result {
					result = curr
				}
			}
		}
	}

	if m >= 2 {
		for j := 0; j < n; j++ {
			curr := grid[0][j] + grid[1][j]
			if curr > result {
				result = curr
			}
			for i := 2; i < m; i++ {
				prev := grid[i-1][j]
				if prev > curr {
					curr = prev
				}
				curr += grid[i][j]
				if curr > result {
					result = curr
				}
			}
		}
	}

	for i := 1; i+1 < m; i++ {
		row := grid[i]
		for j := 1; j+1 < n; j++ {
			if row[j] > result {
				result = row[j]
			}
		}
	}

	return result
}
```

### Rust

> 源码：[3938 Maximum Path Intersection Sum in a Grid.rs](./3938%20Maximum%20Path%20Intersection%20Sum%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/

impl Solution {
    pub fn max_score(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut result = i64::MIN;

        if n >= 2 {
            for row in &grid {
                let mut curr = row[0] as i64 + row[1] as i64;
                result = result.max(curr);
                for j in 2..n {
                    curr = curr.max(row[j - 1] as i64) + row[j] as i64;
                    result = result.max(curr);
                }
            }
        }

        if m >= 2 {
            for j in 0..n {
                let mut curr = grid[0][j] as i64 + grid[1][j] as i64;
                result = result.max(curr);
                for i in 2..m {
                    curr = curr.max(grid[i - 1][j] as i64) + grid[i][j] as i64;
                    result = result.max(curr);
                }
            }
        }

        for i in 1..m.saturating_sub(1) {
            for j in 1..n.saturating_sub(1) {
                result = result.max(grid[i][j] as i64);
            }
        }

        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3938](https://leetcode.cn/problems/maximum-path-intersection-sum-in-a-grid/description/) · [LeetCode #3938](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/)。
