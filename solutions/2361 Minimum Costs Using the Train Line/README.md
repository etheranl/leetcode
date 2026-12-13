# [2361. 乘坐火车路线的最少费用 (Minimum Costs Using the Train Line) 🔒](https://leetcode.cn/problems/minimum-costs-using-the-train-line/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-costs-using-the-train-line/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-costs-using-the-train-line/description/) | 源码：[JavaScript](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.js) · [Go](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.go) · [Rust](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.rs)

## 题目描述

<p>城市中的火车有两条路线，分别是常规路线和特快路线。两条路线经过 <strong>相同 </strong>的 <code>n + 1</code> 个车站，车站编号从 <code>0</code> 到 <code>n</code>。初始时，你位于车站 <code>0</code> 的常规路线。</p>

<p>给你两个<strong> 下标从 1 开始 </strong>、长度均为 <code>n</code> 的两个整数数组 <code>regular</code> 和 <code>express</code> ，其中 <code>regular[i]</code> 表示乘坐常规路线从车站&nbsp;<code>i - 1</code> 到车站&nbsp;<code>i</code> 的费用，<code>express[i]</code> 表示乘坐特快路线从车站&nbsp;<code>i - 1</code> 到车站&nbsp;<code>i</code> 的费用。</p>

<p>另外给你一个整数 <code>expressCost</code>，表示从常规路线转换到特快路线的费用。</p>

<p>注意：</p>

<ul>
	<li>从特快路线转换回常规路线没有费用。</li>
	<li><strong>每次 </strong>从常规路线转换到特快路线，你都需要支付 <code>expressCost</code> 的费用。</li>
	<li>留在特快路线上没有额外费用。</li>
</ul>

<p>返回<strong> 下标从 1 开始</strong> 、长度为 <code>n</code> 的数组 <code>costs</code>，其中 <code>costs[i]</code> 是从车站 <code>0</code> 到车站 <code>i</code> 的最少费用。</p>

<p>注意：每个车站都可以从任意一条路线 <strong>到达 </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1drawio.png" style="width: 442px; height: 150px;" />
<pre>
<strong>输入：</strong>regular = [1,6,9,5], express = [5,2,3,10], expressCost = 8
<strong>输出：</strong>[1,7,14,19]
<strong>解释：</strong>上图展示了从车站 0 到车站 4 的最少费用方法。
- 乘坐常规路线从车站 0 到车站 1，费用是 1。
- 乘坐特快路线从车站 1 到车站 2，费用是 8 + 2 = 10。
- 乘坐特快路线从车站 2 到车站 3，费用是 3。
- 乘坐常规路线从车站 3 到车站 4，费用是 5。
总费用是 1 + 10 + 3 + 5 + 19。
注意到达其他车站的最少费用方法可以选择不同的路线。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2drawio.png" style="width: 346px; height: 150px;" />
<pre>
<strong>输入：</strong>regular = [11,5,13], express = [7,10,6], expressCost = 3
<strong>输出：</strong>[10,15,24]
<strong>解释：</strong>上图展示了从车站 0 到车站 3 的最少费用方法。
- 乘坐特快路线从车站 0 到车站 1，费用是 3 + 7 = 10。
- 乘坐常规路线从车站 1 到车站 2，费用是 5。
- 乘坐特快路线从车站 2 到车站 3，费用是 3 + 6 = 9。
总费用是 10 + 5 + 9 = 24。
注意转换回特快路线时需要再次支付 expressCost 的费用。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == regular.length == express.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= regular[i], express[i], expressCost &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 两线并行，特快首次上车另付 $\textit{expressCost}$。 $n \le 10^5$，须线性递推。到达第 $i$ 站的最小花费只与上一站所在线路有关。
>
> 令 $f[i]$、 $g[i]$ 分别为坐常规、特快到达 $i$ 的最小费用。常规可由任一线路加 $a_i$；特快可由常规加首乘费再加 $b_i$，或继续特快只加 $b_i$。第 $i$ 站答案为二者较小值。

我们定义 $f[i]$ 表示从车站 $0$ 到车站 $i$ 且到达车站 $i$ 时乘坐常规路线的最少费用，定义 $g[i]$ 表示从车站 $0$ 到车站 $i$ 且到达车站 $i$ 时乘坐特快路线的最少费用。初始时 $f[0]=0, g[0]=\infty$。

接下来，我们考虑 $f[i]$ 和 $g[i]$ 如何进行状态转移。

如果我们到达车站 $i$ 乘坐的是常规路线，那么我们可以从车站 $i-1$ 乘坐常规路线或者从车站 $i-1$ 乘坐特快路线转换到常规路线。因此我们可以得到状态转移方程：

$$
f[i]=\min\{f[i-1]+a_i, g[i-1]+a_i\}
$$

其中 $a_i$ 表示从车站 $i-1$ 到车站 $i$ 乘坐常规路线的费用。

如果我们到达车站 $i$ 乘坐的是特快路线，那么我们可以从车站 $i-1$ 乘坐常规路线转换到特快路线或者从车站 $i-1$ 乘坐特快路线。因此我们可以得到状态转移方程：

$$
g[i]=\min\{f[i-1]+\textit{expressCost}+b_i, g[i-1]+b_i\}
$$

其中 $b_i$ 表示从车站 $i-1$ 到车站 $i$ 乘坐特快路线的费用。

