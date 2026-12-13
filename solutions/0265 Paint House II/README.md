# [265. 粉刷房子 II (Paint House II) 🔒](https://leetcode.cn/problems/paint-house-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/paint-house-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paint-house-ii/description/) | 源码：[JavaScript](./265%20Paint%20House%20II.js) · [Go](./265%20Paint%20House%20II.go) · [Rust](./265%20Paint%20House%20II.rs)

## 题目描述

<p>假如有一排房子共有&nbsp;<code>n</code>&nbsp;幢，每个房子可以被粉刷成 <code>k</code>&nbsp;种颜色中的一种。房子粉刷成不同颜色的花费成本也是不同的。你需要粉刷所有的房子并且使其相邻的两个房子颜色不能相同。</p>

<p>每个房子粉刷成不同颜色的花费以一个 <code>n x k</code> 的矩阵表示。</p>

<ul>
	<li>例如，<code>costs[0][0]</code> 表示第 <code>0</code>&nbsp;幢房子粉刷成 <code>0</code> 号颜色的成本；<code>costs[1][2]</code>&nbsp;表示第 <code>1</code> 幢房子粉刷成 <code>2</code> 号颜色的成本，以此类推。</li>
</ul>

<p>返回 <em>粉刷完所有房子的最低成本</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>costs = [[1,5,3],[2,9,4]]
<strong>输出: </strong>5
<strong>解释: 
</strong>将房子 0 刷成 0 号颜色，房子 1 刷成 2 号颜色。花费: 1 + 4 = 5; 
或者将 房子 0 刷成 2 号颜色，房子 1 刷成 0 号颜色。花费: 3 + 2 = 5. </pre>

<p><strong>示例&nbsp;<strong>2:</strong></strong></p>

<pre>
<strong>输入:</strong> costs = [[1,3],[2,4]]
<strong>输出:</strong> 5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>costs.length == n</code></li>
	<li><code>costs[i].length == k</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>2 &lt;= k &lt;= 20</code></li>
	<li><code>1 &lt;= costs[i][j] &lt;= 20</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>您能否在&nbsp;<code>O(nk)</code> 的时间复杂度下解决此问题？</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 相邻房屋颜色不同， $k$ 种颜色时枚举方案过多。第 $i$ 间刷色 $j$ 的最小花费，等于上一间除 $j$ 外的最小花费加上 $\textit{costs}[i][j]$。
>
> 滚动一维数组 $f$，对每间房、每种颜色扫描上一行其余颜色取最小。

定义 $f[i][j]$ 表示粉刷前 $i$ 个房子，且最后一个房子被粉刷成第 $j$ 种颜色的最小花费。答案为 $\min_{0 \leq j < k} f[n][j]$。

对于 $f[i][j]$，可以从 $f[i - 1][j']$ 转移而来，其中 $j' \neq j$。因此，可以得到状态转移方程：

$$
f[i][j] = \min_{0 \leq j' < k, j' \neq j} f[i - 1][j'] + \textit{costs}[i - 1][j]
$$

由于 $f[i][j]$ 只与 $f[i - 1][j']$ 有关，因此可以使用滚动数组优化空间复杂度。

时间复杂度 $O(nk^2)$，空间复杂度 $O(k)$。其中 $n$ 和 $k$ 分别为房子数量和颜色数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent houses cannot share a color, and $k$ colors make listing paintings infeasible. The best cost of color $j$ on house $i$ is $\textit{costs}[i][j]$ plus the best of the other colors on house $i-1$.
>
> A rolling array $f$ stores the previous row; for each house and color we scan the other previous colors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 间房 k 种颜色代价矩阵"]) --> A["初始化一维 DP 数组 f 为第 0 间房花费"]
    A --> B["遍历第 i = 1..n-1 间房"]
    B --> C["遍历当前颜色 j, 扫描上一行非 j 颜色最小费用"]
    C --> D["更新新状态 cur[j] = minPrev + costs[i][j]"]
    D --> E["令 f = cur 进入下一间房"]
    E --> B
    B --> Z(["返回数组 f 中的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[265 Paint House II.js](./265%20Paint%20House%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paint-house-ii/description/
 */

/**
 * @param {number[][]} costs
 * @return {number}
 */
var minCostII = function(costs) {
  const n = costs.length;
  const k = costs[0].length;
  let prev = [...costs[0]];

  for (let i = 1; i < n; i++) {
    const curr = new Array(k);
    let min1 = Infinity;
    let min2 = Infinity;
    let index = -1;

    for (let j = 0; j < k; j++) {
      if (prev[j] < min1) {
        min2 = min1;
        min1 = prev[j];
        index = j;
      } else if (prev[j] < min2) {
        min2 = prev[j];
      }
    }

    for (let j = 0; j < k; j++) {
      curr[j] = costs[i][j] + (j === index ? min2 : min1);
    }

    prev = curr;
  }

  return Math.min(...prev);
};
```

### Go

> 源码：[265 Paint House II.go](./265%20Paint%20House%20II.go)

```go
// @desc see:https://leetcode.com/problems/paint-house-ii/description/

func minCostII(costs [][]int) int {
	n, k := len(costs), len(costs[0])
	f := cp(costs[0])
	for i := 1; i < n; i++ {
		g := cp(costs[i])
		for j := 0; j < k; j++ {
			t := math.MaxInt32
			for h := 0; h < k; h++ {
				if h != j && t > f[h] {
					t = f[h]
				}
			}
			g[j] += t
		}
		f = g
	}
	return slices.Min(f)
}

func cp(arr []int) []int {
	t := make([]int, len(arr))
	copy(t, arr)
	return t
}
```

### Rust

> 源码：[265 Paint House II.rs](./265%20Paint%20House%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/paint-house-ii/description/

impl Solution {
    pub fn min_cost_ii(costs: Vec<Vec<i32>>) -> i32 {
        let n = costs.len();
        if n == 0 {
            return 0;
        }
        let m = costs[0].len();
        let mut dp = vec![vec![0; m]; n];
        for i in 0..m {
            dp[0][i] = costs[0][i];
        }
        for i in 1..n {
            for j in 0..m {
                let mut min = std::i32::MAX;
                for k in 0..m {
                    if k != j {
                        min = min.min(dp[i - 1][k]);
                    }
                }
                dp[i][j] = costs[i][j] + min;
            }
        }
        dp[n - 1].iter().copied().min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #265](https://leetcode.cn/problems/paint-house-ii/description/) · [LeetCode #265](https://leetcode.com/problems/paint-house-ii/description/)。
