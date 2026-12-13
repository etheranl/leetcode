# [3958. 拆分到 1 的最小总代价 II (Minimum Cost to Split into Ones II) 🔒](https://leetcode.cn/problems/minimum-cost-to-split-into-ones-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-split-into-ones-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/) | 源码：[JavaScript](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.js) · [Go](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.go) · [Rust](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>在一次操作中，你可以将整数 <code>x</code> 拆分为两个正整数 <code>a</code> 和 <code>b</code>，使得 <code>a + b = x</code>。</p>

<p>此操作的代价是 <code>a * b</code>。</p>

<p>返回将整数 <code>n</code> 拆分为 <code>n</code> 个 1 所需的&nbsp;<strong>最小总代价</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方案为：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>x</code></th>
			<th style="border: 1px solid black;"><code>a</code></th>
			<th style="border: 1px solid black;"><code>b</code></th>
			<th style="border: 1px solid black;"><code>a + b</code></th>
			<th style="border: 1px solid black;"><code>a * b</code></th>
			<th style="border: 1px solid black;">代价</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，最小总代价为 <code>2 + 1 = 3</code>。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<div class="example-block">
<p>一种最优的操作方案为：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>x</code></th>
			<th style="border: 1px solid black;"><code>a</code></th>
			<th style="border: 1px solid black;"><code>b</code></th>
			<th style="border: 1px solid black;"><code>a + b</code></th>
			<th style="border: 1px solid black;"><code>a * b</code></th>
			<th style="border: 1px solid black;">代价</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，最小总代价为 <code>4 + 1 + 1 = 6</code>。</p>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> $n$ 达 $5\times 10^7$，任何按步模拟的分裂都会超时。每次把整数 $x$ 分成 $1$ 与 $x-1$ 的代价为 $x-1$，重复直到全为 $1$，总代价是 $1+2+\cdots+(n-1)$。
>
> 该策略给出闭式 $\dfrac{n(n-1)}{2}$。其它先拆成更均匀的两段并不会更小，因为每条 $1$ 最终都要被「付一次相邻差额」，总和不变。
>
> $O(1)$ 返回即可。

要使得成本最小，我们应该首先将 $n$ 拆分成 $1$ 和 $n - 1$，所需成本为 $n - 1$；然后将 $n - 1$ 拆分成 $1$ 和 $n - 2$，所需成本为 $n - 2$。依此类推，得到总成本为 $1 + 2 + \dots + (n - 1) = \frac{n \times (n - 1)}{2}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> $n$ reaches $5\times 10^7$, so any step-by-step splitting is too slow. Splitting $x$ into $1$ and $x-1$ costs $x-1$; repeating down to all ones sums $1+2+\cdots+(n-1)$.
>
> That strategy is the closed form $\dfrac{n(n-1)}{2}$. More balanced splits do not help: every final $1$ still pays a neighboring difference, and the total is unchanged.
>
> Return the formula in $O(1)$.

To minimize the cost, we should first split $n$ into $1$ and $n - 1$, which costs $n - 1$; then split $n - 1$ into $1$ and $n - 2$, which costs $n - 2$. Following this pattern, the total cost is accumulated as $1 + 2 + \dots + (n - 1) = \frac{n \times (n - 1)}{2}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["分析每次拆为两正数乘积之和不变量"]
    A --> B["总代价恒等于完全拆成 1 所需的累加和"]
    B --> C["套用闭式公式 n * (n - 1) / 2"]
    C --> Z(["O(1) 直接返回最小总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3958 Minimum Cost to Split into Ones II.js](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/
 */

function minCost(n) {
    return n * (n - 1) / 2;
}
```

### Go

> 源码：[3958 Minimum Cost to Split into Ones II.go](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/

func minCost(n int) int64 {
	return int64(n * (n - 1) / 2)
}
```

### Rust

> 源码：[3958 Minimum Cost to Split into Ones II.rs](./3958%20Minimum%20Cost%20to%20Split%20into%20Ones%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/

impl Solution {
    pub fn min_cost(n: i32) -> i64 {
        let n = n as i64;
        n * (n - 1) / 2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3958](https://leetcode.cn/problems/minimum-cost-to-split-into-ones-ii/description/) · [LeetCode #3958](https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/)。
