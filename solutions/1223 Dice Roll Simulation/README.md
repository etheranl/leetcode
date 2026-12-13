# [1223. 掷骰子模拟 (Dice Roll Simulation)](https://leetcode.cn/problems/dice-roll-simulation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/dice-roll-simulation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/dice-roll-simulation/description/) | 源码：[JavaScript](./1223%20Dice%20Roll%20Simulation.js) · [Go](./1223%20Dice%20Roll%20Simulation.go) · [Rust](./1223%20Dice%20Roll%20Simulation.rs)

## 题目描述

<p>有一个骰子模拟器会每次投掷的时候生成一个 1 到 6 的随机数。</p>

<p>不过我们在使用它时有个约束，就是使得投掷骰子时，<strong>连续</strong> 掷出数字&nbsp;<code>i</code>&nbsp;的次数不能超过&nbsp;<code>rollMax[i]</code>（<code>i</code>&nbsp;从 1 开始编号）。</p>

<p>现在，给你一个整数数组&nbsp;<code>rollMax</code>&nbsp;和一个整数&nbsp;<code>n</code>，请你来计算掷&nbsp;<code>n</code>&nbsp;次骰子可得到的不同点数序列的数量。</p>

<p>假如两个序列中至少存在一个元素不同，就认为这两个序列是不同的。由于答案可能很大，所以请返回 <strong>模&nbsp;<code>10^9 + 7</code></strong>&nbsp;之后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 2, rollMax = [1,1,2,2,2,3]
<strong>输出：</strong>34
<strong>解释：</strong>我们掷 2 次骰子，如果没有约束的话，共有 6 * 6 = 36 种可能的组合。但是根据 rollMax 数组，数字 1 和 2 最多连续出现一次，所以不会出现序列 (1,1) 和 (2,2)。因此，最终答案是 36-2 = 34。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 2, rollMax = [1,1,1,1,1,1]
<strong>输出：</strong>30
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 3, rollMax = [1,1,1,2,2,3]
<strong>输出：</strong>181
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
	<li><code>rollMax.length == 6</code></li>
	<li><code>1 &lt;= rollMax[i] &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 连续同一点数受 $\textit{rollMax}$ 限制， $n$ 达 $5000$，直接枚举序列不可行。方案数只依赖「还剩几次、上次点数、该点已连续几次」。
>
> 记忆化 $\textit{dfs}(i,j,x)$：第 $i$ 次起、上一次为 $j$ 且已连续 $x$ 次。枚举下一点 $k$，不同则重置连续次数，相同则须 $x$ 仍低于上限。初态 $(0,0,0)$ 表示尚未掷出。
>
> 状态 $O(90n)$，转移枚举 $6$ 个点数，记忆化避免重复子问题。

我们可以设计一个函数 $\textit{dfs}(i, j, x)$ 表示从第 $i$ 次掷骰子开始，当前掷出的点数为 $j$，且连续掷出 $j$ 的次数为 $x$ 的方案数。其中 $j$ 的取值范围为 $[1, 6]$，而 $x$ 的取值范围为 $[1, \textit{rollMax}[j - 1]]$。那么答案就是 $\textit{dfs}(0, 0, 0)$。

函数 $\textit{dfs}(i, j, x)$ 的计算过程如下：

- 如果 $i \ge n$，说明已经掷完了 $n$ 次骰子，返回 $1$。
- 否则，我们枚举下一次掷出的点数 $k$，如果 $k \ne j$，那么我们可以直接掷出 $k$，此时连续掷出 $j$ 的次数 $x$ 就会被重置为 $1$，因此方案数为 $\textit{dfs}(i + 1, k, 1)$。如果 $k = j$，那么我们需要判断 $x$ 是否小于 $\textit{rollMax}[j - 1]$，如果小于，那么我们可以继续掷出 $j$，此时连续掷出 $j$ 的次数 $x$ 就会加 $1$，因此方案数为 $\textit{dfs}(i + 1, j, x + 1)$。最后将所有方案数相加，即为 $\textit{dfs}(i, j, x)$ 的值。注意答案可能很大，因此需要对 $10^9 + 7$ 取模。

过程中，我们可以使用记忆化搜索避免重复计算。

时间复杂度 $O(nk^2M)$，空间复杂度 $O(nk \times M)$。其中 $k$ 为点数的取值范围，而 $M$ 为连续掷出某个点数的最大次数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A face may repeat only $\textit{rollMax}$ times in a row. $n$ reaches $5000$, so listing sequences is impossible. The count depends only on remaining rolls, the last face, and its current streak.
>
> Memoized $\textit{dfs}(i,j,x)$ starts at roll $i$ after face $j$ with streak $x$. The next face $k$ resets the streak if $k\ne j$, or may continue if the cap allows. The start state $(0,0,0)$ means no roll yet.
>
> There are $O(90n)$ states and $6$ transitions; memoization shares subproblems.

We can design a function $\textit{dfs}(i, j, x)$ to represent the number of schemes starting from the $i$-th dice roll, with the current dice roll being $j$, and the number of consecutive times $j$ is rolled being $x$. The range of $j$ is $[1, 6]$, and the range of $x$ is $[1, \textit{rollMax}[j - 1]]$. The answer is $\textit{dfs}(0, 0, 0)$.

The calculation process of the function $\textit{dfs}(i, j, x)$ is as follows:

