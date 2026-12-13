# [3317. 安排活动的方案数 (Find the Number of Possible Ways for an Event)](https://leetcode.cn/problems/find-the-number-of-possible-ways-for-an-event/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-possible-ways-for-an-event/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/) | 源码：[JavaScript](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.js) · [Go](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.go) · [Rust](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.rs)

## 题目描述

<p>给你三个整数&nbsp;<code>n</code>&nbsp;，<code>x</code>&nbsp;和&nbsp;<code>y</code>&nbsp;。</p>

<p>一个活动总共有 <code>n</code>&nbsp;位表演者。每一位表演者会&nbsp;<strong>被安排</strong>&nbsp;到 <code>x</code>&nbsp;个节目之一，有可能有节目 <strong>没有</strong>&nbsp;任何表演者。</p>

<p>所有节目都安排完毕后，评委会给每一个 <strong>有表演者的</strong> 节目打分，分数是一个&nbsp;<code>[1, y]</code>&nbsp;之间的整数。</p>

<p>请你返回 <strong>总</strong>&nbsp;的活动方案数。</p>

<p>答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><b>注意</b>&nbsp;，如果两个活动满足以下条件 <strong>之一</strong>&nbsp;，那么它们被视为 <strong>不同</strong>&nbsp;的活动：</p>

<ul>
	<li><strong>存在</strong> 一个表演者在不同的节目中表演。</li>
	<li><strong>存在</strong> 一个节目的分数不同。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 1, x = 2, y = 3</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>表演者可以在节目 1 或者节目 2 中表演。</li>
	<li>评委可以给这唯一一个有表演者的节目打分 1 ，2 或者 3 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, x = 2, y = 1</span></p>

<p><b>输出：</b>32</p>

<p><strong>解释：</strong></p>

<ul>
	<li>每一位表演者被安排到节目 1 或者 2 。</li>
	<li>所有的节目分数都为 1 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, x = 3, y = 4</span></p>

<p><b>输出：</b>684</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, x, y &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 表演者分到至多 $x$ 个非空节目，每个节目再选 $y$ 种得分。 $n,x \le 1000$，可按「人数 $\times$ 已用节目数」递推。
>
> 第 $i$ 人要么加入已有 $j$ 个节目之一，要么开启一个新节目（尚余 $x-j+1$ 个空位）。两种选择互斥且覆盖全部划分。
>
> 处理完全部人后，对每个 $j$ 乘上 $y^j$，即为每个非空节目染色的方案，再对 $10^9+7$ 取模。

我们定义 $f[i][j]$ 表示前 $i$ 个表演者安排到 $j$ 个节目的方案数。初始时 $f[0][0] = 1$，其余 $f[i][j] = 0$。

对于 $f[i][j]$，其中 $1 \leq i \leq n$, $1 \leq j \leq x$，我们考虑第 $i$ 个表演者：

- 如果被安排到了一个已经有表演者的节目，一共有 $j$ 种选择，即 $f[i - 1][j] \times j$；
- 如果被安排到了一个没有表演者的节目，一共有 $x - (j - 1)$ 种选择，即 $f[i - 1][j - 1] \times (x - (j - 1))$。

所以状态转移方程为：

$$
f[i][j] = f[i - 1][j] \times j + f[i - 1][j - 1] \times (x - (j - 1))
$$

对于每个 $j$，一共有 $y^j$ 种选择，所以最终答案为：

$$
\sum_{j = 1}^{x} f[n][j] \times y^j
$$

注意，由于答案可能很大，我们需要对 $10^9 + 7$ 取模。

时间复杂度 $O(nx)$，空间复杂度 $O(nx)$。其中 $n$ 和 $x$ 分别为表演者的数量和节目的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Performers occupy at most $x$ nonempty stages, and each stage then chooses one of $y$ scores. With $n,x \le 1000$, we can DP on people versus stages used.
>
> Person $i$ either joins one of the $j$ existing stages or opens a new one among the $x-j+1$ unused stages. These cases partition every assignment.
>
> After $n$ people, each $j$ is multiplied by $y^j$ for the stage scores, and the sum is taken modulo $10^9+7$.

