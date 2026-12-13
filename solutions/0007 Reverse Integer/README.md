# [7. 整数反转 (Reverse Integer)](https://leetcode.cn/problems/reverse-integer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-integer/description/) | 源码：[JavaScript](./7%20Reverse%20Integer.js) · [Go](./7%20Reverse%20Integer.go) · [Rust](./7%20Reverse%20Integer.rs)

## 题目描述

<p>给你一个 32 位的有符号整数 <code>x</code> ，返回将 <code>x</code> 中的数字部分反转后的结果。</p>

<p>如果反转后整数超过 32 位的有符号整数的范围 <code>[−2<sup>31</sup>,  2<sup>31 </sup>− 1]</code> ，就返回 0。</p>
<strong>假设环境不允许存储 64 位整数（有符号或无符号）。</strong>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 123
<strong>输出：</strong>321
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>x = -123
<strong>输出：</strong>-321
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>x = 120
<strong>输出：</strong>21
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>x = 0
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> <= x <= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 若将整数转为字符串再反转，不必处理算术溢出。题目假定环境无法存储 $64$ 位整数，因此需要在 $32$ 位范围内逐位还原，并在运算过程中判断是否越界。
>
> 我们可以不断取出 $x$ 的个位 $y$，再累加到答案末尾，等价于 $\textit{ans} \leftarrow 10\cdot\textit{ans}+y$。在乘 $10$ 之前就必须判断结果是否仍落在 $[-2^{31}, 2^{31}-1]$ 内，一旦越界则返回 $0$。
>
> 该判断可以化简为：当前 $\textit{ans}$ 是否仍位于 $[\lfloor mi/10 \rfloor, \lfloor mx/10 \rfloor]$。若在此范围内，再接入一位数字一定合法；若已经越出，则必然溢出。

我们不妨记 $mi$ 和 $mx$ 分别为 $-2^{31}$ 和 $2^{31} - 1$，则 $x$ 的反转结果 $\textit{ans}$ 需要满足 $mi \le \textit{ans} \le mx$。

我们可以通过不断地对 $x$ 取余来获取 $x$ 的最后一位数字 $y$，并将 $y$ 添加到 $\textit{ans}$ 的末尾。在添加 $y$ 之前，我们需要判断 $\textit{ans}$ 是否溢出。即判断 $\textit{ans} \times 10 + y$ 是否在 $[mi, mx]$ 的范围内。

若 $x \gt 0$，那么需要满足 $\textit{ans} \times 10 + y \leq mx$，即 $\textit{ans} \times 10 + y \leq \left \lfloor \frac{mx}{10} \right \rfloor \times 10 + 7$。整理得 $(\textit{ans} - \left \lfloor \frac{mx}{10} \right \rfloor) \times 10 \leq 7 - y$。

下面我们讨论上述不等式成立的条件：

- 当 $\textit{ans} \lt \left \lfloor \frac{mx}{10} \right \rfloor$ 时，不等式显然成立；
- 当 $\textit{ans} = \left \lfloor \frac{mx}{10} \right \rfloor$ 时，不等式成立的充要条件是 $y \leq 7$。如果 $\textit{ans} = \left \lfloor \frac{mx}{10} \right \rfloor$ 并且还能继续添加数字，说明此时数字是最高位，即此时 $y$ 一定不超过 $2$，因此，不等式一定成立；
- 当 $\textit{ans} \gt \left \lfloor \frac{mx}{10} \right \rfloor$ 时，不等式显然不成立。

综上，当 $x \gt 0$ 时，不等式成立的充要条件是 $\textit{ans} \leq \left \lfloor \frac{mx}{10} \right \rfloor$。

同理，当 $x \lt 0$ 时，不等式成立的充要条件是 $\textit{ans} \geq \left \lfloor \frac{mi}{10} \right \rfloor$。

因此，我们可以通过判断 $\textit{ans}$ 是否在 $[\left \lfloor \frac{mi}{10} \right \rfloor, \left \lfloor \frac{mx}{10} \right \rfloor]$ 的范围内来判断 $\textit{ans}$ 是否溢出。若溢出，则返回 $0$。否则，将 $y$ 添加到 $\textit{ans}$ 的末尾，然后将 $x$ 的最后一位数字去除，即 $x \gets \left \lfloor \frac{x}{10} \right \rfloor$。