我们记答案数组为 $\textit{cost}$，其中 $\textit{cost}[i]$ 表示从车站 $0$ 到车站 $i$ 的最少费用。由于我们可以从任意一条路线到达车站 $i$，因此我们有 $\textit{cost}[i]=\min\{f[i], g[i]\}$。

最后返回 $\textit{cost}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示车站的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Two lines run in parallel; the first express ride pays $\textit{expressCost}$. $n \le 10^5$ needs a linear recurrence. The cost at stop $i$ depends only on the line used at $i-1$.
>
> Let $f[i]$ and $g[i]$ be the min costs of arriving on regular or express. Regular adds $a_i$ from either line; express adds $b_i$ from express, or $\textit{expressCost}+b_i$ from regular. The answer at $i$ is the min of the two.

We define $f[i]$ as the minimum cost from station $0$ to station $i$ when arriving at station $i$ by the regular route, and $g[i]$ as the minimum cost from station $0$ to station $i$ when arriving at station $i$ by the express route. Initially, $f[0]=0, g[0]=\infty$.

Next, we consider how to transition the states of $f[i]$ and $g[i]$.

If we arrive at station $i$ by the regular route, we can either come from station $i-1$ by the regular route or switch from the express route at station $i-1$ to the regular route. Therefore, we can get the state transition equation:

$$
f[i]=\min\{f[i-1]+a_i, g[i-1]+a_i\}
$$

where $a_i$ represents the cost of taking the regular route from station $i-1$ to station $i$.

If we arrive at station $i$ by the express route, we can either switch from the regular route at station $i-1$ to the express route or continue on the express route from station $i-1$. Therefore, we can get the state transition equation:

$$
g[i]=\min\{f[i-1]+\textit{expressCost}+b_i, g[i-1]+b_i\}
$$

where $b_i$ represents the cost of taking the express route from station $i-1$ to station $i$.

We denote the answer array as $\textit{cost}$, where $\textit{cost}[i]$ represents the minimum cost from station $0$ to station $i$. Since we can reach station $i$ from any route, we have $\textit{cost}[i]=\min\{f[i], g[i]\}$.

Finally, we return $\textit{cost}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of stations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入常规价 regular, 特快价 express, 换乘费 expressCost"]) --> A["初始化 f[0] = 0, g[0] = ∞"]
    A --> B["枚举车站 i 从 1 到 n"]
    B --> C["更新常规线 f[i] = min(f[i-1], g[i-1]) + regular[i-1]"]
    C --> D["更新特快线 g[i] = min(f[i-1]+expressCost, g[i-1]) + express[i-1]"]
    D --> E["记录第 i 站最低费用 cost[i-1] = min(f[i], g[i])"]
    E -->|"下一站"| B
    E -->|"遍历结束"| Z(["返回费用数组 cost"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2361 Minimum Costs Using the Train Line.js](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-costs-using-the-train-line/description/
 */

function minimumCosts(regular, express, expressCost) {
    const n = regular.length;
    const f = new Array(n + 1).fill(0);
    const g = new Array(n + 1).fill(0);
    g[0] = 1 << 30;
    const cost = new Array(n).fill(0);
    for(let i = 1; i <= n; ++i){
        const [a, b] = [
            regular[i - 1],
            express[i - 1]
        ];
        f[i] = Math.min(f[i - 1] + a, g[i - 1] + a);
        g[i] = Math.min(f[i - 1] + expressCost + b, g[i - 1] + b);
        cost[i - 1] = Math.min(f[i], g[i]);
    }
    return cost;
}
```

### Go

> 源码：[2361 Minimum Costs Using the Train Line.go](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.go)

```go
// @desc see:https://leetcode.com/problems/minimum-costs-using-the-train-line/description/

func minimumCosts(regular []int, express []int, expressCost int) []int64 {
	n := len(regular)
	f := make([]int, n+1)
	g := make([]int, n+1)
	g[0] = 1 << 30
	cost := make([]int64, n)
	for i := 1; i <= n; i++ {
		a, b := regular[i-1], express[i-1]
		f[i] = min(f[i-1]+a, g[i-1]+a)
		g[i] = min(f[i-1]+expressCost+b, g[i-1]+b)
		cost[i-1] = int64(min(f[i], g[i]))
	}
	return cost
}
```

### Rust

> 源码：[2361 Minimum Costs Using the Train Line.rs](./2361%20Minimum%20Costs%20Using%20the%20Train%20Line.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-costs-using-the-train-line/description/

impl Solution {
    pub fn minimum_costs(regular: Vec<i32>, express: Vec<i32>, express_cost: i32) -> Vec<i64> {
        let n = regular.len();
        let mut f = vec![0i64; n + 1];
        let mut g = vec![0i64; n + 1];
        g[0] = i64::MAX / 2;
        let ec = express_cost as i64;
        let mut cost = vec![0i64; n];
        for i in 1..=n {
            let a = regular[i - 1] as i64;
            let b = express[i - 1] as i64;
            f[i] = (f[i - 1] + a).min(g[i - 1] + a);
            g[i] = (f[i - 1] + ec + b).min(g[i - 1] + b);
            cost[i - 1] = f[i].min(g[i]);
        }
        cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2361](https://leetcode.cn/problems/minimum-costs-using-the-train-line/description/) · [LeetCode #2361](https://leetcode.com/problems/minimum-costs-using-the-train-line/description/)。
