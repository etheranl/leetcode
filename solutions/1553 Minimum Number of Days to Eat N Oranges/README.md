# [1553. 吃掉 N 个橘子的最少天数 (Minimum Number of Days to Eat N Oranges)](https://leetcode.cn/problems/minimum-number-of-days-to-eat-n-oranges/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-days-to-eat-n-oranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/) | 源码：[JavaScript](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.js) · [Go](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.go) · [Rust](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.rs)

## 题目描述

<p>厨房里总共有 <code>n</code>&nbsp;个橘子，你决定每一天选择如下方式之一吃这些橘子：</p>

<ul>
	<li>吃掉一个橘子。</li>
	<li>如果剩余橘子数 <code>n</code>&nbsp;能被 2 整除，那么你可以吃掉 <code>n/2</code> 个橘子。</li>
	<li>如果剩余橘子数&nbsp;<code>n</code>&nbsp;能被 3 整除，那么你可以吃掉 <code>2*(n/3)</code> 个橘子。</li>
</ul>

<p>每天你只能从以上 3 种方案中选择一种方案。</p>

<p>请你返回吃掉所有 <code>n</code>&nbsp;个橘子的最少天数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 10
<strong>输出：</strong>4
<strong>解释：</strong>你总共有 10 个橘子。
第 1 天：吃 1 个橘子，剩余橘子数 10 - 1 = 9。
第 2 天：吃 6 个橘子，剩余橘子数 9 - 2*(9/3) = 9 - 6 = 3。（9 可以被 3 整除）
第 3 天：吃 2 个橘子，剩余橘子数 3 - 2*(3/3) = 3 - 2 = 1。
第 4 天：吃掉最后 1 个橘子，剩余橘子数 1 - 1 = 0。
你需要至少 4 天吃掉 10 个橘子。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 6
<strong>输出：</strong>3
<strong>解释：</strong>你总共有 6 个橘子。
第 1 天：吃 3 个橘子，剩余橘子数 6 - 6/2 = 6 - 3 = 3。（6 可以被 2 整除）
第 2 天：吃 2 个橘子，剩余橘子数 3 - 2*(3/3) = 3 - 2 = 1。（3 可以被 3 整除）
第 3 天：吃掉剩余 1 个橘子，剩余橘子数 1 - 1 = 0。
你至少需要 3 天吃掉 6 个橘子。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 56
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2*10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每天可吃 $1$ 个，或在能整除时吃掉一半或三分之二。 $n$ 达 $2\times 10^9$，按剩余量递推的数组放不下，一路减一更不可行。
>
> 最优策略总是先吃掉 $n\bmod 2$ 或 $n\bmod 3$ 个，以便立刻除以 $2$ 或 $3$。因此 $\textit{dfs}(n)=1+\min(n\bmod 2+\textit{dfs}(\lfloor n/2\rfloor), n\bmod 3+\textit{dfs}(\lfloor n/3\rfloor))$。除法使状态沿 $n$ 迅速下降，记忆化后规模约 $O(\log^2 n)$。

根据题目描述，对于每个 $n$，我们可以选择三种方式之一：

1. 将 $n$ 减少 $1$；
2. 如果 $n$ 能被 $2$ 整除，将 $n$ 的值除以 $2$；
3. 如果 $n$ 能被 $3$ 整除，将 $n$ 的值除以 $3$。

因此，问题等价于求解通过上述三种方式，将 $n$ 减少到 $0$ 的最少天数。

我们设计一个函数 $\textit{dfs}(n)$，表示将 $n$ 减少到 $0$ 的最少天数。函数 $\textit{dfs}(n)$ 的执行过程如下：

1. 如果 $n < 2$，返回 $n$；
2. 否则，我们可以先通过 $n \bmod 2$ 次操作 $1$，将 $n$ 减少到 $2$ 的倍数，然后执行操作 $2$，将 $n$ 减少到 $n/2$；我们也可以先通过 $n \bmod 3$ 次操作 $1$，将 $n$ 减少到 $3$ 的倍数，然后执行操作 $3$，将 $n$ 减少到 $n/3$。我们选择上述两种方式中最少的一种，即 $1 + \min(n \bmod 2 + \textit{dfs}(n/2), n \bmod 3 + \textit{dfs}(n/3))$。

