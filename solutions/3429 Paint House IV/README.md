# [3429. 粉刷房子 IV (Paint House IV)](https://leetcode.cn/problems/paint-house-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/paint-house-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paint-house-iv/description/) | 源码：[JavaScript](./3429%20Paint%20House%20IV.js) · [Go](./3429%20Paint%20House%20IV.go) · [Rust](./3429%20Paint%20House%20IV.rs)

## 题目描述

<p>给你一个 <strong>偶数</strong> 整数 <code>n</code>，表示沿直线排列的房屋数量，以及一个大小为 <code>n x 3</code> 的二维数组 <code>cost</code>，其中 <code>cost[i][j]</code> 表示将第 <code>i</code> 个房屋涂成颜色 <code>j + 1</code> 的成本。</p>

<p>如果房屋满足以下条件，则认为它们看起来 <strong>漂亮</strong>：</p>

<ul>
	<li>不存在&nbsp;<strong>两个</strong>&nbsp;涂成相同颜色的相邻房屋。</li>
	<li>距离行两端 <strong>等距</strong> 的房屋不能涂成相同的颜色。例如，如果 <code>n = 6</code>，则位置 <code>(0, 5)</code>、<code>(1, 4)</code> 和 <code>(2, 3)</code> 的房屋被认为是等距的。</li>
</ul>

