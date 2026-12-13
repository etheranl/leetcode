# [3658. 奇数和与偶数和的最大公约数 (GCD of Odd and Even Sums)](https://leetcode.cn/problems/gcd-of-odd-and-even-sums/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/gcd-of-odd-and-even-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/gcd-of-odd-and-even-sums/description/) | 源码：[JavaScript](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.js) · [Go](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.go) · [Rust](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。请你计算以下两个值的&nbsp;<strong>最大公约数</strong>（GCD）：</p>

<ul>
	<li>
	<p><code>sumOdd</code>：最小的&nbsp;<code>n</code> 个正奇数的总和。</p>
	</li>
	<li>
	<p><code>sumEven</code>：最小的&nbsp;<code>n</code> 个正偶数的总和。</p>
	</li>
</ul>

<p>返回 <code>sumOdd</code> 和 <code>sumEven</code> 的 GCD。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>前 4 个奇数的总和 <code>sumOdd = 1 + 3 + 5 + 7 = 16</code></li>
	<li>前 4 个偶数的总和 <code>sumEven = 2 + 4 + 6 + 8 = 20</code></li>
</ul>

<p>因此，<code>GCD(sumOdd, sumEven) = GCD(16, 20) = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>前 5 个奇数的总和 <code>sumOdd = 1 + 3 + 5 + 7 + 9 = 25</code></li>
	<li>前 5 个偶数的总和 <code>sumEven = 2 + 4 + 6 + 8 + 10 = 30</code></li>
</ul>

<p>因此，<code>GCD(sumOdd, sumEven) = GCD(25, 30) = 5</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 前 $n$ 个奇数之和为 $n^2$，前 $n$ 个偶数之和为 $n(n+1)$。二者的公约数至少含因子 $n$。
>
> $n$ 与 $n+1$ 互质，故 $\gcd(n^2,n(n+1))=n$。无需枚举或调用通用 $\gcd$。
>
> 直接返回 $n$。

前 $n$ 个奇数的总和为 $n^2$，而前 $n$ 个偶数的总和为 $n(n + 1)$。这两者的最大公约数至少为 $n$，又由于 $n$ 和 $n + 1$ 互质，因此答案就是 $n$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The first $n$ odds sum to $n^2$ and the first $n$ evens sum to $n(n+1)$. Any common divisor is a multiple of $n$.
>
> Since $n$ and $n+1$ are coprime, $\gcd(n^2,n(n+1))=n$. A generic gcd loop is unnecessary.
>
> Return $n$.

The sum of the first $n$ odd numbers is $n^2$, while the sum of the first $n$ even numbers is $n(n + 1)$. The greatest common divisor of these two is at least $n$. Since $n$ and $n + 1$ are coprime, the answer is $n$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["前 n 个奇数和为 n^2"]
    A --> B["前 n 个偶数和为 n × (n + 1)"]
    B --> C["因 n 与 n + 1 互质, gcd(n^2, n(n+1)) = n"]
    C --> Z(["直接返回 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3658 GCD of Odd and Even Sums.js](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/gcd-of-odd-and-even-sums/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function gcdOfOddEvenSums(n) {
    return n;
}
```

### Go

> 源码：[3658 GCD of Odd and Even Sums.go](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/gcd-of-odd-and-even-sums/description/

func gcdOfOddEvenSums(n int) int {
	return n
}
```

### Rust

> 源码：[3658 GCD of Odd and Even Sums.rs](./3658%20GCD%20of%20Odd%20and%20Even%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/gcd-of-odd-and-even-sums/description/

impl Solution {
    pub fn gcd_of_odd_even_sums(n: i32) -> i32 {
        n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3658](https://leetcode.cn/problems/gcd-of-odd-and-even-sums/description/) · [LeetCode #3658](https://leetcode.com/problems/gcd-of-odd-and-even-sums/description/)。
