# [3693. 爬楼梯 II (Climbing Stairs II)](https://leetcode.cn/problems/climbing-stairs-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/climbing-stairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/climbing-stairs-ii/description/) | 源码：[JavaScript](./3693%20Climbing%20Stairs%20II.js) · [Go](./3693%20Climbing%20Stairs%20II.go) · [Rust](./3693%20Climbing%20Stairs%20II.rs)

## 题目描述

<p>你正在爬一个有 <code>n + 1</code> 级台阶的楼梯，台阶编号从 <code>0</code> 到 <code>n</code>。</p>

<p>你还得到了一个长度为 <code>n</code> 的 <strong>下标从 1 开始</strong>&nbsp;的整数数组 <code>costs</code>，其中 <code>costs[i]</code> 是第 <code>i</code> 级台阶的成本。</p>

<p>从第 <code>i</code> 级台阶，你 <strong>只能</strong>&nbsp;跳到第 <code>i + 1</code>、<code>i + 2</code> 或 <code>i + 3</code> 级台阶。从第 <code>i</code> 级台阶跳到第 <code>j</code> 级台阶的成本定义为： <code>costs[j] + (j - i)<sup>2</sup></code></p>

<p>你从第 0 级台阶开始，初始 <code>cost = 0</code>。</p>

<p>返回到达第 <code>n</code> 级台阶所需的 <strong>最小</strong>&nbsp;总成本。</p>

<p>&nbsp;</p>

<p><strong><strong class="example">示例 1:</strong></strong></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">n = 4, costs = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><b>解释：</b></p>

<p>一个最优路径是 <code>0 → 1 → 2 → 4</code></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">跳跃</th>
			<th style="border: 1px solid black;">成本计算</th>
			<th style="border: 1px solid black;">成本</th>
		</tr>
	</tbody>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0 → 1</td>
			<td style="border: 1px solid black;"><code>costs[1] + (1 - 0)<sup>2</sup> = 1 + 1</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1 → 2</td>
			<td style="border: 1px solid black;"><code>costs[2] + (2 - 1)<sup>2</sup> = 2 + 1</code></td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2 → 4</td>
			<td style="border: 1px solid black;"><code>costs[4] + (4 - 2)<sup>2</sup> = 4 + 4</code></td>
			<td style="border: 1px solid black;">8</td>
		</tr>
	</tbody>
</table>

<p>因此，最小总成本为 <code>2 + 3 + 8 = 13</code></p>
</div>

<p><strong><strong class="example">示例 2:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, costs = [5,1,6,2]</span></p>

<p><span class="example-io"><b>输出：</b>11</span></p>

<p><strong>解释：</strong></p>

<p>一个最优路径是 <code>0 → 2 → 4</code></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">跳跃</th>
			<th style="border: 1px solid black;">成本计算</th>
			<th style="border: 1px solid black;">成本</th>
		</tr>
	</tbody>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0 → 2</td>
			<td style="border: 1px solid black;"><code>costs[2] + (2 - 0)<sup>2</sup> = 1 + 4</code></td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2 → 4</td>
			<td style="border: 1px solid black;"><code>costs[4] + (4 - 2)<sup>2</sup> = 2 + 4</code></td>
			<td style="border: 1px solid black;">6</td>
		</tr>
	</tbody>
</table>

<p>因此，最小总成本为 <code>5 + 6 = 11</code></p>
</div>

<p><strong><strong class="example">示例 3:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, costs = [9,8,3]</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><b>解释：</b></p>

