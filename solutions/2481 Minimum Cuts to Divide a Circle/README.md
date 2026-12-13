# [2481. 分割圆的最少切割次数 (Minimum Cuts to Divide a Circle)](https://leetcode.cn/problems/minimum-cuts-to-divide-a-circle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cuts-to-divide-a-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/) | 源码：[JavaScript](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.js) · [Go](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.go) · [Rust](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.rs)

## 题目描述

<p>圆内一个 <strong>有效切割</strong>&nbsp;，符合以下二者之一：</p>

<ul>
	<li>该切割是两个端点在圆上的线段，且该线段经过圆心。</li>
	<li>该切割是一端在圆心另一端在圆上的线段。</li>
</ul>

<p>一些有效和无效的切割如下图所示。</p>

<p><img alt="" src="./images/alldrawio.png" style="width: 450px; height: 174px;" /></p>

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，请你返回将圆切割成相等的&nbsp;<code>n</code>&nbsp;等分的&nbsp;<strong>最少</strong>&nbsp;切割次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/11drawio.png" style="width: 200px; height: 200px;" /></p>

<pre>
<b>输入：</b>n = 4
<b>输出：</b>2
<b>解释：</b>
上图展示了切割圆 2 次，得到四等分。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/22drawio.png" style="width: 200px; height: 201px;" /></p>

<pre>
<b>输入：</b>n = 3
<b>输出：</b>3
<strong>解释：</strong>
最少需要切割 3 次，将圆切成三等分。
少于 3 次切割无法将圆切成大小相等面积相同的 3 等分。
同时可以观察到，第一次切割无法将圆切割开。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 一刀是一条过圆心的直径方向。一块扇形不需要切割； $n$ 为奇数时没有两条半径共线，需要 $n$ 刀； $n$ 为偶数时可两两共线，只需 $n/2$ 刀。按奇偶分类即可。

- 当 $n=1$ 时，不需要切割，即切割次数为 $0$；
- 当 $n$ 为奇数时，不存在共线的情况，最少需要 $n$ 次切割；
- 当 $n$ 为偶数时，可以两两共线，最少需要 $\frac{n}{2}$ 次切割。

综上，可以得到：

$$
\textit{ans} = \begin{cases}
n, & n \gt 1 \text{ 且 } n \text{ 为奇数} \\
\frac{n}{2}, & n \text{ 为其它} \\
\end{cases}
$$

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> A cut is a line through the center. One piece needs none. An odd $n$ has no collinear opposite radii, so $n$ cuts; an even $n$ pairs them, so $n/2$. Branch on parity.

- When $n=1$, no cutting is needed, so the number of cuts is $0$;
- When $n$ is odd, there is no collinear situation, and at least $n$ cuts are needed;
- When $n$ is even, they can be collinear in pairs, and at least $\frac{n}{2}$ cuts are needed.

In summary, we can get:

$$
\textit{ans} = \begin{cases}
n, & n \gt 1 \text{ and } n \text{ is odd} \\
\frac{n}{2}, & n \text{ is even} \\
\end{cases}
$$

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等分份数 n"]) --> A{"n 等于 1?"}
    A -->|"是"| B(["无需切割，返回 0"])
    A -->|"否"| C{"n 为奇数?"}
    C -->|"是"| D(["无共线半径，返回 n"])
    C -->|"否"| Z(["可两两共线，返回 n / 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2481 Minimum Cuts to Divide a Circle.js](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function numberOfCuts(n) {
    return n > 1 && n & 1 ? n : n >> 1;
}
```

### Go

> 源码：[2481 Minimum Cuts to Divide a Circle.go](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/

func numberOfCuts(n int) int {
	if n > 1 && n%2 == 1 {
		return n
	}
	return n >> 1
}
```

### Rust

> 源码：[2481 Minimum Cuts to Divide a Circle.rs](./2481%20Minimum%20Cuts%20to%20Divide%20a%20Circle.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/

impl Solution {
    pub fn number_of_cuts(n: i32) -> i32 {
        if n > 1 && n % 2 == 1 {
            return n;
        }
        n >> 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2481](https://leetcode.cn/problems/minimum-cuts-to-divide-a-circle/description/) · [LeetCode #2481](https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/)。
