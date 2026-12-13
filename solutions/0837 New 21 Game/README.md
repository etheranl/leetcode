# [837. 新 21 点 (New 21 Game)](https://leetcode.cn/problems/new-21-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`滑动窗口`、`概率与统计`
>
> [力扣中文题面](https://leetcode.cn/problems/new-21-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/new-21-game/description/) | 源码：[JavaScript](./837%20New%2021%20Game.js) · [Go](./837%20New%2021%20Game.go) · [Rust](./837%20New%2021%20Game.rs)

## 题目描述

<p>爱丽丝参与一个大致基于纸牌游戏 <strong>“21点”</strong> 规则的游戏，描述如下：</p>

<p>爱丽丝以 <code>0</code> 分开始，并在她的得分少于 <code>k</code> 分时抽取数字。 抽取时，她从 <code>[1, maxPts]</code> 的范围中随机获得一个整数作为分数进行累计，其中 <code>maxPts</code> 是一个整数。 每次抽取都是独立的，其结果具有相同的概率。</p>

<p>当爱丽丝获得 <code>k</code> 分 <strong>或更多分</strong> 时，她就停止抽取数字。</p>

<p>爱丽丝的分数不超过 <code>n</code> 的概率是多少？</p>

<p>与实际答案误差不超过&nbsp;<code>10<sup>-5</sup></code> 的答案将被视为正确答案。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10, k = 1, maxPts = 10
<strong>输出：</strong>1.00000
<strong>解释：</strong>爱丽丝得到一张牌，然后停止。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 6, k = 1, maxPts = 10
<strong>输出：</strong>0.60000
<strong>解释：</strong>爱丽丝得到一张牌，然后停止。 在 10 种可能性中的 6 种情况下，她的得分不超过 6 分。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 21, k = 17, maxPts = 10
<strong>输出：</strong>0.73278
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= k &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= maxPts &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 $0$ 开始每次均匀加 $[1,\textit{maxPts}]$，达到 $k$ 停止，求点数不超过 $n$ 的概率。 $k,n\le 10^4$，按每次抽牌展开博弈树不可行，应对「当前点数」做记忆化。
>
> $\textit{dfs}(i)$ 为已有 $i$ 点时的成功概率。 $i\ge k$ 时停止并按是否 $\le n$ 返回； $i=k-1$ 可闭式算出。其余用相邻状态的差分把转移从 $O(\textit{maxPts})$ 降到 $O(1)$。

我们设计一个函数 $\textit{dfs}(i)$，表示当前分数为 $i$ 时，到最终停止抽取数字时，分数不超过 $n$ 的概率。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算方法如下：

- 如果 $i \ge k$，那么停止抽取数字，如果 $i \le n$，返回 $1$，否则返回 $0$；
- 否则，可以在 $[1,..\textit{maxPts}]$ 范围内抽取下一个数字 $j$，那么 $\textit{dfs}(i) = \frac{1}{\textit{maxPts}} \sum_{j=1}^{\textit{maxPts}} \textit{dfs}(i+j)$。

这里我们可以使用记忆化搜索来加速计算。

以上方法的时间复杂度为 $O(k \textit{maxPts})$，会超出时间限制，我们需要优化一下。

当 $i \lt k$ 时，以下等式成立：

$$
\begin{aligned}
\textit{dfs}(i) &= (\textit{dfs}(i + 1) + \textit{dfs}(i + 2) + \cdots + \textit{dfs}(i + \textit{maxPts})) / \ & (1)
\end{aligned}
$$

当 $i \lt k - 1$ 时，以下等式成立：

$$
\begin{aligned}
\textit{dfs}(i+1) &= (\textit{dfs}(i + 2) + \textit{dfs}(i + 3) + \cdots + \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts} & (2)
\end{aligned}
$$

因此，当 $i \lt k-1$ 时，我们将等式 $(1)$ 减去等式 $(2)$，得到：

$$
\begin{aligned}
\textit{dfs}(i) - \textit{dfs}(i+1) &= (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}
\end{aligned}
$$

即：

$$
\begin{aligned}
\textit{dfs}(i) &= \textit{dfs}(i + 1) + (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}
\end{aligned}
$$

如果 $i=k-1$，有：

$$
\begin{aligned}
\textit{dfs}(i) &= \textit{dfs}(k - 1) &= \textit{dfs}(k) + \textit{dfs}(k + 1) + \cdots + \textit{dfs}(k + \textit{maxPts} - 1) / \textit{maxPts} & (3)
\end{aligned}
$$

我们假设有 $i$ 个数不超过 $n$，那么 $k+i-1 \leq n$，又因为 $i\leq \textit{maxPts}$，所以 $i \leq \min(n-k+1, \textit{maxPts})$，因此等式 $(3)$ 可以写成：

$$
\begin{aligned}
\textit{dfs}(k-1) &= \min(n-k+1, \textit{maxPts}) / \textit{maxPts}
\end{aligned}
$$

综上所述，有以下状态转移方程：

$$
\begin{aligned}
\textit{dfs}(i) &= \begin{cases}
1, & i \geq k, i \leq n \\
0, & i \geq k, i \gt n \\
\min(n-k+1, \textit{maxPts}) / \textit{maxPts}, & i = k - 1 \\
\textit{dfs}(i + 1) + (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}, & i < k - 1
\end{cases}
\end{aligned}
$$

时间复杂度 $O(k + \textit{maxPts})$，空间复杂度 $O(k + \textit{maxPts})$。其中 $k$ 为最大分数。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> We add a uniform integer in $[1,\textit{maxPts}]$ until the total reaches $k$, and want the probability it is still $\le n$. Expanding every draw is impossible for $k,n\le 10^4$; memoize on the current total.
>
> $\textit{dfs}(i)$ is the success probability from total $i$. For $i\ge k$ we stop and test $i\le n$; $i=k-1$ has a closed form. Other states use a difference of neighbors so each transition is $O(1)$ instead of $O(\textit{maxPts})$.

We design a function $\textit{dfs}(i)$, which represents the probability that when the current score is $i$, the final score does not exceed $n$ when we stop drawing numbers. The answer is $\textit{dfs}(0)$.

The calculation method of function $\textit{dfs}(i)$ is as follows:

- If $i \ge k$, then we stop drawing numbers. If $i \le n$, return $1$, otherwise return $0$;
- Otherwise, we can draw the next number $j$ in the range $[1,..\textit{maxPts}]$, then $\textit{dfs}(i) = \frac{1}{\textit{maxPts}} \sum_{j=1}^{\textit{maxPts}} \textit{dfs}(i+j)$.

Here we can use memoized search to accelerate the calculation.

The time complexity of the above method is $O(k \textit{maxPts})$, which will exceed the time limit, so we need to optimize it.

When $i \lt k$, the following equation holds:

$$
\begin{aligned}
\textit{dfs}(i) &= (\textit{dfs}(i + 1) + \textit{dfs}(i + 2) + \cdots + \textit{dfs}(i + \textit{maxPts})) / \textit{maxPts} & (1)
\end{aligned}
$$

When $i \lt k - 1$, the following equation holds:

$$
\begin{aligned}
\textit{dfs}(i+1) &= (\textit{dfs}(i + 2) + \textit{dfs}(i + 3) + \cdots + \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts} & (2)
\end{aligned}
$$

Therefore, when $i \lt k-1$, we subtract equation $(2)$ from equation $(1)$ to get:

$$
\begin{aligned}
\textit{dfs}(i) - \textit{dfs}(i+1) &= (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}
\end{aligned}
$$

That is:

$$
\begin{aligned}
\textit{dfs}(i) &= \textit{dfs}(i + 1) + (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}
\end{aligned}
$$

If $i=k-1$, we have:

$$
\begin{aligned}
\textit{dfs}(i) &= \textit{dfs}(k - 1) = (\textit{dfs}(k) + \textit{dfs}(k + 1) + \cdots + \textit{dfs}(k + \textit{maxPts} - 1)) / \textit{maxPts} & (3)
\end{aligned}
$$

We assume there are $i$ numbers not exceeding $n$, then $k+i-1 \leq n$, and since $i\leq \textit{maxPts}$, we have $i \leq \min(n-k+1, \textit{maxPts})$, so equation $(3)$ can be written as:

$$
\begin{aligned}
\textit{dfs}(k-1) &= \min(n-k+1, \textit{maxPts}) / \textit{maxPts}
\end{aligned}
$$

In summary, we have the following state transition equation:

$$
\begin{aligned}
\textit{dfs}(i) &= \begin{cases}
1, & i \geq k, i \leq n \\
0, & i \geq k, i \gt n \\
\min(n-k+1, \textit{maxPts}) / \textit{maxPts}, & i = k - 1 \\
\textit{dfs}(i + 1) + (\textit{dfs}(i + 1) - \textit{dfs}(i + \textit{maxPts} + 1)) / \textit{maxPts}, & i < k - 1
\end{cases}
\end{aligned}
$$

The time complexity is $O(k + \textit{maxPts})$, and the space complexity is $O(k + \textit{maxPts})$, where $k$ is the maximum score.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, k, maxPts"]) --> A["边界 i ≥ k 时：若 i ≤ n 概率为 1 否则为 0"]
    A --> B["初值 f[k-1] = min(n - k + 1, maxPts) / maxPts"]
    B --> C["用相邻状态差分转移：f[i] = f[i+1] + (f[i+1]-f[i+1+maxPts])/maxPts"]
    C --> D{"记忆化逆推至起点 i = 0?"}
    D -->|"否"| C
    D -->|"是"| Z(["返回获胜概率 f[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[837 New 21 Game.js](./837%20New%2021%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/new-21-game/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} maxPts
 * @return {number}
 */
function new21Game(n, k, maxPts) {
    const f = Array(k).fill(0);
    const dfs = (i)=>{
        if (i >= k) {
            return i <= n ? 1 : 0;
        }
        if (i === k - 1) {
            return Math.min(n - k + 1, maxPts) / maxPts;
        }
        if (f[i] !== 0) {
            return f[i];
        }
        return f[i] = dfs(i + 1) + (dfs(i + 1) - dfs(i + maxPts + 1)) / maxPts;
    };
    return dfs(0);
}
```

### Go

> 源码：[837 New 21 Game.go](./837%20New%2021%20Game.go)

```go
// @desc see:https://leetcode.com/problems/new-21-game/description/

func new21Game(n int, k int, maxPts int) float64 {
	f := make([]float64, k)
	var dfs func(int) float64
	dfs = func(i int) float64 {
		if i >= k {
			if i <= n {
				return 1
			}
			return 0
		}
		if i == k-1 {
			return float64(min(n-k+1, maxPts)) / float64(maxPts)
		}
		if f[i] > 0 {
			return f[i]
		}
		f[i] = dfs(i+1) + (dfs(i+1)-dfs(i+maxPts+1))/float64(maxPts)
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[837 New 21 Game.rs](./837%20New%2021%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/new-21-game/description/

impl Solution {
    pub fn new21_game(n: i32, k: i32, max_pts: i32) -> f64 {
        let (n, k, max_pts) = (n as u16, k as u16, max_pts as u16);

        if k == 0 || max_pts <= n - k + 1 {
            1.0
        } else {
            let mut cache = vec![0.0; usize::from(k)];
            let split = usize::from(k.saturating_sub(max_pts));

            for i in (split..usize::from(k)).rev() {
                let sum = cache[i + 1..].iter().sum::<f64>() + f64::from((max_pts + 1 + i as u16 - k).min(n - k + 1));

                cache[i] = sum / f64::from(max_pts);
            }

            for i in (0..split).rev() {
                let sum = cache[i + 1..=i + usize::from(max_pts)].iter().sum::<f64>();

                cache[i] = sum / f64::from(max_pts);
            }

            cache[0]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #837](https://leetcode.cn/problems/new-21-game/description/) · [LeetCode #837](https://leetcode.com/problems/new-21-game/description/)。
