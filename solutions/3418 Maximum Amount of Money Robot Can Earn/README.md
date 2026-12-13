# [3418. 机器人可以获得的最大金币数 (Maximum Amount of Money Robot Can Earn)](https://leetcode.cn/problems/maximum-amount-of-money-robot-can-earn/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-amount-of-money-robot-can-earn/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/description/) | 源码：[JavaScript](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.js) · [Go](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.go) · [Rust](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的网格。一个机器人从网格的左上角 <code>(0, 0)</code> 出发，目标是到达网格的右下角 <code>(m - 1, n - 1)</code>。在任意时刻，机器人只能向右或向下移动。</p>

<p>网格中的每个单元格包含一个值 <code>coins[i][j]</code>：</p>

<ul>
	<li>如果 <code>coins[i][j] &gt;= 0</code>，机器人可以获得该单元格的金币。</li>
	<li>如果 <code>coins[i][j] &lt; 0</code>，机器人会遇到一个强盗，强盗会抢走该单元格数值的&nbsp;<strong>绝对值</strong> 的金币。</li>
</ul>

<p>机器人有一项特殊能力，可以在行程中&nbsp;<strong>最多感化&nbsp;</strong>2个单元格的强盗，从而防止这些单元格的金币被抢走。</p>

<p><strong>注意：</strong>机器人的总金币数可以是负数。</p>

