# [3754. 连接非零数字并乘以其数字和 I (Concatenate Non-Zero Digits and Multiply by Sum I)](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/) | 源码：[JavaScript](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.js) · [Go](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.go) · [Rust](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>将 <code>n</code> 中所有的&nbsp;<strong>非零数字&nbsp;</strong>按照它们的原始顺序连接起来，形成一个新的整数 <code>x</code>。如果不存在&nbsp;<strong>非零数字&nbsp;</strong>，则 <code>x = 0</code>。</p>

<p><code>sum</code> 为 <code>x</code> 中所有数字的&nbsp;<strong>数字和&nbsp;</strong>。</p>

<p>返回一个整数，表示 <code>x * sum</code> 的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10203004</span></p>

<p><strong>输出：</strong> <span class="example-io">12340</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>非零数字是 1、2、3 和 4。因此，<code>x = 1234</code>。</li>
	<li>数字和为 <code>sum = 1 + 2 + 3 + 4 = 10</code>。</li>
	<li>因此，答案是 <code>x * sum = 1234 * 10 = 12340</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1000</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>非零数字是 1，因此 <code>x = 1</code> 且 <code>sum = 1</code>。</li>
	<li>因此，答案是 <code>x * sum = 1 * 1 = 1</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n$ 的位数很少，按定义去掉零再求和即可。从低位取数字，非零位同时累加到 $x$ 与数位和 $s$，最后返回 $x\cdot s$。

我们可以通过对数字逐位处理来模拟题目要求的操作。在处理每一位数字时，我们将非零数字连接起来形成新的整数 $x$，同时计算数字和 $s$，最后返回 $x \times s$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n$ has few digits, so we may follow the definition directly. Peeling digits from the low end, each nonzero digit updates both the concatenated integer $x$ and the digit sum $s$; the answer is $x\cdot s$.

We can simulate the required operation by processing the number digit by digit. While processing each digit, we concatenate non-zero digits to form a new integer $x$ and calculate the digit sum $s$. Finally, we return $x \times s$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["初始化拼接值 x=0、数字和 s=0、位权 p=1"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["取末位 v = n % 10，n 整除 10"]
    C --> D{"v ≠ 0?"}
    D -->|"是"| E["s += v，x += p * v，p *= 10"]
    E --> B
    D -->|"否"| B
    B -->|"否"| Z(["返回乘积 x * s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3754 Concatenate Non-Zero Digits and Multiply by Sum I.js](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var sumAndMultiply = function (n) {
    let p = 1;
    let x = 0;
    let s = 0;

    while (n > 0) {
        const v = n % 10;
        if (v !== 0) {
            s += v;
            x += p * v;
            p *= 10;
        }
        n = Math.floor(n / 10);
    }

    return x * s;
};
```

### Go

> 源码：[3754 Concatenate Non-Zero Digits and Multiply by Sum I.go](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.go)

```go
// @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/

func sumAndMultiply(n int) int64 {
	p := 1
	x := 0
	s := 0
	for n > 0 {
		v := n % 10
		if v != 0 {
			s += v
			x += p * v
			p *= 10
		}
		n /= 10
	}
	return int64(x) * int64(s)
}
```

### Rust

> 源码：[3754 Concatenate Non-Zero Digits and Multiply by Sum I.rs](./3754%20Concatenate%20Non-Zero%20Digits%20and%20Multiply%20by%20Sum%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/

impl Solution {
    pub fn sum_and_multiply(mut n: i32) -> i64 {
        let mut p = 1;
        let mut x = 0;
        let mut s = 0;

        while n > 0 {
            let v = n % 10;
            if v != 0 {
                s += v;
                x += p * v;
                p *= 10;
            }
            n /= 10;
        }

        x as i64 * s as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3754](https://leetcode.cn/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/) · [LeetCode #3754](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/description/)。
