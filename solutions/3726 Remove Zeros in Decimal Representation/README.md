# [3726. 移除十进制表示中的所有零 (Remove Zeros in Decimal Representation)](https://leetcode.cn/problems/remove-zeros-in-decimal-representation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-zeros-in-decimal-representation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/) | 源码：[JavaScript](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.js) · [Go](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.go) · [Rust](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.rs)

## 题目描述

<p>给你一个<strong>正整数</strong><code>n</code>。</p>

<p>返回一个整数，该整数是将 <code>n</code> 的十进制表示中所有的零都移除后得到的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1020030</span></p>

<p><strong>输出：</strong> <span class="example-io">123</span></p>

<p><strong>解释：</strong></p>

<p>从 1<strong><u>0</u></strong>2<strong><u>00</u></strong>3<strong><u>0</u></strong> 中移除所有的零后，得到 123。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>1 的十进制表示中没有零，因此结果为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n$ 可达 $10^{15}$，转成字符串再拼回去也可以，但按位处理不必额外存串。从低位取模 $10$，非零位按当前权 $k$ 累加到答案，零位跳过， $k$ 只在写入时乘 $10$。

我们从 $n$ 的最低位开始，逐位检查每个数字。如果该数字不为零，则将其添加到结果中。我们还需要一个变量来跟踪当前的位数，以便正确地构建最终的整数。

具体来说，我们可以使用一个变量 $k$ 来表示当前的位数，然后从最低位开始逐位检查每个数字。如果该数字不为零，则将其乘以 $k$ 并加到结果中，同时将 $k$ 乘以 10，以便在下一位时使用。

最终，我们将得到一个不包含零的整数。

时间复杂度 $O(d)$，空间复杂度 $O(1)$。其中 $d$ 是整数 $n$ 的位数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n$ can be as large as $10^{15}$. Converting to a string works, but we can stay in integers: peel the last digit, keep nonzero digits with a running place value $k$, skip zeros, and multiply $k$ by $10$ only when a digit is written.

We start from the lowest digit of $n$ and check each digit one by one. If the digit is not zero, we add it to the result. We also need a variable to keep track of the current digit position in order to correctly construct the final integer.

Specifically, we can use a variable $k$ to represent the current digit position, then check each digit from the lowest to the highest. If the digit is not zero, we multiply it by $k$ and add it to the result, and then multiply $k$ by 10 for the next digit.

In the end, we obtain an integer without any zeros.

The time complexity is $O(d)$, and the space complexity is $O(1)$, where $d$ is the number of digits in $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化结果 ans=0 与位权 k=1"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["取最低位 x = n % 10，n 整除 10"]
    C --> D{"x ≠ 0?"}
    D -->|"是"| E["ans += k * x，且 k *= 10"]
    E --> B
    D -->|"否"| B
    B -->|"否"| Z(["返回去零后整数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3726 Remove Zeros in Decimal Representation.js](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function removeZeros(n) {
    let k = 1;
    let ans = 0;
    while(n){
        const x = n % 10;
        if (x) {
            ans = k * x + ans;
            k *= 10;
        }
        n = Math.floor(n / 10);
    }
    return ans;
}
```

### Go

> 源码：[3726 Remove Zeros in Decimal Representation.go](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.go)

```go
// @desc see:https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/

func removeZeros(n int64) (ans int64) {
	k := int64(1)
	for n > 0 {
		x := n % 10
		if x > 0 {
			ans = k*x + ans
			k *= 10
		}
		n /= 10
	}
	return
}
```

### Rust

> 源码：[3726 Remove Zeros in Decimal Representation.rs](./3726%20Remove%20Zeros%20in%20Decimal%20Representation.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/

impl Solution {
    pub fn remove_zeros(num: i64) -> i64 {
        let mut num = num.cast_unsigned();
        let mut result = 0;
        let mut base = 1;

        while num != 0 {
            let digit = num % 10;

            num /= 10;

            if digit != 0 {
                result += base * digit;
                base *= 10;
            }
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3726](https://leetcode.cn/problems/remove-zeros-in-decimal-representation/description/) · [LeetCode #3726](https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/)。
