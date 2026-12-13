# [1473. 粉刷房子 III (Paint House III)](https://leetcode.cn/problems/paint-house-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/paint-house-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paint-house-iii/description/) | 源码：[JavaScript](./1473%20Paint%20House%20III.js) · [Go](./1473%20Paint%20House%20III.go) · [Rust](./1473%20Paint%20House%20III.rs)

## 题目描述

<p>在一个小城市里，有 <code>m</code> 个房子排成一排，你需要给每个房子涂上 <code>n</code> 种颜色之一（颜色编号为 <code>1</code> 到 <code>n</code> ）。有的房子去年夏天已经涂过颜色了，所以这些房子不可以被重新涂色。</p>

<p>我们将连续相同颜色尽可能多的房子称为一个街区。（比方说 <code>houses = [1,2,2,3,3,2,1,1]</code> ，它包含 5 个街区 <code> [{1}, {2,2}, {3,3}, {2}, {1,1}]</code> 。）</p>

<p>给你一个数组 <code>houses</code> ，一个 <code>m * n</code> 的矩阵 <code>cost</code> 和一个整数 <code>target</code> ，其中：</p>

<ul>
	<li><code>houses[i]</code>：是第 <code>i</code> 个房子的颜色，<strong>0</strong> 表示这个房子还没有被涂色。</li>
	<li><code>cost[i][j]</code>：是将第 <code>i</code> 个房子涂成颜色 <code>j+1</code> 的花费。</li>
</ul>

<p>请你返回房子涂色方案的最小总花费，使得每个房子都被涂色后，恰好组成 <code>target</code> 个街区。如果没有可用的涂色方案，请返回 <strong>-1</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>houses = [0,0,0,0,0], cost = [[1,10],[10,1],[10,1],[1,10],[5,1]], m = 5, n = 2, target = 3
<strong>输出：</strong>9
<strong>解释：</strong>房子涂色方案为 [1,2,2,1,1]
此方案包含 target = 3 个街区，分别是 [{1}, {2,2}, {1,1}]。
涂色的总花费为 (1 + 1 + 1 + 1 + 5) = 9。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>houses = [0,2,1,2,0], cost = [[1,10],[10,1],[10,1],[1,10],[5,1]], m = 5, n = 2, target = 3
<strong>输出：</strong>11
<strong>解释：</strong>有的房子已经被涂色了，在此基础上涂色方案为 [2,2,1,2,2]
此方案包含 target = 3 个街区，分别是 [{2,2}, {1}, {2,2}]。
给第一个和最后一个房子涂色的花费为 (10 + 1) = 11。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>houses = [0,0,0,0,0], cost = [[1,10],[10,1],[1,10],[10,1],[1,10]], m = 5, n = 2, target = 5
<strong>输出：</strong>5
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>houses = [3,1,2,3], cost = [[1,1,1],[1,1,1],[1,1,1],[1,1,1]], m = 4, n = 3, target = 3
<strong>输出：</strong>-1
<strong>解释：</strong>房子已经被涂色并组成了 4 个街区，分别是 [{3},{1},{2},{3}] ，无法形成 target = 3 个街区。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == houses.length == cost.length</code></li>
	<li><code>n == cost[i].length</code></li>
	<li><code>1 <= m <= 100</code></li>
	<li><code>1 <= n <= 20</code></li>
	<li><code>1 <= target <= m</code></li>
	<li><code>0 <= houses[i] <= n</code></li>
	<li><code>1 <= cost[i][j] <= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 要把 $m$ 栋房子涂成恰好 $\textit{target}$ 个街区，未涂色的房子需付费。房子与颜色都不多，状态取「涂到第 $i$ 栋、当前颜色 $j$、街区数 $k$」。
>
> 已涂色则颜色固定、花费为 $0$；未涂色则枚举颜色并加 $\textit{cost}$。与上一栋同色则街区数不变，异色则加一。取最后一栋各颜色在 $\textit{target}$ 街区下的最小花费，不可行则为 $-1$。

