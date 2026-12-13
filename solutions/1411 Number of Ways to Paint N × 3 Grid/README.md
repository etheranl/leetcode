# [1411. 给 N x 3 网格图涂色的方案数 (Number of Ways to Paint N × 3 Grid)](https://leetcode.cn/problems/number-of-ways-to-paint-n-3-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`、`图的着色`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-paint-n-3-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/description/) | 源码：[JavaScript](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.js) · [Go](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.go) · [Rust](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.rs)

## 题目描述

<p>你有一个 <code>n x 3</code>&nbsp;的网格图 <code>grid</code>&nbsp;，你需要用 <strong>红，黄，绿</strong>&nbsp;三种颜色之一给每一个格子上色，且确保相邻格子颜色不同（也就是有相同水平边或者垂直边的格子颜色不同）。</p>

<p>给你网格图的行数 <code>n</code>&nbsp;。</p>

<p>请你返回给&nbsp;<code>grid</code>&nbsp;涂色的方案数。由于答案可能会非常大，请你返回答案对&nbsp;<code>10^9 + 7</code>&nbsp;取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>12
<strong>解释：</strong>总共有 12 种可行的方法：
<img alt="" src="./images/e1.png" style="height: 289px; width: 450px;">
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>54
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 3
<strong>输出：</strong>246
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 7
<strong>输出：</strong>106494
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>n = 5000
<strong>输出：</strong>30228214
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>grid[i].length == 3</code></li>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 每格 $3$ 色且相邻不同色， $n\le 5000$，直接给整张网格染色是 $3^{3n}$ 量级。一行仅三格，合法染色可按对称性分成两类： $010$ 型（两色）与 $012$ 型（三色）。
>
> 统计两类各自能转移到下一行的方案数，得到 $g_0=3f_0+2f_1$、 $g_1=2f_0+2f_1$。第一行两类各 $6$ 种，递推 $n-1$ 步后求和即可。

把每一行所有可能的状态进行分类。根据对称性原理，当一行只有 $3$ 个元素时，所有合法状态分类为 $010$ 型以及 $012$ 型。

- 当状态为 $010$ 型时：下一行可能的状态为 $101$, $102$, $121$, $201$, $202$。这 $5$ 个状态可归纳为 $3$ 个 $010$ 型，以及 $2$ 个 $012$ 型。
- 当状态为 $012$ 型时：下一行可能的状态为 $101$, $120$, $121$, $201$。这 $4$ 个状态可归纳为 $2$ 个 $010$ 型，以及 $2$ 个 $012$ 型。

综上所述，可以得到 $\textit{newf0} = 3 \times \textit{f0} + 2 \times \textit{f1}$, $\textit{newf1} = 2 \times \textit{f0} + 2 \times \textit{f1}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是网格的行数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Three colors with adjacent cells different and $n\le 5000$ make coloring the whole grid infeasible. A row of three cells falls into two symmetry classes: type $010$ (two colors) and type $012$ (three colors).
>
> Counting successors yields $g_0=3f_0+2f_1$ and $g_1=2f_0+2f_1$. Both classes start at $6$; after $n-1$ transitions their sum is the answer.

We classify all possible states for each row. According to the principle of symmetry, when a row only has $3$ elements, all legal states are classified as: $010$ type, $012$ type.

- When the state is $010$ type: The possible states for the next row are: $101$, $102$, $121$, $201$, $202$. These $5$ states can be summarized as $3$ $010$ types and $2$ $012$ types.
- When the state is $012$ type: The possible states for the next row are: $101$, $120$, $121$, $201$. These $4$ states can be summarized as $2$ $010$ types and $2$ $012$ types.

In summary, we can get: $\textit{newf0} = 3 \times \textit{f0} + 2 \times \textit{f1}$, $\textit{newf1} = 2 \times \textit{f0} + 2 \times \textit{f1}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of rows in the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格行数 n"]) --> A["初始化第 1 行：010型 f0 = 6，012型 f1 = 6"]
    A --> B["从第 2 行循环递推到第 n 行"]
    B --> C["计算 g0 = (3 × f0 + 2 × f1) mod M"]
    C --> D["计算 g1 = (2 × f0 + 2 × f1) mod M"]
    D --> E["更新 f0 = g0，f1 = g1"]
    E --> F{"是否完成 n - 1 次转移?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 (f0 + f1) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1411 Number of Ways to Paint N × 3 Grid.js](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function numOfWays(n) {
    const mod = 10 ** 9 + 7;
    let f0 = 6;
    let f1 = 6;
    for(let i = 1; i < n; i++){
        const g0 = (3 * f0 + 2 * f1) % mod;
        const g1 = (2 * f0 + 2 * f1) % mod;
        f0 = g0;
        f1 = g1;
    }
    return (f0 + f1) % mod;
}
```

### Go

> 源码：[1411 Number of Ways to Paint N × 3 Grid.go](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/description/

func numOfWays(n int) int {
	mod := int(1e9) + 7
	f0, f1 := 6, 6
	for n > 1 {
		n--
		g0 := (f0*3 + f1*2) % mod
		g1 := (f0*2 + f1*2) % mod
		f0, f1 = g0, g1
	}
	return (f0 + f1) % mod
}
```

### Rust

> 源码：[1411 Number of Ways to Paint N × 3 Grid.rs](./1411%20Number%20of%20Ways%20to%20Paint%20N%20%C3%97%203%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/description/

impl Solution {
    pub fn num_of_ways(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f0: i64 = 6;
        let mut f1: i64 = 6;

        for _ in 0..n - 1 {
            let g0 = (3 * f0 + 2 * f1) % MOD;
            let g1 = (2 * f0 + 2 * f1) % MOD;
            f0 = g0;
            f1 = g1;
        }

        ((f0 + f1) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1411](https://leetcode.cn/problems/number-of-ways-to-paint-n-3-grid/description/) · [LeetCode #1411](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/description/)。
