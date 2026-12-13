# [375. 猜数字大小 II (Guess Number Higher or Lower II)](https://leetcode.cn/problems/guess-number-higher-or-lower-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数学`、`动态规划`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-number-higher-or-lower-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/) | 源码：[JavaScript](./375%20Guess%20Number%20Higher%20or%20Lower%20II.js) · [Go](./375%20Guess%20Number%20Higher%20or%20Lower%20II.go) · [Rust](./375%20Guess%20Number%20Higher%20or%20Lower%20II.rs)

## 题目描述

<p>我们正在玩一个猜数游戏，游戏规则如下：</p>

<ol>
	<li>我从&nbsp;<code>1</code><strong>&nbsp;</strong>到 <code>n</code> 之间选择一个数字。</li>
	<li>你来猜我选了哪个数字。</li>
	<li>如果你猜到正确的数字，就会 <strong>赢得游戏</strong> 。</li>
	<li>如果你猜错了，那么我会告诉你，我选的数字比你的 <strong>更大或者更小</strong> ，并且你需要继续猜数。</li>
	<li>每当你猜了数字 <code>x</code> 并且猜错了的时候，你需要支付金额为 <code>x</code> 的现金。如果你花光了钱，就会<strong> 输掉游戏</strong> 。</li>
</ol>

<p>给你一个特定的数字 <code>n</code> ，返回能够 <strong>确保你获胜</strong> 的最小现金数，<strong>不管我选择那个数字</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/graph.png" style="width: 505px; height: 388px;" />
<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>16
<strong>解释：</strong>制胜策略如下：
- 数字范围是 [1,10] 。你先猜测数字为 7 。
&nbsp;   - 如果这是我选中的数字，你的总费用为 $0 。否则，你需要支付 $7 。
&nbsp;   - 如果我的数字更大，则下一步需要猜测的数字范围是 [8,10] 。你可以猜测数字为 9 。
&nbsp;       - 如果这是我选中的数字，你的总费用为 $7 。否则，你需要支付 $9 。
&nbsp;       - 如果我的数字更大，那么这个数字一定是 10 。你猜测数字为 10 并赢得游戏，总费用为 $7 + $9 = $16 。
&nbsp;       - 如果我的数字更小，那么这个数字一定是 8 。你猜测数字为 8 并赢得游戏，总费用为 $7 + $9 = $16 。
&nbsp;   - 如果我的数字更小，则下一步需要猜测的数字范围是 [1,6] 。你可以猜测数字为 3 。
&nbsp;       - 如果这是我选中的数字，你的总费用为 $7 。否则，你需要支付 $3 。
&nbsp;       - 如果我的数字更大，则下一步需要猜测的数字范围是 [4,6] 。你可以猜测数字为 5 。
&nbsp;           - 如果这是我选中的数字，你的总费用为 $7 + $3 = $10 。否则，你需要支付 $5 。
&nbsp;           - 如果我的数字更大，那么这个数字一定是 6 。你猜测数字为 6 并赢得游戏，总费用为 $7 + $3 + $5 = $15 。
&nbsp;           - 如果我的数字更小，那么这个数字一定是 4 。你猜测数字为 4 并赢得游戏，总费用为 $7 + $3 + $5 = $15 。
&nbsp;       - 如果我的数字更小，则下一步需要猜测的数字范围是 [1,2] 。你可以猜测数字为 1 。
&nbsp;           - 如果这是我选中的数字，你的总费用为 $7 + $3 = $10 。否则，你需要支付 $1 。
&nbsp;           - 如果我的数字更大，那么这个数字一定是 2 。你猜测数字为 2 并赢得游戏，总费用为 $7 + $3 + $1 = $11 。
在最糟糕的情况下，你需要支付 $16 。因此，你只需要 $16 就可以确保自己赢得游戏。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>0
<strong>解释：</strong>只有一个可能的数字，所以你可以直接猜 1 并赢得游戏，无需支付任何费用。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>1
<strong>解释：</strong>有两个可能的数字 1 和 2 。
- 你可以先猜 1 。
&nbsp;   - 如果这是我选中的数字，你的总费用为 $0 。否则，你需要支付 $1 。
&nbsp;   - 如果我的数字更大，那么这个数字一定是 2 。你猜测数字为 2 并赢得游戏，总费用为 $1 。
最糟糕的情况下，你需要支付 $1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 猜错要付所猜之数，求保证猜中的最少最坏花费。枚举猜测顺序是博弈树。区间 $[i,j]$ 的最优与更短区间独立。
>
> $f[i][j]$ 为该区间的最少最坏花费。猜 $k$ 则花费 $k+\max(\text{左},\text{右})$，对 $k$ 取最小。按区间长度填表，答案 $f[1][n]$。