- If $i \ge n$, it means that $n$ dice have been rolled, return $1$.
- Otherwise, we enumerate the number $k$ rolled next time. If $k \ne j$, we can directly roll $k$, and the number of consecutive times $j$ is rolled will be reset to $1$, so the number of schemes is $\textit{dfs}(i + 1, k, 1)$. If $k = j$, we need to judge whether $x$ is less than $\textit{rollMax}[j - 1]$. If it is less, we can continue to roll $j$, and the number of consecutive times $j$ is rolled will increase by $1$, so the number of schemes is $\textit{dfs}(i + 1, j, x + 1)$. Finally, add all the scheme numbers to get the value of $\textit{dfs}(i, j, x)$. Note that the answer may be very large, so we need to take the modulus of $10^9 + 7$.

During the process, we can use memoization search to avoid repeated calculations.

The time complexity is $O(nk^2M)$, and the space complexity is $O(nk \times M)$, where $k$ is the range of dice points, and $M$ is the maximum number of times a certain point can be rolled consecutively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与限制数组 rollMax"]) --> A["调用记忆化 dfs(步数 i, 上次点数 j, 连次 x)"]
    A --> B{"已完成 n 次投掷?"}
    B -->|"是"| C["返回 1 种合法序列"]
    B -->|"否"| D["枚举下一点数 k = 1..6"]
    D --> E{"k = j 且 x ≥ rollMax[k-1]?"}
    E -->|"是"| D
    E -->|"否"| F["递归累加换点 x=1 或同点 x+1 的状态"]
    F --> Z(["模 1e9+7 写入缓存并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1223 Dice Roll Simulation.js](./1223%20Dice%20Roll%20Simulation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/dice-roll-simulation/description/
 */

/**
 * @param {number} n
 * @param {number[]} rollMax
 * @return {number}
 */
var dieSimulator = function(n, rollMax) {
  const MOD = 1e9 + 7;
  const faces = 6;

  const dp = new Array(n + 1).fill().map(() => new Array(faces).fill(0));
  for (let face = 0; face < faces; face++) {
    dp[1][face] = 1;
  }

  for (let rolls = 2; rolls <= n; rolls++) {
    for (let face = 0; face < faces; face++) {
      const maxConsecutive = Math.min(rolls, rollMax[face]);
      let sequences = 0;

      for (let streak = 1; streak <= maxConsecutive; streak++) {
        if (streak === rolls) {
          sequences = (sequences + 1) % MOD;
        } else {
          let prevCombinations = 0;
          for (let prevFace = 0; prevFace < faces; prevFace++) {
            if (prevFace !== face) {
              prevCombinations = (prevCombinations + dp[rolls - streak][prevFace]) % MOD;
            }
          }
          sequences = (sequences + prevCombinations) % MOD;
        }
      }
      dp[rolls][face] = sequences;
    }
  }

  let result = 0;
  for (let face = 0; face < faces; face++) {
    result = (result + dp[n][face]) % MOD;
  }

  return result;
};
```

### Go

> 源码：[1223 Dice Roll Simulation.go](./1223%20Dice%20Roll%20Simulation.go)

```go
// @desc see:https://leetcode.com/problems/dice-roll-simulation/description/

func dieSimulator(n int, rollMax []int) int {
	f := make([][7][16]int, n)
	const mod = 1e9 + 7
	var dfs func(i, j, x int) int
	dfs = func(i, j, x int) int {
		if i >= n {
			return 1
		}
		if f[i][j][x] != 0 {
			return f[i][j][x]
		}
		ans := 0
		for k := 1; k <= 6; k++ {
			if k != j {
				ans += dfs(i+1, k, 1)
			} else if x < rollMax[j-1] {
				ans += dfs(i+1, j, x+1)
			}
		}
		f[i][j][x] = ans % mod
		return f[i][j][x]
	}
	return dfs(0, 0, 0)
}
```

### Rust

> 源码：[1223 Dice Roll Simulation.rs](./1223%20Dice%20Roll%20Simulation.rs)

```rust
// @desc see:https://leetcode.com/problems/dice-roll-simulation/description/

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    fn add(lhs: u32, rhs: u32) -> u32 {
        let candidate = lhs + rhs;

        candidate.checked_sub(Self::MODULUS).unwrap_or(candidate)
    }

    fn sub(lhs: u32, rhs: u32) -> u32 {
        lhs.checked_sub(rhs).unwrap_or(lhs + Self::MODULUS - rhs)
    }

    pub fn die_simulator(n: i32, roll_max: Vec<i32>) -> i32 {
        let n = n as usize;
        let roll_max = <[_; 6]>::try_from(roll_max).ok().unwrap().map(i32::cast_unsigned);
        let mut cache = vec![([0_u32; 6], 1_u32); n + 1];
        let mut prev = &cache[0];

        for i in 1..=n {
            let item = {
                let mut choice = 0;
                let mut total = 0;

                let counts = roll_max.map(|limit| {
                    let count = Self::sub(
                        prev.1,
                        cache
                            .get(i.wrapping_sub(limit as usize + 1))
                            .map_or(0, |(prev_counts, prev_sum)| Self::sub(*prev_sum, prev_counts[choice])),
                    );

                    total = Self::add(total, count);

                    choice += 1;

                    count
                });

                (counts, total)
            };

            cache[i] = item;
            prev = &cache[i];
        }

        cache.last().unwrap().1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1223](https://leetcode.cn/problems/dice-roll-simulation/description/) · [LeetCode #1223](https://leetcode.com/problems/dice-roll-simulation/description/)。