我们定义 $f[i][j][k]$ 表示将下标 $[0,..i]$ 的房子涂上颜色，最后一个房子的颜色为 $j$，且恰好形成 $k$ 个街区的最小花费。那么答案就是 $f[m-1][j][\textit{target}]$，其中 $j$ 的取值范围为 $[1,..n]$。初始时，我们判断下标为 $0$ 的房子是否已经涂色，如果未涂色，那么 $f[0][j][1] = \textit{cost}[0][j - 1]$，其中 $j \in [1,..n]$。如果已经涂色，那么 $f[0][\textit{houses}[0]][1] = 0$。其他的 $f[i][j][k]$ 的值都初始化为 $\infty$。

接下来，我们从下标 $i=1$ 开始遍历，对于每个 $i$，我们判断下标为 $i$ 的房子是否已经涂色：

如果未涂色，那么我们可以将下标为 $i$ 的房子涂成颜色 $j$，我们枚举街区的数量 $k$，其中 $k \in [1,..\min(\textit{target}, i + 1)]$，并且枚举下标为 $i$ 的房子的前一个房子的颜色 $j_0$，其中 $j_0 \in [1,..n]$，那么我们可以得到状态转移方程：

$$
f[i][j][k] = \min_{j_0 \in [1,..n]} \{ f[i - 1][j_0][k - (j \neq j_0)] + \textit{cost}[i][j - 1] \}
$$

如果已经涂色，那么我们可以将下标为 $i$ 的房子涂成颜色 $j$，我们枚举街区的数量 $k$，其中 $k \in [1,..\min(\textit{target}, i + 1)]$，并且枚举下标为 $i$ 的房子的前一个房子的颜色 $j_0$，其中 $j_0 \in [1,..n]$，那么我们可以得到状态转移方程：

$$
f[i][j][k] = \min_{j_0 \in [1,..n]} \{ f[i - 1][j_0][k - (j \neq j_0)] \}
$$

最后，我们返回 $f[m - 1][j][\textit{target}]$，其中 $j \in [1,..n]$，如果所有的 $f[m - 1][j][\textit{target}]$ 的值都为 $\infty$，那么返回 $-1$。

时间复杂度 $O(mn^2 \textit{target})$，空间复杂度 $O(mn \textit{target})$。其中 $m$, $n$, $\textit{target}$ 分别为房子的数量，颜色的数量，街区的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Paint $m$ houses into exactly $\textit{target}$ neighborhoods, paying only for unpainted houses. The state is house $i$, color $j$, and neighborhood count $k$.
>
> A pre-painted house is free and fixed; otherwise try each color and add $\textit{cost}$. Same color keeps $k$, a new color increments it. The answer is the min over colors at $f[m-1][\cdot][\textit{target}]$, or $-1$.

We define $f[i][j][k]$ to represent the minimum cost to paint houses from index $0$ to $i$, with the last house painted in color $j$, and exactly forming $k$ blocks. The answer is $f[m-1][j][\textit{target}]$, where $j$ ranges from $1$ to $n$. Initially, we check if the house at index $0$ is already painted. If it is not painted, then $f[0][j][1] = \textit{cost}[0][j - 1]$, where $j \in [1,..n]$. If it is already painted, then $f[0][\textit{houses}[0]][1] = 0$. All other values of $f[i][j][k]$ are initialized to $\infty$.

Next, we start iterating from index $i=1$. For each $i$, we check if the house at index $i$ is already painted:

If it is not painted, we can paint the house at index $i$ with color $j$. We enumerate the number of blocks $k$, where $k \in [1,..\min(\textit{target}, i + 1)]$, and enumerate the color of the previous house $j_0$, where $j_0 \in [1,..n]$. Then we can derive the state transition equation:

$$
f[i][j][k] = \min_{j_0 \in [1,..n]} \{ f[i - 1][j_0][k - (j \neq j_0)] + \textit{cost}[i][j - 1] \}
$$

