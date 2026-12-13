# [2169. 得到 0 的操作数 (Count Operations to Obtain Zero)](https://leetcode.cn/problems/count-operations-to-obtain-zero/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-operations-to-obtain-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-operations-to-obtain-zero/description/) | 源码：[JavaScript](./2169%20Count%20Operations%20to%20Obtain%20Zero.js) · [Go](./2169%20Count%20Operations%20to%20Obtain%20Zero.go) · [Rust](./2169%20Count%20Operations%20to%20Obtain%20Zero.rs)

## 题目描述

<p>给你两个 <strong>非负</strong> 整数 <code>num1</code> 和 <code>num2</code> 。</p>

<p>每一步 <strong>操作</strong>&nbsp;中，如果 <code>num1 &gt;= num2</code> ，你必须用 <code>num1</code> 减 <code>num2</code> ；否则，你必须用 <code>num2</code> 减 <code>num1</code> 。</p>

<ul>
	<li>例如，<code>num1 = 5</code> 且 <code>num2 = 4</code> ，应该用&nbsp;<code>num1</code> 减 <code>num2</code> ，因此，得到 <code>num1 = 1</code> 和 <code>num2 = 4</code> 。然而，如果 <code>num1 = 4</code>且 <code>num2 = 5</code> ，一步操作后，得到 <code>num1 = 4</code> 和 <code>num2 = 1</code> 。</li>
</ul>

<p>返回使 <code>num1 = 0</code> 或 <code>num2 = 0</code> 的 <strong>操作数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = 2, num2 = 3
<strong>输出：</strong>3
<strong>解释：</strong>
- 操作 1 ：num1 = 2 ，num2 = 3 。由于 num1 &lt; num2 ，num2 减 num1 得到 num1 = 2 ，num2 = 3 - 2 = 1 。
- 操作 2 ：num1 = 2 ，num2 = 1 。由于 num1 &gt; num2 ，num1 减 num2 。
- 操作 3 ：num1 = 1 ，num2 = 1 。由于 num1 == num2 ，num1 减 num2 。
此时 num1 = 0 ，num2 = 1 。由于 num1 == 0 ，不需要再执行任何操作。
所以总操作数是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = 10, num2 = 10
<strong>输出：</strong>1
<strong>解释：</strong>
- 操作 1 ：num1 = 10 ，num2 = 10 。由于 num1 == num2 ，num1 减 num2 得到 num1 = 10 - 10 = 0 。
此时 num1 = 0 ，num2 = 10 。由于 num1 == 0 ，不需要再执行任何操作。
所以总操作数是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num1, num2 &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次从较大数中减去较小数，直到一方为 $0$，这与辗转相减相同。数值不超过 $10^4$，直接模拟步数可接受。
>
> 循环中比较 $\textit{num1}$ 与 $\textit{num2}$，减去较小者并计数。
>
> 任一方为 $0$ 时返回计数。

我们可以直接模拟这个过程，循环执行以下操作：

- 如果 $\textit{num1} \ge \textit{num2}$，则 $\textit{num1} = \textit{num1} - \textit{num2}$；
- 否则， $\textit{num2} = \textit{num2} - \textit{num1}$。
- 每执行一次操作，操作数加一。

当 $\textit{num1}$ 或 $\textit{num2}$ 有一个为 $0$ 时，停止循环，返回操作数。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 为 $\textit{num1}$ 和 $\textit{num2}$ 的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each step subtracts the smaller number from the larger until one is zero — Euclidean subtraction. Values are at most $10^4$, so simulating every subtraction is fine.
>
> Compare $\textit{num1}$ and $\textit{num2}$, subtract, and count.
>
> Stop when either side is $0$.

We can directly simulate this process by repeatedly performing the following operations:

- If $\textit{num1} \ge \textit{num2}$, then $\textit{num1} = \textit{num1} - \textit{num2}$;
- Otherwise, $\textit{num2} = \textit{num2} - \textit{num1}$.
- Each time an operation is performed, increment the operation count by one.

When either $\textit{num1}$ or $\textit{num2}$ becomes $0$, stop the loop and return the operation count.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the maximum of $\textit{num1}$ and $\textit{num2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num1 与 num2, 置 ans = 0"]) --> A{"num1 ≠ 0 且 num2 ≠ 0?"}
    A -->|"否"| Z(["返回减至零的操作次数 ans"])
    A -->|"是"| B{"num1 ≥ num2?"}
    B -->|"是"| C["执行 num1 -= num2, 操作数 ans 加 1"]
    B -->|"否"| D["执行 num2 -= num1, 操作数 ans 加 1"]
    C --> A
    D --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2169 Count Operations to Obtain Zero.js](./2169%20Count%20Operations%20to%20Obtain%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-operations-to-obtain-zero/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var countOperations = function (num1, num2) {
    let ans = 0;
    for (; num1 && num2; ++ans) {
        if (num1 >= num2) {
            num1 -= num2;
        } else {
            num2 -= num1;
        }
    }
    return ans;
};
```

### Go

> 源码：[2169 Count Operations to Obtain Zero.go](./2169%20Count%20Operations%20to%20Obtain%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/count-operations-to-obtain-zero/description/

func countOperations(num1 int, num2 int) (ans int) {
	for ; num1 != 0 && num2 != 0; ans++ {
		if num1 >= num2 {
			num1 -= num2
		} else {
			num2 -= num1
		}
	}
	return
}
```

### Rust

> 源码：[2169 Count Operations to Obtain Zero.rs](./2169%20Count%20Operations%20to%20Obtain%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/count-operations-to-obtain-zero/description/

impl Solution {
    pub fn count_operations(mut num1: i32, mut num2: i32) -> i32 {
        let mut ans = 0;
        while num1 != 0 && num2 != 0 {
            ans += 1;
            if num1 >= num2 {
                num1 -= num2;
            } else {
                num2 -= num1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2169](https://leetcode.cn/problems/count-operations-to-obtain-zero/description/) · [LeetCode #2169](https://leetcode.com/problems/count-operations-to-obtain-zero/description/)。
