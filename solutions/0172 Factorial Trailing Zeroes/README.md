# [172. 阶乘后的零 (Factorial Trailing Zeroes)](https://leetcode.cn/problems/factorial-trailing-zeroes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/factorial-trailing-zeroes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/factorial-trailing-zeroes/description/) | 源码：[JavaScript](./172%20Factorial%20Trailing%20Zeroes.js) · [Go](./172%20Factorial%20Trailing%20Zeroes.go) · [Rust](./172%20Factorial%20Trailing%20Zeroes.rs)

## 题目描述

<p>给定一个整数 <code>n</code> ，返回 <code>n!</code> 结果中尾随零的数量。</p>

<p>提示&nbsp;<code>n! = n * (n - 1) * (n - 2) * ... * 3 * 2 * 1</code></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>0
<strong>解释：</strong>3! = 6 ，不含尾随 0
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>1
<strong>解释：</strong>5! = 120 ，有一个尾随 0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b>你可以设计并实现对数时间复杂度的算法来解决此问题吗？</p>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 阶乘末尾零来自因子 $10=2\times 5$，而 $2$ 的个数远多于 $5$，因此零的个数等于 $[1,n]$ 中 $5$ 的因子个数。直接算 $n!$ 在 $n\le 10^4$ 都会溢出。进阶要对数时间：反复 $n\leftarrow \lfloor n/5\rfloor$ 累加，分别计入 $5,5^2,5^3,\ldots$ 的贡献。

题目实际上是求 $[1,n]$ 中有多少个 $5$ 的因数。

我们以 $130$ 为例来分析：

1. 第 $1$ 次除以 $5$，得到 $26$，表示存在 $26$ 个包含因数 $5$ 的数；
1. 第 $2$ 次除以 $5$，得到 $5$，表示存在 $5$ 个包含因数 $5^2$ 的数；
1. 第 $3$ 次除以 $5$，得到 $1$，表示存在 $1$ 个包含因数 $5^3$ 的数；
1. 累加得到从 $[1,n]$ 中所有 $5$ 的因数的个数。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Trailing zeros of $n!$ come from factors $10=2\times 5$. There are always more twos than fives, so the count is the number of factors $5$ in $[1,n]$. Computing $n!$ overflows even at $n\le 10^4$. The follow-up wants logarithmic time: repeatedly replace $n$ by $\lfloor n/5\rfloor$ to add the contributions of $5,5^2,5^3,\ldots$.

The problem is actually asking how many factors of $5$ are there in $[1,n]$.

Let's take $130$ as an example for analysis:

1. Divide by $5$ for the first time, get $26$, indicating that there are $26$ numbers containing the factor $5$;
2. Divide by $5$ for the second time, get $5$, indicating that there are $5$ numbers containing the factor $5^2$;
3. Divide by $5$ for the third time, get $1$, indicating that there is $1$ number containing the factor $5^3$;
4. Sum up to get the count of all factors of $5$ in $[1,n]$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["初始化因子 5 计数 count = 0"]
    A --> B{"n ≥ 5?"}
    B -->|"否"| Z(["返回末尾零个数 count"])
    B -->|"是"| C["更新 n = floor(n / 5)"]
    C --> D["累加本轮 5 的幂次贡献 count += n"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[172 Factorial Trailing Zeroes.js](./172%20Factorial%20Trailing%20Zeroes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/factorial-trailing-zeroes/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var trailingZeroes = function (n) {
  let count = 0;
  while (n >= 5) {
    n = Math.floor(n / 5);
    count += n;
  }
  return count;
};
```

### Go

> 源码：[172 Factorial Trailing Zeroes.go](./172%20Factorial%20Trailing%20Zeroes.go)

```go
// @desc see:https://leetcode.com/problems/factorial-trailing-zeroes/description/

func trailingZeroes(n int) int {
	ans := 0
	for n > 0 {
		n /= 5
		ans += n
	}
	return ans
}
```

### Rust

> 源码：[172 Factorial Trailing Zeroes.rs](./172%20Factorial%20Trailing%20Zeroes.rs)

```rust
// @desc see:https://leetcode.com/problems/factorial-trailing-zeroes/description/

impl Solution {
    pub fn trailing_zeroes(n: i32) -> i32 {
        let n = i64::from(n);
        let mut i = 5;
        let mut result = 0;

        while i <= n {
            result += n / i;

            i *= 5;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #172](https://leetcode.cn/problems/factorial-trailing-zeroes/description/) · [LeetCode #172](https://leetcode.com/problems/factorial-trailing-zeroes/description/)。
