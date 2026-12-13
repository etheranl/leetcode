# [879. 盈利计划 (Profitable Schemes)](https://leetcode.cn/problems/profitable-schemes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/profitable-schemes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/profitable-schemes/description/) | 源码：[JavaScript](./879%20Profitable%20Schemes.js) · [Go](./879%20Profitable%20Schemes.go) · [Rust](./879%20Profitable%20Schemes.rs)

## 题目描述

<p>集团里有 <code>n</code> 名员工，他们可以完成各种各样的工作创造利润。</p>

<p>第 <code>i</code> 种工作会产生 <code>profit[i]</code> 的利润，它要求 <code>group[i]</code> 名成员共同参与。如果成员参与了其中一项工作，就不能参与另一项工作。</p>

<p>工作的任何至少产生 <code>minProfit</code> 利润的子集称为 <strong>盈利计划</strong> 。并且工作的成员总数最多为 <code>n</code> 。</p>

<p>有多少种计划可以选择？因为答案很大，所以<strong> 返回结果模 </strong><code>10^9 + 7</code><strong> 的值</strong>。</p>

<div class="original__bRMd">
<div>
<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5, minProfit = 3, group = [2,2], profit = [2,3]
<strong>输出：</strong>2
<strong>解释：</strong>至少产生 3 的利润，该集团可以完成工作 0 和工作 1 ，或仅完成工作 1 。
总的来说，有两种计划。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 10, minProfit = 5, group = [2,3,5], profit = [6,7,8]
<strong>输出：</strong>7
<strong>解释：</strong>至少产生 5 的利润，只要完成其中一种工作就行，所以该集团可以完成任何工作。
有 7 种可能的计划：(0)，(1)，(2)，(0,1)，(0,2)，(1,2)，以及 (0,1,2) 。</pre>
</div>
</div>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 100</code></li>
	<li><code>0 <= minProfit <= 100</code></li>
	<li><code>1 <= group.length <= 100</code></li>
	<li><code>1 <= group[i] <= 100</code></li>
	<li><code>profit.length == group.length</code></li>
	<li><code>0 <= profit[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每个犯罪可选或不可选，受人数与最低利润约束，方案数取模。犯罪与人数规模有限，状态可记「考虑到第 $i$ 项、已用 $j$ 人、已获利润（封顶到 $\textit{minProfit}$）」。
>
> 记忆化 $\textit{dfs}(i,j,k)$：不选则前进，人数够则再加选中的一支。利润封顶是为了让达到门槛后的状态合并。边界在物品用尽时看 $k$ 是否已达门槛。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示从第 $i$ 个工作开始，且当前已经选择了 $j$ 个员工，且当前产生的利润为 $k$，这种情况下的方案数。那么答案就是 $\textit{dfs}(0, 0, 0)$。

函数 $\textit{dfs}(i, j, k)$ 的执行过程如下：

- 如果 $i = n$，表示所有工作都已经考虑过了，如果 $k \geq \textit{minProfit}$，则方案数为 $1$，否则方案数为 $0$；
- 如果 $i \lt n$，我们可以选择不选择第 $i$ 个工作，此时方案数为 $\textit{dfs}(i + 1, j, k)$；如果 $j + \textit{group}[i] \leq n$，我们也可以选择第 $i$ 个工作，此时方案数为 $\textit{dfs}(i + 1, j + \textit{group}[i], \min(k + \textit{profit}[i], \textit{minProfit}))$。这里我们将利润上限限制在 $\textit{minProfit}$，是因为利润超过 $\textit{minProfit}$ 对我们的答案没有任何影响。

最后返回 $\textit{dfs}(0, 0, 0)$ 即可。

为了避免重复计算，我们可以使用记忆化搜索的方法，用一个三维数组 $f$ 记录所有的 $\textit{dfs}(i, j, k)$ 的结果。当我们计算出 $\textit{dfs}(i, j, k)$ 的值后，我们将其存入 $f[i][j][k]$ 中。调用 $\textit{dfs}(i, j, k)$ 时，如果 $f[i][j][k]$ 已经被计算过，我们直接返回 $f[i][j][k]$ 即可。

时间复杂度 $O(mn \textit{minProfit})$，空间复杂度 $O(mn \textit{minProfit})$。其中 $m$ 和 $n$ 分别为工作的数量和员工的数量，而 $\textit{minProfit}$ 为至少产生的利润。

## Solution Explanation (English)

### Solution 1: recursion with memoization

> **Thinking**
>
> Each crime may be taken or skipped under a people cap and a profit floor. The state is “item $i$, $j$ people used, profit capped at $\textit{minProfit}$”.
>
> $\textit{dfs}(i,j,k)$ skips the crime or takes it when people remain. Capping profit merges all states that already meet the threshold. At the end, $k$ must equal $\textit{minProfit}$.

We design a function $\textit{dfs}(i, j, k)$, which means that we start from the $i$-th job, and have chosen $j$ employees, and the current profit is $k$, then the number of schemes in this case is $\textit{dfs}(0, 0, 0)$.

The execution process of function $\textit{dfs}(i, j, k)$ is as follows:

- If $i = n$, it means that all the jobs have been considered. If $k \geq \textit{minProfit}$, the number of schemes is $1$, otherwise the number of schemes is $0$;
- If $i < n$, we can choose not to choose the $i$-th job, then the number of schemes is $\textit{dfs}(i + 1, j, k)$; if $j + \textit{group}[i] \leq n$, we can also choose the $i$-th job, then the number of schemes is $\textit{dfs}(i + 1, j + \textit{group}[i], \min(k + \textit{profit}[i], \textit{minProfit}))$. Here we limit the profit upper limit to $\textit{minProfit}$, because the profit exceeding $\textit{minProfit}$ has no effect on our answer.

Finally, return $\textit{dfs}(0, 0, 0)$.

In order to avoid repeated calculation, we can use the method of memoization. We use a three-dimensional array $f$ to record all the results of $\textit{dfs}(i, j, k)$. When we calculate the value of $\textit{dfs}(i, j, k)$, we store it in $f[i][j][k]$. When we call $\textit{dfs}(i, j, k)$, if $f[i][j][k]$ has been calculated, we return $f[i][j][k]$ directly.

The time complexity is $O(mn \textit{minProfit})$, and the space complexity is $O(mn \textit{minProfit})$, where $m$ and $n$ are the number of jobs and employees, and $\textit{minProfit}$ is the minimum profit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数上限 n、最低利润 minProfit 与工作数组"]) --> A["记忆化 dfs(i, j, k) 枚举第 i 项工作"]
    A --> B{"i == 工作总数?"}
    B -->|"是"| C["若 k ≥ minProfit 返回 1，否则返回 0"]
    B -->|"否"| D["不选当前工作：累加 dfs(i + 1, j, k)"]
    D --> E{"j + group[i] ≤ n?"}
    E -->|"是"| F["选当前工作：累加 dfs(i+1, j+group[i], min(minProfit, k+profit[i]))"]
    E -->|"否"| G["取模存入 dp[i][j][k]"]
    F --> G
    G --> Z(["返回 dfs(0, 0, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[879 Profitable Schemes.js](./879%20Profitable%20Schemes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/profitable-schemes/description/
 */

/**
 * @param {number} n
 * @param {number} minProfit
 * @param {number[]} group
 * @param {number[]} profit
 * @return {number}
 */
var profitableSchemes = function(n, minProfit, group, profit) {
  const MOD = 1e9 + 7;
  const dp = Array.from({ length: group.length + 1 }, () =>
    Array.from({ length: n + 1 }, () => new Array(minProfit + 1).fill(0))
  );

  dp[0][0][0] = 1;

  for (let crime = 1; crime <= group.length; crime++) {
    const membersNeeded = group[crime - 1];
    const profitGained = profit[crime - 1];

    for (let members = 0; members <= n; members++) {
      for (let currentProfit = 0; currentProfit <= minProfit; currentProfit++) {
        dp[crime][members][currentProfit] = dp[crime - 1][members][currentProfit];

        if (members >= membersNeeded) {
          const prevProfit = Math.max(0, currentProfit - profitGained);
          dp[crime][members][currentProfit] = (dp[crime][members][currentProfit]
            + dp[crime - 1][members - membersNeeded][prevProfit]) % MOD;
        }
      }
    }
  }

  let result = 0;
  for (let members = 0; members <= n; members++) {
    result = (result + dp[group.length][members][minProfit]) % MOD;
  }

  return result;
};
```

### Go

> 源码：[879 Profitable Schemes.go](./879%20Profitable%20Schemes.go)

```go
// @desc see:https://leetcode.com/problems/profitable-schemes/description/

func profitableSchemes(n int, minProfit int, group []int, profit []int) int {
	m := len(group)
	f := make([][][]int, m)
	for i := range f {
		f[i] = make([][]int, n+1)
		for j := range f[i] {
			f[i][j] = make([]int, minProfit+1)
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	const mod = 1e9 + 7
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i >= m {
			if k >= minProfit {
				return 1
			}
			return 0
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		ans := dfs(i+1, j, k)
		if j+group[i] <= n {
			ans += dfs(i+1, j+group[i], min(k+profit[i], minProfit))
		}
		ans %= mod
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, 0, 0)
}
```

### Rust

> 源码：[879 Profitable Schemes.rs](./879%20Profitable%20Schemes.rs)

```rust
// @desc see:https://leetcode.com/problems/profitable-schemes/description/

impl Solution {
    pub fn profitable_schemes(n: i32, min_profit: i32, group: Vec<i32>, profit: Vec<i32>) -> i32 {
        const MODULUS: u32 = 1_000_000_007;

        let n = n as usize;
        let min_profit = min_profit as usize;
        let columns = n + 1;
        let mut cache = vec![0_u32; columns * (min_profit + 1)];

        for target in &mut cache[..columns] {
            *target = 1;
        }

        for (&scheme_profit, &scheme_members) in profit.iter().zip(&group) {
            let scheme_profit = scheme_profit as usize;
            let scheme_members = scheme_members as usize;

            for profit in (0..=min_profit).rev() {
                for members in (scheme_members..=n).rev() {
                    let extra_count = cache[columns * profit.saturating_sub(scheme_profit) + members - scheme_members];
                    let count = &mut cache[columns * profit + members];

                    *count += extra_count;

                    if let Some(normalized_count) = count.checked_sub(MODULUS) {
                        *count = normalized_count;
                    }
                }
            }
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #879](https://leetcode.cn/problems/profitable-schemes/description/) · [LeetCode #879](https://leetcode.com/problems/profitable-schemes/description/)。
