# [1230. 抛掷硬币 (Toss Strange Coins) 🔒](https://leetcode.cn/problems/toss-strange-coins/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`概率与统计`
>
> [力扣中文题面](https://leetcode.cn/problems/toss-strange-coins/description/) · [LeetCode 英文题面](https://leetcode.com/problems/toss-strange-coins/description/) · [源码文件](./1230%20Toss%20Strange%20Coins.js)

## 题目描述

<p>有一些不规则的硬币。在这些硬币中，<code>prob[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;枚硬币正面朝上的概率。</p>

<p>请对每一枚硬币抛掷&nbsp;<strong>一次</strong>，然后返回正面朝上的硬币数等于&nbsp;<code>target</code>&nbsp;的概率。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>prob = [0.4], target = 1
<strong>输出：</strong>0.40000
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>prob = [0.5,0.5,0.5,0.5,0.5], target = 0
<strong>输出：</strong>0.03125
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prob.length &lt;= 1000</code></li>
	<li><code>0 &lt;= prob[i] &lt;= 1</code></li>
	<li><code>0 &lt;= target&nbsp;</code><code>&lt;= prob.length</code></li>
	<li>如果答案与标准答案的误差在&nbsp;<code>10^-5</code>&nbsp;内，则被视为正确答案。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每枚硬币正面概率不同，求恰好 $\textit{target}$ 枚朝上的概率。 $n \le 1000$，枚举子集不可行。前 $i$ 枚中恰有 $j$ 枚朝上的概率只依赖前 $i-1$ 枚：第 $i$ 枚反面则 $j$ 不变，正面则由 $j-1$ 转移。
>
> 令 $f[i][j]$ 为该概率，初值 $f[0][0]=1$，按硬币顺序填表，答案为 $f[n][\textit{target}]$。二维表把独立试验的卷积展开成线性递推。

我们定义 $f[i][j]$ 表示前 $i$ 枚硬币中有 $j$ 枚正面朝上的概率，初始时 $f[0][0]=1$，答案即为 $f[n][\textit{target}]$。

考虑 $f[i][j]$，其中 $i \geq 1$，如果当前硬币反面朝上，那么 $f[i][j] = (1 - p) \times f[i - 1][j]$；如果当前硬币正面朝上，并且 $j \gt 0$，那么 $f[i][j] = p \times f[i - 1][j - 1]$。因此状态转移方程为：

$$
f[i][j] = \begin{cases}
(1 - p) \times f[i - 1][j], & j = 0 \\
(1 - p) \times f[i - 1][j] + p \times f[i - 1][j - 1], & j \gt 0
\end{cases}
$$

其中 $p$ 表示第 $i$ 枚硬币正面朝上的概率。

时间复杂度 $O(n \textit{target})$，空间复杂度 $O(n \textit{target})$。其中 $n$ 为硬币的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Coins have distinct heads probabilities; we want exactly $\textit{target}$ heads. $n \le 1000$ rules out subset enumeration. The probability of $j$ heads among the first $i$ coins depends only on the first $i-1$: tails keeps $j$, heads comes from $j-1$.
>
> Let $f[i][j]$ be that probability, with $f[0][0]=1$. Filling in coin order yields $f[n][\textit{target}]$. The table unrolls the convolution of independent trials.

Let $f[i][j]$ represent the probability of having $j$ coins facing up in the first $i$ coins, and initially $f[0][0]=1$. The answer is $f[n][\textit{target}]$.

Consider $f[i][j]$, where $i \geq 1$. If the current coin is facing down, then $f[i][j] = (1 - p) \times f[i - 1][j]$; If the current coin is facing up and $j \gt 0$, then $f[i][j] = p \times f[i - 1][j - 1]$. Therefore, the state transition equation is:

$$
f[i][j] = \begin{cases}
(1 - p) \times f[i - 1][j], & j = 0 \\
(1 - p) \times f[i - 1][j] + p \times f[i - 1][j - 1], & j \gt 0
\end{cases}
$$

where $p$ represents the probability of the $i$-th coin facing up.

The time complexity is $O(n \textit{target})$, and the space complexity is $O(n \textit{target})$, where $n$ is the number of coins.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正面概率数组 prob 与 target"]) --> A["初始化 DP 表 f[0][0] = 1"]
    A --> B["外层遍历硬币 i = 1..n，内层正面数 j = 0..target"]
    B --> C["第 i 枚反面贡献 f[i-1][j] * (1 - prob[i-1])"]
    C --> D["若 j 大于 0 累加正面贡献 f[i-1][j-1] * prob[i-1]"]
    D --> Z(["返回概率 f[n][target]"])
```

## 代码实现 / Implementation

> 源码：[1230 Toss Strange Coins.js](./1230%20Toss%20Strange%20Coins.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/toss-strange-coins/description/
 */

function probabilityOfHeads(prob, target) {
    const n = prob.length;
    const f = new Array(n + 1).fill(0).map(()=>new Array(target + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j <= target; ++j){
            f[i][j] = f[i - 1][j] * (1 - prob[i - 1]);
            if (j) {
                f[i][j] += f[i - 1][j - 1] * prob[i - 1];
            }
        }
    }
    return f[n][target];
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1230](https://leetcode.cn/problems/toss-strange-coins/description/) · [LeetCode #1230](https://leetcode.com/problems/toss-strange-coins/description/)。
