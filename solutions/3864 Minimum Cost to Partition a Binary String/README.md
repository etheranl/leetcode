# [3864. 划分二进制字符串的最小费用 (Minimum Cost to Partition a Binary String)](https://leetcode.cn/problems/minimum-cost-to-partition-a-binary-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`分治`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-partition-a-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/) | 源码：[JavaScript](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.js) · [Go](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.go) · [Rust](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> 和两个整数 <code>encCost</code> 与 <code>flatCost</code>。</p>

<p>对于每个下标&nbsp;<code>i</code>，<code>s[i] = '1'</code> 表示第 <code>i</code>&nbsp;个元素是敏感的，而 <code>s[i] = '0'</code> 表示它不是敏感的。</p>

<p>该字符串必须被划分为 <strong>分段</strong>。最初，整个字符串形成一个单一的分段。</p>

<p>对于一个长度为 <code>L</code> 且包含 <code>X</code> 个敏感元素的分段:</p>

<ul>
	<li>如果 <code>X = 0</code>，费用为 <code>flatCost</code>。</li>
	<li>如果 <code>X &gt; 0</code>，费用为 <code>L * X * encCost</code>。</li>
</ul>

<p>如果一个分段具有 <strong>偶数长度</strong>，你可以将其拆分为两个长度 <strong>相等</strong> 的 <strong>连续分段</strong>，此次拆分的费用是所得分段的 <strong>费用之和</strong>。</p>

<p>返回一个整数，表示所有有效划分中的 <strong>最小可能总费用</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1010", encCost = 2, flatCost = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整个字符串 <code>s = "1010"</code> 长度为 4，包含 2 个敏感元素，费用为 <code>4 * 2 * 2 = 16</code>。</li>
	<li>由于长度为偶数，它可以被拆分为 <code>"10"</code> 和 <code>"10"</code>。每个分段长度为 2 且包含 1 个敏感元素，因此每个分段的费用为 <code>2 * 1 * 2 = 4</code>，总计 8。</li>
	<li>将两个分段继续拆分为四个单字符分段，得到 <code>"1"</code>、<code>"0"</code>、<code>"1"</code> 和 <code>"0"</code>。包含 <code>"1"</code> 的分段长度为 1 且恰好有一个敏感元素，费用为 <code>1 * 1 * 2 = 2</code>；而包含 <code>"0"</code> 的分段没有敏感元素，因此费用为 <code>flatCost = 1</code>。</li>
	<li>因此总费用为 <code>2 + 1 + 2 + 1 = 6</code>，这是最小可能的总费用。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1010", encCost = 3, flatCost = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整个字符串 <code>s = "1010"</code> 长度为 4，包含 2 个敏感元素，费用为 <code>4 * 2 * 3 = 24</code>。</li>
	<li>由于长度为偶数，它可以被拆分为两个分段 <code>"10"</code> 和 <code>"10"</code>。</li>
	<li>每个分段长度为 2 且包含一个敏感元素，因此每个分段费用为 <code>2 * 1 * 3 = 6</code>，总计 12，这是最小可能的总费用。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "00", encCost = 1, flatCost = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>s = "00"</code> 长度为 2 且不包含敏感元素，因此将其作为一个单一分段存储的费用为 <code>flatCost = 2</code>，这是最小可能的总费用。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
	<li><code>1 &lt;= encCost, flatCost &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 偶数长分段可对半切开，代价为子段代价之和；否则按敏感个数计费。 $n \le 10^5$，但切分树高度为对半，状态数线性。
>
> 一段的不拆代价只依赖长度与敏感个数，可用前缀和 $O(1)$ 求出。
>
> 递归比较「不拆」与「对半再递归」；区间由对半唯一确定，互不重叠，总状态 $O(n)$。
>
> 答案为整段 $[0,n)$ 的递归值。

我们定义一个函数 $\textit{dfs}(l, r)$，表示字符串 $s$ 的区间 $[l, r)$ 的最小费用。我们可以通过前缀和数组 $\textit{pre}$ 来计算区间 $[l, r)$ 中敏感元素的数量 $x$，从而计算出不进行拆分的费用。

函数 $\textit{dfs}(l, r)$ 的计算过程如下：

1. 计算区间 $[l, r)$ 中敏感元素的数量 $x$。
2. 计算不进行拆分的费用：如果 $x > 0$，费用为 $(r - l) \cdot x \cdot \textit{encCost}$；如果 $x = 0$，费用为 $\textit{flatCost}$。
3. 如果区间长度为偶数，我们可以尝试将其拆分为两个长度相等的连续分段，计算拆分后的费用 $\textit{dfs}(l, m) + \textit{dfs}(m, r)$，其中 $m = \frac{l + r}{2}$。 最后返回两者中的较小值。

