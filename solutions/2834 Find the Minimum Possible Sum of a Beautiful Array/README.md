# [2834. 找出美丽数组的最小和 (Find the Minimum Possible Sum of a Beautiful Array)](https://leetcode.cn/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/) | 源码：[JavaScript](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.js) · [Go](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.go) · [Rust](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.rs)

## 题目描述

<p>给你两个正整数：<code>n</code> 和 <code>target</code> 。</p>

<p>如果数组 <code>nums</code> 满足下述条件，则称其为 <strong>美丽数组</strong> 。</p>

<ul>
	<li><code>nums.length == n</code>.</li>
	<li><code>nums</code> 由两两互不相同的正整数组成。</li>
	<li>在范围 <code>[0, n-1]</code> 内，<strong>不存在 </strong>两个 <strong>不同</strong> 下标 <code>i</code> 和 <code>j</code> ，使得 <code>nums[i] + nums[j] == target</code> 。</li>
</ul>

<p>返回符合条件的美丽数组所可能具备的 <strong>最小</strong> 和，并对结果进行取模 <code>10<sup>9</sup>&nbsp;+ 7</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2, target = 3
<strong>输出：</strong>4
<strong>解释：</strong>nums = [1,3] 是美丽数组。
- nums 的长度为 n = 2 。
- nums 由两两互不相同的正整数组成。
- 不存在两个不同下标 i 和 j ，使得 nums[i] + nums[j] == 3 。
可以证明 4 是符合条件的美丽数组所可能具备的最小和。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, target = 3
<strong>输出：</strong>8
<strong>解释：</strong>
nums = [1,3,4] 是美丽数组。 
- nums 的长度为 n = 3 。 
- nums 由两两互不相同的正整数组成。 
- 不存在两个不同下标 i 和 j ，使得 nums[i] + nums[j] == 3 。
可以证明 8 是符合条件的美丽数组所可能具备的最小和。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1, target = 1
<strong>输出：</strong>1
<strong>解释：</strong>nums = [1] 是美丽数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 数学

> **思考**
>
> 美丽数组不能同时包含和为 $\textit{target}$ 的一对，且要求和最小。从 $1$ 起贪心选取时，不超过 $\lfloor \textit{target}/2\rfloor$ 的数均可取；若还不够 $n$ 个，则从 $\textit{target}$ 起接着取连续整数。两段均为等差数列，可用通项公式在常数时间内求和。

我们可以贪心地从 $x = 1$ 开始构造数组 $\textit{nums}$，每次选择 $x$，并且排除 $\textit{target} - x$。

我们不妨记 $m = \left\lfloor \frac{\textit{target}}{2} \right\rfloor$。

如果 $x \le m$，那么我们可以选择的数有 $1, 2, \cdots, n$，所以数组的和为 $\left\lfloor \frac{(1+n)n}{2} \right\rfloor$。

如果 $x > m$，那么我们可以选择的数有 $1, 2, \cdots, m$，共 $m$ 个数，以及 $n - m$ 个从 $\textit{target}$ 开始的数，所以数组的和为 $\left\lfloor \frac{(1+m)m}{2} \right\rfloor + \left\lfloor \frac{(\textit{target} + \textit{target} + n - m - 1)(n-m)}{2} \right\rfloor$。

注意，我们需要对结果取模 $10^9 + 7$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy + Mathematics

> **Thinking**
>
> A beautiful array forbids any pair summing to $\textit{target}$ and should have minimal sum. Greedy selection from $1$ may take every integer up to $\lfloor \textit{target}/2\rfloor$; if more values are needed, continue from $\textit{target}$. Both segments are arithmetic, so closed forms suffice.

We can greedily construct the array `nums` starting from $x = 1$, choosing $x$ each time and excluding $\textit{target} - x$.

Let's denote $m = \left\lfloor \frac{\textit{target}}{2} \right\rfloor$.

If $x \le m$, then the numbers we can choose are $1, 2, \cdots, n$, so the sum of the array is $\left\lfloor \frac{(1+n)n}{2} \right\rfloor$.

If $x > m$, then the numbers we can choose are $1, 2, \cdots, m$, a total of $m$ numbers, and $n - m$ numbers starting from $\textit{target}$, so the sum of the array is $\left\lfloor \frac{(1+m)m}{2} \right\rfloor + \left\lfloor \frac{(\textit{target} + \textit{target} + n - m - 1)(n-m)}{2} \right\rfloor$.

Note that we need to take the modulus of $10^9 + 7$ for the result.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 target"]) --> A["令 m = floor(target / 2)"]
    A --> B{"n ≤ m?"}
    B -->|"是"| C["直接取 1 到 n 的等差数列求和"]
    B -->|"否"| D["前半取 1..m，后半从 target 起取 n - m 个数"]
    C --> Z(["对 1e9+7 取模返回"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2834 Find the Minimum Possible Sum of a Beautiful Array.js](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/
 */

/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
function minimumPossibleSum(n, target) {
    const mod = 1000000007n;
    const N = BigInt(n);
    const T = BigInt(target);
    const m = T >> 1n;
    if (N <= m) {
        return Number((1n + N) * N / 2n % mod);
    }
    const a = (1n + m) * m / 2n;
    const b = (T + T + N - m - 1n) * (N - m) / 2n;
    return Number((a + b) % mod);
}
```

### Go

> 源码：[2834 Find the Minimum Possible Sum of a Beautiful Array.go](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/

func minimumPossibleSum(n int, target int) int {
	const mod int = 1e9 + 7
	m := target / 2
	if n <= m {
		return (n + 1) * n / 2 % mod
	}
	a := (m + 1) * m / 2 % mod
	b := (target + target + n - m - 1) * (n - m) / 2 % mod
	return (a + b) % mod
}
```

### Rust

> 源码：[2834 Find the Minimum Possible Sum of a Beautiful Array.rs](./2834%20Find%20the%20Minimum%20Possible%20Sum%20of%20a%20Beautiful%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/

impl Solution {
    pub fn minimum_possible_sum(n: i32, target: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as i64;
        let target = target as i64;
        let m = target / 2;
        if n <= m {
            return ((1 + n) * n / 2 % MOD) as i32;
        }
        let a = (1 + m) * m / 2 % MOD;
        let b = (target + target + n - m - 1) * (n - m) / 2 % MOD;
        ((a + b) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2834](https://leetcode.cn/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/) · [LeetCode #2834](https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/description/)。