<p>最优路径是 <code>0 → 3</code>，总成本 = <code>costs[3] + (3 - 0)<sup>2</sup> = 3 + 9 = 12</code></p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == costs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= costs[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从 $0$ 到 $n$，一步可跨 $1$、 $2$ 或 $3$ 级，到达 $i$ 另付 $\textit{costs}[i-1]$ 以及跨度平方。最优子结构成立，线性 DP 即可。
>
> $f[i]$ 为到达 $i$ 的最小代价。从 $i-3,i-2,i-1$ 转移，加上 $x+(i-j)^2$。
>
> $f[0]=0$，答案 $f[n]$。每级常数次转移。

我们定义 $f[i]$ 表示到达第 $i$ 级台阶所需的最小总成本，初始时 $f[0] = 0$，其余 $f[i] = +\infty$。

对于每一级台阶 $i$，我们可以从第 $i-1$ 级、第 $i-2$ 级或第 $i-3$ 级台阶跳跃过来，因此我们有以下状态转移方程：

$$
f[i] = \min_{j=i-3}^{i-1} (f[j] + \textit{costs}[i - 1] + (i - j)^2)
$$

其中 $\textit{costs}[i]$ 是第 $i$ 级台阶的成本， $(i - j)^2$ 是从第 $j$ 级台阶跳到第 $i$ 级台阶的跳跃成本。注意，我们需要确保 $j$ 不小于 $0$。

最终答案为 $f[n]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是台阶的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> From $0$ to $n$ a step may cover $1$, $2$, or $3$ stairs, paying $\textit{costs}[i-1]$ plus the squared span. Optimal substructure gives a linear DP.
>
> $f[i]$ is the cheapest way to reach $i$. Transfer from $i-3,i-2,i-1$ with cost $x+(i-j)^2$.
>
> $f[0]=0$ and the answer is $f[n]$. Each stair has a constant number of predecessors.

We define $f[i]$ as the minimum total cost required to reach the $i$-th stair, initially $f[0] = 0$, and all other $f[i] = +\infty$.

For each stair $i$, we can jump from the $(i-1)$-th, $(i-2)$-th, or $(i-3)$-th stair, so we have the following state transition equation:

$$
f[i] = \min_{j=i-3}^{i-1} (f[j] + \textit{costs}[i - 1] + (i - j)^2)
$$

Where $\textit{costs}[i]$ is the cost of the $i$-th stair, and $(i - j)^2$ is the jump cost from the $j$-th stair to the $i$-th stair. Note that we need to ensure $j$ is not less than $0$.

The final answer is $f[n]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of stairs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入台阶数 n 与数组 costs"]) --> A["初始化 DP 数组 f[0]=0, 其余为 +∞"]
    A --> B["枚举目标台阶 i = 1 到 n"]
    B --> C["枚举前驱 j ∈ [max(0, i-3), i-1]"]
    C --> D["转移 f[i] = min(f[i], f[j] + costs[i-1] + (i-j)^2)"]
    D --> E{"到达台阶 n?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最小总成本 f[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3693 Climbing Stairs II.js](./3693%20Climbing%20Stairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/climbing-stairs-ii/description/
 */

/**
 * @param {number} n
 * @param {number[]} costs
 * @return {number}
 */
function climbStairs(n, costs) {
    const inf = Number.MAX_SAFE_INTEGER / 2;
    const f = Array(n + 1).fill(inf);
    f[0] = 0;
    for(let i = 1; i <= n; ++i){
        const x = costs[i - 1];
        for(let j = Math.max(0, i - 3); j < i; ++j){
            f[i] = Math.min(f[i], f[j] + x + (i - j) * (i - j));
        }
    }
    return f[n];
}
```

### Go

> 源码：[3693 Climbing Stairs II.go](./3693%20Climbing%20Stairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/climbing-stairs-ii/description/

func climbStairs(n int, costs []int) int {
	const inf = int(1e9)
	f := make([]int, n+1)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0
	for i := 1; i <= n; i++ {
		x := costs[i-1]
		for j := max(0, i-3); j < i; j++ {
			f[i] = min(f[i], f[j]+x+(i-j)*(i-j))
		}
	}
	return f[n]
}
```

### Rust

> 源码：[3693 Climbing Stairs II.rs](./3693%20Climbing%20Stairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/climbing-stairs-ii/description/

impl Solution {
    pub fn climb_stairs(n: i32, costs: Vec<i32>) -> i32 {
        let n = n as usize;
        let inf = i32::MAX / 2;
        let mut f = vec![inf; n + 1];
        f[0] = 0;
        for i in 1..=n {
            let x = costs[i - 1];
            for j in (i.saturating_sub(3))..i {
                f[i] = f[i].min(f[j] + x + ((i - j) * (i - j)) as i32);
            }
        }
        f[n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3693](https://leetcode.cn/problems/climbing-stairs-ii/description/) · [LeetCode #3693](https://leetcode.com/problems/climbing-stairs-ii/description/)。
