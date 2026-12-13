# [808. 分汤 (Soup Servings)](https://leetcode.cn/problems/soup-servings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`概率与统计`
>
> [力扣中文题面](https://leetcode.cn/problems/soup-servings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/soup-servings/description/) | 源码：[JavaScript](./808%20Soup%20Servings.js) · [Go](./808%20Soup%20Servings.go) · [Rust](./808%20Soup%20Servings.rs)

## 题目描述

<p>你有两种汤，<strong>A</strong> 和 <strong>B</strong>，每种初始为 <code>n</code>&nbsp;毫升。在每一轮中，会随机选择以下四种操作中的一种，每种操作的概率为 <code>0.25</code>，且与之前的所有轮次 <strong>无关</strong>：</p>

<ol>
	<li>从汤 A 取 100 毫升，从汤 B 取 0 毫升</li>
	<li>从汤 A 取 75 毫升，从汤 B 取 25 毫升</li>
	<li>从汤 A 取 50 毫升，从汤 B 取 50 毫升</li>
	<li>从汤 A 取 25 毫升，从汤 B 取 75 毫升</li>
</ol>

<p><strong>注意：</strong></p>

<ul>
	<li>不存在从汤 A 取&nbsp;<code>0</code>&nbsp;ml 和从汤 B 取&nbsp;<code>100</code> ml 的操作。</li>
	<li>汤 A 和 B 在每次操作中同时被取出。</li>
	<li>如果一次操作要求你取出比剩余的汤更多的量，请取出该汤剩余的所有部分。</li>
</ul>

<p>操作过程在任何回合中任一汤被取完后立即停止。</p>

<p>返回汤 A 在 B 前取完的概率，加上两种汤在 <strong>同一回合&nbsp;</strong>取完概率的一半。返回值在正确答案&nbsp;<code>10<sup>-5</sup></code>&nbsp;的范围内将被认为是正确的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>n = 50
<strong>输出：</strong>0.62500
<strong>解释：
</strong>如果我们选择前两个操作<strong>，</strong>A 首先将变为空。
对于第三个操作，A 和 B 会同时变为空。
对于第四个操作，B 首先将变为空。<strong>
</strong>所以 A 变为空的总概率加上 A 和 B 同时变为空的概率的一半是 0.25 *(1 + 1 + 0.5 + 0)= 0.625。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>n = 100
<strong>输出：</strong>0.71875
<strong>解释：</strong>
如果我们选择第一个操作，A 首先将变为空。
如果我们选择第二个操作，A 将在执行操作 [1, 2, 3] 时变为空，然后 A 和 B 在执行操作 4 时同时变空。
如果我们选择第三个操作，A 将在执行操作 [1, 2] 时变为空，然后 A 和 B 在执行操作 3 时同时变空。
如果我们选择第四个操作，A 将在执行操作 1 时变为空，然后 A 和 B 在执行操作 2 时同时变空。
所以 A 变为空的总概率加上 A 和 B 同时变为空的概率的一半是 0.71875。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 四种操作等概率减少汤量，求 A 先倒完的概率（同时倒完计 $1/2$）。 $n$ 可达 $10^9$，按毫升逐步模拟不可行；注意到每次至少减少 $25\,ml$，可把状态缩到 $\lceil n/25\rceil$ 的格点。
>
> 记忆化搜索 $\textit{dfs}(i,j)$ 表示剩余 $(i,j)$ 份时的概率，边界按谁先耗尽返回 $1$、 $0$ 或 $1/2$。 $n$ 很大时 A 几乎必然先空，代码在 $n>4800$ 时直接返回 $1$，避免状态爆炸。

在这道题中，由于每次操作都是 $25$ 的倍数，因此，我们可以将每 $25ml$ 的汤视为一份。这样就能将数据规模缩小到 $\left \lceil \frac{n}{25} \right \rceil$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示当前剩余 $i$ 份汤 $A$ 和 $j$ 份汤 $B$ 的结果概率。

当 $i \leq 0$ 并且 $j \leq 0$ 时，表示两种汤都分配完了，此时应该返回 $0.5$；当 $i \leq 0$ 时，表示汤 $A$ 先分配完了，此时应该返回 $1$；当 $j \leq 0$ 时，表示汤 $B$ 先分配完了，此时应该返回 $0$。

接下来，对于每一次操作，我们都有四种选择，即：

- 从 $i$ 份汤 $A$ 中取出 $4$ 份，从 $j$ 份汤 $B$ 中取出 $0$ 份；
- 从 $i$ 份汤 $A$ 中取出 $3$ 份，从 $j$ 份汤 $B$ 中取出 $1$ 份；
- 从 $i$ 份汤 $A$ 中取出 $2$ 份，从 $j$ 份汤 $B$ 中取出 $2$ 份；
- 从 $i$ 份汤 $A$ 中取出 $1$ 份，从 $j$ 份汤 $B$ 中取出 $3$ 份；

每一种选择的概率都是 $0.25$，因此，我们可以得到：

$$
\textit{dfs}(i, j) = 0.25 \times (\textit{dfs}(i - 4, j) + \textit{dfs}(i - 3, j - 1) + \textit{dfs}(i - 2, j - 2) + \textit{dfs}(i - 1, j - 3))
$$

记忆化搜索即可。

另外，我们发现在 $n=4800$ 时，结果为 $0.999994994426$，而题目要求的精度为 $10^{-5}$，并且随着 $n$ 的增大，结果越来越接近 $1$，因此，当 $n \gt 4800$ 时，直接返回 $1$ 即可。

时间复杂度 $O(C^2)$，空间复杂度 $O(C^2)$。本题中 $C=200$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Four operations deplete the soups with equal probability; we want the probability that A empties first (ties count as $1/2$). $n$ can be $10^9$, so a millilitre-level simulation is impossible. Each pour removes at least $25\,ml$, so states shrink to $\lceil n/25\rceil$.
>
> $\textit{dfs}(i,j)$ is the probability with $i$ and $j$ remaining units, with base cases $1$, $0$, or $1/2$. For large $n$, A almost surely finishes first, so the code returns $1$ when $n>4800$.

In this problem, since each operation is a multiple of $25$, we can consider every $25ml$ of soup as one unit. This reduces the data scale to $\left \lceil \frac{n}{25} \right \rceil$.

We design a function $\textit{dfs}(i, j)$, which represents the probability result when there are $i$ units of soup $A$ and $j$ units of soup $B$ remaining.

When $i \leq 0$ and $j \leq 0$, it means both soups are finished, and we should return $0.5$. When $i \leq 0$, it means soup $A$ is finished first, and we should return $1$. When $j \leq 0$, it means soup $B$ is finished first, and we should return $0$.

Next, for each operation, we have four choices:

- Take $4$ units from soup $A$ and $0$ units from soup $B$;
- Take $3$ units from soup $A$ and $1$ unit from soup $B$;
- Take $2$ units from soup $A$ and $2$ units from soup $B$;
- Take $1$ unit from soup $A$ and $3$ units from soup $B$.

Each choice has a probability of $0.25$, so we can derive:

$$
\textit{dfs}(i, j) = 0.25 \times (\textit{dfs}(i - 4, j) + \textit{dfs}(i - 3, j - 1) + \textit{dfs}(i - 2, j - 2) + \textit{dfs}(i - 1, j - 3))
$$

We use memoization to store the results of the function.

Additionally, we find that when $n=4800$, the result is $0.999994994426$, and the required precision is $10^{-5}$. As $n$ increases, the result gets closer to $1$. Therefore, when $n \gt 4800$, we can directly return $1$.

The time complexity is $O(C^2)$, and the space complexity is $O(C^2)$. In this problem, $C=200$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入汤量 n"]) --> A{"n 大于 4800?"}
    A -->|"是"| Z1(["A 几乎必然先空，返回 1"])
    A -->|"否"| B["按 25ml 缩放得 m = ceil(n / 25) 并建缓存 f"]
    B --> C{"当前份数 (i, j) 有耗尽?"}
    C -->|"全空/A空/B空"| D["分别返回 0.5 / 1 / 0"]
    C -->|"均大于 0"| E["查 f[i][j]，未缓存则求四操作转移均值"]
    E --> F["写入 f[i][j] 并返回"]
    F --> Z2(["返回 dfs(m, m)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[808 Soup Servings.js](./808%20Soup%20Servings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/soup-servings/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function soupServings(n) {
    const f = Array.from({
        length: 200
    }, ()=>Array(200).fill(-1));
    const dfs = (i, j)=>{
        if (i <= 0 && j <= 0) {
            return 0.5;
        }
        if (i <= 0) {
            return 1;
        }
        if (j <= 0) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        f[i][j] = 0.25 * (dfs(i - 4, j) + dfs(i - 3, j - 1) + dfs(i - 2, j - 2) + dfs(i - 1, j - 3));
        return f[i][j];
    };
    return n >= 4800 ? 1 : dfs(Math.ceil(n / 25), Math.ceil(n / 25));
}
```

### Go

> 源码：[808 Soup Servings.go](./808%20Soup%20Servings.go)

```go
// @desc see:https://leetcode.com/problems/soup-servings/description/

func soupServings(n int) float64 {
	if n > 4800 {
		return 1
	}
	f := [200][200]float64{}
	var dfs func(i, j int) float64
	dfs = func(i, j int) float64 {
		if i <= 0 && j <= 0 {
			return 0.5
		}
		if i <= 0 {
			return 1.0
		}
		if j <= 0 {
			return 0
		}
		if f[i][j] > 0 {
			return f[i][j]
		}
		ans := 0.25 * (dfs(i-4, j) + dfs(i-3, j-1) + dfs(i-2, j-2) + dfs(i-1, j-3))
		f[i][j] = ans
		return ans
	}
	return dfs((n+24)/25, (n+24)/25)
}
```

### Rust

> 源码：[808 Soup Servings.rs](./808%20Soup%20Servings.rs)

```rust
// @desc see:https://leetcode.com/problems/soup-servings/description/

impl Solution {
    pub fn soup_servings(n: i32) -> f64 {
        if n > 4800 {
            return 1.0;
        }
        Self::dfs((n + 24) / 25, (n + 24) / 25)
    }

    fn dfs(i: i32, j: i32) -> f64 {
        static mut F: [[f64; 200]; 200] = [[0.0; 200]; 200];

        unsafe {
            if i <= 0 && j <= 0 {
                return 0.5;
            }
            if i <= 0 {
                return 1.0;
            }
            if j <= 0 {
                return 0.0;
            }
            if F[i as usize][j as usize] > 0.0 {
                return F[i as usize][j as usize];
            }

            let ans = 0.25
                * (Self::dfs(i - 4, j)
                    + Self::dfs(i - 3, j - 1)
                    + Self::dfs(i - 2, j - 2)
                    + Self::dfs(i - 1, j - 3));
            F[i as usize][j as usize] = ans;
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #808](https://leetcode.cn/problems/soup-servings/description/) · [LeetCode #808](https://leetcode.com/problems/soup-servings/description/)。
