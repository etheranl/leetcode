# [3099. 哈沙德数 (Harshad Number)](https://leetcode.cn/problems/harshad-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/harshad-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/harshad-number/description/) | 源码：[JavaScript](./3099%20Harshad%20Number.js) · [Go](./3099%20Harshad%20Number.go) · [Rust](./3099%20Harshad%20Number.rs)

## 题目描述

<p>如果一个整数能够被其各个数位上的数字之和整除，则称之为<strong> 哈沙德数</strong>（Harshad number）。给你一个整数 <code>x</code> 。如果 <code>x</code> 是 <strong>哈沙德数 </strong>，则返回<em> </em><code>x</code> 各个数位上的数字之和，否则，返回<em> </em><code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">x = 18</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p><code>x</code> 各个数位上的数字之和为 <code>9</code> 。<code>18</code> 能被 <code>9</code> 整除。因此 <code>18</code> 是哈沙德数，答案是 <code>9</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">x = 23</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p><code>x</code> 各个数位上的数字之和为 <code>5</code> 。<code>23</code> 不能被 <code>5</code> 整除。因此 <code>23</code> 不是哈沙德数，答案是 <code>-1</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 判断 $x$ 是否能被其数位和整除，是则返回该数位和。 $x \le 100$，模拟取模即可。
>
> 用临时变量累加各位，再做一次整除判断，避免破坏原值。

我们可以通过模拟的方法，计算出 $x$ 的各个数位上的数字之和，记为 $s$。如果 $x$ 能被 $s$ 整除，则返回 $s$，否则返回 $-1$。

时间复杂度 $O(\log x)$，空间复杂度 $O(1)$。其中 $x$ 是输入的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A Harshad number is divisible by the sum of its digits; we return that sum or $-1$. $x \le 100$, so peeling digits is enough.
>
> A temporary accumulates the digits so that the original $x$ can be tested against the sum.

We can calculate the sum of the digits of $x$, denoted as $s$, by simulation. If $x$ can be divided evenly by $s$, then we return $s$, otherwise, we return $-1$.

The time complexity is $O(\log x)$, and the space complexity is $O(1)$, where $x$ is the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 x"]) --> A["初始化数位和 s = 0 与临时变量 y = x"]
    A --> B{"y 大于 0?"}
    B -->|"是"| C["s 累加 y mod 10 且 y 整除 10"]
    C --> B
    B -->|"否"| D{"x mod s 等于 0?"}
    D -->|"是"| E(["返回数位和 s"])
    D -->|"否"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3099 Harshad Number.js](./3099%20Harshad%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/harshad-number/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
function sumOfTheDigitsOfHarshadNumber(x) {
    let s = 0;
    for(let y = x; y; y = Math.floor(y / 10)){
        s += y % 10;
    }
    return x % s === 0 ? s : -1;
}
```

### Go

> 源码：[3099 Harshad Number.go](./3099%20Harshad%20Number.go)

```go
// @desc see:https://leetcode.com/problems/harshad-number/description/

func sumOfTheDigitsOfHarshadNumber(x int) int {
	s := 0
	for y := x; y > 0; y /= 10 {
		s += y % 10
	}
	if x%s == 0 {
		return s
	}
	return -1
}
```

### Rust

> 源码：[3099 Harshad Number.rs](./3099%20Harshad%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/harshad-number/description/

impl Solution {
    pub fn sum_of_the_digits_of_harshad_number(x: i32) -> i32 {
        let x = x as u8;
        let mut sum = 0;
        let mut n = x;

        while n != 0 {
            (sum, n) = (sum + n % 10, n / 10);
        }

        if x.is_multiple_of(sum) { i32::from(sum) } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3099](https://leetcode.cn/problems/harshad-number/description/) · [LeetCode #3099](https://leetcode.com/problems/harshad-number/description/)。
