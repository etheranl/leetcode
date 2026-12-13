# [1911. 最大交替子序列和 (Maximum Alternating Subsequence Sum)](https://leetcode.cn/problems/maximum-alternating-subsequence-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-alternating-subsequence-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-alternating-subsequence-sum/description/) | 源码：[JavaScript](./1911%20Maximum%20Alternating%20Subsequence%20Sum.js) · [Go](./1911%20Maximum%20Alternating%20Subsequence%20Sum.go) · [Rust](./1911%20Maximum%20Alternating%20Subsequence%20Sum.rs)

## 题目描述

<p>一个下标从 <strong>0</strong> 开始的数组的 <strong>交替和</strong> 定义为 <strong>偶数</strong> 下标处元素之 <strong>和</strong> 减去 <strong>奇数</strong> 下标处元素之 <strong>和</strong> 。</p>

<ul>
	<li>比方说，数组 <code>[4,2,5,3]</code> 的交替和为 <code>(4 + 5) - (2 + 3) = 4</code> 。</li>
</ul>

<p>给你一个数组 <code>nums</code> ，请你返回 <code>nums</code> 中任意子序列的 <strong>最大交替和</strong> （子序列的下标 <strong>重新</strong> 从 0 开始编号）。</p>

<ul>
</ul>

<p>一个数组的 <strong>子序列</strong> 是从原数组中删除一些元素后（也可能一个也不删除）剩余元素不改变顺序组成的数组。比方说，<code>[2,7,4]</code> 是 <code>[4,<strong>2</strong>,3,<strong>7</strong>,2,1,<strong>4</strong>]</code> 的一个子序列（加粗元素），但是 <code>[2,4,2]</code> 不是。</p>

<p> </p>

<p><b>示例 1：</b></p>

<pre><b>输入：</b>nums = [<strong>4</strong>,<strong>2</strong>,<strong>5</strong>,3]
<b>输出：</b>7
<b>解释：</b>最优子序列为 [4,2,5] ，交替和为 (4 + 5) - 2 = 7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [5,6,7,<strong>8</strong>]
<b>输出：</b>8
<b>解释：</b>最优子序列为 [8] ，交替和为 8 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [<strong>6</strong>,2,<strong>1</strong>,2,4,<strong>5</strong>]
<b>输出：</b>10
<b>解释：</b>最优子序列为 [6,1,5] ，交替和为 (6 + 5) - 1 = 10 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 交替和按子序列中的奇偶位置加减。枚举所有子序列为指数级； $n\le 10^5$ 必须线性递推。
>
> 记 $f[i]$ 为前 $i$ 个元素、末项处于奇数位（需减去）时的最大交替和， $g[i]$ 为末项处于偶数位（需加上）时的最大值。当前值 $x$ 要么接在另一奇偶之后，要么不选。
>
> 转移为 $f[i]=\max(g[i-1]-x,f[i-1])$， $g[i]=\max(f[i-1]+x,g[i-1])$，答案取二者在 $n$ 处的较大值。

我们定义 $f[i]$ 表示从前 $i$ 个元素中选出的子序列，且最后一个元素为奇数下标时的最大交替和，定义 $g[i]$ 表示从前 $i$ 个元素中选出的子序列，且最后一个元素为偶数下标时的最大交替和。初始时 $f[0] = g[0] = 0$。答案为 $\max(f[n], g[n])$。

我们考虑第 $i$ 个元素 $\textit{nums}[i - 1]$：

如果选取该元素且该元素为奇数下标，那么上一个元素必须为偶数下标，且只能从前 $i-1$ 个元素中选取，因此 $f[i] = g[i - 1] - \textit{nums}[i - 1]$；如果不选取该元素，那么 $f[i] = f[i - 1]$。

同理，如果选取该元素且该元素为偶数下标，那么上一个元素必须为奇数下标，且只能从前 $i-1$ 个元素中选取，因此 $g[i] = f[i - 1] + \textit{nums}[i - 1]$；如果不选取该元素，那么 $g[i] = g[i - 1]$。

综上，我们可以得到状态转移方程：

$$
\begin{aligned}
f[i] &= \max(g[i - 1] - \textit{nums}[i - 1], f[i - 1]) \\
g[i] &= \max(f[i - 1] + \textit{nums}[i - 1], g[i - 1])
\end{aligned}
$$

最终答案为 $\max(f[n], g[n])$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Enumerating subsequences is exponential. With $n\le 10^5$ we need a linear DP on the parity of the last chosen index.
>
> Let $f[i]$ be the best alternating sum of the first $i$ elements whose last pick sits on an odd slot (subtracted), and $g[i]$ the best whose last pick sits on an even slot (added). Element $x$ is either appended to the opposite parity or skipped.
>
> The recurrences are $f[i]=\max(g[i-1]-x,f[i-1])$ and $g[i]=\max(f[i-1]+x,g[i-1])$; the answer is the larger of $f[n]$ and $g[n]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化状态 f=0 (末项为正), g=0 (末项为负)"]
    A --> B["顺序遍历元素 x = nums[i]"]
    B --> C["滚动转移: nf = max(g + x, f), ng = max(f - x, g)"]
    C --> D["更新 f=nf, g=ng"]
    D --> E{"遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 max(f, g)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1911 Maximum Alternating Subsequence Sum.js](./1911%20Maximum%20Alternating%20Subsequence%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-alternating-subsequence-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAlternatingSum(nums) {
    const n = nums.length;
    const f = new Array(n + 1).fill(0);
    const g = f.slice();
    for(let i = 1; i <= n; ++i){
        f[i] = Math.max(g[i - 1] + nums[i - 1], f[i - 1]);
        g[i] = Math.max(f[i - 1] - nums[i - 1], g[i - 1]);
    }
    return Math.max(f[n], g[n]);
}
```

### Go

> 源码：[1911 Maximum Alternating Subsequence Sum.go](./1911%20Maximum%20Alternating%20Subsequence%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-alternating-subsequence-sum/description/

func maxAlternatingSum(nums []int) int64 {
	n := len(nums)
	f := make([]int, n+1)
	g := make([]int, n+1)
	for i, x := range nums {
		i++
		f[i] = max(g[i-1]-x, f[i-1])
		g[i] = max(f[i-1]+x, g[i-1])
	}
	return int64(max(f[n], g[n]))
}
```

### Rust

> 源码：[1911 Maximum Alternating Subsequence Sum.rs](./1911%20Maximum%20Alternating%20Subsequence%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-alternating-subsequence-sum/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>) -> i64 {
        let mut state = (0, 0);

        for num in nums {
            let num = i64::from(num);

            state = (state.0.max(state.1 + num), state.1.max(state.0 - num));
        }

        state.0.max(state.1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1911](https://leetcode.cn/problems/maximum-alternating-subsequence-sum/description/) · [LeetCode #1911](https://leetcode.com/problems/maximum-alternating-subsequence-sum/description/)。
