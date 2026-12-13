# [343. 整数拆分 (Integer Break)](https://leetcode.cn/problems/integer-break/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/integer-break/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integer-break/description/) | 源码：[JavaScript](./343%20Integer%20Break.js) · [Go](./343%20Integer%20Break.go) · [Rust](./343%20Integer%20Break.rs)

## 题目描述

<p>给定一个正整数&nbsp;<code>n</code>&nbsp;，将其拆分为 <code>k</code> 个 <strong>正整数</strong> 的和（&nbsp;<code>k &gt;= 2</code>&nbsp;），并使这些整数的乘积最大化。</p>

<p>返回 <em>你可以获得的最大乘积</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>n = 2
<strong>输出: </strong>1
<strong>解释: </strong>2 = 1 + 1, 1 × 1 = 1。</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入: </strong>n = 10
<strong>输出: </strong>36
<strong>解释: </strong>10 = 3 + 3 + 4, 3 ×&nbsp;3 ×&nbsp;4 = 36。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 58</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把 $n$ 拆成至少两个正整数使乘积最大。枚举有序拆分过多。最后一段为 $j$ 时，其余部分可不再拆或取已算最优。
>
> $f[i]=\max_j \max(f[i-j]\cdot j,\,(i-j)\cdot j)$。 $f[1]=1$，按 $i$ 递增填表，答案 $f[n]$。 $n\le 58$ 时 $O(n^2)$ 足够。

我们定义 $f[i]$ 表示正整数 $i$ 拆分后能获得的最大乘积，初始时 $f[1] = 1$。答案即为 $f[n]$。

考虑 $i$ 最后拆分出的数字 $j$，其中 $j \in [1, i)$。对于 $i$ 拆分出的数字 $j$，有两种情况：

1. 将 $i$ 拆分成 $i - j$ 和 $j$ 的和，不继续拆分，此时乘积为 $(i - j) \times j$；
2. 将 $i$ 拆分成 $i - j$ 和 $j$ 的和，继续拆分，此时乘积为 $f[i - j] \times j$。

因此，我们可以得到状态转移方程：

$$
f[i] = \max(f[i], f[i - j] \times j, (i - j) \times j) \quad (j \in [0, i))
$$

最后返回 $f[n]$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Split $n$ into at least two positives maximizing the product. Listing partitions is large. If the last part is $j$, the rest is either kept whole or already optimal.
>
> $f[i]=\max_j \max(f[i-j]\cdot j,\,(i-j)\cdot j)$ with $f[1]=1$. Fill by increasing $i$; the answer is $f[n]$. $n\le 58$ allows $O(n^2)$.

We define $f[i]$ as the maximum product that can be obtained by splitting the positive integer $i$, with an initial condition of $f[1] = 1$. The answer is $f[n]$.

Consider the last number $j$ split from $i$, where $j \in [1, i)$. For the number $j$ split from $i$, there are two cases:

1. Split $i$ into the sum of $i - j$ and $j$, without further splitting, where the product is $(i - j) \times j$;
2. Split $i$ into the sum of $i - j$ and $j$, and continue splitting, where the product is $f[i - j] \times j$.

Therefore, we can derive the state transition equation:

$$
f[i] = \max(f[i], f[i - j] \times j, (i - j) \times j) \quad (j \in [0, i))
$$

Finally, returning $f[n]$ will suffice.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A{"n ≤ 3?"}
    A -->|"是"| B(["返回 n - 1"])
    A -->|"否"| C["计算尽可能拆出的 3 的个数 threes = n / 3, rest = n % 3"]
    C --> D{"余数 rest 的值?"}
    D -->|"rest = 0"| E(["返回 3^threes"])
    D -->|"rest = 1"| F(["退一 3 凑 4, 返回 3^(threes-1) × 4"])
    D -->|"rest = 2"| G(["返回 3^threes × 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[343 Integer Break.js](./343%20Integer%20Break.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integer-break/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var integerBreak = function (n) {
  if (n <= 3) return n - 1;
  const threes = Math.floor(n / 3), rest = n % 3;
  if (rest === 0) return 3 ** threes;
  if (rest === 1) return 3 ** (threes - 1) * 4;
  return 3 ** threes * 2;
};
```

### Go

> 源码：[343 Integer Break.go](./343%20Integer%20Break.go)

```go
// @desc see:https://leetcode.com/problems/integer-break/description/

func integerBreak(n int) int {
	f := make([]int, n+1)
	f[1] = 1
	for i := 2; i <= n; i++ {
		for j := 1; j < i; j++ {
			f[i] = max(max(f[i], f[i-j]*j), (i-j)*j)
		}
	}
	return f[n]
}
```

### Rust

> 源码：[343 Integer Break.rs](./343%20Integer%20Break.rs)

```rust
// @desc see:https://leetcode.com/problems/integer-break/description/

impl Solution {
    pub fn integer_break(n: i32) -> i32 {
        let n = n as usize;
        let mut f = vec![0; n + 1];
        f[1] = 1;
        for i in 2..=n {
            for j in 1..i {
                f[i] = f[i].max(f[i - j] * j).max((i - j) * j);
            }
        }
        f[n] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #343](https://leetcode.cn/problems/integer-break/description/) · [LeetCode #343](https://leetcode.com/problems/integer-break/description/)。
