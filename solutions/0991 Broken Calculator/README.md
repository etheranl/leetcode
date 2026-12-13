# [991. 坏了的计算器 (Broken Calculator)](https://leetcode.cn/problems/broken-calculator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/broken-calculator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/broken-calculator/description/) | 源码：[JavaScript](./991%20Broken%20Calculator.js) · [Go](./991%20Broken%20Calculator.go) · [Rust](./991%20Broken%20Calculator.rs)

## 题目描述

<p>在显示着数字&nbsp;<code>startValue</code>&nbsp;的坏计算器上，我们可以执行以下两种操作：</p>

<ul>
	<li><strong>双倍（Double）：</strong>将显示屏上的数字乘 2；</li>
	<li><strong>递减（Decrement）：</strong>将显示屏上的数字减 <code>1</code> 。</li>
</ul>

<p>给定两个整数&nbsp;<code>startValue</code>&nbsp;和&nbsp;<code>target</code>&nbsp;。返回显示数字&nbsp;<code>target</code>&nbsp;所需的最小操作数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>startValue = 2, target = 3
<strong>输出：</strong>2
<strong>解释：</strong>先进行双倍运算，然后再进行递减运算 {2 -&gt; 4 -&gt; 3}.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>startValue = 5, target = 8
<strong>输出：</strong>2
<strong>解释：</strong>先递减，再双倍 {5 -&gt; 4 -&gt; 8}.
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>startValue = 3, target = 10
<strong>输出：</strong>3
<strong>解释：</strong>先双倍，然后递减，再双倍 {3 -&gt; 6 -&gt; 5 -&gt; 10}.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= startValue, target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向计算

> **思考**
>
> 只能对当前值乘 $2$ 或减 $1$，从 $\textit{startValue}$ 变到 $\textit{target}$，次数最少。两数可达 $10^9$，正向搜索空间过大。倒推时偶数必除以 $2$，奇数只可能由减一的逆运算（加一）而来，直到不大于起点，再补上减法次数。

我们可以采用逆向计算的方式，从 $\textit{target}$ 开始，如果 $\textit{target}$ 是奇数，那么 $\textit{target} = \textit{target} + 1$，否则 $\textit{target} = \textit{target} / 2$，累加操作次数，直到 $\textit{target} \leq \textit{startValue}$，此时的操作次数加上 $\textit{startValue} - \textit{target}$ 即为最终结果。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{target}$。

## Solution Explanation (English)

### Solution 1: Reverse Calculation

> **Thinking**
>
> From $\textit{startValue}$ we may double or subtract one to reach $\textit{target}$, using as few operations as possible. Both values can be $10^9$, so searching forward is too wide. Working backward, an even target must be halved and an odd one can only come from the inverse of subtract-one (add one), until it is at most the start; the remaining difference is extra subtractions.

We can use a reverse calculation method, starting from $\textit{target}$. If $\textit{target}$ is odd, then $\textit{target} = \textit{target} + 1$, otherwise $\textit{target} = \textit{target} / 2$. We accumulate the number of operations until $\textit{target} \leq \textit{startValue}$. The final result is the number of operations plus $\textit{startValue} - \textit{target}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is $\textit{target}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startValue 与 target"]) --> A["初始化操作数 ans = 0"]
    A --> B{"startValue 小于 target?"}
    B -->|"否"| Z(["返回 ans + (startValue - target)"])
    B -->|"是"| C{"target 为奇数?"}
    C -->|"是"| D["target 加 1"]
    C -->|"否"| E["target 除以 2"]
    D --> F["ans 加 1"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[991 Broken Calculator.js](./991%20Broken%20Calculator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/broken-calculator/description/
 */

/**
 * @param {number} startValue
 * @param {number} target
 * @return {number}
 */
function brokenCalc(startValue, target) {
    let ans = 0;
    for(; startValue < target; ++ans){
        if (target & 1) {
            ++target;
        } else {
            target >>= 1;
        }
    }
    ans += startValue - target;
    return ans;
}
```

### Go

> 源码：[991 Broken Calculator.go](./991%20Broken%20Calculator.go)

```go
// @desc see:https://leetcode.com/problems/broken-calculator/description/

func brokenCalc(startValue int, target int) (ans int) {
	for startValue < target {
		if target&1 == 1 {
			target++
		} else {
			target >>= 1
		}
		ans++
	}
	ans += startValue - target
	return
}
```

### Rust

> 源码：[991 Broken Calculator.rs](./991%20Broken%20Calculator.rs)

```rust
// @desc see:https://leetcode.com/problems/broken-calculator/description/

impl Solution {
    pub fn broken_calc(start_value: i32, target: i32) -> i32 {
        let mut target = target;
        let mut result = 0;

        while target > start_value {
            if target % 2 == 0 {
                target /= 2;
                result += 1;
            } else {
                target = (target + 1) / 2;
                result += 2;
            }
        }

        result + (start_value - target)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #991](https://leetcode.cn/problems/broken-calculator/description/) · [LeetCode #991](https://leetcode.com/problems/broken-calculator/description/)。
