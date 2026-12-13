# [2147. 分隔长廊的方案数 (Number of Ways to Divide a Long Corridor)](https://leetcode.cn/problems/number-of-ways-to-divide-a-long-corridor/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-divide-a-long-corridor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/description/) | 源码：[JavaScript](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.js) · [Go](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.go) · [Rust](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.rs)

## 题目描述

<p>在一个图书馆的走廊里，有一些座位和装饰植物排成一列。给你一个下标从 <strong>0</strong>&nbsp;开始，长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>corridor</code>&nbsp;，它包含字母&nbsp;<code>'S'</code> 和&nbsp;<code>'P'</code>&nbsp;，其中每个&nbsp;<code>'S'</code>&nbsp;表示一个座位，每个&nbsp;<code>'P'</code>&nbsp;表示一株植物。</p>

<p>在下标 <code>0</code>&nbsp;的左边和下标 <code>n - 1</code>&nbsp;的右边 <strong>已经</strong>&nbsp;分别各放了一个屏风。你还需要额外放置一些屏风。每一个位置&nbsp;<code>i - 1</code> 和&nbsp;<code>i</code>&nbsp;之间（<code>1 &lt;= i &lt;= n - 1</code>），至多能放一个屏风。</p>

<p>请你将走廊用屏风划分为若干段，且每一段内都 <strong>恰好有两个座位</strong>&nbsp;，而每一段内植物的数目没有要求。可能有多种划分方案，如果两个方案中有任何一个屏风的位置不同，那么它们被视为 <strong>不同</strong> 方案。</p>

<p>请你返回划分走廊的方案数。由于答案可能很大，请你返回它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;的结果。如果没有任何方案，请返回&nbsp;<code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1.png" style="width: 410px; height: 199px;" /></p>

<pre>
<b>输入：</b>corridor = "SSPPSPS"
<b>输出：</b>3
<b>解释：</b>总共有 3 种不同分隔走廊的方案。
上图中黑色的竖线表示已经放置好的屏风。
上图每种方案中，每一段都恰好有 <strong>两个</strong>&nbsp;座位。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/2.png" style="width: 357px; height: 68px;" /></p>

<pre>
<b>输入：</b>corridor = "PPSPSP"
<b>输出：</b>1
<b>解释：</b>只有 1 种分隔走廊的方案，就是不放置任何屏风。
放置任何的屏风都会导致有一段无法恰好有 2 个座位。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/3.png" style="width: 115px; height: 68px;" /></p>

<pre>
<b>输入：</b>corridor = "S"
<b>输出：</b>0
<b>解释：</b>没有任何方案，因为总是有一段无法恰好有 2 个座位。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == corridor.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>corridor[i]</code>&nbsp;要么是&nbsp;<code>'S'</code>&nbsp;，要么是&nbsp;<code>'P'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每段恰好两把椅子，屏风插在相邻段之间的植物上。走廊很长，按位置决定是否在「已有两椅」时切开，有重叠子问题。
>
> 状态 $(i,k)$ 表示考虑到位置 $i$、当前段已有 $k$ 把椅子的方案数。遇到椅子则 $k$ 加一， $k>2$ 非法； $k=2$ 时可选择切开（ $k$ 归零）或继续。记忆化后状态数为 $O(n)$。
>
> 答案为 $\textit{dfs}(0,0)$。

我们设计一个函数 $\textit{dfs}(i, k)$，表示在走廊的第 $i$ 个位置，已经放置了 $k$ 个屏风的情况下，划分走廊的方案数。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, k)$ 的计算过程如下：

如果 $i \geq \textit{len}(\textit{corridor})$，表示已经遍历完了走廊，此时如果 $k = 2$，说明找到了一种划分走廊的方案，返回 $1$，否则返回 $0$；

否则，我们需要考虑当前位置 $i$ 的情况：

- 如果 $\textit{corridor}[i] = \text{'S'}$，表示当前位置是一个座位，我们将 $k$ 加 $1$；
- 如果 $k > 2$，表示当前位置放置的屏风数量超过了 $2$，返回 $0$；
- 否则，我们可以选择不放置屏风，即 $\textit{dfs}(i + 1, k)$；如果 $k = 2$，我们还可以选择放置屏风，即 $\textit{dfs}(i + 1, 0)$；我们将这两种情况的结果相加并取模 $10^9 + 7$，即 $\textit{ans} = (\textit{ans} + \textit{dfs}(i + 1, k)) \bmod \textit{mod}$。

最后，我们返回 $\textit{dfs}(0, 0)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是走廊的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each section must contain exactly two seats, and a divider may sit on plants between sections. The corridor is long; choosing whether to close a section after two seats yields overlapping subproblems.
>
> State $(i,k)$ is the number of ways at position $i$ with $k$ seats in the open section. A seat increments $k$; $k>2$ is invalid; when $k=2$ we may cut (reset $k$) or continue. Memoization makes the state space $O(n)$.
>
> Return $\textit{dfs}(0,0)$.

