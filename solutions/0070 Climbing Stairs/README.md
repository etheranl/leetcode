# [70. 爬楼梯 (Climbing Stairs)](https://leetcode.cn/problems/climbing-stairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/climbing-stairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/climbing-stairs/description/) | 源码：[JavaScript](./70%20Climbing%20Stairs.js) · [Go](./70%20Climbing%20Stairs.go) · [Rust](./70%20Climbing%20Stairs.rs)

## 题目描述

<p>假设你正在爬楼梯。需要 <code>n</code>&nbsp;阶你才能到达楼顶。</p>

<p>每次你可以爬 <code>1</code> 或 <code>2</code> 个台阶。你有多少种不同的方法可以爬到楼顶呢？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>2
<strong>解释：</strong>有两种方法可以爬到楼顶。
1. 1 阶 + 1 阶
2. 2 阶</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>3
<strong>解释：</strong>有三种方法可以爬到楼顶。
1. 1 阶 + 1 阶 + 1 阶
2. 1 阶 + 2 阶
3. 2 阶 + 1 阶
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 45</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 到达第 $n$ 阶的最后一步只能是爬 $1$ 阶或 $2$ 阶，因此方案数满足 $f(n) = f(n-1) + f(n-2)$。若直接按此递归， $n \le 45$ 时同一子问题会被反复展开，时间无法接受。
>
> 这与斐波那契数列相同，自底向上递推即可避免重复计算。 $f[i]$ 只依赖于前两项，用两个变量滚动维护，即可在 $O(n)$ 时间、 $O(1)$ 额外空间内得到答案。

我们定义 $f[i]$ 表示爬到第 $i$ 阶楼梯的方法数，那么 $f[i]$ 可以由 $f[i - 1]$ 和 $f[i - 2]$ 转移而来，即：

$$
f[i] = f[i - 1] + f[i - 2]
$$

初始条件为 $f[0] = 1$， $f[1] = 1$，即爬到第 0 阶楼梯的方法数为 1，爬到第 1 阶楼梯的方法数也为 1。

答案即为 $f[n]$。

由于 $f[i]$ 只与 $f[i - 1]$ 和 $f[i - 2]$ 有关，因此我们可以只用两个变量 $a$ 和 $b$ 来维护当前的方法数，空间复杂度降低为 $O(1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The first idea is recursion: the last step is $1$ or $2$, so $f(n) = f(n-1) + f(n-2)$. $n \le 45$, and a naive recursion re-expands the same subproblems, which explodes.
>
> The bottleneck is overlap. This is the Fibonacci sequence, so we can compute it bottom-up.
>
> $f[i]$ depends only on the previous two terms, so two rolling variables suffice: $O(n)$ time and $O(1)$ extra space.

We define $f[i]$ to represent the number of ways to climb to the $i$-th step, then $f[i]$ can be transferred from $f[i - 1]$ and $f[i - 2]$, that is:

$$
f[i] = f[i - 1] + f[i - 2]
$$

The initial conditions are $f[0] = 1$ and $f[1] = 1$, that is, the number of ways to climb to the 0th step is 1, and the number of ways to climb to the 1st step is also 1.

The answer is $f[n]$.

Since $f[i]$ is only related to $f[i - 1]$ and $f[i - 2]$, we can use two variables $a$ and $b$ to maintain the current number of ways, reducing the space complexity to $O(1)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入楼梯阶数 n"]) --> A["初始化前两阶方案数 a = 1, b = 1"]
    A --> B["循环 i 从 2 到 n"]
    B --> C["状态转移计算新方案数 next = a + b"]
    C --> D["滚动更新 a = b, b = next"]
    D --> B
    B -->|"循环结束"| Z(["返回到达第 n 阶方案数 b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[70 Climbing Stairs.js](./70%20Climbing%20Stairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/climbing-stairs/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
};
```

### Go

> 源码：[70 Climbing Stairs.go](./70%20Climbing%20Stairs.go)

```go
// @desc see:https://leetcode.com/problems/climbing-stairs/description/

func climbStairs(n int) int {
	a, b := 0, 1
	for i := 0; i < n; i++ {
		a, b = b, a+b
	}
	return b
}
```

### Rust

> 源码：[70 Climbing Stairs.rs](./70%20Climbing%20Stairs.rs)

```rust
// @desc see:https://leetcode.com/problems/climbing-stairs/description/

impl Solution {
    pub fn climb_stairs(n: i32) -> i32 {
        let (mut p, mut q) = (1, 1);
        for i in 1..n {
            let t = p + q;
            p = q;
            q = t;
        }
        q
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #70](https://leetcode.cn/problems/climbing-stairs/description/) · [LeetCode #70](https://leetcode.com/problems/climbing-stairs/description/)。
