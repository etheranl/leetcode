# [1201. 丑数 III (Ugly Number III)](https://leetcode.cn/problems/ugly-number-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`、`组合数学`、`最大公约数`、`数论`、`容斥原理`、`欧几里得算法`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/ugly-number-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ugly-number-iii/description/) | 源码：[JavaScript](./1201%20Ugly%20Number%20III.js) · [Go](./1201%20Ugly%20Number%20III.go) · [Rust](./1201%20Ugly%20Number%20III.rs)

## 题目描述

<p>丑数是可以被&nbsp;<code>a</code>&nbsp;<strong>或</strong>&nbsp;<code>b</code>&nbsp;<strong>或</strong> <code>c</code>&nbsp;整除的 <strong>正整数</strong> 。</p>

<p>给你四个整数：<code>n</code> 、<code>a</code> 、<code>b</code> 、<code>c</code> ，请你设计一个算法来找出第&nbsp;<code>n</code>&nbsp;个丑数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, a = 2, b = 3, c = 5
<strong>输出：</strong>4
<strong>解释：</strong>丑数序列为 2, 3, 4, 5, 6, 8, 9, 10... 其中第 3 个是 4。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, a = 2, b = 3, c = 4
<strong>输出：</strong>6
<strong>解释：</strong>丑数序列为 2, 3, 4, 6, 8, 9, 10, 12... 其中第 4 个是 6。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, a = 2, b = 11, c = 13
<strong>输出：</strong>10
<strong>解释：</strong>丑数序列为 2, 4, 6, 8, 10, 11, 12, 13... 其中第 5 个是 10。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, a, b, c &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= a * b * c &lt;= 10<sup>18</sup></code></li>
	<li>本题结果在&nbsp;<code>[1,&nbsp;2 * 10<sup>9</sup>]</code>&nbsp;的范围内</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 容斥原理

> **思考**
>
> 按从小到大枚举丑数需要生成约 $n$ 个候选， $n$ 可达 $10^9$，无法在时限内完成。
>
> 小于等于 $x$ 的丑数个数随 $x$ 单调不减，因此第 $n$ 个丑数是使该计数至少为 $n$ 的最小 $x$。计数本身可用容斥在 $O(1)$ 内求出：并上 $a,b,c$ 的倍数，再减去两两最小公倍数的倍数，加上三者最小公倍数的倍数。
>
> 为此在 $[1, 2\times 10^9]$ 上二分 $x$，中点用容斥判断是否已覆盖至少 $n$ 个丑数。答案范围由题目保证，无需枚举具体丑数。

我们可以将题目转换为：找到最小的正整数 $x$，使得小于等于 $x$ 的丑数个数恰好为 $n$ 个。

对于一个正整数 $x$，能被 $a$ 整除的数有 $\left\lfloor \frac{x}{a} \right\rfloor$ 个，能被 $b$ 整除的数有 $\left\lfloor \frac{x}{b} \right\rfloor$ 个，能被 $c$ 整除的数有 $\left\lfloor \frac{x}{c} \right\rfloor$ 个，能被 $a$ 和 $b$ 同时整除的数有 $\left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor$ 个，能被 $a$ 和 $c$ 同时整除的数有 $\left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor$ 个，能被 $b$ 和 $c$ 同时整除的数有 $\left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor$ 个，能被 $a$, $b$ 和 $c$ 同时整除的数有 $\left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor$ 个。根据容斥原理，小于等于 $x$ 的丑数个数为：

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor + \left\lfloor \frac{x}{c} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor + \left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor
$$

我们可以使用二分查找的方法找到最小的正整数 $x$，使得小于等于 $x$ 的丑数个数恰好为 $n$ 个。

定义二分查找的左边界为 $l=1$，右边界为 $r=2 \times 10^9$，其中 $2 \times 10^9$ 是题目给定的最大值。在二分查找的每一步中，我们找出中间数 $\textit{mid}$，如果小于等于 $\textit{mid}$ 的丑数个数大于等于 $n$，那么说明最小的正整数 $x$ 落在 $[l,\textit{mid}]$ 区间内，否则落在 $[\textit{mid}+1,r]$ 区间内。在二分查找的过程中，我们需要不断更新小于等于 $\textit{mid}$ 的丑数个数，直到找到最小的正整数 $x$。

时间复杂度 $O(\log m)$，空间复杂度 $O(1)$。其中 $m = 2 \times 10^9$。

## Solution Explanation (English)

### Solution 1: Binary Search + Inclusion-Exclusion Principle

> **Thinking**
>
> Generating ugly numbers one by one needs about $n$ candidates, and $n$ can be $10^9$.
>
> The count of ugly numbers $\le x$ is monotone in $x$, so the $n$-th ugly number is the smallest $x$ whose count is at least $n$. Inclusion-exclusion evaluates that count in $O(1)$: add multiples of $a,b,c$, subtract pairwise LCMs, then add the LCM of all three.
>
> We binary-search $x$ on $[1, 2\times 10^9]$ and test the midpoint with inclusion-exclusion. The problem bounds the answer, so we never enumerate individual ugly numbers.

We can transform the problem into: find the smallest positive integer $x$ such that the number of ugly numbers less than or equal to $x$ is exactly $n$.

