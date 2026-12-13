# [1780. 判断一个数字是否可以表示成三的幂的和 (Check if Number is a Sum of Powers of Three)](https://leetcode.cn/problems/check-if-number-is-a-sum-of-powers-of-three/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-number-is-a-sum-of-powers-of-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/) | 源码：[JavaScript](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.js) · [Go](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.go) · [Rust](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，如果你可以将 <code>n</code> 表示成若干个不同的三的幂之和，请你返回 <code>true</code> ，否则请返回 <code>false</code> 。</p>

<p>对于一个整数 <code>y</code> ，如果存在整数 <code>x</code> 满足 <code>y == 3<sup>x</sup></code> ，我们称这个整数 <code>y</code> 是三的幂。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 12
<b>输出：</b>true
<b>解释：</b>12 = 3<sup>1</sup> + 3<sup>2</sup>
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 91
<b>输出：</b>true
<b>解释：</b>91 = 3<sup>0</sup> + 3<sup>2</sup> + 3<sup>4</sup>
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>n = 21
<b>输出：</b>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学分析

> **思考**
>
> 判断 $n$ 能否写成若干互异三的幂之和。这等价于三进制里每一位只能是 $0$ 或 $1$，不能出现 $2$。
>
> 反复取 $n\bmod 3$，若余数大于 $1$ 则失败，否则整除 $3$ 继续，直到 $n$ 变为 $0$。

我们发现，如果一个数 $n$ 可以表示成若干个“不同的”三的幂之和，那么 $n$ 的三进制表示中，每一位上的数字只能是 $0$ 或者 $1$。

因此，我们将 $n$ 转换成三进制，然后判断每一位上的数字是否是 $0$ 或者 $1$。如果不是，那么 $n$ 就不可以表示成若干个三的幂之和，直接返回 $\textit{false}$；否则 $n$ 可以表示成若干个三的幂之和，返回 $\textit{true}$。

时间复杂度 $O(\log_3 n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematical Analysis

> **Thinking**
>
> $n$ is a sum of distinct powers of three iff every ternary digit is $0$ or $1$—never $2$.
>
> Repeatedly inspect $n\bmod 3$; fail if the remainder exceeds $1$, otherwise divide by $3$ until $n$ is $0$.

We find that if a number $n$ can be expressed as the sum of several "different" powers of three, then in the ternary representation of $n$, each digit can only be $0$ or $1$.

Therefore, we convert $n$ to ternary and then check whether each digit is $0$ or $1$. If not, then $n$ cannot be expressed as the sum of several powers of three, and we directly return $\textit{false}$; otherwise, $n$ can be expressed as the sum of several powers of three, and we return $\textit{true}$.

The time complexity is $O(\log_3 n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A{"n 大于 0?"}
    A -->|"是"| B{"n % 3 大于 1?"}
    B -->|"是"| C(["存在系数 2，返回 false"])
    B -->|"否"| D["n 更新为 floor(n / 3)"]
    D --> A
    A -->|"否"| Z(["每位均为 0 或 1，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1780 Check if Number is a Sum of Powers of Three.js](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkPowersOfThree(n) {
    while(n){
        if (n % 3 > 1) return false;
        n = Math.floor(n / 3);
    }
    return true;
}
```

### Go

> 源码：[1780 Check if Number is a Sum of Powers of Three.go](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.go)

```go
// @desc see:https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/

func checkPowersOfThree(n int) bool {
	for n > 0 {
		if n%3 > 1 {
			return false
		}
		n /= 3
	}
	return true
}
```

### Rust

> 源码：[1780 Check if Number is a Sum of Powers of Three.rs](./1780%20Check%20if%20Number%20is%20a%20Sum%20of%20Powers%20of%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/

impl Solution {
    pub fn check_powers_of_three(n: i32) -> bool {
        let mut n = n;
        while n > 0 {
            if n % 3 > 1 {
                return false;
            }
            n /= 3;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1780](https://leetcode.cn/problems/check-if-number-is-a-sum-of-powers-of-three/description/) · [LeetCode #1780](https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/)。