答案即为 $\textit{dfs}(0, n)$，其中 $n$ 是字符串 $s$ 的长度。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> An even-length segment may split in half at cost equal to the two halves; otherwise we pay by sensitive count. $n \le 10^5$, yet the split tree is binary-halving, so there are linearly many intervals.
>
> The no-split cost of a segment depends only on length and sensitive count, available from a prefix sum in $O(1)$.
>
> Recurse by comparing no-split against the two halves. Halving determines each interval uniquely and they do not overlap, so $O(n)$ states.
>
> The answer is the value of $[0,n)$.

We define a function $\textit{dfs}(l, r)$ that represents the minimum cost for the interval $[l, r)$ of string $s$. We can use the prefix sum array $\textit{pre}$ to calculate the number of sensitive elements $x$ in the interval $[l, r)$, thereby computing the cost without splitting.

The calculation process of function $\textit{dfs}(l, r)$ is as follows:

1. Calculate the number of sensitive elements $x$ in the interval $[l, r)$.
2. Calculate the cost without splitting: if $x > 0$, the cost is $(r - l) \cdot x \cdot \textit{encCost}$; if $x = 0$, the cost is $\textit{flatCost}$.
3. If the interval length is even, we can try to split it into two consecutive segments of equal length, and calculate the cost after splitting as $\textit{dfs}(l, m) + \textit{dfs}(m, r)$, where $m = \frac{l + r}{2}$. Finally, return the smaller of the two values.

The answer is $\textit{dfs}(0, n)$, where $n$ is the length of string $s$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s, encCost, flatCost"]) --> A["计算字符 1 的前缀和数组 pre"]
    A --> B["定义分治递归 dfs(l, r)，用 pre 算区间内 1 的个数 x"]
    B --> C["计算不拆费用: x = 0 取 flatCost，否则 len × x × encCost"]
    C --> D{"区间长度 r - l 为偶数?"}
    D -->|"是"| E["对半切分为 dfs(l, mid) + dfs(mid, r) 并取较小费用"]
    D -->|"否"| F["直接保留不拆费用"]
    E --> Z(["返回 dfs(0, n) 作为最小总费用"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3864 Minimum Cost to Partition a Binary String.js](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/
 */

/**
 * @param {string} s
 * @param {number} encCost
 * @param {number} flatCost
 * @return {number}
 */
function minCost(s, encCost, flatCost) {
    const n = s.length;
    const pre = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        pre[i] = pre[i - 1] + Number(s[i - 1]);
    }
    const dfs = (l, r)=>{
        const x = pre[r] - pre[l];
        let res = x ? (r - l) * x * encCost : flatCost;
        if ((r - l) % 2 === 0) {
            const m = l + r >> 1;
            res = Math.min(res, dfs(l, m) + dfs(m, r));
        }
        return res;
    };
    return dfs(0, n);
}
```

### Go

> 源码：[3864 Minimum Cost to Partition a Binary String.go](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/

func minCost(s string, encCost int, flatCost int) int64 {
	n := len(s)
	pre := make([]int, n+1)

	for i := 1; i <= n; i++ {
		pre[i] = pre[i-1] + int(s[i-1]-'0')
	}

	var dfs func(int, int) int64
	dfs = func(l, r int) int64 {
		x := pre[r] - pre[l]

		var res int64
		if x != 0 {
			res = int64(r-l) * int64(x) * int64(encCost)
		} else {
			res = int64(flatCost)
		}

		if (r-l)%2 == 0 {
			m := (l + r) / 2
			res = min(res, dfs(l, m)+dfs(m, r))
		}

		return res
	}

	return dfs(0, n)
}
```

### Rust

> 源码：[3864 Minimum Cost to Partition a Binary String.rs](./3864%20Minimum%20Cost%20to%20Partition%20a%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/

impl Solution {
    pub fn min_cost(s: String, enc_cost: i32, flat_cost: i32) -> i64 {
        let n = s.len();
        let mut pre = vec![0i64; n + 1];
        for (i, &b) in s.as_bytes().iter().enumerate() {
            pre[i + 1] = pre[i] + (b - b'0') as i64;
        }

        fn dfs(l: usize, r: usize, pre: &[i64], enc: i64, flat: i64) -> i64 {
            let x = pre[r] - pre[l];
            let mut res = if x != 0 {
                (r - l) as i64 * x * enc
            } else {
                flat
            };
            if (r - l) % 2 == 0 {
                let m = (l + r) / 2;
                res = res.min(dfs(l, m, pre, enc, flat) + dfs(m, r, pre, enc, flat));
            }
            res
        }

        dfs(0, n, &pre, enc_cost as i64, flat_cost as i64)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3864](https://leetcode.cn/problems/minimum-cost-to-partition-a-binary-string/description/) · [LeetCode #3864](https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/)。