We design a function $\textit{dfs}(i, k)$, which represents the number of ways to partition the corridor at the $i$-th position, having already placed $k$ screens. Then the answer is $\textit{dfs}(0, 0)$.

The calculation process of the function $\textit{dfs}(i, k)$ is as follows:

If $i \geq \textit{len}(\textit{corridor})$, it means the corridor has been fully traversed. At this point, if $k = 2$, it indicates that a valid partitioning scheme has been found, so return $1$. Otherwise, return $0$.

Otherwise, we need to consider the situation at the current position $i$:

- If $\textit{corridor}[i] = \text{'S'}$, it means the current position is a seat, and we increment $k$ by $1$.
- If $k > 2$, it means the number of screens placed at the current position exceeds $2$, so return $0$.
- Otherwise, we can choose not to place a screen, i.e., $\textit{dfs}(i + 1, k)$. If $k = 2$, we can also choose to place a screen, i.e., $\textit{dfs}(i + 1, 0)$. We add the results of these two cases and take the result modulo $10^9 + 7$, i.e., $\textit{ans} = (\textit{ans} + \textit{dfs}(i + 1, k)) \bmod \textit{mod}$.

Finally, we return $\textit{dfs}(0, 0)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the corridor.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入走廊字符串 corridor (长 n) 与缓存 f[n][3]"]) --> A["定义 dfs(i, k): 到末尾时 k 等于 2 返 1 否则 0"]
    A --> B["遇椅子 S 令 k++, 若 k 大于 2 则非法返回 0"]
    B --> C{"当前段已累计两把椅子 (k 等于 2)?"}
    C -->|"是"| D["累计放屏风 dfs(i+1, 0) 与不放 dfs(i+1, 2)"]
    C -->|"否"| E["不放置屏风, 转移至 dfs(i+1, k)"]
    D --> Z(["从 dfs(0, 0) 取模并返回方案数"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2147 Number of Ways to Divide a Long Corridor.js](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/description/
 */

/**
 * @param {string} corridor
 * @return {number}
 */
function numberOfWays(corridor) {
    const n = corridor.length;
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n
    }, ()=>Array(3).fill(-1));
    const dfs = (i, k)=>{
        if (i >= n) {
            return k === 2 ? 1 : 0;
        }
        if (f[i][k] !== -1) {
            return f[i][k];
        }
        if (corridor[i] === 'S') {
            ++k;
        }
        if (k > 2) {
            return f[i][k] = 0;
        }
        f[i][k] = dfs(i + 1, k);
        if (k === 2) {
            f[i][k] = (f[i][k] + dfs(i + 1, 0)) % mod;
        }
        return f[i][k];
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[2147 Number of Ways to Divide a Long Corridor.go](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/description/

func numberOfWays(corridor string) int {
	n := len(corridor)
	f := make([][3]int, n)
	for i := range f {
		f[i] = [3]int{-1, -1, -1}
	}
	const mod = 1e9 + 7
	var dfs func(int, int) int
	dfs = func(i, k int) int {
		if i >= n {
			if k == 2 {
				return 1
			}
			return 0
		}
		if f[i][k] != -1 {
			return f[i][k]
		}
		if corridor[i] == 'S' {
			k++
		}
		if k > 2 {
			return 0
		}
		f[i][k] = dfs(i+1, k)
		if k == 2 {
			f[i][k] = (f[i][k] + dfs(i+1, 0)) % mod
		}
		return f[i][k]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[2147 Number of Ways to Divide a Long Corridor.rs](./2147%20Number%20of%20Ways%20to%20Divide%20a%20Long%20Corridor.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/description/

impl Solution {
    pub fn number_of_ways(corridor: String) -> i32 {
        let n: usize = corridor.len();
        let bytes = corridor.as_bytes();
        let modv: i32 = 1_000_000_007;

        let mut f = vec![vec![-1; 3]; n];

        fn dfs(
            i: usize,
            k: usize,
            n: usize,
            bytes: &[u8],
            f: &mut Vec<Vec<i32>>,
            modv: i32,
        ) -> i32 {
            if i >= n {
                return if k == 2 { 1 } else { 0 };
            }
            if f[i][k] != -1 {
                return f[i][k];
            }

            let mut nk = k;
            if bytes[i] == b'S' {
                nk += 1;
            }
            if nk > 2 {
                return 0;
            }

            let mut res = dfs(i + 1, nk, n, bytes, f, modv);
            if nk == 2 {
                res = (res + dfs(i + 1, 0, n, bytes, f, modv)) % modv;
            }

            f[i][k] = res;
            res
        }

        dfs(0, 0, n, bytes, &mut f, modv)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2147](https://leetcode.cn/problems/number-of-ways-to-divide-a-long-corridor/description/) · [LeetCode #2147](https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/description/)。
