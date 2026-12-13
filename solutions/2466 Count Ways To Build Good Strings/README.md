# [2466. 统计构造好字符串的方案数 (Count Ways To Build Good Strings)](https://leetcode.cn/problems/count-ways-to-build-good-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-build-good-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-build-good-strings/description/) | 源码：[JavaScript](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.js) · [Go](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.go) · [Rust](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.rs)

## 题目描述

<p>给你整数&nbsp;<code>zero</code>&nbsp;，<code>one</code>&nbsp;，<code>low</code>&nbsp;和&nbsp;<code>high</code>&nbsp;，我们从空字符串开始构造一个字符串，每一步执行下面操作中的一种：</p>

<ul>
	<li>将&nbsp;<code>'0'</code>&nbsp;在字符串末尾添加&nbsp;<code>zero</code>&nbsp; 次。</li>
	<li>将&nbsp;<code>'1'</code>&nbsp;在字符串末尾添加&nbsp;<code>one</code>&nbsp;次。</li>
</ul>

<p>以上操作可以执行任意次。</p>

<p>如果通过以上过程得到一个 <strong>长度</strong>&nbsp;在&nbsp;<code>low</code> 和&nbsp;<code>high</code>&nbsp;之间（包含上下边界）的字符串，那么这个字符串我们称为&nbsp;<strong>好</strong>&nbsp;字符串。</p>

<p>请你返回满足以上要求的 <strong>不同</strong>&nbsp;好字符串数目。由于答案可能很大，请将结果对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>low = 3, high = 3, zero = 1, one = 1
<b>输出：</b>8
<b>解释：</b>
一个可能的好字符串是 "011" 。
可以这样构造得到："" -&gt; "0" -&gt; "01" -&gt; "011" 。
从 "000" 到 "111" 之间所有的二进制字符串都是好字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>low = 2, high = 3, zero = 1, one = 2
<b>输出：</b>5
<b>解释：</b>好字符串为 "00" ，"11" ，"000" ，"110" 和 "011" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= low&nbsp;&lt;= high&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= zero, one &lt;= low</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次追加 $\textit{zero}$ 个 $0$ 或 $\textit{one}$ 个 $1$，长度落在 $[\textit{low},\textit{high}]$ 即好串。 $\textit{high} \le 10^5$，令 $\textit{dfs}(i)$ 为已拼出长度 $i$ 时的方案：若 $i$ 已在区间内先计 $1$，再分支 $i+\textit{zero}$ 与 $i+\textit{one}$。越界为 $0$。

我们设计一个函数 $\textit{dfs}(i)$ 表示从第 $i$ 位开始构造的好字符串的个数，答案即为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i \gt \textit{high}$，返回 $0$；
- 如果 $\textit{low} \leq i \leq \textit{high}$，答案累加 $1$，然后 $i$ 之后既可以添加 $\textit{zero}$ 个 $0$，也可以添加 $\textit{one}$ 个 $1$，因此答案累加上 $\textit{dfs}(i + \textit{zero}) + \textit{dfs}(i + \textit{one})$。

过程中，我们需要对答案取模，并且可以使用记忆化搜索减少重复计算。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n = \textit{high}$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each step appends $\textit{zero}$ zeros or $\textit{one}$ ones; a string is good if its length lies in $[\textit{low},\textit{high}]$. With $\textit{high}\le 10^5$, $\textit{dfs}(i)$ is the number of ways after length $i$: count $1$ if $i$ is already in range, then add $\textit{dfs}(i+\textit{zero})$ and $\textit{dfs}(i+\textit{one})$.

We design a function $\textit{dfs}(i)$ to represent the number of good strings constructed starting from the $i$-th position. The answer is $\textit{dfs}(0)$.

The computation process of the function $\textit{dfs}(i)$ is as follows:

- If $i > \textit{high}$, return $0$;
- If $\textit{low} \leq i \leq \textit{high}$, increment the answer by $1$, then after $i$, we can add either $\textit{zero}$ number of $0$s or $\textit{one}$ number of $1$s. Therefore, the answer is incremented by $\textit{dfs}(i + \textit{zero}) + \textit{dfs}(i + \textit{one})$.

During the process, we need to take the modulus of the answer, and we can use memoization search to reduce redundant computations.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n = \textit{high}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 low、high、zero、one"]) --> A["初始化 DP 数组 f[0] = 1"]
    A --> B["遍历长度 i 从 1 到 high"]
    B --> C["若 i ≥ zero 则 f[i] 累加 f[i - zero]"]
    C --> D["若 i ≥ one 则 f[i] 累加 f[i - one] 并取模"]
    D -->|"继续遍历"| B
    B -->|"遍历结束"| E["累加 f[low..high] 区间之和并取模"]
    E --> Z(["返回好字符串方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2466 Count Ways To Build Good Strings.js](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-build-good-strings/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @param {number} zero
 * @param {number} one
 * @return {number}
 */
function countGoodStrings(low, high, zero, one) {
    const mod = 10 ** 9 + 7;
    const f = Array(high + 1).fill(0);
    f[0] = 1;

    for (let i = 1; i <= high; i++) {
        if (i >= zero) f[i] += f[i - zero];
        if (i >= one) f[i] += f[i - one];
        f[i] %= mod;
    }

    const ans = f.slice(low, high + 1).reduce((acc, cur) => acc + cur, 0);

    return ans % mod;
}
```

### Go

> 源码：[2466 Count Ways To Build Good Strings.go](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-ways-to-build-good-strings/description/

func countGoodStrings(low int, high int, zero int, one int) int {
	f := make([]int, high+1)
	for i := range f {
		f[i] = -1
	}
	const mod int = 1e9 + 7
	var dfs func(i int) int
	dfs = func(i int) int {
		if i > high {
			return 0
		}
		if f[i] != -1 {
			return f[i]
		}
		ans := 0
		if i >= low && i <= high {
			ans++
		}
		ans += dfs(i+zero) + dfs(i+one)
		ans %= mod
		f[i] = ans
		return ans
	}
	return dfs(0)
}
```

### Rust

> 源码：[2466 Count Ways To Build Good Strings.rs](./2466%20Count%20Ways%20To%20Build%20Good%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-ways-to-build-good-strings/description/

impl Solution {
    fn add(lhs: u32, rhs: u32) -> u32 {
        let result = lhs + rhs;

        result.checked_sub(1_000_000_007).unwrap_or(result)
    }

    pub fn count_good_strings(low: i32, high: i32, zero: i32, one: i32) -> i32 {
        let low = low.cast_unsigned() as usize;
        let high = high.cast_unsigned() as usize;
        let zero = zero.cast_unsigned() as usize;
        let one = one.cast_unsigned() as usize;
        let range_size = high - low + 1;
        let capacity = (zero.max(one) + 1).max(range_size).next_power_of_two();
        let mut cache = vec![0_u32; capacity].into_boxed_slice();
        let mask = capacity - 1;

        cache[0] = 1;

        for length in 1..=high {
            cache[length & mask] = Self::add(
                cache[length.wrapping_sub(zero) & mask],
                cache[length.wrapping_sub(one) & mask],
            );
        }

        let end = (high + 1) & mask;
        let start = end.wrapping_sub(range_size) & mask;

        let (init, window) = if end < start {
            (cache[..end].iter().copied().fold(0, Self::add), &cache[start..])
        } else {
            (0, &cache[start..end])
        };

        window.iter().copied().fold(init, Self::add) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2466](https://leetcode.cn/problems/count-ways-to-build-good-strings/description/) · [LeetCode #2466](https://leetcode.com/problems/count-ways-to-build-good-strings/description/)。