If it is already painted, we can paint the house at index $i$ with color $j$. We enumerate the number of blocks $k$, where $k \in [1,..\min(\textit{target}, i + 1)]$, and enumerate the color of the previous house $j_0$, where $j_0 \in [1,..n]$. Then we can derive the state transition equation:

$$
f[i][j][k] = \min_{j_0 \in [1,..n]} \{ f[i - 1][j_0][k - (j \neq j_0)] \}
$$

Finally, we return $f[m - 1][j][\textit{target}]$, where $j \in [1,..n]$. If all values of $f[m - 1][j][\textit{target}]$ are $\infty$, then return $-1$.

The time complexity is $O(mn^2 \textit{target})$, and the space complexity is $O(mn \textit{target})$, where $m$, $n$, and $\textit{target}$ represent the number of houses, the number of colors, and the number of blocks, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 houses, cost, m, n, target"]) --> A["初始化 DP 状态 f[i][j][k] = 无穷大"]
    A --> B["遍历房子 i 与当前颜色 j"]
    B --> C{"houses[i] 已有颜色?"}
    C -->|"是"| D["固定该颜色且花费为 0"]
    C -->|"否"| E["枚举颜色 j 并加上 cost[i][j - 1]"]
    D --> F["与前栋同色街区数不变，异色街区数加 1"]
    E --> F
    F --> Z(["取末栋街区数为 target 的最小花费，无解返 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1473 Paint House III.js](./1473%20Paint%20House%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paint-house-iii/description/
 */

/**
 * @param {number[]} houses
 * @param {number[][]} cost
 * @param {number} m
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
function minCost(houses, cost, m, n, target) {
    const inf = 1 << 30;
    const f = new Array(m).fill(0).map(()=>new Array(n + 1).fill(0).map(()=>new Array(target + 1).fill(inf)));
    if (houses[0] === 0) {
        for(let j = 1; j <= n; ++j){
            f[0][j][1] = cost[0][j - 1];
        }
    } else {
        f[0][houses[0]][1] = 0;
    }
    for(let i = 1; i < m; ++i){
        if (houses[i] === 0) {
            for(let j = 1; j <= n; ++j){
                for(let k = 1; k <= Math.min(target, i + 1); ++k){
                    for(let j0 = 1; j0 <= n; ++j0){
                        if (j0 === j) {
                            f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j][k] + cost[i][j - 1]);
                        } else {
                            f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j0][k - 1] + cost[i][j - 1]);
                        }
                    }
                }
            }
        } else {
            const j = houses[i];
            for(let k = 1; k <= Math.min(target, i + 1); ++k){
                for(let j0 = 1; j0 <= n; ++j0){
                    if (j0 === j) {
                        f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j][k]);
                    } else {
                        f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j0][k - 1]);
                    }
                }
            }
        }
    }
    let ans = inf;
    for(let j = 1; j <= n; ++j){
        ans = Math.min(ans, f[m - 1][j][target]);
    }
    return ans >= inf ? -1 : ans;
}
```

### Go

> 源码：[1473 Paint House III.go](./1473%20Paint%20House%20III.go)

```go
// @desc see:https://leetcode.com/problems/paint-house-iii/description/

func minCost(houses []int, cost [][]int, m int, n int, target int) int {
	f := make([][][]int, m)
	const inf = 1 << 30
	for i := range f {
		f[i] = make([][]int, n+1)
		for j := range f[i] {
			f[i][j] = make([]int, target+1)
			for k := range f[i][j] {
				f[i][j][k] = inf
			}
		}
	}
	if houses[0] == 0 {
		for j := 1; j <= n; j++ {
			f[0][j][1] = cost[0][j-1]
		}
	} else {
		f[0][houses[0]][1] = 0
	}
	for i := 1; i < m; i++ {
		if houses[i] == 0 {
			for j := 1; j <= n; j++ {
				for k := 1; k <= target && k <= i+1; k++ {
					for j0 := 1; j0 <= n; j0++ {
						if j == j0 {
							f[i][j][k] = min(f[i][j][k], f[i-1][j][k]+cost[i][j-1])
						} else {
							f[i][j][k] = min(f[i][j][k], f[i-1][j0][k-1]+cost[i][j-1])
						}
					}
				}
			}
		} else {
			j := houses[i]
			for k := 1; k <= target && k <= i+1; k++ {
				for j0 := 1; j0 <= n; j0++ {
					if j == j0 {
						f[i][j][k] = min(f[i][j][k], f[i-1][j][k])
					} else {
						f[i][j][k] = min(f[i][j][k], f[i-1][j0][k-1])
					}
				}
			}
		}
	}
	ans := inf
	for j := 1; j <= n; j++ {
		ans = min(ans, f[m-1][j][target])
	}
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1473 Paint House III.rs](./1473%20Paint%20House%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/paint-house-iii/description/

const INVALID: u32 = u32::MAX / 2;

impl Solution {
    fn get_min_costs(costs: &[u32]) -> (u32, u32) {
        let mut result = (INVALID, INVALID);

        for &cost in costs {
            if cost < result.0 {
                result.1 = result.0;
                result.0 = cost;
            } else if cost < result.1 {
                result.1 = cost;
            }
        }

        result
    }

    pub fn min_cost(houses: Vec<i32>, cost: Vec<Vec<i32>>, m: i32, n: i32, target: i32) -> i32 {
        let _ = (m, n);
        let n = cost.first().map_or(0, Vec::len);
        let target = target.cast_unsigned() as usize;
        let mut cache = vec![INVALID; n * target].into_boxed_slice();

        let mut iter = houses.into_iter().map(|house| house.cast_unsigned() as usize).zip(cost);

        {
            let (house, house_costs) = iter.next().unwrap();

            if house == 0 {
                for (slot, cost) in cache.iter_mut().zip(house_costs) {
                    *slot = cost.cast_unsigned();
                }
            } else {
                cache[house - 1] = 0;
            }
        }

        for (house, house_costs) in iter {
            let mut row_iter = cache.chunks_exact_mut(n).rev();
            let mut row = row_iter.next().unwrap();

            if house == 0 {
                // `neighborhoods > 1`.

                for top_row in row_iter {
                    let (top_min_cost_1, top_min_cost_2) = Self::get_min_costs(top_row);

                    for ((slot, &mut top_cost), &cost) in row.iter_mut().zip(top_row.iter_mut()).zip(&house_costs) {
                        *slot = (*slot).min(if top_cost == top_min_cost_1 {
                            top_min_cost_2
                        } else {
                            top_min_cost_1
                        }) + cost.cast_unsigned();
                    }

                    row = top_row;
                }

                // `neighborhoods == 1`.

                for (slot, &cost) in row.iter_mut().zip(&house_costs) {
                    *slot += cost.cast_unsigned();
                }
            } else {
                // `neighborhoods > 1`.

                for top_row in row_iter {
                    row[..house - 1].fill(INVALID);

                    let slot = &mut row[house - 1];
                    let mut min_top_cost = INVALID;

                    for &cost in &top_row[..house - 1] {
                        min_top_cost = min_top_cost.min(cost);
                    }

                    for &cost in &top_row[house..] {
                        min_top_cost = min_top_cost.min(cost);
                    }

                    *slot = (*slot).min(min_top_cost);

                    row[house..].fill(INVALID);

                    row = top_row;
                }

                // `neighborhoods == 1`.

                row[..house - 1].fill(INVALID);
                row[house..].fill(INVALID);
            }
        }

        let candidate = cache[cache.len() - n..].iter().copied().min().unwrap();

        if candidate < INVALID { candidate as _ } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1473](https://leetcode.cn/problems/paint-house-iii/description/) · [LeetCode #1473](https://leetcode.com/problems/paint-house-iii/description/)。