我们定义 $f[i][j]$ 表示在区间 $[i, j]$ 中猜中任意一个数最少需要花费的钱数。初始时 $f[i][i] = 0$，因为猜中了唯一的数不需要花费，对于 $i \gt j$ 的情况，也有 $f[i][j] = 0$。答案即为 $f[1][n]$。

对于 $f[i][j]$，我们可以枚举 $[i, j]$ 中的任意一个数 $k$，将区间 $[i, j]$ 分为 $[i, k - 1]$ 和 $[k + 1, j]$ 两部分，选择其中的较大值加上 $k$ 的花费，即 $\max(f[i][k - 1], f[k + 1][j]) + k$ 的最小值。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为猜测的数字范围。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A wrong guess costs that number; we want the min-max cost to guarantee a win. Searching guess orders is a game tree. The optimum on $[i,j]$ depends only on shorter intervals.
>
> $f[i][j]$ is that min-max cost. Guessing $k$ costs $k+\max(\textit{left},\textit{right})$; minimize over $k$. Fill by interval length; the answer is $f[1][n]$.

We define $f[i][j]$ as the minimum cost required to guess any number in the interval $[i, j]$. Initially, $f[i][i] = 0$ because there is no cost to guess the only number, and for $i > j$, we also have $f[i][j] = 0$. The answer is $f[1][n]$.

For $f[i][j]$, we can enumerate any number $k$ in $[i, j]$, divide the interval $[i, j]$ into two parts, $[i, k - 1]$ and $[k + 1, j]$, choose the larger value of the two parts plus the cost of $k$,

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围上限 n"]) --> A["初始化区间花费表 dp[i][j] = 0"]
    A --> B["按区间长度 len 从 2 递增至 n 枚举区间 [lo, hi]"]
    B --> C["在 [lo, hi] 内枚举猜测值 pick"]
    C --> D["计算最坏花费 pick + max(dp[lo][pick-1], dp[pick+1][hi])"]
    D --> E["取所有 pick 的最小值写入 dp[lo][hi]"]
    E --> Z(["返回全区间最小保底花费 dp[1][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[375 Guess Number Higher or Lower II.js](./375%20Guess%20Number%20Higher%20or%20Lower%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var getMoneyAmount = function (n) {
  const dp = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let lo = 1; lo + len - 1 <= n; lo++) {
      const hi = lo + len - 1;
      let best = Infinity;
      for (let pick = lo; pick <= hi; pick++) best = Math.min(best, pick + Math.max(dp[lo][pick - 1], dp[pick + 1][hi]));
      dp[lo][hi] = best;
    }
  }
  return dp[1][n];
};
```

### Go

> 源码：[375 Guess Number Higher or Lower II.go](./375%20Guess%20Number%20Higher%20or%20Lower%20II.go)

```go
// @desc see:https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/

func getMoneyAmount(n int) int {
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := n - 1; i > 0; i-- {
		for j := i + 1; j <= n; j++ {
			f[i][j] = j + f[i][j-1]
			for k := i; k < j; k++ {
				f[i][j] = min(f[i][j], k+max(f[i][k-1], f[k+1][j]))
			}
		}
	}
	return f[1][n]
}
```

### Rust

> 源码：[375 Guess Number Higher or Lower II.rs](./375%20Guess%20Number%20Higher%20or%20Lower%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/

impl Solution {
    pub fn get_money_amount(n: i32) -> i32 {
        let n = n as usize;
        let mut cache = vec![0; n * n];

        for row in 1..n {
            for column in 0..n - row {
                let end = column + row;
                let mut money = column + cache[n * (row - 1) + (column + 1)];

                for i in column + 1..end {
                    money =
                        money.min(i + cache[n * (i - (column + 1)) + column].max(cache[n * (end - 1 - i) + (i + 1)]));
                }

                money = money.min(end + cache[n * (row - 1) + column]);

                cache[n * row + column] = money + 1;
            }
        }

        cache[n * (n - 1)] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #375](https://leetcode.cn/problems/guess-number-higher-or-lower-ii/description/) · [LeetCode #375](https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/)。
