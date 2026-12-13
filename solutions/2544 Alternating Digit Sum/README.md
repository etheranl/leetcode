# [2544. 交替数字和 (Alternating Digit Sum)](https://leetcode.cn/problems/alternating-digit-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/alternating-digit-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alternating-digit-sum/description/) | 源码：[JavaScript](./2544%20Alternating%20Digit%20Sum.js) · [Go](./2544%20Alternating%20Digit%20Sum.go) · [Rust](./2544%20Alternating%20Digit%20Sum.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> 。<code>n</code> 中的每一位数字都会按下述规则分配一个符号：</p>

<ul>
	<li><strong>最高有效位</strong> 上的数字分配到 <strong>正</strong> 号。</li>
	<li>剩余每位上数字的符号都与其相邻数字相反。</li>
</ul>

<p>返回所有数字及其对应符号的和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 521
<strong>输出：</strong>4
<strong>解释：</strong>(+5) + (-2) + (+1) = 4</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 111
<strong>输出：</strong>1
<strong>解释：</strong>(+1) + (-1) + (+1) = 1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 886996
<strong>输出：</strong>0
<strong>解释：</strong>(+8) + (-8) + (+6) + (-9) + (+9) + (-6) = 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 从最高位起正负交替求和。位数很少，转成十进制字符串后按下标奇偶加权即可。

直接根据题目描述模拟即可。

我们定义一个初始符号 $\textit{sign}=1$，然后从最高有效位开始，每次取出一位数字 $x$，与 $\textit{sign}$ 相乘，将结果加到答案中，然后将 $\textit{sign}$ 取反，继续处理下一位数字，直到处理完所有数字。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为给定数字。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Alternate signs from the most significant digit. There are few digits: convert to a decimal string and weight each index by its parity.

We can directly simulate the process as described in the problem.

We define an initial symbol $\textit{sign}=1$. Starting from the most significant digit, we take out one digit $x$ each time, multiply it by $\textit{sign}$, add the result to the answer, then negate $\textit{sign}$, and continue to process the next digit until all digits are processed.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the given number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化数字和 ans=0，符号 sign=1"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["ans 累加 (n mod 10) × sign"]
    C --> D["符号 sign 取反，n = floor(n / 10)"]
    D --> B
    B -->|"否"| E["依据末次 sign 调整最高位符号为正"]
    E --> Z(["返回交替数字和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2544 Alternating Digit Sum.js](./2544%20Alternating%20Digit%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alternating-digit-sum/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function alternateDigitSum(n) {
    let ans = 0;
    let sign = 1;
    while(n){
        ans += n % 10 * sign;
        sign = -sign;
        n = Math.floor(n / 10);
    }
    return ans * -sign;
}
```

### Go

> 源码：[2544 Alternating Digit Sum.go](./2544%20Alternating%20Digit%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/alternating-digit-sum/description/

func alternateDigitSum(n int) (ans int) {
	sign := 1
	for _, c := range strconv.Itoa(n) {
		x := int(c - '0')
		ans += sign * x
		sign *= -1
	}
	return
}
```

### Rust

> 源码：[2544 Alternating Digit Sum.rs](./2544%20Alternating%20Digit%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/alternating-digit-sum/description/

impl Solution {
    pub fn alternate_digit_sum(mut n: i32) -> i32 {
        let mut ans = 0;
        let mut sign = 1;
        while n != 0 {
            ans += (n % 10) * sign;
            sign = -sign;
            n /= 10;
        }
        ans * -sign
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2544](https://leetcode.cn/problems/alternating-digit-sum/description/) · [LeetCode #2544](https://leetcode.com/problems/alternating-digit-sum/description/)。
