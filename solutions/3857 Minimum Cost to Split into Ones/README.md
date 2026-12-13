# [3857. 拆分到 1 的最小总代价 (Minimum Cost to Split into Ones)](https://leetcode.cn/problems/minimum-cost-to-split-into-ones/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-split-into-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/) | 源码：[JavaScript](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.js) · [Go](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.go) · [Rust](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>在一次操作中，你可以将整数 <code>x</code> 拆分为两个正整数 <code>a</code> 和 <code>b</code>，使得 <code>a + b = x</code>。</p>

<p>此操作的代价是 <code>a * b</code>。</p>

<p>返回将整数 <code>n</code> 拆分为 <code>n</code> 个 1 所需的<strong>最小总代价</strong>。</p>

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
	<li><code>1 &lt;= n &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 把 $n$ 拆成两个正整数 $a+b=n$，代价 $a \cdot b$，直至全为 $1$，求最小总代价。 $n \le 500$，可 DP，但最优拆法有闭式。
>
> 代价 $a(n-a)$ 在 $a=1$ 时最小。每次剥一个 $1$，剩下 $n-1,n-2,\ldots,2$。
>
> 总代价为 $1+2+\cdots+(n-1)=n(n-1)/2$。
>
> 无需搜索其余拆分。

要使得代价最小，我们首先要将 $n$ 拆分成 $1$ 和 $n-1$，代价为 $1 \cdot (n-1) = n-1$。接下来，我们将 $n-1$ 拆分成 $1$ 和 $n-2$，代价为 $1 \cdot (n-2) = n-2$。

继续这个过程，直到我们将 $2$ 拆分成 $1$ 和 $1$，代价为 $1 \cdot 1 = 1$。因此，总代价为 $(n-1) + (n-2) + \ldots + 2 + 1 = \frac{n(n-1)}{2}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Math

> **Thinking**
>
> Split $n$ into $a+b=n$ at cost $a \cdot b$ until everything is $1$, minimizing total cost. $n \le 500$ allows DP, but the optimum is closed-form.
>
> The product $a(n-a)$ is minimized at $a=1$. Always peel off a $1$, leaving $n-1,n-2,\ldots,2$.
>
> The total is $1+2+\cdots+(n-1)=n(n-1)/2$.
>
> Other splits need not be searched.

To minimize the total cost, we first split $n$ into $1$ and $n-1$, with a cost of $1 \cdot (n-1) = n-1$. Next, we split $n-1$ into $1$ and $n-2$, with a cost of $1 \cdot (n-2) = n-2$.

We continue this process until we split $2$ into $1$ and $1$, with a cost of $1 \cdot 1 = 1$. Therefore, the total cost is $(n-1) + (n-2) + \ldots + 2 + 1 = \frac{n(n-1)}{2}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["每步拆为 1 与当前值减 1 可使乘积代价最小"]
    A --> B["各步代价依次为 n-1, n-2 直到 1"]
    B --> C["套用等差数列求和公式 n × (n - 1) / 2"]
    C --> Z(["返回最小总拆分代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3857 Minimum Cost to Split into Ones.js](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minCost(n) {
    return n * (n - 1) >> 1;
}
```

### Go

> 源码：[3857 Minimum Cost to Split into Ones.go](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/

func minCost(n int) int {
	return n * (n - 1) / 2
}
```

### Rust

> 源码：[3857 Minimum Cost to Split into Ones.rs](./3857%20Minimum%20Cost%20to%20Split%20into%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/

impl Solution {
    pub fn min_cost(n: i32) -> i32 {
        let n = n.cast_unsigned();

        (n * (n - 1) / 2).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3857](https://leetcode.cn/problems/minimum-cost-to-split-into-ones/description/) · [LeetCode #3857](https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/)。
