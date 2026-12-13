# [2291. 最大股票收益 (Maximum Profit From Trading Stocks) 🔒](https://leetcode.cn/problems/maximum-profit-from-trading-stocks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profit-from-trading-stocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/) | 源码：[JavaScript](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.js) · [Go](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.go) · [Rust](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的数组 <code>present</code> 和 <code>future</code> ，<code>present[i]</code> 和 <code>future[i]</code> 分别代表第 <code>i</code> 支股票现在和将来的价格。每支股票你最多购买 <strong>一次</strong> ，你的预算为 <code>budget</code> 。</p>

<p>求最大的收益。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>present = [5,4,6,2,3], future = [8,5,4,3,5], budget = 10
<strong>输出：</strong>6
<strong>解释：</strong>你可以选择购买第 0,3,4 支股票获得最大收益：6 。总开销为：5 + 2 + 3 = 10 , 总收益是: 8 + 3 + 5 - 10 = 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>present = [2,2,5], future = [3,4,10], budget = 6
<strong>输出：</strong>5
<strong>解释：</strong>你可以选择购买第 2 支股票获得最大收益：5 。总开销为：5 , 总收益是: 10 - 5 = 5 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>present = [3,3,12], future = [0,3,15], budget = 10
<strong>输出：</strong>0
<strong>解释：</strong>你无法购买唯一一支正收益股票 2 ，因此你的收益是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == present.length == future.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= present[i], future[i] &lt;= 100</code></li>
	<li><code>0 &lt;= budget &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每支股票至多买一次，花费为现价，收益为未来价减现价，预算有限。 $n$ 与预算均为 $10^3$，是典型的 $0$-$1$ 背包：物品体积为现价，价值为利润（仅当利润为正时才值得买）。
>
> 令 $f[i][j]$ 为前 $i$ 支股票、预算 $j$ 的最大利润。不买则继承上一行；买则要求 $j\ge \textit{present}[i]$ 且未来价更高。答案为 $f[n][\textit{budget}]$。

我们定义 $f[i][j]$ 表示前 $i$ 支股票，预算为 $j$ 时的最大收益。那么答案就是 $f[n][\textit{budget}]$。

对于第 $i$ 支股票，我们有两种选择：

- 不购买，那么 $f[i][j] = f[i - 1][j]$；
- 购买，那么 $f[i][j] = f[i - 1][j - \textit{present}[i]] + \textit{future}[i] - \textit{present}[i]$。

最后返回 $f[n][\textit{budget}]$ 即可。

时间复杂度 $O(n \textit{budget})$，空间复杂度 $O(n \textit{budget})$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each stock may be bought once: pay the present price, earn $\textit{future}-\textit{present}$, within a budget. $n$ and the budget are $10^3$, a $0$-$1$ knapsack whose item size is the present price and whose value is the profit (only if positive).
>
> $f[i][j]$ is the best profit from the first $i$ stocks with budget $j$. Skip copies the previous row; buying requires $j\ge \textit{present}[i]$ and a higher future price.

We define $f[i][j]$ to represent the maximum profit when considering the first $i$ stocks with a budget of $j$. The answer is $f[n][\textit{budget}]$.

For the $i$-th stock, we have two choices:

- Do not buy it, then $f[i][j] = f[i - 1][j]$;
- Buy it, then $f[i][j] = f[i - 1][j - \textit{present}[i]] + \textit{future}[i] - \textit{present}[i]$.

Finally, return $f[n][\textit{budget}]$.

The time complexity is $O(n \textit{budget})$, and the space complexity is $O(n \textit{budget})$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入现价 present, 未来价 future 与预算"]) --> A["初始化一维背包数组 f[budget+1] = 0"]
    A --> B["遍历第 i 支股票 (a, b)"]
    B --> C["预算 j 从 budget 倒序枚举至 a"]
    C --> D["转移 f[j] = max(f[j], f[j-a] + b - a)"]
    D --> B
    B -->|"遍历完所有股票"| Z(["返回最大收益 f[budget]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2291 Maximum Profit From Trading Stocks.js](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/
 */

function maximumProfit(present, future, budget) {
    const f = new Array(budget + 1).fill(0);
    for(let i = 0; i < present.length; ++i){
        const [a, b] = [
            present[i],
            future[i]
        ];
        for(let j = budget; j >= a; --j){
            f[j] = Math.max(f[j], f[j - a] + b - a);
        }
    }
    return f[budget];
}
```

### Go

> 源码：[2291 Maximum Profit From Trading Stocks.go](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/

func maximumProfit(present []int, future []int, budget int) int {
	n := len(present)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, budget+1)
	}
	for i := 1; i <= n; i++ {
		for j := 0; j <= budget; j++ {
			f[i][j] = f[i-1][j]
			if j >= present[i-1] {
				f[i][j] = max(f[i][j], f[i-1][j-present[i-1]]+future[i-1]-present[i-1])
			}
		}
	}
	return f[n][budget]
}
```

### Rust

> 源码：[2291 Maximum Profit From Trading Stocks.rs](./2291%20Maximum%20Profit%20From%20Trading%20Stocks.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/

impl Solution {
    pub fn maximum_profit(present: Vec<i32>, future: Vec<i32>, budget: i32) -> i32 {
        let budget = budget as usize;
        let mut f = vec![0i32; budget + 1];
        for (&p, &fut) in present.iter().zip(&future) {
            let cost = p as usize;
            let profit = fut - p;
            if profit <= 0 || cost > budget {
                continue;
            }
            for j in (cost..=budget).rev() {
                f[j] = f[j].max(f[j - cost] + profit);
            }
        }
        f[budget]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2291](https://leetcode.cn/problems/maximum-profit-from-trading-stocks/description/) · [LeetCode #2291](https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/)。