<p>返回机器人在路径上可以获得的&nbsp;<strong>最大金币数&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coins = [[0,1,-1],[1,-2,3],[2,-3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>一个获得最多金币的最优路径如下：</p>

<ol>
	<li>从 <code>(0, 0)</code> 出发，初始金币为 <code>0</code>（总金币 = <code>0</code>）。</li>
	<li>移动到 <code>(0, 1)</code>，获得 <code>1</code> 枚金币（总金币 = <code>0 + 1 = 1</code>）。</li>
	<li>移动到 <code>(1, 1)</code>，遇到强盗抢走 <code>2</code> 枚金币。机器人在此处使用一次感化能力，避免被抢（总金币 = <code>1</code>）。</li>
	<li>移动到 <code>(1, 2)</code>，获得 <code>3</code> 枚金币（总金币 = <code>1 + 3 = 4</code>）。</li>
	<li>移动到 <code>(2, 2)</code>，获得 <code>4</code> 枚金币（总金币 = <code>4 + 4 = 8</code>）。</li>
</ol>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coins = [[10,10,10],[10,10,10]]</span></p>

<p><strong>输出：</strong> <span class="example-io">40</span></p>

<p><strong>解释：</strong></p>

<p>一个获得最多金币的最优路径如下：</p>

<ol>
	<li>从 <code>(0, 0)</code> 出发，初始金币为 <code>10</code>（总金币 = <code>10</code>）。</li>
	<li>移动到 <code>(0, 1)</code>，获得 <code>10</code> 枚金币（总金币 = <code>10 + 10 = 20</code>）。</li>
	<li>移动到 <code>(0, 2)</code>，再获得 <code>10</code> 枚金币（总金币 = <code>20 + 10 = 30</code>）。</li>
	<li>移动到 <code>(1, 2)</code>，获得 <code>10</code> 枚金币（总金币 = <code>30 + 10 = 40</code>）。</li>
</ol>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == coins.length</code></li>
	<li><code>n == coins[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>-1000 &lt;= coins[i][j] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 机器人从左上走到右下，只能向右或向下，并至多感化两次强盗（把负格当作 $0$）。网格 $500\times 500$，若再乘上感化次数，状态量约为 $500\times 500\times 3$，记忆化可行。
>
> 朴素路径计数不含「在此格是否动用一次感化」这一维，会把不同剩余次数的最优混在一起。
>
> 状态 $(i,j,k)$ 表示从该格出发、仍可感化 $k$ 次的最大收益。转移先加上本格金币再走向下或右；若本格为负且 $k>0$，还可不取本格金币并消耗一次感化。终点按剩余次数决定是否把负数抬成 $0$。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示机器人从 $(i, j)$ 出发，还剩下 $k$ 次感化机会时，能够获得的最大金币数。机器人只能向右或向下移动，因此 $\textit{dfs}(i, j, k)$ 的值只与 $\textit{dfs}(i + 1, j, k)$ 和 $\textit{dfs}(i, j + 1, k)$ 有关。

- 如果 $i \geq m$ 或 $j \geq n$，表示机器人走出了网格，此时返回一个极小值。
- 如果 $i = m - 1$ 且 $j = n - 1$，表示机器人到达了网格的右下角，此时如果 $k > 0$，则机器人可以选择感化当前位置的强盗，因此返回 $\max(0, \textit{coins}[i][j])$；如果 $k = 0$，则机器人不能感化当前位置的强盗，因此返回 $\textit{coins}[i][j]$。
- 如果 $\textit{coins}[i][j] < 0$，表示当前位置有强盗，此时如果 $k > 0$，则机器人可以选择感化当前位置的强盗，因此返回 $\textit{coins}[i][j] + \max(\textit{dfs}(i + 1, j, k), \textit{dfs}(i, j + 1, k))$；如果 $k = 0$，则机器人不能感化当前位置的强盗，因此返回 $\textit{coins}[i][j] + \max(\textit{dfs}(i + 1, j, k), \textit{dfs}(i, j + 1, k))$。

根据上述分析，我们可以编写出记忆化搜索的代码。

时间复杂度 $O(mnk)$，空间复杂度 $O(mnk)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{coins}$ 的行数和列数，而 $k$ 是感化机会的状态数，本题中 $k = 3$。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> The robot walks from the top-left to the bottom-right, moving only right or down, and may neutralize at most two robberies (treat a negative cell as $0$). A $500\times 500$ grid times three remaining chances is small enough for memoization.
>
> A path DP that ignores how many neutralizations remain would mix optima that are not comparable.
>
> State $(i,j,k)$ is the best profit from that cell with $k$ chances left. We add the cell and move down or right; if the cell is negative and $k>0$, we may skip its value and spend one chance. At the sink we clamp a negative cell to $0$ only when a chance remains.

We design a function $\textit{dfs}(i, j, k)$, which represents the maximum amount of coins the robot can collect starting from $(i, j)$ with $k$ conversion opportunities left. The robot can only move right or down, so the value of $\textit{dfs}(i, j, k)$ depends only on $\textit{dfs}(i + 1, j, k)$ and $\textit{dfs}(i, j + 1, k)$.

- If $i \geq m$ or $j \geq n$, it means the robot has moved out of the grid, so we return a very small value.
- If $i = m - 1$ and $j = n - 1$, it means the robot has reached the bottom-right corner of the grid. If $k > 0$, the robot can choose to convert the bandit at the current position, so we return $\max(0, \textit{coins}[i][j])$. If $k = 0$, the robot cannot convert the bandit at the current position, so we return $\textit{coins}[i][j]$.
- If $\textit{coins}[i][j] < 0$, it means there is a bandit at the current position. If $k > 0$, the robot can choose to convert the bandit at the current position, so we return $\textit{coins}[i][j] + \max(\textit{dfs}(i + 1, j, k), \textit{dfs}(i, j + 1, k))$. If $k = 0$, the robot cannot convert the bandit at the current position, so we return $\textit{coins}[i][j] + \max(\textit{dfs}(i + 1, j, k), \textit{dfs}(i, j + 1, k))$.

Based on the above analysis, we can write the code for memoized search.

The time complexity is $O(mnk)$, and the space complexity is $O(mnk)$, where $m$ and $n$ are the number of rows and columns of the 2D array $\textit{coins}$, and $k$ is the number of conversion opportunities, which is $3$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 coins"]) --> A["定义记忆化搜索 dfs(i, j, k)"]
    A --> B{"到达右下角终点?"}
    B -->|"是"| C(["若 k 大于 0 且终点为负返回 0，否则返回原值"])
    B -->|"否"| D["计算常规向右或向下走加当前金币的收益"]
    D --> E{"当前格为负且剩余感化次数 k 大于 0?"}
    E -->|"是"| F["再尝试消耗 1 次感化不扣金币走右或下"]
    E -->|"否"| G["取常规分支最优值记忆化"]
    F --> G
    G --> Z(["返回 dfs(0, 0, 2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3418 Maximum Amount of Money Robot Can Earn.js](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/description/
 */

/**
 * @param {number[][]} coins
 * @return {number}
 */
function maximumAmount(coins) {
    const [m, n] = [
        coins.length,
        coins[0].length
    ];
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array(3).fill(-Infinity)));
    const dfs = (i, j, k)=>{
        if (i >= m || j >= n) {
            return -Infinity;
        }
        if (f[i][j][k] !== -Infinity) {
            return f[i][j][k];
        }
        if (i === m - 1 && j === n - 1) {
            return k > 0 ? Math.max(0, coins[i][j]) : coins[i][j];
        }
        let ans = coins[i][j] + Math.max(dfs(i + 1, j, k), dfs(i, j + 1, k));
        if (coins[i][j] < 0 && k > 0) {
            ans = Math.max(ans, dfs(i + 1, j, k - 1), dfs(i, j + 1, k - 1));
        }
        return f[i][j][k] = ans;
    };
    return dfs(0, 0, 2);
}
```

### Go

> 源码：[3418 Maximum Amount of Money Robot Can Earn.go](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.go)

```go
// @desc see:https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/description/

func maximumAmount(coins [][]int) int {
	m, n := len(coins), len(coins[0])
	f := make([][][]int, m)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, 3)
			for k := range f[i][j] {
				f[i][j][k] = math.MinInt32
			}
		}
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i >= m || j >= n {
			return math.MinInt32 / 2
		}
		if f[i][j][k] != math.MinInt32 {
			return f[i][j][k]
		}
		if i == m-1 && j == n-1 {
			if k > 0 {
				return max(0, coins[i][j])
			}
			return coins[i][j]
		}
		ans := coins[i][j] + max(dfs(i+1, j, k), dfs(i, j+1, k))
		if coins[i][j] < 0 && k > 0 {
			ans = max(ans, max(dfs(i+1, j, k-1), dfs(i, j+1, k-1)))
		}
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, 0, 2)
}
```

### Rust

> 源码：[3418 Maximum Amount of Money Robot Can Earn.rs](./3418%20Maximum%20Amount%20of%20Money%20Robot%20Can%20Earn.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/description/

impl Solution {
    pub fn maximum_amount(coins: Vec<Vec<i32>>) -> i32 {
        let mut iter = coins.iter();
        let mut prev = (0, 0, 0);

        let mut cache = iter
            .next()
            .into_iter()
            .flatten()
            .map(|&coins| {
                prev = (
                    prev.0 + coins,
                    i32::max(prev.0, prev.1 + coins),
                    i32::max(prev.1, prev.2 + coins),
                );

                prev
            })
            .collect::<Box<_>>();

        for row in iter {
            prev = (i32::MIN / 2, i32::MIN / 2, i32::MIN / 2);

            cache.iter_mut().zip(row).for_each(|(target, &coins)| {
                prev = (
                    i32::max(prev.0, target.0),
                    i32::max(prev.1, target.1),
                    i32::max(prev.2, target.2),
                );

                prev = (
                    prev.0 + coins,
                    i32::max(prev.0, prev.1 + coins),
                    i32::max(prev.1, prev.2 + coins),
                );

                *target = prev;
            });
        }

        i32::max(i32::max(prev.0, prev.1), prev.2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3418](https://leetcode.cn/problems/maximum-amount-of-money-robot-can-earn/description/) · [LeetCode #3418](https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/description/)。
