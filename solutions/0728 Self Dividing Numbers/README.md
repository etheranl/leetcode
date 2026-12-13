# [728. 自除数 (Self Dividing Numbers)](https://leetcode.cn/problems/self-dividing-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/self-dividing-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/self-dividing-numbers/description/) | 源码：[JavaScript](./728%20Self%20Dividing%20Numbers.js) · [Go](./728%20Self%20Dividing%20Numbers.go) · [Rust](./728%20Self%20Dividing%20Numbers.rs)

## 题目描述

<p><strong>自除数</strong><em>&nbsp;</em>是指可以被它包含的每一位数整除的数。</p>

<ul>
	<li>例如，<code>128</code> 是一个 <strong>自除数</strong> ，因为&nbsp;<code>128 % 1 == 0</code>，<code>128 % 2 == 0</code>，<code>128 % 8 == 0</code>。</li>
</ul>

<p><strong>自除数</strong> 不允许包含 0 。</p>

<p>给定两个整数&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code> ，返回一个列表，<em>列表的元素是范围&nbsp;<code>[left, right]</code>（包括两个端点）内所有的 <strong>自除数</strong></em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>left = 1, right = 22
<strong>输出：</strong>[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 22]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>left = 47, right = 85
<b>输出：</b>[48,55,66,77]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 区间上界为 $10^4$，判断一个数是否能被自己的每一位整除只需拆位。线性枚举区间内每个数完全可行。
>
> 含 $0$ 的数无法整除对应位，应直接排除。其余位则检查 $x$ 能否被该位整除。
>
> 对每个 $x$ 用 $y$ 逐位取末位，遇 $0$ 或不能整除则否，全部通过则收入答案。

我们定义一个函数 $\textit{check}(x)$，用来判断 $x$ 是否是自除数。函数的实现思路如下：

我们用 $y$ 来记录 $x$ 的值，然后不断地对 $y$ 除以 $10$，直到 $y$ 为 $0$。在这个过程中，我们判断 $y$ 的末位是否为 $0$，或者 $x$ 是否不能被 $y$ 的末位整除，如果满足这两个条件中的任意一个，那么 $x$ 就不是自除数，返回 $\textit{false}$。否则遍历完所有的位数后，返回 $\textit{true}$。

最后，我们遍历区间 $[\textit{left}, \textit{right}]$ 中的所有数，对每个数调用 $\textit{check}(x)$，如果返回 $\textit{true}$，那么我们就将这个数加入答案数组中。

时间复杂度 $O(n \log_{10} M)$。其中 $n$ 是区间 $[\textit{left}, \textit{right}]$ 中的元素个数，而 $M = \textit{right}$，表示区间中的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The range is at most $10^4$, and testing a number against its own digits is a few divisions. Enumerating the interval is fine.
>
> A zero digit cannot divide, so those numbers fail immediately; otherwise $x$ must be divisible by each digit.
>
> Walk digits of $y=x$; reject on a $0$ or a failed modulo, otherwise keep $x$.

We define a function $\textit{check}(x)$ to determine whether $x$ is a self-dividing number. The implementation idea of the function is as follows:

We use $y$ to record the value of $x$, and then continuously divide $y$ by $10$ until $y$ is $0$. During this process, we check whether the last digit of $y$ is $0$, or whether $x$ cannot be divided by the last digit of $y$. If either of these conditions is met, then $x$ is not a self-dividing number, and we return $\textit{false}$. Otherwise, after traversing all the digits, we return $\textit{true}$.

Finally, we traverse all the numbers in the interval $[\textit{left}, \textit{right}]$, and for each number, we call $\textit{check}(x)$. If it returns $\textit{true}$, we add this number to the answer array.

The time complexity is $O(n \log_{10} M)$, where $n$ is the number of elements in the interval $[\textit{left}, \textit{right}]$, and $M = \textit{right}$, which is the maximum value in the interval.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围 [left, right]"]) --> A["枚举区间内每个整数 x"]
    A --> B["令 y = x 循环取末位 d = y % 10"]
    B --> C{"d 为 0 或 x % d ≠ 0?"}
    C -->|"是"| D["x 不是自除数，跳过"]
    C -->|"否"| E["y 整除 10 继续检查下一位"]
    E -->|"全部位通过"| F["将 x 加入结果列表"]
    D --> Z(["枚举完返回结果列表"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[728 Self Dividing Numbers.js](./728%20Self%20Dividing%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/self-dividing-numbers/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
function selfDividingNumbers(left, right) {
    const check = (x)=>{
        for(let y = x; y; y = Math.floor(y / 10)){
            if (y % 10 === 0 || x % (y % 10) !== 0) {
                return false;
            }
        }
        return true;
    };
    return Array.from({
        length: right - left + 1
    }, (_, i)=>i + left).filter(check);
}
```

### Go

> 源码：[728 Self Dividing Numbers.go](./728%20Self%20Dividing%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/self-dividing-numbers/description/

func selfDividingNumbers(left int, right int) (ans []int) {
	check := func(x int) bool {
		for y := x; y > 0; y /= 10 {
			if y%10 == 0 || x%(y%10) != 0 {
				return false
			}
		}
		return true
	}
	for x := left; x <= right; x++ {
		if check(x) {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[728 Self Dividing Numbers.rs](./728%20Self%20Dividing%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/self-dividing-numbers/description/

impl Solution {
    pub fn self_dividing_numbers(left: i32, right: i32) -> Vec<i32> {
        fn check(x: i32) -> bool {
            let mut y = x;
            while y > 0 {
                if y % 10 == 0 || x % (y % 10) != 0 {
                    return false;
                }
                y /= 10;
            }
            true
        }

        (left..=right).filter(|&x| check(x)).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #728](https://leetcode.cn/problems/self-dividing-numbers/description/) · [LeetCode #728](https://leetcode.com/problems/self-dividing-numbers/description/)。
