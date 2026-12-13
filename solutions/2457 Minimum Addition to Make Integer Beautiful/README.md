# [2457. 美丽整数的最小增量 (Minimum Addition to Make Integer Beautiful)](https://leetcode.cn/problems/minimum-addition-to-make-integer-beautiful/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-addition-to-make-integer-beautiful/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/description/) | 源码：[JavaScript](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.js) · [Go](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.go) · [Rust](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.rs)

## 题目描述

<p>给你两个正整数 <code>n</code> 和 <code>target</code> 。</p>

<p>如果某个整数每一位上的数字相加小于或等于 <code>target</code> ，则认为这个整数是一个 <strong>美丽整数</strong> 。</p>

<p>找出并返回满足 <code>n + x</code> 是 <strong>美丽整数</strong> 的最小非负整数 <code>x</code> 。生成的输入保证总可以使 <code>n</code> 变成一个美丽整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 16, target = 6
<strong>输出：</strong>4
<strong>解释：</strong>最初，n 是 16 ，且其每一位数字的和是 1 + 6 = 7 。在加 4 之后，n 变为 20 且每一位数字的和变成 2 + 0 = 2 。可以证明无法加上一个小于 4 的非负整数使 n 变成一个美丽整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 467, target = 6
<strong>输出：</strong>33
<strong>解释：</strong>最初，n 是 467 ，且其每一位数字的和是 4 + 6 + 7 = 17 。在加 33 之后，n 变为 500 且每一位数字的和变成 5 + 0 + 0 = 5 。可以证明无法加上一个小于 33 的非负整数使 n 变成一个美丽整数。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 1, target = 1
<strong>输出：</strong>0
<strong>解释：</strong>最初，n 是 1 ，且其每一位数字的和是 1 ，已经小于等于 target 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>12</sup></code></li>
	<li><code>1 &lt;= target &lt;= 150</code></li>
	<li>生成的输入保证总可以使 <code>n</code> 变成一个美丽整数。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $n \le 10^{12}$，要加尽可能小的 $x$ 使数位和 $\le \textit{target}$。把最低非零位进位到更高位，数位和会下降，相当于把后缀变成 $0$ 并入上一位。
>
> 循环：若 $n+x$ 的数位和仍大，找到最低非零位所在十幂 $p$，令 $x$ 变为「该位以上加一再乘 $p$」减去 $n$。直至数位和合格。

我们定义函数 $f(x)$ 表示一个整数 $x$ 的每一位数字之和，那么题目求的是 $f(n + x) \leq \textit{target}$ 的最小非负整数 $x$。

如果 $y = n+x$ 的每一位数字之和大于 $\textit{target}$，那么我们可以循环通过以下操作，将 $y$ 的每一位数字之和减小到小于等于 $\textit{target}$：

- 找到 $y$ 的最低位的非零数字，将其减小到 $0$，并将其高一位的数字加 $1$；
- 更新 $x$，继续上述操作，直到 $n+x$ 的每一位数字之和小于等于 $\textit{target}$。

循环结束，返回 $x$ 即可。

我们可以举个例子，假设 $n=467$, $\textit{target}=6$，那么 $n$ 的变化过程如下：

$$
\begin{aligned}
& 467 \rightarrow 470 \rightarrow 500 \\
\end{aligned}
$$

时间复杂度 $O(\log^2 n)$，空间复杂度 $O(1)$。其中 $n$ 给题目给定的整数。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> With $n\le 10^{12}$, add the smallest $x$ so the digit sum is $\le \textit{target}$. Carrying the lowest nonzero digit upward drops the digit sum by turning a suffix into zeros.
>
> While $n+x$ is still too large, find the ten-power $p$ of the lowest nonzero digit and set $x$ so that prefix plus one, times $p$, minus $n$. Repeat until the digit sum fits.

We define a function $f(x)$ to represent the sum of the digits of an integer $x$. The problem is to find the minimum non-negative integer $x$ such that $f(n + x) \leq \textit{target}$.

If the sum of the digits of $y = n+x$ is greater than $\textit{target}$, we can loop through the following operations to reduce the sum of the digits of $y$ to less than or equal to $\textit{target}$:

- Find the lowest non-zero digit of $y$, reduce it to $0$, and add $1$ to the digit one place higher;
- Update $x$ and continue the above operation until the sum of the digits of $n+x$ is less than or equal to $\textit{target}$.

After the loop ends, return $x$.

For example, if $n=467$ and $\textit{target}=6$, the change process of $n$ is as follows:

$$
\begin{aligned}
& 467 \rightarrow 470 \rightarrow 500 \\
\end{aligned}
$$

The time complexity is $O(\log^2 n)$, and the space complexity is $O(1)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与 target"]) --> A["初始化增量 x = 0"]
    A --> B{"n + x 的数位和大于 target?"}
    B -->|"否"| Z(["返回最小增量 x"])
    B -->|"是"| C["定位 n + x 最低非零位所在十幂 p"]
    C --> D["令该位进位并将更低位清零更新 x"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2457 Minimum Addition to Make Integer Beautiful.js](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/description/
 */

/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
function makeIntegerBeautiful(n, target) {
    const f = (x)=>{
        let y = 0;
        for(; x > 0; x = Math.floor(x / 10)){
            y += x % 10;
        }
        return y;
    };
    let x = 0;
    while(f(n + x) > target){
        let y = n + x;
        let p = 10;
        while(y % 10 === 0){
            y = Math.floor(y / 10);
            p *= 10;
        }
        x = (Math.floor(y / 10) + 1) * p - n;
    }
    return x;
}
```

### Go

> 源码：[2457 Minimum Addition to Make Integer Beautiful.go](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.go)

```go
// @desc see:https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/description/

func makeIntegerBeautiful(n int64, target int) (x int64) {
	f := func(x int64) (y int) {
		for ; x > 0; x /= 10 {
			y += int(x % 10)
		}
		return
	}
	for f(n+x) > target {
		y := n + x
		var p int64 = 10
		for y%10 == 0 {
			y /= 10
			p *= 10
		}
		x = (y/10+1)*p - n
	}
	return
}
```

### Rust

> 源码：[2457 Minimum Addition to Make Integer Beautiful.rs](./2457%20Minimum%20Addition%20to%20Make%20Integer%20Beautiful.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/description/

impl Solution {
    pub fn make_integer_beautiful(n: i64, target: i32) -> i64 {
        let n = n.cast_unsigned();
        let target = target as u8;
        let mut x = n;
        let mut digits_buffer = [0_u8; 12];
        let mut i = digits_buffer.len();

        while x != 0 {
            i -= 1;
            digits_buffer[i] = (x % 10) as u8;
            x /= 10;
        }

        let digits = &digits_buffer[i..];
        let last_non_zero_index = digits.iter().rposition(|&digit| digit != 0).unwrap();
        let (left, right) = digits.split_at(last_non_zero_index);
        let mut consecutive_nines = 0_u8;
        let mut sum = 0;
        let mut exponent = digits.len() as u32;

        for &digit in left {
            sum += digit;

            if digit == 9 {
                consecutive_nines += 1;
            } else {
                consecutive_nines = 0;
            }

            if target < sum + 1 - 9 * consecutive_nines {
                let base = u64::pow(10, exponent);

                return (base - n % base) as _;
            }

            exponent -= 1;
        }

        (if target < sum + right[0] {
            let base = u64::pow(10, exponent);

            base - n % base
        } else {
            0
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2457](https://leetcode.cn/problems/minimum-addition-to-make-integer-beautiful/description/) · [LeetCode #2457](https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/description/)。
