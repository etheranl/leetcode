# [634. 寻找数组的错位排列 (Find the Derangement of An Array) 🔒](https://leetcode.cn/problems/find-the-derangement-of-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-derangement-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-derangement-of-an-array/description/) | 源码：[JavaScript](./634%20Find%20the%20Derangement%20of%20An%20Array.js) · [Go](./634%20Find%20the%20Derangement%20of%20An%20Array.go) · [Rust](./634%20Find%20the%20Derangement%20of%20An%20Array.rs)

## 题目描述

<p>在组合数学中，如果一个排列中所有元素都不在原先的位置上，那么这个排列就被称为 <strong>错位排列</strong> 。</p>

<p>给定一个从&nbsp;<code>1</code> 到 <code>n</code>&nbsp;升序排列的数组，返回&nbsp;<em><strong>不同的错位排列</strong> 的数量&nbsp;</em>。由于答案可能非常大，你只需要将答案对 <code>10<sup>9</sup>+7</code> <strong>取余</strong>&nbsp;输出即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 3
<strong>输出:</strong> 2
<strong>解释:</strong> 原始的数组为 [1,2,3]。两个错位排列的数组为 [2,3,1] 和 [3,1,2]。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 2
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 错排数 $!n$ 可用容斥直接写公式，但取模后除法不方便。递推更稳。
>
> 把 $1$ 放到位置 $j$ 后， $j$ 与 $1$ 互换或 $j$ 不回位置 $1$，得到 $f[i]=(i-1)(f[i-1]+f[i-2])$。线性扫到 $n$ 即可。

我们定义 $f[i]$ 表示长度为 $i$ 的数组的错位排列的数量。初始时 $f[0] = 1$, $f[1] = 0$。答案即为 $f[n]$。

对于长度为 $i$ 的数组，我们考虑将数字 $1$ 放在哪个位置，假设放在第 $j$ 个位置，这里有 $i-1$ 种选择，那么接下来数字 $j$ 可以有两种选择：

- 放在第 $1$ 个位置，那么剩下的 $i - 2$ 个位置可以有 $f[i - 2]$ 种错位排列，因此总共有 $(i - 1) \times f[i - 2]$ 种错位排列；
- 不放在第 $1$ 个位置，那么相当于转化为了长度为 $i - 1$ 的数组的错位排列，因此总共有 $(i - 1) \times f[i - 1]$ 种错位排列。

综上，我们有如下状态转移方程：

$$
f[i] = (i - 1) \times (f[i - 1] + f[i - 2])
$$

最终答案即为 $f[n]$。注意答案的取模操作。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The derangement count $!n$ has an inclusion-exclusion formula, but modular inversion is awkward. A recurrence is cleaner.
>
> After placing $1$ at $j$, either $j$ swaps back or not, giving $f[i]=(i-1)(f[i-1]+f[i-2])$. Fill the table up to $n$.

We define $f[i]$ as the number of derangement of an array of length $i$. Initially, $f[0] = 1$, $f[1] = 0$. The answer is $f[n]$.

For an array of length $i$, we consider where to place the number $1$. Suppose it is placed in the $j$-th position, where there are $i-1$ choices. Then, the number $j$ has two choices:

- Placed in the first position, then the remaining $i - 2$ positions have $f[i - 2]$ derangements, so there are a total of $(i - 1) \times f[i - 2]$ derangements;
- Not placed in the first position, which is equivalent to the derangement of an array of length $i - 1$, so there are a total of $(i - 1) \times f[i - 1]$ derangements.

In summary, we have the following state transition equation:

$$
f[i] = (i - 1) \times (f[i - 1] + f[i - 2])
$$

The final answer is $f[n]$. Note the modulo operation in the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组长度 n"]) --> A{"n ≤ 2?"}
    A -->|"是"| B(["直接返回 n - 1"])
    A -->|"否"| C["初始化 prev2 = 0, prev1 = 1"]
    C --> D{"遍历 i 从 3 到 n?"}
    D -->|"否"| Z(["返回错排数 prev1"])
    D -->|"是"| E["cur = (i - 1) × (prev1 + prev2) mod M"]
    E --> F["滚动更新 prev2 = prev1, prev1 = cur"]
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[634 Find the Derangement of An Array.js](./634%20Find%20the%20Derangement%20of%20An%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-derangement-of-an-array/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findDerangement = function(n) {
  const MOD = 1e9 + 7;
  if (n === 1) return 0;
  if (n === 2) return 1;

  let prev2 = 0;
  let prev1 = 1;
  for (let i = 3; i <= n; i++) {
    const current = ((i - 1) * (prev1 + prev2)) % MOD;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
};
```

### Go

> 源码：[634 Find the Derangement of An Array.go](./634%20Find%20the%20Derangement%20of%20An%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-derangement-of-an-array/description/

func findDerangement(n int) int {
	f := make([]int, n+1)
	f[0] = 1
	const mod = 1e9 + 7
	for i := 2; i <= n; i++ {
		f[i] = (i - 1) * (f[i-1] + f[i-2]) % mod
	}
	return f[n]
}
```

### Rust

> 源码：[634 Find the Derangement of An Array.rs](./634%20Find%20the%20Derangement%20of%20An%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-derangement-of-an-array/description/

impl Solution {
    pub fn find_derangement(n: i32) -> i32 {
        let n = n as usize;
        let mut dp = vec![0; n + 1];
        dp[0] = 1;
        dp[1] = 0;
        for i in 2..=n {
            dp[i] = (i - 1) * (dp[i - 1] + dp[i - 2]) % 1_000_000_007;
        }
        dp[n] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #634](https://leetcode.cn/problems/find-the-derangement-of-an-array/description/) · [LeetCode #634](https://leetcode.com/problems/find-the-derangement-of-an-array/description/)。