We define $f[i][j]$ to represent the number of ways to arrange the first $i$ performers into $j$ programs. Initially, $f[0][0] = 1$, and the rest $f[i][j] = 0$.

For $f[i][j]$, where $1 \leq i \leq n$ and $1 \leq j \leq x$, we consider the $i$-th performer:

- If the performer is assigned to a program that already has performers, there are $j$ choices, i.e., $f[i - 1][j] \times j$;
- If the performer is assigned to a program that has no performers, there are $x - (j - 1)$ choices, i.e., $f[i - 1][j - 1] \times (x - (j - 1))$.

So the state transition equation is:

$$
f[i][j] = f[i - 1][j] \times j + f[i - 1][j - 1] \times (x - (j - 1))
$$

For each $j$, there are $y^j$ choices, so the final answer is:

$$
\sum_{j = 1}^{x} f[n][j] \times y^j
$$

Note that since the answer can be very large, we need to take the modulo $10^9 + 7$.

The time complexity is $O(nx)$, and the space complexity is $O(nx)$, where $n$ and $x$ represent the number of performers and the number of programs, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n、节目上限 x、分数值 y"]) --> A["定义 f[i][j] 为前 i 人排入 j 个非空节目方案数，f[0][0] = 1"]
    A --> B["遍历 i = 1..n 与 j = 1..x"]
    B --> C["转移：加入旧节目 f[i-1][j]*j + 开新节目 f[i-1][j-1]*(x-j+1)"]
    C --> B
    B --> D["枚举最终非空节目数 j = 1..x"]
    D --> E["累加各节目选分方案 f[n][j] * y^j"]
    E --> Z(["对 10^9 + 7 取模返回总方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3317 Find the Number of Possible Ways for an Event.js](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
function numberOfWays(n, x, y) {
    const mod = BigInt(10 ** 9 + 7);
    const f = Array.from({
        length: n + 1
    }, ()=>Array(x + 1).fill(0n));
    f[0][0] = 1n;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= x; ++j){
            f[i][j] = (f[i - 1][j] * BigInt(j) + f[i - 1][j - 1] * BigInt(x - (j - 1))) % mod;
        }
    }
    let [ans, p] = [
        0n,
        1n
    ];
    for(let j = 1; j <= x; ++j){
        p = p * BigInt(y) % mod;
        ans = (ans + f[n][j] * p) % mod;
    }
    return Number(ans);
}
```

### Go

> 源码：[3317 Find the Number of Possible Ways for an Event.go](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/

func numberOfWays(n int, x int, y int) int {
	const mod int = 1e9 + 7
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, x+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		for j := 1; j <= x; j++ {
			f[i][j] = (f[i-1][j]*j%mod + f[i-1][j-1]*(x-(j-1))%mod) % mod
		}
	}
	ans, p := 0, 1
	for j := 1; j <= x; j++ {
		p = p * y % mod
		ans = (ans + f[n][j]*p%mod) % mod
	}
	return ans
}
```

### Rust

> 源码：[3317 Find the Number of Possible Ways for an Event.rs](./3317%20Find%20the%20Number%20of%20Possible%20Ways%20for%20an%20Event.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/

impl Solution {
    pub fn number_of_ways(n: i32, x: i32, y: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let x = x as usize;
        let y = y as i64;

        let mut f = vec![vec![0i64; x + 1]; n + 1];
        f[0][0] = 1;
        for i in 1..=n {
            for j in 1..=x {
                f[i][j] = (f[i - 1][j] * j as i64 % MOD
                    + f[i - 1][j - 1] * (x - (j - 1)) as i64 % MOD)
                    % MOD;
            }
        }

        let mut ans = 0i64;
        let mut p = 1i64;
        for j in 1..=x {
            p = p * y % MOD;
            ans = (ans + f[n][j] * p % MOD) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3317](https://leetcode.cn/problems/find-the-number-of-possible-ways-for-an-event/description/) · [LeetCode #3317](https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/)。
