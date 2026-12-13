# [3622. 判断整除性 (Check Divisibility by Digit Sum and Product)](https://leetcode.cn/problems/check-divisibility-by-digit-sum-and-product/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/check-divisibility-by-digit-sum-and-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/) | 源码：[JavaScript](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.js) · [Go](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.go) · [Rust](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>。请判断 <code>n</code> 是否可以被以下两值之和&nbsp;<strong>整除</strong>：</p>

<ul>
	<li>
	<p><code>n</code> 的&nbsp;<strong>数字和</strong>（即其各个位数之和）。</p>
	</li>
	<li>
	<p><code>n</code> 的&nbsp;<strong>数字积</strong>（即其各个位数之积）。</p>
	</li>
</ul>

<p>如果 <code>n</code> 能被该和整除，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 99</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>因为 99 可以被其数字和 (9 + 9 = 18) 与数字积 (9 * 9 = 81) 之和 (18 + 81 = 99) 整除，因此输出为 true。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 23</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>因为 23 无法被其数字和 (2 + 3 = 5) 与数字积 (2 * 3 = 6) 之和 (5 + 6 = 11) 整除，因此输出为 false。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 10^6$，取出各位数字后求和与求积即可。用 $\textit{divmod}$ 从低位剥离，避免转成字符串。
>
> 积的初值须为 $1$ 而非 $0$。判断 $n$ 是否整除 $s+p$。位数为 $O(\log n)$。

我们可以遍历整数 $n$ 的每一位数字，计算出数字和 $s$ 和数字积 $p$。最后判断 $n$ 是否能被 $s + p$ 整除。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为整数 $n$ 的值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> For $n\le 10^6$ it suffices to peel digits and form their sum and product. $\textit{divmod}$ extracts low-order digits without converting to a string.
>
> The product starts at $1$, not $0$. Test whether $s+p$ divides $n$. There are $O(\log n)$ digits.

We can iterate through each digit of the integer $n$, calculating the digit sum $s$ and digit product $p$. Finally, we check whether $n$ is divisible by $s + p$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the value of the integer $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化数字和 s = 0, 数字积 p = 1, x = n"]
    A --> B{"x ≠ 0?"}
    B -->|"是"| C["取末位 v = x % 10 令 x = floor(x / 10)"]
    C --> D["更新 s += v 与 p *= v"]
    D --> B
    B -->|"否"| E{"n % (s + p) == 0?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3622 Check Divisibility by Digit Sum and Product.js](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkDivisibility(n) {
    let [s, p] = [
        0,
        1
    ];
    let x = n;
    while(x !== 0){
        const v = x % 10;
        x = Math.floor(x / 10);
        s += v;
        p *= v;
    }
    return n % (s + p) === 0;
}
```

### Go

> 源码：[3622 Check Divisibility by Digit Sum and Product.go](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.go)

```go
// @desc see:https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/

func checkDivisibility(n int) bool {
	s, p := 0, 1
	x := n
	for x != 0 {
		v := x % 10
		x /= 10
		s += v
		p *= v
	}
	return n%(s+p) == 0
}
```

### Rust

> 源码：[3622 Check Divisibility by Digit Sum and Product.rs](./3622%20Check%20Divisibility%20by%20Digit%20Sum%20and%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/

impl Solution {
    pub fn check_divisibility(n: i32) -> bool {
        let n = n.cast_unsigned();
        let mut sum = 0;
        let mut product = 1;
        let mut x = n;

        loop {
            let digit = x % 10;

            x /= 10;

            sum += digit;
            product *= digit;

            if x == 0 {
                break;
            }
        }

        n.is_multiple_of(sum + product)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3622](https://leetcode.cn/problems/check-divisibility-by-digit-sum-and-product/description/) · [LeetCode #3622](https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/)。