For a positive integer $x$, there are $\left\lfloor \frac{x}{a} \right\rfloor$ numbers divisible by $a$, $\left\lfloor \frac{x}{b} \right\rfloor$ numbers divisible by $b$, $\left\lfloor \frac{x}{c} \right\rfloor$ numbers divisible by $c$, $\left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor$ numbers divisible by both $a$ and $b$, $\left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor$ numbers divisible by both $a$ and $c$, $\left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor$ numbers divisible by both $b$ and $c$, and $\left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor$ numbers divisible by $a$, $b$, and $c$ at the same time. According to the inclusion-exclusion principle, the number of ugly numbers less than or equal to $x$ is:

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor + \left\lfloor \frac{x}{c} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor + \left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor
$$

We can use binary search to find the smallest positive integer $x$ such that the number of ugly numbers less than or equal to $x$ is exactly $n$.

Define the left boundary of binary search as $l=1$ and the right boundary as $r=2 \times 10^9$, where $2 \times 10^9$ is the maximum value given by the problem. In each step of binary search, we find the middle number $\textit{mid}$. If the number of ugly numbers less than or equal to $\textit{mid}$ is greater than or equal to $n$, it means that the smallest positive integer $x$ falls in the interval $[l,\textit{mid}]$, otherwise it falls in the interval $[\textit{mid}+1,r]$. During the binary search process, we need to continuously update the number of ugly numbers less than or equal to $\textit{mid}$ until we find the smallest positive integer $x$.

The time complexity is $O(\log m)$, and the space complexity is $O(1)$, where $m = 2 \times 10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与正整数 a, b, c"]) --> A["预计算两两及三者最小公倍数 lcm"]
    A --> B["在区间 [1, 2e9] 二分取中点 mid"]
    B --> C["用容斥原理计算 ≤ mid 的丑数个数 cnt"]
    C --> D{"cnt ≥ n?"}
    D -->|"是"| E["收缩右边界 r = mid"]
    D -->|"否"| F["抬高左边界 l = mid + 1"]
    E --> G{"l 与 r 相遇?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回第 n 个丑数 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1201 Ugly Number III.js](./1201%20Ugly%20Number%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ugly-number-iii/description/
 */

/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
function nthUglyNumber(n, a, b, c) {
    const ab = lcm(BigInt(a), BigInt(b));
    const bc = lcm(BigInt(b), BigInt(c));
    const ac = lcm(BigInt(a), BigInt(c));
    const abc = lcm(BigInt(a), bc);
    let l = 1n;
    let r = BigInt(2e9);
    while(l < r){
        const mid = l + r >> 1n;
        const count = mid / BigInt(a) + mid / BigInt(b) + mid / BigInt(c) - mid / ab - mid / bc - mid / ac + mid / abc;
        if (count >= BigInt(n)) {
            r = mid;
        } else {
            l = mid + 1n;
        }
    }
    return Number(l);
}
function gcd(a, b) {
    return b === 0n ? a : gcd(b, a % b);
}
function lcm(a, b) {
    return a * b / gcd(a, b);
}
```

### Go

> 源码：[1201 Ugly Number III.go](./1201%20Ugly%20Number%20III.go)

```go
// @desc see:https://leetcode.com/problems/ugly-number-iii/description/

func nthUglyNumber(n int, a int, b int, c int) int {
	ab, bc, ac := lcm(a, b), lcm(b, c), lcm(a, c)
	abc := lcm(ab, c)
	var l, r int = 1, 2e9
	for l < r {
		mid := (l + r) >> 1
		if mid/a+mid/b+mid/c-mid/ab-mid/bc-mid/ac+mid/abc >= n {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}

func lcm(a, b int) int {
	return a * b / gcd(a, b)
}
```

### Rust

> 源码：[1201 Ugly Number III.rs](./1201%20Ugly%20Number%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/ugly-number-iii/description/

use std::num::NonZeroU32;

impl Solution {
    fn gcd(mut x: NonZeroU32, mut y: NonZeroU32) -> NonZeroU32 {
        while let Some(z) = NonZeroU32::new(x.get() % y) {
            x = y;
            y = z;
        }

        y
    }

    fn lcm(x: NonZeroU32, y: NonZeroU32) -> NonZeroU32 {
        x.get()
            .checked_mul(y.get() / Self::gcd(x, y))
            .and_then(NonZeroU32::new)
            .unwrap_or(NonZeroU32::new(u32::MAX).unwrap())
    }

    pub fn nth_ugly_number(n: i32, a: i32, b: i32, c: i32) -> i32 {
        let a = NonZeroU32::new(a.cast_unsigned()).unwrap();
        let b = NonZeroU32::new(b.cast_unsigned()).unwrap();
        let c = NonZeroU32::new(c.cast_unsigned()).unwrap();
        let ab = Self::lcm(a, b);
        let ac = Self::lcm(a, c);
        let bc = Self::lcm(b, c);
        let abc = Self::lcm(ab, c);

        let mut left = 1;
        let mut right = 2_000_000_000;

        while left < right {
            let middle = u32::midpoint(left, right);
            let count = middle / a + middle / b + middle / c - middle / ab - middle / ac - middle / bc + middle / abc;

            if count < n.cast_unsigned() {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1201](https://leetcode.cn/problems/ugly-number-iii/description/) · [LeetCode #1201](https://leetcode.com/problems/ugly-number-iii/description/)。