<p>返回使房屋看起来 <strong>漂亮</strong> 的 <strong>最低</strong> 涂色成本。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, cost = [[3,5,7],[6,2,9],[4,8,1],[7,3,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>最佳涂色顺序为 <code>[1, 2, 3, 2]</code>，对应的成本为 <code>[3, 2, 1, 3]</code>。满足以下条件：</p>

<ul>
	<li>不存在涂成相同颜色的相邻房屋。</li>
	<li>位置 0 和 3 的房屋（等距于两端）涂成不同的颜色 <code>(1 != 2)</code>。</li>
	<li>位置 1 和 2 的房屋（等距于两端）涂成不同的颜色 <code>(2 != 3)</code>。</li>
</ul>

<p>使房屋看起来漂亮的最低涂色成本为 <code>3 + 2 + 1 + 3 = 9</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, cost = [[2,4,6],[5,3,8],[7,1,9],[4,6,2],[3,5,7],[8,2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<p>最佳涂色顺序为 <code>[1, 3, 2, 3, 1, 2]</code>，对应的成本为 <code>[2, 8, 1, 2, 3, 2]</code>。满足以下条件：</p>

<ul>
	<li>不存在涂成相同颜色的相邻房屋。</li>
	<li>位置 0 和 5 的房屋（等距于两端）涂成不同的颜色 <code>(1 != 2)</code>。</li>
	<li>位置 1 和 4 的房屋（等距于两端）涂成不同的颜色 <code>(3 != 1)</code>。</li>
	<li>位置 2 和 3 的房屋（等距于两端）涂成不同的颜色 <code>(2 != 3)</code>。</li>
</ul>

<p>使房屋看起来漂亮的最低涂色成本为 <code>2 + 8 + 1 + 2 + 3 + 2 = 18</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 是偶数。</li>
	<li><code>cost.length == n</code></li>
	<li><code>cost[i].length == 3</code></li>
	<li><code>0 &lt;= cost[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 偶数座房子围成一圈，相邻不同色，且对称位置 $i$ 与 $n-1-i$ 也不同色。 $n\le 10^5$，三维以上的朴素 DP 会超时。
>
> 一对对称房子只有 $3\times 2=6$ 种合法涂色。相邻对之间只需保证内侧相邻的颜色不同。
>
> 从外向内（或从左向右成对）做 DP： $f[i][c_1][c_2]$ 表示第 $i$ 对涂成 $(c_1,c_2)$ 的最小代价。转移枚举上一对颜色，总状态 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An even number of houses stand in a circle: neighbors differ, and so do the opposite houses $i$ and $n-1-i$. $n\le 10^5$ forbids a heavier DP.
>
> A symmetric pair has only $3\times 2=6$ legal colorings. Consecutive pairs only need their adjoining colors to differ.
>
> DP over pairs: $f[i][c_1][c_2]$ is the minimum cost to paint pair $i$ with $(c_1,c_2)$. Transitions scan the previous pair's colors, for $O(n)$ states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数栋数 n 与代价矩阵 cost"]) --> A["将对称房子 (k, n-1-k) 配对并初始化 DP"]
    A --> B["逐对扫描 k ∈ [0, n/2 - 1]"]
    B --> C["枚举本对互斥颜色 (c1 ≠ c2)"]
    C --> D["从上一对合法颜色 (p1 ≠ c1 且 p2 ≠ c2) 取最小转移"]
    D --> E["滚动更新当前层最小涂色总代价"]
    E --> Z(["返回最后一对所有合法组合的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3429 Paint House IV.js](./3429%20Paint%20House%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paint-house-iv/description/
 */

/**
 * @param {number} n
 * @param {number[][]} cost
 * @return {number}
 */
var minCost = function(n, cost) {
    const l = cost[0].length;
    let dp = Array.from({ length: l }, () => new Array(l).fill(0));
    const half = n >> 1;
    for (let k = 0; k < half; k++) {
        const newDp = Array.from({ length: l }, () => new Array(l).fill(Infinity));
        const ck1 = cost[k];
        const ck2 = cost[n - 1 - k];
        for (let i = 0; i < l; i++) {
            for (let j = 0; j < l; j++) {
                if (i === j) continue;
                const base = dp[i][j];
                for (let ni = 0; ni < l; ni++) {
                    if (ni === i) continue;
                    const c1 = base + ck1[ni];
                    for (let nj = 0; nj < l; nj++) {
                        if (nj === j || ni === nj) continue;
                        const val = c1 + ck2[nj];
                        if (val < newDp[ni][nj]) newDp[ni][nj] = val;
                    }
                }
            }
        }
        dp = newDp;
    }
    let ans = Infinity;
    for (let i = 0; i < l; i++) {
        for (let j = 0; j < l; j++) {
            if (i !== j && dp[i][j] < ans) ans = dp[i][j];
        }
    }
    return ans;
};
```

### Go

> 源码：[3429 Paint House IV.go](./3429%20Paint%20House%20IV.go)

```go
// @desc see:https://leetcode.com/problems/paint-house-iv/description/

func minCost(n int, cost [][]int) int64 {
	const inf int64 = 1 << 60
	l := len(cost[0])
	dp := make([][]int64, l)
	for i := range dp {
		dp[i] = make([]int64, l)
	}

	half := n >> 1
	for k := 0; k < half; k++ {
		newDp := make([][]int64, l)
		for i := range newDp {
			newDp[i] = make([]int64, l)
			for j := range newDp[i] {
				newDp[i][j] = inf
			}
		}
		ck1 := cost[k]
		ck2 := cost[n-1-k]
		for i := 0; i < l; i++ {
			for j := 0; j < l; j++ {
				if i == j {
					continue
				}
				base := dp[i][j]
				for ni := 0; ni < l; ni++ {
					if ni == i {
						continue
					}
					c1 := base + int64(ck1[ni])
					for nj := 0; nj < l; nj++ {
						if nj == j || ni == nj {
							continue
						}
						if val := c1 + int64(ck2[nj]); val < newDp[ni][nj] {
							newDp[ni][nj] = val
						}
					}
				}
			}
		}
		dp = newDp
	}

	ans := inf
	for i := 0; i < l; i++ {
		for j := 0; j < l; j++ {
			if i != j && dp[i][j] < ans {
				ans = dp[i][j]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3429 Paint House IV.rs](./3429%20Paint%20House%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/paint-house-iv/description/

impl Solution {
    pub fn min_cost(n: i32, cost: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;
        let l = cost[0].len();
        let mut dp = vec![vec![0i64; l]; l];
        let half = n / 2;

        for k in 0..half {
            let mut new_dp = vec![vec![i64::MAX / 2; l]; l];
            let ck1 = &cost[k];
            let ck2 = &cost[n - 1 - k];
            for i in 0..l {
                for j in 0..l {
                    if i == j {
                        continue;
                    }
                    let base = dp[i][j];
                    for ni in 0..l {
                        if ni == i {
                            continue;
                        }
                        let c1 = base + ck1[ni] as i64;
                        for nj in 0..l {
                            if nj == j || ni == nj {
                                continue;
                            }
                            let val = c1 + ck2[nj] as i64;
                            if val < new_dp[ni][nj] {
                                new_dp[ni][nj] = val;
                            }
                        }
                    }
                }
            }
            dp = new_dp;
        }

        let mut ans = i64::MAX;
        for i in 0..l {
            for j in 0..l {
                if i != j {
                    ans = ans.min(dp[i][j]);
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
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3429](https://leetcode.cn/problems/paint-house-iv/description/) · [LeetCode #3429](https://leetcode.com/problems/paint-house-iv/description/)。
