# [1006. 笨阶乘 (Clumsy Factorial)](https://leetcode.cn/problems/clumsy-factorial/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/clumsy-factorial/description/) · [LeetCode 英文题面](https://leetcode.com/problems/clumsy-factorial/description/) | 源码：[JavaScript](./1006%20Clumsy%20Factorial.js) · [Go](./1006%20Clumsy%20Factorial.go) · [Rust](./1006%20Clumsy%20Factorial.rs)

## 题目描述

<p>通常，正整数 <code>n</code> 的阶乘是所有小于或等于 <code>n</code> 的正整数的乘积。例如，<code>factorial(10) = 10 * 9 * 8 * 7 * 6 * 5 * 4 * 3 * 2 * 1</code>。</p>

<p>相反，我们设计了一个笨阶乘 <code>clumsy</code>：在整数的递减序列中，我们以一个固定顺序的操作符序列来依次替换原有的乘法操作符：乘法(*)，除法(/)，加法(+)和减法(-)。</p>

<p>例如，<code>clumsy(10) = 10 * 9 / 8 + 7 - 6 * 5 / 4 + 3 - 2 * 1</code>。然而，这些运算仍然使用通常的算术运算顺序：我们在任何加、减步骤之前执行所有的乘法和除法步骤，并且按从左到右处理乘法和除法步骤。</p>

<p>另外，我们使用的除法是地板除法（<em>floor division</em>），所以&nbsp;<code>10 * 9 / 8</code>&nbsp;等于&nbsp;<code>11</code>。这保证结果是一个整数。</p>

<p>实现上面定义的笨函数：给定一个整数 <code>N</code>，它返回 <code>N</code> 的笨阶乘。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>4
<strong>输出：</strong>7
<strong>解释：</strong>7 = 4 * 3 / 2 + 1
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>10
<strong>输出：</strong>12
<strong>解释：</strong>12 = 10 * 9 / 8 + 7 - 6 * 5 / 4 + 3 - 2 * 1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= N &lt;= 10000</code></li>
	<li><code>-2^31 &lt;= answer &lt;= 2^31 - 1</code>&nbsp; （答案保证符合 32 位整数。）</li>
</ol>

## 解题思路（中文）

### 方法一：栈 + 模拟

> **思考**
>
> 按定义从 $n$ 递减套用 $\times,\div,+, -$ 即可，但乘除优先于加减，直接从左到右累加会算错。 $N\le 10^4$，一次线性扫描足够，关键是把不同优先级拆开。
>
> 乘、除必须立刻与前一个操作数结合，加、减只是向结果放入正负项，可延后到最后再求和。
>
> 用栈保存当前待结算的项，并以 $k\bmod 4$ 轮转四种运算：乘除时弹出栈顶运算后再压回，加减则压入 $x$ 或 $-x$，最后把栈中元素相加。

笨阶乘的计算过程可以看作是一个栈的模拟过程。

我们定义一个栈 `stk`，初始时我们将 $n$ 入栈，定义一个变量 $k$，表示当前的操作符，初始时 $k = 0$。

然后我们从 $n-1$ 开始，枚举 $x$，根据当前的 $k$ 的值，决定如何处理 $x$：

- 当 $k = 0$ 时，表示乘法操作，我们将栈顶元素出栈，与 $x$ 相乘后再入栈；
- 当 $k = 1$ 时，表示除法操作，我们将栈顶元素出栈，与 $x$ 相除后取整数部分再入栈；
- 当 $k = 2$ 时，表示加法操作，我们直接将 $x$ 入栈；
- 当 $k = 3$ 时，表示减法操作，我们将 $-x$ 入栈。

接着我们更新 $k = (k + 1) \mod 4$。

最后，我们将栈中的元素累加即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为题目给定的整数 $N$。

## Solution Explanation (English)

### Solution 1: Stack + Simulation