为了避免重复计算，我们使用记忆化搜索的方法，将已经计算过的 $\textit{dfs}(n)$ 的值存储在哈希表中。

时间复杂度 $O(\log^2 n)$，空间复杂度 $O(\log^2 n)$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each day we may eat one orange, or half / two-thirds when the count divides. $n$ reaches $2\times 10^9$, so a DP array over remainders does not fit, and decrementing one by one is hopeless.
>
> An optimum first eats $n\bmod 2$ or $n\bmod 3$ oranges so that a divide-by-two or divide-by-three is legal. Hence $\textit{dfs}(n)=1+\min(n\bmod 2+\textit{dfs}(\lfloor n/2\rfloor), n\bmod 3+\textit{dfs}(\lfloor n/3\rfloor))$. Division shrinks $n$ quickly; memoization keeps about $O(\log^2 n)$ states.

According to the problem description, for each $n$, we can choose one of three ways:

1. Decrease $n$ by $1$;
2. If $n$ can be divided by $2$, divide the value of $n$ by $2$;
3. If $n$ can be divided by $3$, divide the value of $n$ by $3$.

Therefore, the problem is equivalent to finding the minimum number of days to reduce $n$ to $0$ through the above three ways.

We design a function $\textit{dfs}(n)$, which represents the minimum number of days to reduce $n$ to $0$. The execution process of the function $\textit{dfs}(n)$ is as follows:

1. If $n < 2$, return $n$;
2. Otherwise, we can first reduce $n$ to a multiple of $2$ by $n \bmod 2$ operations of $1$, and then perform operation $2$ to reduce $n$ to $n/2$; we can also first reduce $n$ to a multiple of $3$ by $n \bmod 3$ operations of $1$, and then perform operation $3$ to reduce $n$ to $n/3$. We choose the minimum of the above two ways, that is, $1 + \min(n \bmod 2 + \textit{dfs}(n/2), n \bmod 3 + \textit{dfs}(n/3))$.

To avoid repeated calculations, we use the method of memoization search and store the calculated values of $\textit{dfs}(n)$ in a hash table.

The time complexity is $O(\log^2 n)$, and the space complexity is $O(\log^2 n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入橘子数 n"]) --> A{"n 小于 2?"}
    A -->|"是"| B(["直接返回 n"])
    A -->|"否"| C{"记忆化表 f 中已缓存 n?"}
    C -->|"是"| D(["返回缓存值 f[n]"])
    C -->|"否"| E["计算 1 + min(n%2 + dfs(n/2), n%3 + dfs(n/3))"]
    E --> F["存入 f[n] 并向上返回"]
    F --> Z(["输出最少天数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1553 Minimum Number of Days to Eat N Oranges.js](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minDays(n) {
    const f = {};
    const dfs = (n)=>{
        if (n < 2) {
            return n;
        }
        if (f[n] !== undefined) {
            return f[n];
        }
        f[n] = 1 + Math.min(n % 2 + dfs(n / 2 | 0), n % 3 + dfs(n / 3 | 0));
        return f[n];
    };
    return dfs(n);
}
```

### Go

> 源码：[1553 Minimum Number of Days to Eat N Oranges.go](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/

func minDays(n int) int {
	f := map[int]int{0: 0, 1: 1}
	var dfs func(int) int
	dfs = func(n int) int {
		if v, ok := f[n]; ok {
			return v
		}
		res := 1 + min(n%2+dfs(n/2), n%3+dfs(n/3))
		f[n] = res
		return res
	}
	return dfs(n)
}
```

### Rust

> 源码：[1553 Minimum Number of Days to Eat N Oranges.rs](./1553%20Minimum%20Number%20of%20Days%20to%20Eat%20N%20Oranges.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/

use std::collections::HashMap;

impl Solution {
    fn helper(cache: &mut HashMap<u32, u32>, n: u32) -> u32 {
        if n < 3 {
            n
        } else if let Some(&result) = cache.get(&n) {
            result
        } else {
            let result = (Self::helper(cache, n / 2) + n % 2).min(Self::helper(cache, n / 3) + n % 3) + 1;

            cache.insert(n, result);

            result
        }
    }

    pub fn min_days(n: i32) -> i32 {
        Self::helper(&mut HashMap::new(), n.cast_unsigned()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1553](https://leetcode.cn/problems/minimum-number-of-days-to-eat-n-oranges/description/) · [LeetCode #1553](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/)。