时间复杂度 $O(\log |x|)$，空间复杂度 $O(1)$。其中 $|x|$ 为 $x$ 的绝对值。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Reversing via a string is the obvious idea, but the environment is assumed not to hold 64-bit integers. We cannot compute in a wider type and check overflow afterwards.
>
> Peeling the last digit and appending it is $\textit{ans} \leftarrow 10\cdot\textit{ans}+y$. Before multiplying by $10$, we must know whether the next value would leave $[-2^{31}, 2^{31}-1]$; if it would, return $0$.
>
> That check collapses to whether $\textit{ans}$ still lies in $[\lfloor mi/10 \rfloor, \lfloor mx/10 \rfloor]$. Inside the range, one more digit is safe; outside, it has already overflowed.

Let's denote $mi$ and $mx$ as $-2^{31}$ and $2^{31} - 1$ respectively, then the reverse result of $x$, $\textit{ans}$, needs to satisfy $mi \le \textit{ans} \le mx$.

We can continuously take the remainder of $x$ to get the last digit $y$ of $x$, and add $y$ to the end of $\textit{ans}$. Before adding $y$, we need to check if $\textit{ans}$ overflows. That is, check whether $\textit{ans} \times 10 + y$ is within the range $[mi, mx]$.

If $x \gt 0$, it needs to satisfy $\textit{ans} \times 10 + y \leq mx$, that is, $\textit{ans} \times 10 + y \leq \left \lfloor \frac{mx}{10} \right \rfloor \times 10 + 7$. Rearranging gives $(\textit{ans} - \left \lfloor \frac{mx}{10} \right \rfloor) \times 10 \leq 7 - y$.

Next, we discuss the conditions for the inequality to hold:

- When $\textit{ans} \lt \left \lfloor \frac{mx}{10} \right \rfloor$, the inequality obviously holds;
- When $\textit{ans} = \left \lfloor \frac{mx}{10} \right \rfloor$, the necessary and sufficient condition for the inequality to hold is $y \leq 7$. If $\textit{ans} = \left \lfloor \frac{mx}{10} \right \rfloor$ and we can still add numbers, it means that the number is at the highest digit, that is, $y$ must not exceed $2$, therefore, the inequality must hold;
- When $\textit{ans} \gt \left \lfloor \frac{mx}{10} \right \rfloor$, the inequality obviously does not hold.

In summary, when $x \gt 0$, the necessary and sufficient condition for the inequality to hold is $\textit{ans} \leq \left \lfloor \frac{mx}{10} \right \rfloor$.

Similarly, when $x \lt 0$, the necessary and sufficient condition for the inequality to hold is $\textit{ans} \geq \left \lfloor \frac{mi}{10} \right \rfloor$.

Therefore, we can check whether $\textit{ans}$ overflows by checking whether $\textit{ans}$ is within the range $[\left \lfloor \frac{mi}{10} \right \rfloor, \left \lfloor \frac{mx}{10} \right \rfloor]$. If it overflows, return $0$. Otherwise, add $y$ to the end of $\textit{ans}$, and then remove the last digit of $x$, that is, $x \gets \left \lfloor \frac{x}{10} \right \rfloor$.

The time complexity is $O(\log |x|)$, and the space complexity is $O(1)$, where $|x|$ is the absolute value of $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 x"]) --> A["初始化结果 ans = 0"]
    A --> B{"x ≠ 0?"}
    B -->|"是"| C["取末位 pop = x % 10, x /= 10"]
    C --> D{"ans * 10 + pop 溢出 32 位范围?"}
    D -->|"是"| E(["返回 0"])
    D -->|"否"| F["累加 ans = ans * 10 + pop"]
    F --> B
    B -->|"否"| Z(["返回反转整数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[7 Reverse Integer.js](./7%20Reverse%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-integer/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const sign = x < 0 ? -1 : 1;
  let n = Math.abs(x), result = 0;
  while (n > 0) {
    result = result * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  result *= sign;
  return result < -(2 ** 31) || result > 2 ** 31 - 1 ? 0 : result;
};
```

### Go

> 源码：[7 Reverse Integer.go](./7%20Reverse%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/reverse-integer/description/

func reverse(x int) (ans int) {
	for ; x != 0; x /= 10 {
		if ans < math.MinInt32/10 || ans > math.MaxInt32/10 {
			return 0
		}
		ans = ans*10 + x%10
	}
	return
}
```

### Rust

> 源码：[7 Reverse Integer.rs](./7%20Reverse%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-integer/description/

impl Solution {
    pub fn reverse(mut x: i32) -> i32 {
        let mut ans = 0;
        while x != 0 {
            if ans < i32::MIN / 10 || ans > i32::MAX / 10 {
                return 0;
            }
            ans = ans * 10 + x % 10;
            x /= 10;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #7](https://leetcode.cn/problems/reverse-integer/description/) · [LeetCode #7](https://leetcode.com/problems/reverse-integer/description/)。
