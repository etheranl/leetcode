# [3183. 达到总和的方法数量 (The Number of Ways to Make the Sum) 🔒](https://leetcode.cn/problems/the-number-of-ways-to-make-the-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`筛法`、`混合背包`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-ways-to-make-the-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/description/) | 源码：[JavaScript](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.js) · [Go](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.go) · [Rust](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.rs)

## 题目描述

<p>给定 <strong>无限</strong> 数量的面值为 1，2，6 的硬币，并且&nbsp;<strong>只有</strong> 2 枚硬币面值为 4。</p>

<p>给定一个整数&nbsp;<code>n</code>&nbsp;，返回用你持有的硬币达到总和&nbsp;<code>n</code> 的方法数量。</p>

<p>因为答案可能会很大，将其 <strong>取模&nbsp;</strong><code>10<sup>9</sup>&nbsp;+ 7</code>。</p>

<p><strong>注意</strong>&nbsp;硬币的顺序并不重要，<code>[2, 2, 3]</code> 与&nbsp;<code>[2, 3, 2]</code>&nbsp;相同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 4</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>有四种组合：<code>[1, 1, 1, 1]</code>，<code>[1, 1, 2]</code>，<code>[2, 2]</code>，<code>[4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 12</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<p>注意&nbsp;<code>[4, 4, 4]</code>&nbsp;<strong>不是</strong> 一个有效的组合，因为我们无法使用 4 三次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>有四种组合：<code>[1, 1, 1, 1, 1]</code>，<code>[1, 1, 1, 2]</code>，<code>[1, 2, 2]</code>，<code>[1, 4]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（完全背包）

> **思考**
>
> 硬币为 $1,2,4,6$，其中 $4$ 最多用两枚。若四种面值一起完全背包，还要限制 $4$ 的件数。
>
> 先用无限制的 $1,2,6$ 做完全背包得到 $f[j]$，再用 $0/1/2$ 枚 $4$ 把 $f[n],f[n-4],f[n-8]$ 相加。
>
> 内层对金额升序更新以保证完全背包。取模后按 $n$ 是否达到 $4$ 或 $8$ 累加。

我们可以先忽略硬币 $4$，定义硬币数组 `coins = [1, 2, 6]`，然后使用完全背包的思想，定义 $f[j]$ 表示使用前 $i$ 种硬币凑成金额 $j$ 的方案数，初始时 $f[0] = 1$，然后我们遍历硬币数组 `coins`，对于每一种硬币 $x$，我们遍历 $x$ 到 $n$ 的金额，更新 $f[j] = f[j] + f[j - x]$。

最后 $f[n]$ 就是使用硬币 $1, 2, 6$ 凑成金额 $n$ 的方案数，然后如果 $n \geq 4$，我们考虑选择一个硬币 $4$，那么方案数就是 $f[n] + f[n - 4]$，如果 $n \geq 8$，我们再考虑选择两个硬币 $4$，那么方案数就是 $f[n] + f[n - 4] + f[n - 8]$。

注意答案的取模操作。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是金额。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Complete Knapsack)

> **Thinking**
>
> Coins are $1,2,4,6$ with at most two coins of $4$. A four-denomination knapsack would still need to cap $4$.
>
> Complete-knapsack $1,2,6$ into $f[j]$, then add the $0/1/2$ copies of $4$ as $f[n]+f[n-4]+f[n-8]$.
>
> The inner loop runs upward for an unbounded knapsack. Accumulate the extra terms when $n$ reaches $4$ or $8$, modulo $10^9+7$.

We can start by ignoring coin $4$, defining the coin array `coins = [1, 2, 6]`, and then using the idea of the complete knapsack problem. We define $f[j]$ as the number of ways to make up amount $j$ using the first $i$ types of coins, initially $f[0] = 1$. Then, we iterate through the coin array `coins`, and for each coin $x$, we iterate through amounts from $x$ to $n$, updating $f[j] = f[j] + f[j - x]$.

Finally, $f[n]$ is the number of ways to make up amount $n$ using coins $1, 2, 6$. Then, if $n \geq 4$, we consider choosing one coin $4$, so the number of ways becomes $f[n] + f[n - 4]$, and if $n \geq 8$, we consider choosing two coins $4$, so the number of ways becomes $f[n] + f[n - 4] + f[n - 8]$.

Note the modulus operation for the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the amount.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标金额 n"]) --> A["初始化 f[0] = 1, 其余为 0"]
    A --> B["对硬币 [1, 2, 6] 升序做完全背包转移"]
    B --> C["f[j] = (f[j] + f[j - x]) % mod"]
    C --> D["取用 0 枚硬币 4: ans = f[n]"]
    D --> E["若 n ≥ 4 累加 f[n-4], 若 n ≥ 8 再累加 f[n-8]"]
    E --> Z(["返回取模后的 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3183 The Number of Ways to Make the Sum.js](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/description/
 */

function numberOfWays(n) {
    const mod = 10 ** 9 + 7;
    const f = Array(n + 1).fill(0);
    f[0] = 1;
    for (const x of [
        1,
        2,
        6
    ]){
        for(let j = x; j <= n; ++j){
            f[j] = (f[j] + f[j - x]) % mod;
        }
    }
    let ans = f[n];
    if (n >= 4) {
        ans = (ans + f[n - 4]) % mod;
    }
    if (n >= 8) {
        ans = (ans + f[n - 8]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[3183 The Number of Ways to Make the Sum.go](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/description/

func numberOfWays(n int) int {
	const mod int = 1e9 + 7
	coins := []int{1, 2, 6}
	f := make([]int, n+1)
	f[0] = 1
	for _, x := range coins {
		for j := x; j <= n; j++ {
			f[j] = (f[j] + f[j-x]) % mod
		}
	}
	ans := f[n]
	if n >= 4 {
		ans = (ans + f[n-4]) % mod
	}
	if n >= 8 {
		ans = (ans + f[n-8]) % mod
	}
	return ans
}
```

### Rust

> 源码：[3183 The Number of Ways to Make the Sum.rs](./3183%20The%20Number%20of%20Ways%20to%20Make%20the%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/description/

impl Solution {
    pub fn number_of_ways(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let mut f = vec![0i64; n + 1];
        f[0] = 1;
        for x in [1usize, 2, 6] {
            for j in x..=n {
                f[j] = (f[j] + f[j - x]) % MOD;
            }
        }
        let mut ans = f[n];
        if n >= 4 {
            ans = (ans + f[n - 4]) % MOD;
        }
        if n >= 8 {
            ans = (ans + f[n - 8]) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3183](https://leetcode.cn/problems/the-number-of-ways-to-make-the-sum/description/) · [LeetCode #3183](https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/description/)。
