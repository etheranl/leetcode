# [276. 栅栏涂色 (Paint Fence) 🔒](https://leetcode.cn/problems/paint-fence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/paint-fence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paint-fence/description/) | 源码：[JavaScript](./276%20Paint%20Fence.js) · [Go](./276%20Paint%20Fence.go) · [Rust](./276%20Paint%20Fence.rs)

## 题目描述

<p>有 <code>k</code> 种颜色的涂料和一个包含 <code>n</code> 个栅栏柱的栅栏，请你按下述规则为栅栏设计涂色方案：</p>

<ul>
	<li>每个栅栏柱可以用其中 <strong>一种</strong> 颜色进行上色。</li>
	<li>相邻的栅栏柱 <strong>最多连续两个 </strong>颜色相同。</li>
</ul>

<p>给你两个整数 <code>k</code> 和 <code>n</code> ，返回所有有效的涂色 <strong>方案数</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/paintfenceex1.png" style="width: 507px; height: 313px;" />
<pre>
<strong>输入：</strong>n = 3, k = 2
<strong>输出：</strong>6
<strong>解释：</strong>所有的可能涂色方案如上图所示。注意，全涂红或者全涂绿的方案属于无效方案，因为相邻的栅栏柱 <strong>最多连续两个 </strong>颜色相同。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, k = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 7, k = 2
<strong>输出：</strong>42
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 50</code></li>
	<li><code>1 <= k <= 10<sup>5</sup></code></li>
	<li>题目数据保证：对于输入的 <code>n</code> 和 <code>k</code> ，其答案在范围 <code>[0, 2<sup>31</sup> - 1]</code> 内</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 至多连续两根同色，第 $i$ 根要么与前一根不同色，要么相同但前两根必须不同。
>
> 令 $f[i]$ 为末两根不同色的方案， $g[i]$ 为末两根同色： $f[i]=(f[i-1]+g[i-1])(k-1)$， $g[i]=f[i-1]$。

我们定义 $f[i]$ 表示表示 $[0..i]$ 的栅栏柱且最后两个栅栏柱颜色不同的涂色方法数，定义 $g[i]$ 表示表示 $[0..i]$ 的栅栏柱且最后两个栅栏柱颜色相同的涂色方法数。初始时 $f[0] = k$，而 $g[0] = 0$。

当 $i > 0$ 时，有如下状态转移方程：

$$
\begin{aligned}
f[i] & = (f[i - 1] + g[i - 1]) \times (k - 1) \\
g[i] & = f[i - 1]
\end{aligned}
$$

最终的答案即为 $f[n - 1] + g[n - 1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是栅栏的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> At most two adjacent posts share a color. Post $i$ is either a new color, or the same as $i-1$ provided $i-1$ differed from $i-2$.
>
> $f[i]$ counts endings with different last colors and $g[i]$ with the same: $f[i]=(f[i-1]+g[i-1])(k-1)$, $g[i]=f[i-1]$.

We define $f[i]$ to represent the number of ways to paint the fence posts from $[0..i]$ such that the last two posts have different colors, and $g[i]$ to represent the number of ways to paint the fence posts from $[0..i]$ such that the last two posts have the same color. Initially, $f[0] = k$ and $g[0] = 0$.

When $i > 0$, we have the following state transition equations:

$$
\begin{aligned}
f[i] & = (f[i - 1] + g[i - 1]) \times (k - 1) \\
g[i] & = f[i - 1]
\end{aligned}
$$

The final answer is $f[n - 1] + g[n - 1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of fence posts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入栅栏数 n 与颜色数 k"]) --> A["定义 f[i] 末两根异色, g[i] 末两根同色"]
    A --> B["初始化 f[0] = k, g[0] = 0"]
    B --> C["从 i = 1 到 n-1 递推状态"]
    C --> D["f[i] = (f[i-1] + g[i-1]) × (k - 1)"]
    D --> E["g[i] = f[i-1]"]
    E --> C
    C --> Z(["返回 f[n-1] + g[n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[276 Paint Fence.js](./276%20Paint%20Fence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paint-fence/description/
 */

function numWays(n, k) {
    const f = Array(n).fill(0);
    const g = Array(n).fill(0);
    f[0] = k;
    for(let i = 1; i < n; ++i){
        f[i] = (f[i - 1] + g[i - 1]) * (k - 1);
        g[i] = f[i - 1];
    }
    return f[n - 1] + g[n - 1];
}
```

### Go

> 源码：[276 Paint Fence.go](./276%20Paint%20Fence.go)

```go
// @desc see:https://leetcode.com/problems/paint-fence/description/

func numWays(n int, k int) int {
	f := make([]int, n)
	g := make([]int, n)
	f[0] = k
	for i := 1; i < n; i++ {
		f[i] = (f[i-1] + g[i-1]) * (k - 1)
		g[i] = f[i-1]
	}
	return f[n-1] + g[n-1]
}
```

### Rust

> 源码：[276 Paint Fence.rs](./276%20Paint%20Fence.rs)

```rust
// @desc see:https://leetcode.com/problems/paint-fence/description/

impl Solution {
    pub fn num_ways(n: i32, k: i32) -> i32 {
        if n == 0 || k == 0 {
            return 0;
        }
        if n == 1 {
            return k;
        }
        if k == 1 {
            return 1;
        }
        let mut same = k;
        let mut diff = k * (k - 1);
        for _ in 2..n {
            let t_same = same;
            let t_diff = diff;
            same = t_diff;
            diff = (t_same + t_diff) * (k - 1);
        }
        same + diff
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #276](https://leetcode.cn/problems/paint-fence/description/) · [LeetCode #276](https://leetcode.com/problems/paint-fence/description/)。