> **Thinking**
>
> Applying $\times,\div,+, -$ from $n$ downward matches the definition, but multiplication and division bind tighter than addition and subtraction, so a left-to-right running total is wrong. $N\le 10^4$ allows a linear scan; the issue is separating the priorities.
>
> Multiplication and division must combine with the previous operand immediately. Addition and subtraction only contribute signed terms and can wait until the end.
>
> A stack stores pending terms and $k\bmod 4$ cycles the four operators: $\times$ and $\div$ replace the top, $+$ and $-$ push $x$ or $-x$, and the answer is the sum of the stack.

The calculation process of clumsy factorial can be seen as a simulation of a stack.

We define a stack `stk`, initially we push $n$ into the stack, and define a variable $k$ to represent the current operator, initially $k = 0$.

Then we start from $n-1$, enumerate $x$, and decide how to handle $x$ based on the current value of $k$:

- When $k = 0$, it represents a multiplication operation, we pop the top element of the stack, multiply it by $x$, and then push it back into the stack;
- When $k = 1$, it represents a division operation, we pop the top element of the stack, divide it by $x$, take the integer part, and then push it back into the stack;
- When $k = 2$, it represents an addition operation, we directly push $x$ into the stack;
- When $k = 3$, it represents a subtraction operation, we push $-x$ into the stack.

Next, we update $k = (k + 1) \mod 4$.

Finally, the sum of the elements in the stack is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the integer $N$ given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化栈 stk = [n] 与轮转下标 k = 0"]
    A --> B["x 从 n - 1 递减到 1"]
    B --> C{"当前操作 k % 4?"}
    C -->|"0 或 1"| D["弹出栈顶与 x 做乘或整除后压回"]
    C -->|"2 或 3"| E["直接压入 x 或 -x"]
    D --> F["k = (k + 1) % 4"]
    E --> F
    F --> B
    B -->|"循环结束"| Z(["返回栈内元素总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1006 Clumsy Factorial.js](./1006%20Clumsy%20Factorial.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/clumsy-factorial/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function clumsy(n) {
    const stk = [
        n
    ];
    let k = 0;
    for(let x = n - 1; x; --x){
        if (k === 0) {
            stk.push(stk.pop() * x);
        } else if (k === 1) {
            stk.push(stk.pop() / x | 0);
        } else if (k === 2) {
            stk.push(x);
        } else {
            stk.push(-x);
        }
        k = (k + 1) % 4;
    }
    return stk.reduce((acc, cur)=>acc + cur, 0);
}
```

### Go

> 源码：[1006 Clumsy Factorial.go](./1006%20Clumsy%20Factorial.go)

```go
// @desc see:https://leetcode.com/problems/clumsy-factorial/description/

func clumsy(n int) (ans int) {
	stk := []int{n}
	k := 0
	for x := n - 1; x > 0; x-- {
		switch k {
		case 0:
			stk[len(stk)-1] *= x
		case 1:
			stk[len(stk)-1] /= x
		case 2:
			stk = append(stk, x)
		case 3:
			stk = append(stk, -x)
		}
		k = (k + 1) % 4
	}
	for _, x := range stk {
		ans += x
	}
	return
}
```

### Rust

> 源码：[1006 Clumsy Factorial.rs](./1006%20Clumsy%20Factorial.rs)

```rust
// @desc see:https://leetcode.com/problems/clumsy-factorial/description/

impl Solution {
    pub fn clumsy(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = n;

        n -= 1;

        if n != 0 {
            result *= n;
            n -= 1;

            if let Some(new_result) = result.checked_div(n) {
                result = new_result;
                n -= 1;

                while n != 0 {
                    result += n;

                    n -= 1;

                    if n == 0 {
                        break;
                    }

                    let mut value = n;

                    n -= 1;

                    if n == 0 {
                        result -= value;

                        break;
                    }

                    value *= n;

                    n -= 1;

                    if n == 0 {
                        result -= value;

                        break;
                    }

                    value /= n;
                    result -= value;

                    n -= 1;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1006](https://leetcode.cn/problems/clumsy-factorial/description/) · [LeetCode #1006](https://leetcode.com/problems/clumsy-factorial/description/)。
